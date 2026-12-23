/* ============================================================
   ViZion — Import d'un audit (fichier audit.json format 2)
   Lit un audit fait sur PC (page BUNGALOW 2, onglet « Audit et RC ») ou
   un export natif de l'app (vizion-rapport-<date>.zip) et REMPLACE l'audit
   d'UN SEUL hôtel : ses bâtiments, fiches, secteurs personnalisés et photos.
   Les autres hôtels, les plans d'évacuation et le rétrocommissioning ne sont
   pas touchés.

   Entrée : un .zip (audit.json + photos/<dossier bâtiment>/NNN_<clé>.jpg)
            ou un audit.json seul (sans photos).
   Dépend de secteur-config.js, photo-manager.js, hotel-manager.js, hotels-data.js
   et de JSZip (zip).
============================================================ */

window.AuditImport = (function () {

    // Champs que l'export (markUnset) remplace par null quand ils n'ont jamais été
    // saisis : on remet la valeur que l'app stocke elle-même.
    var UNSET_TEXT = { periode: true, periodeChauffage: true };
    var UNSET_ZERO = { nbChambres: true, cyclesLaveLinge: true, cyclesSecheLinge: true };

    function restoreUnset(node) {
        if (Array.isArray(node)) return node.map(restoreUnset);
        if (!node || typeof node !== "object") return node;
        var out = {};
        Object.keys(node).forEach(function (key) {
            var value = node[key];
            if (value === null && UNSET_TEXT[key]) out[key] = "";
            else if (value === null && UNSET_ZERO[key]) out[key] = 0;
            else out[key] = restoreUnset(value);
        });
        return out;
    }

    function isCustomId(id) {
        return typeof id === "string" && id.indexOf("custom") === 0;
    }

    function hotelList() {
        return (typeof HOTELS !== "undefined" && HOTELS) || (window.HOTELS) || [];
    }

    function sanitizeName(nom) {
        return String(nom || "").replace(/[\\/:*?"<>|]/g, "-");
    }

    // Instantané d'un bâtiment, tel que BuildingManager le range (buildingData_<id>).
    function buildSnapshot(batiment) {
        var snapshot = { activeSecteurs: [], customSecteurs: [], customSecteurData: {} };
        var secteurs = batiment.secteurs || {};
        var ignores = [];

        Object.keys(secteurs).forEach(function (secteurId) {
            var data = restoreUnset(secteurs[secteurId]);
            if (isCustomId(secteurId)) {
                snapshot.customSecteurData[secteurId] = data;
            } else if (SECTEUR_DATA_KEYS[secteurId]) {
                snapshot[SECTEUR_DATA_KEYS[secteurId]] = data;
                if (data && Object.keys(data).length) snapshot.activeSecteurs.push(secteurId);
            } else {
                ignores.push(secteurId);
            }
        });

        // Secteurs personnalisés : le libellé voyage à part, y compris pour un secteur encore vide.
        var labels = batiment.secteursPersonnalisesLabels || {};
        Object.keys(labels).forEach(function (id) {
            snapshot.customSecteurs.push({ id: id, label: labels[id] });
        });
        Object.keys(snapshot.customSecteurData).forEach(function (id) {
            if (!labels[id]) snapshot.customSecteurs.push({ id: id, label: id });
        });

        return { snapshot: snapshot, ignores: ignores };
    }

    // ----- photos -----

    function stripFilePrefix(name) {
        var base = name.split("/").pop().replace(/\.jpe?g$/i, "");
        return base.replace(/^\d+_/, "");
    }

    // Export sans manifeste : le nom du fichier porte le nom de la fiche à la place de
    // son numéro ("bar_Bar lobby_vitrine"). On retrouve la fiche par son nom ; si deux
    // fiches portent le même nom, la photo n'est pas rattachée.
    function guessKey(displayKey, snapshot) {
        var parts = displayKey.split("_");
        if (parts.length < 3) return null;
        var prefix = parts[0], nomPart = parts[1], champ = parts.slice(2).join("_");

        var candidatesIds = [prefix, prefix + "s"];
        for (var c = 0; c < candidatesIds.length; c++) {
            var secteurId = candidatesIds[c];
            var data = isCustomId(secteurId)
                ? (snapshot.customSecteurData || {})[secteurId]
                : (SECTEUR_DATA_KEYS[secteurId] && snapshot[SECTEUR_DATA_KEYS[secteurId]]);
            if (!data) continue;
            if (data[nomPart]) return prefix + "_" + nomPart + "_" + champ;   // le numéro est resté
            var matches = Object.keys(data).filter(function (numero) {
                return sanitizeName(data[numero] && data[numero].nom) === nomPart;
            });
            if (matches.length === 1) return prefix + "_" + matches[0] + "_" + champ;
            return null;
        }
        return null;
    }

    function folderOf(path) {
        var m = /^photos\/([^/]+)\//.exec(path);
        return m ? m[1] : null;
    }

    // Associe chaque fichier photo du zip à (bâtiment, clé IndexedDB).
    function planPhotos(audit, snapshots, zipNames) {
        var rattachees = [], orphelines = [];
        var batimentIds = {};
        (audit.batiments || []).forEach(function (b) { batimentIds[b.id] = b; });

        if (Array.isArray(audit.photos)) {
            audit.photos.forEach(function (p) {
                if (!p || !p.fichier || !p.cle || !batimentIds[p.batimentId]) { orphelines.push(p && p.fichier || "?"); return; }
                if (zipNames.indexOf(p.fichier) === -1) { orphelines.push(p.fichier); return; }
                rattachees.push({ fichier: p.fichier, batimentId: p.batimentId, cle: p.cle });
            });
            return { rattachees: rattachees, orphelines: orphelines };
        }

        // Pas de manifeste : on rapproche par dossier (nom du bâtiment) puis par nom de fiche.
        var byFolder = {};
        (audit.batiments || []).forEach(function (b) {
            var nom = sanitizeName(b.nom || b.id);
            byFolder[nom] = b;
            byFolder[nom + " (" + b.id + ")"] = b;
        });
        zipNames.forEach(function (name) {
            if (!/^photos\/.+\.jpe?g$/i.test(name)) return;
            var b = byFolder[folderOf(name)];
            var cle = b ? guessKey(stripFilePrefix(name), snapshots[b.id]) : null;
            if (b && cle) rattachees.push({ fichier: name, batimentId: b.id, cle: cle });
            else orphelines.push(name);
        });
        return { rattachees: rattachees, orphelines: orphelines };
    }

    /* =========================
       LECTURE ET VÉRIFICATION (rien n'est écrit)
    ========================= */

    // zipNames : noms des entrées du zip (vide si audit.json seul).
    function buildPlan(audit, zipNames) {
        if (!audit || typeof audit !== "object" || !audit.meta || !Array.isArray(audit.batiments)) {
            throw new Error("Ce fichier n'est pas un audit ViZion (audit.json attendu).");
        }
        if (audit.meta.formatVersion !== 2) {
            throw new Error("Format d'audit non reconnu (formatVersion " + audit.meta.formatVersion + ", 2 attendu).");
        }
        var hotelIndex = audit.meta.hotel && audit.meta.hotel.index;
        var hotels = hotelList();
        if (typeof hotelIndex !== "number" || hotelIndex < 0 || hotelIndex >= hotels.length) {
            throw new Error("Hôtel inconnu de cette version de l'app" +
                (audit.meta.hotel && audit.meta.hotel.nomReferentiel ? " (" + audit.meta.hotel.nomReferentiel + ")" : "") +
                " : mettez l'application à jour puis recommencez.");
        }
        if (!audit.batiments.length) throw new Error("L'audit ne contient aucun bâtiment.");

        var seen = {};
        var snapshots = {}, buildings = [], avertissements = [];
        audit.batiments.forEach(function (b) {
            if (!b.id || seen[b.id]) throw new Error("Identifiant de bâtiment manquant ou en double.");
            seen[b.id] = true;
            var res = buildSnapshot(b);
            snapshots[b.id] = res.snapshot;
            buildings.push({ id: b.id, nom: b.nom || "Bâtiment", niveaux: b.niveaux || 1 });
            if (res.ignores.length) avertissements.push("Secteurs inconnus ignorés dans « " + (b.nom || b.id) + " » : " + res.ignores.join(", "));
        });

        var photos = planPhotos(audit, snapshots, zipNames || []);
        if (photos.orphelines.length) {
            avertissements.push(photos.orphelines.length + " photo(s) non rattachée(s) à une fiche : ignorée(s).");
        }

        return {
            hotelIndex: hotelIndex,
            hotelNom: (audit.siteInfo && audit.siteInfo.nom) || (hotels[hotelIndex] && hotels[hotelIndex].nom) || "Hôtel",
            siteInfo: audit.siteInfo || {},
            buildings: buildings,
            snapshots: snapshots,
            photos: photos.rattachees,
            photosIgnorees: photos.orphelines,
            avertissements: avertissements,
            existant: HotelManager.listStartedHotelIndexes().indexOf(String(hotelIndex)) !== -1
        };
    }

    // file : File / Blob (.zip ou .json). Retourne { plan, zip }.
    function readFile(file) {
        var isZip = /\.zip$/i.test(file.name || "") || (file.type || "").indexOf("zip") !== -1;
        if (!isZip) {
            return file.text().then(function (text) {
                return { plan: buildPlan(JSON.parse(text), []), zip: null };
            });
        }
        return JSZip.loadAsync(file).then(function (zip) {
            var entry = zip.file("audit.json");
            if (!entry) throw new Error("audit.json introuvable dans le zip.");
            return entry.async("string").then(function (text) {
                var names = Object.keys(zip.files).filter(function (n) { return !zip.files[n].dir; });
                return { plan: buildPlan(JSON.parse(text), names), zip: zip };
            });
        });
    }

    /* =========================
       ÉCRITURE
    ========================= */

    function applyPlan(plan, zip, onProgress) {
        var done = 0;
        return HotelManager.replaceHotelAudit(plan.hotelIndex, plan.siteInfo, plan.buildings, plan.snapshots)
            .then(function () {
                return plan.photos.reduce(function (chain, p) {
                    return chain.then(function () {
                        if (onProgress) onProgress("Photos " + (done + 1) + "/" + plan.photos.length + "…");
                        return zip.file(p.fichier).async("blob").then(function (raw) {
                            var blob = new Blob([raw], { type: "image/jpeg" });
                            return PhotoManager.generateThumbnail(blob).then(function (thumb) {
                                return PhotoManager.putArchivedPhoto(p.batimentId, p.cle, blob, thumb);
                            });
                        }).then(function () { done++; });
                    });
                }, Promise.resolve());
            })
            .then(function () { return { photos: done }; });
    }

    return {
        readFile: readFile,
        buildPlan: buildPlan,
        applyPlan: applyPlan,
        restoreUnset: restoreUnset,
        guessKey: guessKey
    };

})();
