/* ============================================================
   ViZion — Rétrocommissioning : données, calculs, contrôles, export
   Les champs, leurs cellules et leurs listes viennent du modèle Excel
   (js/retro-schema.js, généré par scripts/build-retro-schema.py).

   Données (une entrée par hôtel, indépendante de l'audit) dans
   localStorage["retroData_<index de l'hôtel>"] :
     { meta: { agent, dateVisite, dateMaj },
       coches: { <fiche>: true|false },            // fiche retenue dans le rapport
       fiches: { <fiche>: { vals: {cellule: valeur}, coms: {cellule: texte},
                            photos: {cellule|"_general": [idPhoto]} } },
       synthese: { points: { <ligne>: { colonne: texte } }, vus: { <ligne>: true } },
       photos: { <idPhoto>: { fiche, cell, legende, thumb } } }
   Les images sont rangées dans l'archive photo, casier "retro_<index>".
   Dépend de js/retro-schema.js, js/photo-manager.js, js/hotels-data.js.
============================================================ */

window.RetroManager = (function () {

    var SCHEMA = window.RETRO_SCHEMA;
    var DATA_PREFIX = "retroData_";
    var CURRENT_KEY = "retroCurrentHotel";
    var MAX_PHOTOS = SCHEMA.photos.max;
    var PHOTO_WIDTH = 1280;
    var PHOTO_QUALITY = 0.8;
    var THUMB_WIDTH = 150;
    var NBSP = " ";

    /* =========================
       INDEX DU SCHÉMA
    ========================= */

    var fichesById = {};
    SCHEMA.fiches.forEach(function (fiche) {
        fichesById[fiche.id] = fiche;
        fiche.byCell = {};
        fiche.groups = {};
        fiche.ligneByCalc = {};
        fiche.items.forEach(function (it) {
            if (it.k === "group") fiche.groups[it.id] = it;
            if (it.k === "field" || it.k === "calc" || it.k === "eco") fiche.byCell[it.cell] = it;
            if (it.k === "ligne2") {
                fiche.byCell[it.cellA] = it;
                fiche.ligneByCalc[it.calc] = it;
            }
        });
    });

    function ficheDef(fid) { return fichesById[fid]; }

    /* =========================
       STOCKAGE
    ========================= */

    function emptyData() {
        return {
            version: 1,
            meta: { agent: "", dateVisite: "", dateMaj: "" },
            coches: {},
            fiches: {},
            synthese: { points: {}, vus: {} },
            photos: {}
        };
    }

    function load(hotelIndex) {
        var raw = localStorage.getItem(DATA_PREFIX + hotelIndex);
        var data;
        try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }
        data = data || emptyData();
        data.meta = data.meta || { agent: "", dateVisite: "", dateMaj: "" };
        data.coches = data.coches || {};
        data.fiches = data.fiches || {};
        data.synthese = data.synthese || { points: {}, vus: {} };
        data.synthese.points = data.synthese.points || {};
        data.synthese.vus = data.synthese.vus || {};
        data.photos = data.photos || {};
        return data;
    }

    function save(hotelIndex, data) {
        data.meta.dateMaj = new Date().toISOString();
        localStorage.setItem(DATA_PREFIX + hotelIndex, JSON.stringify(data));
    }

    function getCurrentHotel() { return localStorage.getItem(CURRENT_KEY) || ""; }
    function setCurrentHotel(index) {
        if (index === "" || index === null || index === undefined) localStorage.removeItem(CURRENT_KEY);
        else localStorage.setItem(CURRENT_KEY, String(index));
    }

    function hotelsWithData() {
        var list = [];
        for (var i = 0; i < localStorage.length; i++) {
            var key = localStorage.key(i);
            if (key.indexOf(DATA_PREFIX) === 0) list.push(key.slice(DATA_PREFIX.length));
        }
        return list;
    }

    function ficheData(data, fid) {
        var f = data.fiches[fid];
        if (!f) f = data.fiches[fid] = { vals: {}, coms: {}, photos: {} };
        f.vals = f.vals || {};
        f.coms = f.coms || {};
        f.photos = f.photos || {};
        return f;
    }

    function hotelRef(hotelIndex) {
        return (window.HOTELS && window.HOTELS[Number(hotelIndex)]) || null;
    }

    function hotelName(hotelIndex) {
        var ref = hotelRef(hotelIndex);
        return ref ? ref.nom : "Hôtel";
    }

    function slug(text) {
        return String(text || "").toLowerCase()
            .normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }

    /* =========================
       VISIBILITÉ (groupes présents / non, champs conditionnels)
    ========================= */

    function groupHidden(fiche, g, vals) {
        if (!g) return false;
        if (g.suit) {
            var master = fiche.groups[g.suit];
            if (master && master.presence && vals[master.presence] === "Non") return true;
        }
        if (g.siNombre && !(Number(vals[g.siNombre]) > 0)) return true;
        return false;
    }

    function itemHidden(fiche, it, vals) {
        if (it.showIf && vals[it.showIf.cell] !== it.showIf.eq) return true;
        var g1 = it.groupe ? fiche.groups[it.groupe] : null;
        if (g1) {
            if (groupHidden(fiche, g1, vals)) return true;
            if (g1.presence && vals[g1.presence] === "Non") return true;
        }
        var g2 = it.groupe2 ? fiche.groups[it.groupe2] : null;
        if (g2 && groupHidden(fiche, g2, vals)) return true;
        return false;
    }

    /* =========================
       CALCULS (formules du modèle, évaluées côté ViZion pour l'affichage)
    ========================= */

    var compiled = {};

    function lazyIfError(src) {
        var out = src;
        var guard = 0;
        var idx;
        while ((idx = out.indexOf("IFERROR(")) !== -1 && guard++ < 10) {
            var start = idx + "IFERROR(".length;
            var depth = 0, inStr = false, comma = -1, end = -1;
            for (var i = start; i < out.length; i++) {
                var ch = out[i];
                if (ch === '"') inStr = !inStr;
                if (inStr) continue;
                if (ch === "(") depth++;
                else if (ch === ")") {
                    if (depth === 0) { end = i; break; }
                    depth--;
                } else if (ch === "," && depth === 0 && comma === -1) comma = i;
            }
            if (comma === -1 || end === -1) break;
            out = out.slice(0, idx) + "IFERROR_(function(){return (" + out.slice(start, comma) + ");}," +
                out.slice(comma + 1, end) + ")" + out.slice(end + 1);
        }
        return out;
    }

    function compile(formula) {
        if (compiled[formula]) return compiled[formula];
        var js = formula.replace(/("[^"]*")|([A-Z]{1,2}\d+:[A-Z]{1,2}\d+)|(\b[A-Z]{1,2}\d+\b)|(&)/g,
            function (m, str, range, ref, amp) {
                if (str) return str;
                if (range) { var p = range.split(":"); return 'RNG("' + p[0] + '","' + p[1] + '")'; }
                if (ref) return 'V("' + ref + '")';
                return "+";
            });
        js = lazyIfError(js);
        var fn;
        try {
            fn = new Function("V", "RNG", "SUM", "ROUND", "IFERROR_", "return " + js + ";");
        } catch (e) {
            fn = function () { throw e; };
        }
        compiled[formula] = fn;
        return fn;
    }

    function splitRef(ref) {
        var m = /^([A-Z]+)(\d+)$/.exec(ref);
        return { col: m[1], row: Number(m[2]) };
    }

    // Valeur numérique d'une cellule de fiche : saisie, ou résultat d'un calcul. Vide = 0 (comme Excel).
    function cellNumber(fiche, vals, ref, stack) {
        var ligne = fiche.ligneByCalc[ref];
        if (ligne) {
            var a = Number(vals[ligne.cellA]) || 0;
            var b = (Number(vals[ligne.cellB]) || 0) / 1000;   // saisi en W, le modèle attend des kW
            return a * b;
        }
        var it = fiche.byCell[ref];
        if (it && it.k === "calc" && it.formula) {
            var r = evalCalc(fiche, vals, it, stack);
            return typeof r === "number" ? r : 0;
        }
        if (it && it.k === "ligne2") return Number(vals[ref]) || 0;
        // cellule E des lignes d'éclairage : valeur saisie en W → kW
        var lig = null;
        fiche.items.forEach(function (x) { if (x.k === "ligne2" && x.cellB === ref) lig = x; });
        if (lig) return (Number(vals[ref]) || 0) / 1000;
        var v = vals[ref];
        var n = typeof v === "number" ? v : parseFloat(String(v === undefined ? "" : v).replace(",", "."));
        return isNaN(n) ? 0 : n;
    }

    function evalCalc(fiche, vals, item, stack) {
        stack = stack || {};
        if (stack[item.cell]) return NaN;
        stack[item.cell] = true;
        var out;
        try {
            var fn = compile(item.formula);
            out = fn(
                function (ref) { return cellNumber(fiche, vals, ref, stack); },
                function (a, b) {
                    var pa = splitRef(a), pb = splitRef(b), list = [];
                    for (var r = pa.row; r <= pb.row; r++) list.push(pa.col + r);
                    return list;
                },
                function () {
                    var total = 0;
                    Array.prototype.slice.call(arguments).forEach(function (arg) {
                        (Array.isArray(arg) ? arg : [arg]).forEach(function (x) {
                            total += typeof x === "string" && /^[A-Z]+\d+$/.test(x)
                                ? cellNumber(fiche, vals, x, stack) : Number(x) || 0;
                        });
                    });
                    return total;
                },
                function (x, n) {
                    if (typeof x !== "number" || !isFinite(x)) throw new Error("#DIV/0!");
                    var f = Math.pow(10, n || 0);
                    return Math.round(x * f) / f;
                },
                function (fn2, alt) {
                    try {
                        var r2 = fn2();
                        if (typeof r2 === "number" && !isFinite(r2)) return alt;
                        return r2;
                    } catch (e) { return alt; }
                }
            );
        } catch (e) {
            out = "-";
        }
        delete stack[item.cell];
        if (typeof out === "number" && !isFinite(out)) return "-";
        return out;
    }

    function calcValue(data, fid, item) {
        var fiche = fichesById[fid];
        return evalCalc(fiche, ficheData(data, fid).vals, item);
    }

    function ligneKw(data, fid, ligne) {
        var vals = ficheData(data, fid).vals;
        return (Number(vals[ligne.cellA]) || 0) * ((Number(vals[ligne.cellB]) || 0) / 1000);
    }

    function formatNumber(n) {
        if (typeof n !== "number") return String(n);
        var r = Math.round(n * 100) / 100;
        return r.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
    }

    /* =========================
       FICHE CONCERNÉE ?
    ========================= */

    function hasAnyValue(data, fid) {
        var f = data.fiches[fid];
        if (!f) return false;
        var has = false;
        ["vals", "coms"].forEach(function (k) {
            Object.keys(f[k] || {}).forEach(function (cell) {
                var v = f[k][cell];
                if (v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length)) has = true;
            });
        });
        if (Object.keys(f.photos || {}).some(function (c) { return (f.photos[c] || []).length; })) has = true;
        return has;
    }

    function isConcernee(data, fid) {
        if (data.coches[fid] === true || data.coches[fid] === false) return data.coches[fid];
        return hasAnyValue(data, fid);
    }

    /* =========================
       ACTIONS ET ÉCONOMIES
    ========================= */

    function actionsOf(data, fid) {
        var fiche = fichesById[fid];
        var vals = ficheData(data, fid).vals;
        var list = [];
        fiche.items.forEach(function (it) {
            if (it.k !== "action") return;
            var t = (vals[it.cell] || "").toString().trim();
            if (t) list.push({ fiche: fid, nature: it.nature, n: it.n, cell: it.cell, texte: t });
        });
        return list;
    }

    function allActions(data) {
        var out = [];
        SCHEMA.fiches.forEach(function (fiche) {
            if (!isConcernee(data, fiche.id)) return;
            actionsOf(data, fiche.id).forEach(function (a) {
                a.titre = fiche.titre;
                a.feuille = fiche.feuille;
                out.push(a);
            });
        });
        return out;
    }

    /* =========================
       CONTRÔLES (rappels, incohérences, précisions)
    ========================= */

    var NEGATIF_OUI = /fuite|anomalie|risque|condensation/i;
    var NON_CONSTAT = /deuxi|troisi|quatri|pr[ée]sence|poss[eè]dent|est-ce|y a-t-il|le site est-il|pilotage|remont|des d[ée]tecteurs|boutons|suit-elle|alarme/i;

    function shortLabel(label) {
        var t = label.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s*:\s*$/, "").trim();
        var cut = t.search(/\?|\bSi (oui|, oui)\b/i);
        if (cut > 12) t = t.slice(0, cut + (t[cut] === "?" ? 1 : 0));
        return t.replace(/\s+/g, " ").trim();
    }

    function isFilled(v) {
        return v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length);
    }

    function analyze(data, fid) {
        var fiche = fichesById[fid];
        var fd = ficheData(data, fid);
        var vals = fd.vals;
        var res = { total: 0, done: 0, manques: [], alertes: [], precisions: [], constats: [] };

        function manque(cell, label, groupe) { res.manques.push({ cell: cell, label: label, groupe: groupe }); }

        var nbRetro = 0, nbMde = 0;
        fiche.items.forEach(function (it) {
            if (it.k === "action") {
                if ((vals[it.cell] || "").toString().trim()) { if (it.nature === "retro") nbRetro++; else nbMde++; }
            }
        });

        var lignesRempli = false, lignesPresent = false;

        fiche.items.forEach(function (it) {
            if (it.k === "group" && it.presence) {
                // case "présent ?" d'un groupe : à renseigner
                if (!groupHidden(fiche, it, vals)) {
                    res.total++;
                    if (isFilled(vals[it.presence])) res.done++;
                    else manque(it.presence, it.nom + " : présent ?", it.id);
                }
                return;
            }
            if (it.k === "ligne2") {
                lignesPresent = true;
                if (isFilled(vals[it.cellA]) || isFilled(vals[it.cellB])) lignesRempli = true;
                return;
            }
            if (it.k === "eco") {
                var needed = it.nature === "retro" ? nbRetro > 0 : nbMde > 0;
                if (needed) {
                    res.total++;
                    if (isFilled(vals[it.cell])) res.done++;
                    else manque(it.cell, "Gain estimé (" + (it.nature === "retro" ? "rétro-commissioning" : "MDE") + ") à saisir", null);
                } else if (isFilled(vals[it.cell]) && Number(vals[it.cell]) > 0) {
                    res.alertes.push({ niv: "attention", cell: it.cell,
                        msg: "Un gain est saisi (" + (it.nature === "retro" ? "rétro-commissioning" : "MDE") + ") mais aucune action correspondante." });
                }
                return;
            }
            if (it.k !== "field") return;
            if (itemHidden(fiche, it, vals)) return;

            var cells = it.cells || [it.cell];
            var v = it.cells ? cells.map(function (c) { return vals[c]; }).filter(isFilled) : vals[it.cell];
            var filled = it.cells ? v.length > 0 : isFilled(v);
            res.total++;
            if (filled) res.done++;
            else manque(it.cell, shortLabel(it.label), it.groupe);

            if (!filled) return;
            var com = (fd.coms[it.cell] || "").trim();

            if (it.precision === "oui" && vals[it.cell] === "Oui" && !com) {
                res.precisions.push({ cell: it.cell, label: shortLabel(it.label),
                    msg: "Vous avez répondu « Oui » : précisez dans le commentaire (périodicité, date, état à jour…)." });
            } else if (it.precision === "toujours" && !com) {
                res.precisions.push({ cell: it.cell, label: shortLabel(it.label),
                    msg: "Le modèle demande de préciser si c'est conforme dans le commentaire." });
            }

            if (it.type === "nombre") {
                var n = Number(vals[it.cell]);
                var u = (it.unite || "").toLowerCase();
                var low = it.label.toLowerCase();
                if (n < 0) {
                    res.alertes.push({ niv: "erreur", cell: it.cell, label: shortLabel(it.label), msg: "Valeur négative." });
                } else if (u.indexOf("°c") !== -1) {
                    if (n < -40 || n > 120) {
                        res.alertes.push({ niv: "erreur", cell: it.cell, label: shortLabel(it.label), msg: n + " °C est hors du plausible." });
                    } else if (/consigne/.test(low) && fid !== "froid" && (n < 14 || n > 30)) {
                        res.alertes.push({ niv: "attention", cell: it.cell, label: shortLabel(it.label), msg: "Consigne inhabituelle (" + n + " °C) : à confirmer." });
                    } else if (fid === "ecs" && /distribution/.test(low) && n > 0 && n < 50) {
                        res.alertes.push({ niv: "info", cell: it.cell, label: shortLabel(it.label), msg: "Distribution à " + n + " °C : à confronter à l'exigence ECS (≥ 50 °C en distribution)." });
                    }
                } else if (u === "w" && n > 0 && n < 5) {
                    res.alertes.push({ niv: "attention", cell: it.cell, label: shortLabel(it.label), msg: n + " W : valeur très faible, saisie en kW par erreur ?" });
                } else if (u === "kw" && n > 10000) {
                    res.alertes.push({ niv: "attention", cell: it.cell, label: shortLabel(it.label), msg: n + " kW : valeur très élevée, saisie en W par erreur ?" });
                } else if (/kwh\/an/.test(u) && n > 0 && n < 100) {
                    res.alertes.push({ niv: "info", cell: it.cell, label: shortLabel(it.label), msg: n + " kWh/an : très faible, saisie en MWh ?" });
                }
            }

            // constats défavorables à traiter par une action
            if (it.type === "oui_non" || it.type === "etat") {
                var val = vals[it.cell];
                var defav = false;
                if (it.type === "etat") defav = val === "Mauvais" || val === "Moyen";
                else if (NEGATIF_OUI.test(it.label)) defav = val === "Oui";
                else if (!NON_CONSTAT.test(it.label) &&
                    (/\?/.test(it.label) || /sont-|fait-|dispose|a-t-il|est-il|est-elle/.test(it.label))) defav = val === "Non";
                if (defav) res.constats.push({ cell: it.cell, label: shortLabel(it.label), valeur: val });
            }
        });

        if (lignesPresent) {
            res.total++;
            if (lignesRempli) res.done++;
            else manque("tableau", "Tableau de l'éclairage (nombre et puissance par type)", null);
        }

        // économie : gains supérieurs à la consommation
        fiche.items.forEach(function (it) {
            if (it.k === "calc" && it.eco && /^[A-Z]+\d+-/.test(it.formula || "")) {
                var r = evalCalc(fiche, vals, it);
                if (typeof r === "number" && r < 0) {
                    res.alertes.push({ niv: "erreur", cell: it.cell, label: "Économies",
                        msg: "Les gains saisis dépassent la consommation annuelle du poste." });
                }
            }
        });

        // constats défavorables sans aucune action
        if (res.constats.length && nbRetro + nbMde === 0) {
            res.alertes.push({ niv: "attention", cell: null, label: "Actions",
                msg: res.constats.length + " constat(s) défavorable(s) mais aucune action saisie." });
        }

        res.nbRetro = nbRetro;
        res.nbMde = nbMde;
        res.pct = res.total ? Math.round(100 * res.done / res.total) : 0;
        return res;
    }

    function analyzeAll(data) {
        var out = {};
        SCHEMA.fiches.forEach(function (fiche) { out[fiche.id] = analyze(data, fiche.id); });
        return out;
    }

    /* =========================
       PHOTOS
    ========================= */

    function bucketId(hotelIndex) { return "retro_" + hotelIndex; }

    function photoKey(id) { return "ph_" + id; }

    function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

    // Ordre de numérotation (Réf. 1..n) : fiches dans l'ordre des onglets, "photo générale" d'abord,
    // puis champs dans l'ordre de la fiche, puis ordre de prise de vue.
    function photoOrder(data) {
        var list = [];
        SCHEMA.fiches.forEach(function (fiche) {
            if (!isConcernee(data, fiche.id)) return;
            var fd = ficheData(data, fiche.id);
            var cells = ["_general"];
            fiche.items.forEach(function (it) {
                if (it.k === "field" || it.k === "libre" || it.k === "action") cells.push(it.cell);
                if (it.k === "ligne2") cells.push(it.cellA);
                if (it.k === "group" && it.presence) cells.push(it.presence);
            });
            cells.forEach(function (cell) {
                (fd.photos[cell] || []).forEach(function (id) {
                    if (data.photos[id]) list.push({ id: id, fiche: fiche.id, cell: cell });
                });
            });
        });
        list.forEach(function (p, i) { p.ref = i + 1; });
        return list;
    }

    function refsByPhoto(data) {
        var map = {};
        photoOrder(data).forEach(function (p) { map[p.id] = p.ref; });
        return map;
    }

    function addPhoto(hotelIndex, data, fid, cell, file) {
        var id = newId();
        return PhotoManager.resizeImage(file, PHOTO_WIDTH, PHOTO_QUALITY).then(function (blob) {
            return PhotoManager.resizeImage(blob, THUMB_WIDTH, 0.6).then(function (thumbBlob) {
                return new Promise(function (resolve) {
                    var reader = new FileReader();
                    reader.onload = function (e) { resolve(e.target.result); };
                    reader.readAsDataURL(thumbBlob);
                }).then(function (thumb) {
                    return PhotoManager.putArchivedPhoto(bucketId(hotelIndex), photoKey(id), blob).then(function () {
                        data.photos[id] = { fiche: fid, cell: cell, legende: "", thumb: thumb };
                        var fd = ficheData(data, fid);
                        (fd.photos[cell] = fd.photos[cell] || []).push(id);
                        save(hotelIndex, data);
                        return id;
                    });
                });
            });
        });
    }

    function removePhoto(hotelIndex, data, id) {
        var meta = data.photos[id];
        if (meta) {
            var fd = ficheData(data, meta.fiche);
            Object.keys(fd.photos).forEach(function (cell) {
                fd.photos[cell] = fd.photos[cell].filter(function (x) { return x !== id; });
            });
        }
        delete data.photos[id];
        save(hotelIndex, data);
        return PhotoManager.deleteArchivedPhoto(bucketId(hotelIndex), photoKey(id));
    }

    function getPhotoBlob(hotelIndex, id) {
        return PhotoManager.getArchivedPhoto(bucketId(hotelIndex), photoKey(id));
    }

    function fileSlug(text, max) {
        var s = String(text || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
        return s.slice(0, max || 40).replace(/-+$/g, "");
    }

    function photoFileName(p, fiche, labelOfCell) {
        var ref = String(p.ref);
        while (ref.length < 2) ref = "0" + ref;
        var parts = ["Ref" + ref, fileSlug(fiche.titre, 24)];
        var champ = p.cell === "_general" ? "general" : fileSlug(labelOfCell, 40);
        if (champ) parts.push(champ);
        return parts.join("_") + ".jpg";
    }

    function labelOfCell(fiche, cell) {
        if (cell === "_general") return "Vue générale";
        var it = fiche.byCell[cell];
        if (it && it.label) return shortLabel(it.label);
        var found = null;
        fiche.items.forEach(function (x) {
            if ((x.k === "libre" || x.k === "action") && x.cell === cell) found = x.label || (x.nature + " " + x.n);
            if (x.k === "group" && x.presence === cell) found = x.nom;
            if (x.k === "field" && x.cells && x.cells.indexOf(cell) !== -1) found = x.label;
        });
        return found ? shortLabel(found) : cell;
    }

    /* =========================
       EXPORT
    ========================= */

    function pad2(n) { return (n < 10 ? "0" : "") + n; }

    function frDate(iso) {
        var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
        return m ? m[3] + "/" + m[2] + "/" + m[1] : "";
    }

    function refsText(refs) { return "Réf. : " + refs.join(", "); }

    function buildExport(hotelIndex, data) {
        var ref = hotelRef(hotelIndex);
        var nom = ref ? ref.nom : "Hôtel";
        var now = new Date();
        var refs = refsByPhoto(data);
        var order = photoOrder(data);
        var writes = [];
        var fichesOut = [];
        var alertes = [];
        var analyses = analyzeAll(data);

        function write(feuille, cellule, valeur, extra) {
            var w = { feuille: feuille, cellule: cellule, valeur: valeur };
            if (extra) Object.keys(extra).forEach(function (k) { w[k] = extra[k]; });
            writes.push(w);
        }

        SCHEMA.fiches.forEach(function (fiche) {
            var concernee = isConcernee(data, fiche.id);
            var fd = ficheData(data, fiche.id);
            var vals = fd.vals;
            var an = analyses[fiche.id];
            var out = {
                id: fiche.id, feuille: fiche.feuille, titre: fiche.titre, concernee: concernee,
                avancement: { renseignes: an.done, attendus: an.total, pourcent: an.pct },
                actions: { retroCommissioning: [], mde: [] },
                economie: {}
            };
            fichesOut.push(out);
            if (!concernee) return;

            // première cellule de commentaire visible : reçoit les photos "générales"
            var firstCommentCell = null;
            for (var q = 0; q < fiche.items.length; q++) {
                var cand = fiche.items[q];
                if (cand.k === "field" && cand.comment && !itemHidden(fiche, cand, vals)) { firstCommentCell = cand.cell; break; }
            }

            // commentaires : texte saisi + références photo
            function commentFor(cell) {
                var txt = (fd.coms[cell] || "").trim();
                var ids = (fd.photos[cell] || []).filter(function (id) { return refs[id]; });
                if (cell === firstCommentCell) {
                    ids = ids.concat((fd.photos._general || []).filter(function (id) { return refs[id]; }));
                }
                if (ids.length) {
                    var rr = ids.map(function (id) { return refs[id]; }).sort(function (a, b) { return a - b; });
                    txt = (txt ? txt + " — " : "") + refsText(rr);
                }
                return txt;
            }

            var section = "";
            fiche.items.forEach(function (it) {
                if (it.k === "section") section = it.nom;

                if (it.k === "group" && it.presence) {
                    if (isFilled(vals[it.presence]) && !groupHidden(fiche, it, vals)) {
                        write(fiche.feuille, it.presence, vals[it.presence], { libelle: it.nom + " : présent ?" });
                    }
                    return;
                }
                if (it.k === "ligne2") {
                    if (itemHidden(fiche, it, vals)) return;
                    if (isFilled(vals[it.cellA])) write(fiche.feuille, it.cellA, Number(vals[it.cellA]), { libelle: it.label + " — nombre" });
                    if (isFilled(vals[it.cellB])) {
                        write(fiche.feuille, it.cellB, Number((Number(vals[it.cellB]) / 1000).toFixed(6)),
                            { libelle: it.label + " — puissance unitaire (kW)", saisieOrigine: Number(vals[it.cellB]) + " W" });
                    }
                    return;
                }
                if (it.k === "libre") {
                    var lt = (vals[it.cell] || "").toString().trim();
                    if (lt) write(fiche.feuille, it.cell, lt, { libelle: it.label });
                    return;
                }
                if (it.k === "action") {
                    var at = (vals[it.cell] || "").toString().trim();
                    if (at) {
                        var line = it.n + " - " + at;
                        write(fiche.feuille, it.cell, line, { libelle: (it.nature === "retro" ? "Action de rétro-commissioning " : "Action MDE ") + it.n });
                        (it.nature === "retro" ? out.actions.retroCommissioning : out.actions.mde).push({ n: it.n, texte: at, cellule: it.cell });
                    }
                    return;
                }
                if (it.k === "eco") {
                    if (isFilled(vals[it.cell])) {
                        write(fiche.feuille, it.cell, Number(vals[it.cell]), { libelle: it.label });
                        out.economie[it.nature === "retro" ? "gainRetroCommissioningKwh" : "gainMdeKwh"] = Number(vals[it.cell]);
                    }
                    return;
                }
                if (it.k === "calc") {
                    if (it.ecrire) {
                        var cv = evalCalc(fiche, vals, it);
                        if (typeof cv === "number") write(fiche.feuille, it.cell, Math.round(cv * 100) / 100,
                            { libelle: it.label, calculePar: "ViZion", note: it.noteModele });
                    }
                    return;
                }
                if (it.k !== "field") return;
                if (itemHidden(fiche, it, vals)) return;

                var meta = { libelle: shortLabel(it.label), section: section };
                if (it.noteModele) meta.note = it.noteModele;
                if (it.ecraseFormule) meta.ecraseFormule = true;   // la cellule du modèle contient une formule à remplacer
                if (it.cells) {
                    it.cells.forEach(function (c) {
                        if (isFilled(vals[c])) write(fiche.feuille, c, vals[c], meta);
                    });
                } else if (isFilled(vals[it.cell])) {
                    var value = vals[it.cell];
                    if (it.type === "nombre") value = Number(value);
                    write(fiche.feuille, it.cell, value, meta);
                }
                if (it.comment) {
                    var ct = commentFor(it.cell);
                    if (ct) write(fiche.feuille, it.comment, ct, { libelle: "Commentaire — " + shortLabel(it.label) });
                }
            });

            an.alertes.forEach(function (a) {
                alertes.push({ fiche: fiche.titre, niveau: a.niv, champ: a.label || "", message: a.msg, cellule: a.cell || null });
            });
            an.precisions.forEach(function (a) {
                alertes.push({ fiche: fiche.titre, niveau: "precision", champ: a.label, message: a.msg, cellule: a.cell });
            });
        });

        /* ---- Synthèse ---- */
        var syn = SCHEMA.synthese;
        var cols = syn.colonnes;
        var texteCols = ["date", "acteur", "description", "derive", "cause", "action", "impactInstallation", "acteurAction", "dateResolution", "impactEconomie"];
        var dateCols = { date: true, dateResolution: true };
        var synthesePoints = [];
        syn.points.forEach(function (pt) {
            var saisie = data.synthese.points[pt.ligne] || {};
            var lignesEcrites = 0;
            texteCols.forEach(function (key) {
                var v = (saisie[key] || "").toString().trim();
                if (!v) return;
                var shown = dateCols[key] ? frDate(v) || v : v;
                write(syn.feuille, cols[key] + pt.ligne, shown, { libelle: pt.lot + " — " + pt.point, colonne: key });
                lignesEcrites++;
            });
            synthesePoints.push({ ligne: pt.ligne, lot: pt.lot, point: pt.point, verifie: !!data.synthese.vus[pt.ligne], renseigne: lignesEcrites > 0 });
        });

        // actions recensées par l'audit → lignes supplémentaires de la synthèse
        var actions = allActions(data);
        var libres = syn.lignesLibres.slice();
        var lastRow = syn.points.length ? syn.points[syn.points.length - 1].ligne : 8;
        var maxExisting = libres.length ? Math.max(libres[libres.length - 1], lastRow) : lastRow;
        var nextRow = libres.length ? libres[0] : lastRow + 1;
        // les lignes libres du modèle sont déjà numérotées (27..32) : on continue après la dernière
        var numero = syn.points.reduce(function (m, p) { return Math.max(m, Number(p.numero) || 0); }, 0) + libres.length;
        var lignesActions = [];
        var firstFree = libres.length;
        actions.forEach(function (a, i) {
            var row = i < firstFree ? libres[i] : maxExisting + (i - firstFree) + 1;
            var nouvelle = row > maxExisting;
            var point = a.nature === "retro" ? "Action de rétro-commissioning" : "Action MDE";
            if (nouvelle) {
                numero++;
                write(syn.feuille, "A" + row, numero, { colonne: "numero", nouvelleLigne: true });
            }
            write(syn.feuille, "C" + row, a.titre, { colonne: "lot" });
            write(syn.feuille, "D" + row, point, { colonne: "point" });
            write(syn.feuille, cols.action + row, a.texte, { colonne: "action", source: a.feuille + "!" + a.cell });
            if (data.meta.dateVisite) write(syn.feuille, cols.date + row, frDate(data.meta.dateVisite), { colonne: "date" });
            lignesActions.push({ ligne: row, nouvelleLigne: nouvelle, lot: a.titre, point: point, action: a.texte, source: a.feuille + "!" + a.cell });
        });
        var titreSynthese = "TABLEAU DE SYNTHESE DES VERIFICATIONS RETRO- COMMISSIONNEMENT\n\n" + nom.toUpperCase();
        write(syn.feuille, syn.cellules.hotel, titreSynthese, { libelle: "Titre + nom de l'hôtel" });
        if (data.meta.agent) write(syn.feuille, syn.cellules.agent, data.meta.agent, { libelle: "Agent de rétro-commissionnement" });
        write(syn.feuille, syn.cellules.date, frDate(now.toISOString()), { libelle: "Date de mise à jour" });

        /* ---- Rapport (page de garde + fiches retenues) ---- */
        var rap = SCHEMA.rapport;
        write(rap.feuille, rap.hotel, "Hôtel" + NBSP + ": " + nom, { libelle: "Hôtel" });
        if (data.meta.dateVisite) write(rap.feuille, rap.dateVisite, "Date de la visite" + NBSP + ": " + frDate(data.meta.dateVisite), { libelle: "Date de la visite" });
        if (data.meta.agent) write(rap.feuille, rap.inspecteur, "Inspecteur(trice)" + NBSP + ": " + data.meta.agent, { libelle: "Inspecteur(trice)" });
        SCHEMA.fiches.forEach(function (fiche) {
            write(rap.feuille, fiche.caseRapport, isConcernee(data, fiche.id) ? rap.coche : rap.decoche,
                { libelle: "Fiche « " + fiche.titre + " » retenue dans le rapport" });
        });

        /* ---- Photos ---- */
        var photosOut = order.map(function (p) {
            var fiche = fichesById[p.fiche];
            var slot = SCHEMA.photos.emplacements[p.ref - 1] || null;
            return {
                ref: p.ref,
                fichier: "photos/" + photoFileName(p, fiche, labelOfCell(fiche, p.cell)),
                fiche: fiche.titre,
                feuille: fiche.feuille,
                champ: labelOfCell(fiche, p.cell),
                cellule: p.cell === "_general" ? null : p.cell,
                legende: (data.photos[p.id] && data.photos[p.id].legende) || "",
                emplacement: slot ? { feuille: SCHEMA.photos.feuille, etiquette: slot.etiquette, image: slot.image } : null,
                horsModele: p.ref > MAX_PHOTOS
            };
        });
        if (order.length > MAX_PHOTOS) {
            alertes.push({ fiche: "Photos", niveau: "attention", champ: "", cellule: null,
                message: (order.length - MAX_PHOTOS) + " photo(s) au-delà de la Réf. " + MAX_PHOTOS + " : le modèle n'a que " + MAX_PHOTOS + " emplacements." });
        }

        var json = {
            meta: {
                format: "vizion-retrocommissioning",
                formatVersion: 1,
                modele: SCHEMA.modele,
                application: "ViZion",
                exportDate: now.toISOString(),
                exportDateFormatted: pad2(now.getDate()) + "/" + pad2(now.getMonth() + 1) + "/" + now.getFullYear(),
                hotel: {
                    index: Number(hotelIndex),
                    id: slug(nom) || null,
                    nomReferentiel: ref ? ref.nom : null,
                    nom: nom,
                    commune: ref ? ref.commune : null
                },
                agent: data.meta.agent || "",
                dateVisite: data.meta.dateVisite || ""
            },
            fiches: fichesOut,
            synthese: {
                feuille: syn.feuille,
                pointsDeVerification: synthesePoints,
                actionsRecensees: lignesActions
            },
            photos: { feuille: SCHEMA.photos.feuille, max: MAX_PHOTOS, liste: photosOut },
            alertes: alertes,
            ecritures: writes
        };

        var photoJobs = order.map(function (p, i) {
            return { id: p.id, path: photosOut[i].fichier };
        });

        return { json: json, photoJobs: photoJobs };
    }

    /* =========================
       API
    ========================= */

    return {
        schema: SCHEMA,
        MAX_PHOTOS: MAX_PHOTOS,
        ficheDef: ficheDef,
        load: load,
        save: save,
        getCurrentHotel: getCurrentHotel,
        setCurrentHotel: setCurrentHotel,
        hotelsWithData: hotelsWithData,
        hotelName: hotelName,
        hotelRef: hotelRef,
        ficheData: ficheData,
        itemHidden: itemHidden,
        groupHidden: groupHidden,
        calcValue: calcValue,
        ligneKw: ligneKw,
        formatNumber: formatNumber,
        isConcernee: isConcernee,
        hasAnyValue: hasAnyValue,
        actionsOf: actionsOf,
        allActions: allActions,
        analyze: analyze,
        analyzeAll: analyzeAll,
        photoOrder: photoOrder,
        refsByPhoto: refsByPhoto,
        addPhoto: addPhoto,
        removePhoto: removePhoto,
        getPhotoBlob: getPhotoBlob,
        labelOfCell: labelOfCell,
        shortLabel: shortLabel,
        buildExport: buildExport,
        frDate: frDate,
        isFilled: isFilled
    };

})();
