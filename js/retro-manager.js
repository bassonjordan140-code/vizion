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
    var OV = window.RETRO_OVERLAY || {};
    var MAX_INSTANCES = 8;

    // Plaque signalétique d'une pompe de filtration : hypothèses du calcul (affichées à l'utilisateur)
    var COS_PHI = 0.85;          // moteur monophasé de pompe de piscine
    var ETA_MOTEUR = 0.75;       // rendement moteur : passer de la puissance utile à la puissance absorbée
    var Q_PAR_W = 0.0175;        // m3/h par W absorbé (HMT ≈ 8 m, rendement global ≈ 38 %) : ordre de grandeur quand la plaque n'indique pas le débit
    var NBSP = " ";

    /* =========================
       INDEX DU SCHÉMA
    ========================= */

    /* ----- réglages de l'application (js/retro-overlay.js), appliqués une seule fois ----- */

    function rowOf(id) {
        var m = /(\d+)(#\d+)?$/.exec(id || "");
        return m ? Number(m[1]) : 0;
    }

    function isContent(it) {
        return it.k === "field" || it.k === "calc" || it.k === "ligne2" || it.k === "libre" || it.k === "action" || it.k === "pompe";
    }

    // retire les groupes, sous-titres et sections qui n'ont plus rien dedans
    function pruneEmpty(items) {
        var used = {};
        items.forEach(function (it) { if (it.groupe) used[it.groupe] = true; if (it.groupe2) used[it.groupe2] = true; });
        var out = items.filter(function (it) { return it.k !== "group" || used[it.id]; });
        var keep = out.map(function () { return true; });
        for (var i = 0; i < out.length; i++) {
            if (out[i].k !== "sub" && out[i].k !== "section") continue;
            var j = i + 1, has = false;
            while (j < out.length && out[j].k !== "section" && !(out[i].k === "sub" && out[j].k === "sub")) {
                if (isContent(out[j])) has = true;
                j++;
            }
            if (!has) keep[i] = false;
        }
        return out.filter(function (it, idx) { return keep[idx]; });
    }

    function applyOverlay() {
        SCHEMA.fiches.forEach(function (fiche) {
            fiche.wiffor = [];
            fiche.economie = [];

            // 1. consommations annuelles (Wiffor) et économies (artefact Bungalow 2) : hors application
            var items = [];
            fiche.items.forEach(function (it) {
                if (it.k === "eco" || (it.k === "calc" && it.eco)) {
                    fiche.economie.push({ cell: it.cell, label: it.label, nature: it.nature || null, calcule: it.k === "calc" });
                    return;
                }
                if (it.k === "field" && OV.wiffor && OV.wiffor.test(it.label || "")) {
                    fiche.wiffor.push({ cell: it.cell, label: (it.label || "").replace(/\s*:\s*$/, ""), unite: it.unite || "" });
                    return;
                }
                items.push(it);
            });
            fiche.items = pruneEmpty(items);

            var byCell = {};
            fiche.items.forEach(function (it) { if (it.cell) byCell[it.cell] = it; });

            // 2. questions qui dépendent d'une réponse « Oui »
            (OV.deps || []).forEach(function (d) {
                if (d[0] !== fiche.id) return;
                var it = byCell[d[1]];
                if (it) it.showIf = { cell: d[2], eq: d[3] };
            });
            (OV.depsOu || []).forEach(function (d) {
                if (d[0] !== fiche.id) return;
                var it = byCell[d[1]];
                if (it) it.showIfAny = d[2].map(function (c) { return { cell: c[0], eq: c[1] }; });
            });

            // 3. listes déroulantes, puissances estimées, codes d'action
            fiche.items.forEach(function (it) {
                var opts = OV.listes && OV.listes[it.id];
                if (opts) { it.type = "liste"; it.options = opts.slice(); }
                if (it.k === "ligne2" && OV.eclairage && OV.eclairage[it.cellB]) {
                    it.defautW = OV.eclairage[it.cellB].defaut;
                    it.choixW = OV.eclairage[it.cellB].choix;
                }
                if (it.k === "field" && OV.codesConstat && OV.codesConstat[it.id]) it.codeAction = OV.codesConstat[it.id];
            });
            fiche.catalogue = (OV.actions && OV.actions[fiche.id]) || {};

            // 4. plaques signalétiques : une fiche avant chaque « pompe n bien dimensionnée ? »
            var plaques = OV.pompes && OV.pompes[fiche.id];
            if (plaques) {
                plaques.forEach(function (p) {
                    var pos = -1;
                    fiche.items.forEach(function (it, i) { if (it.k === "field" && it.cell === p[1]) pos = i; });
                    if (pos < 0) return;
                    var ok = fiche.items[pos];
                    fiche.items.splice(pos, 0, {
                        k: "pompe", id: p[0], cell: "x:" + p[1], label: "Plaque signalétique — pompe " + p[2], pump: p[2],
                        volCell: p[3], puisCell: p[4], okCell: p[1],
                        groupe: ok.groupe, groupe2: ok.groupe2, section: ok.section,
                        showIf: p[5] ? { cell: p[5], eq: "Oui" } : undefined
                    });
                });
            }

            // 5. piscines / jacuzzis en nombre variable : chaque élément reçoit son numéro de bloc
            var multi = OV.multi && OV.multi[fiche.id];
            if (multi) {
                fiche.multi = multi;
                fiche.items.forEach(function (it) {
                    if (it.k === "section" || it.k === "sub") return;
                    var r = rowOf(it.id);
                    multi.blocs.forEach(function (b) {
                        b.rows.forEach(function (rg) { if (r >= rg[0] && r <= rg[1]) it.inst = b.inst; });
                    });
                    if (it.k === "group" && it.inst && it.presence) { it.presenceCell = it.presence; it.presence = null; }
                });
            }
        });
    }

    applyOverlay();

    var fichesById = {};

    function indexFiche(fiche) {
        fiche.byCell = {};
        fiche.groups = {};
        fiche.ligneByCalc = {};
        fiche.items.forEach(function (it) {
            if (it.k === "group") fiche.groups[it.id] = it;
            if (it.k === "field" || it.k === "calc" || it.k === "eco" || it.k === "pompe") fiche.byCell[it.cell] = it;
            if (it.k === "ligne2") {
                fiche.byCell[it.cellA] = it;
                fiche.ligneByCalc[it.calc] = it;
            }
        });
    }

    SCHEMA.fiches.forEach(function (fiche) {
        fichesById[fiche.id] = fiche;
        indexFiche(fiche);
    });

    /* ----- instances supplémentaires (piscine 3, 4… ; jacuzzi 3, 4…) : copies du bloc 2 ----- */

    function suffixed(v, k) { return typeof v === "string" && v ? v + "#" + k : v; }

    function cloneItem(src, k, fid) {
        var o = JSON.parse(JSON.stringify(src));
        o.inst = k;
        o.id = src.id + "#" + k;
        if (src.k === "field" || src.k === "calc" || src.k === "pompe") {
            o.ext = { bloc: fid, instance: k, celluleModele: src.cell, commentaireModele: src.comment || null };
        }
        ["cell", "comment", "volCell", "puisCell", "okCell", "cellA", "cellB", "calc"].forEach(function (p) {
            if (o[p]) o[p] = suffixed(o[p], k);
        });
        if (o.cells) o.cells = o.cells.map(function (c) { return suffixed(c, k); });
        ["groupe", "groupe2", "suit"].forEach(function (p) { if (o[p]) o[p] = suffixed(o[p], k); });
        if (o.showIf) o.showIf.cell = suffixed(o.showIf.cell, k);
        if (o.showIfAny) o.showIfAny.forEach(function (c) { c.cell = suffixed(c.cell, k); });
        if (o.k === "group") {
            o.nom = o.nom.replace(/\d+\s*$/, String(k));
            o.presenceCell = null;
        }
        if (o.formula) {
            o.formula = o.formula.replace(/("[^"]*")|(\b[A-Z]{1,2}\d+\b)/g, function (m, str, ref) { return str ? str : ref + "#" + k; });
        }
        return o;
    }

    var expandedCache = {};

    function expand(base, n) {
        var key = base.id + "#" + n;
        if (expandedCache[key]) return expandedCache[key];
        var cfg = base.multi;
        var ranges = cfg.blocs[cfg.copieDe - 1].rows;
        var last = ranges.map(function () { return -1; });
        function inRange(it, rg) { var r = rowOf(it.id); return it.inst === cfg.copieDe && r >= rg[0] && r <= rg[1]; }
        base.items.forEach(function (it, idx) { ranges.forEach(function (rg, j) { if (inRange(it, rg)) last[j] = idx; }); });
        var items = [];
        base.items.forEach(function (it, idx) {
            items.push(it);
            ranges.forEach(function (rg, j) {
                if (last[j] !== idx) return;
                for (var k = cfg.copieDe + 1; k <= n; k++) {
                    base.items.forEach(function (c) { if (inRange(c, rg)) items.push(cloneItem(c, k, base.id)); });
                }
            });
        });
        var f = {};
        Object.keys(base).forEach(function (p) { f[p] = base[p]; });
        f.items = items;
        f.nbInstances = n;
        indexFiche(f);
        expandedCache[key] = f;
        return f;
    }

    function instCount(fiche, vals) {
        var m = fiche.multi;
        if (!m) return 1;
        var n = Math.floor(Number(vals["x:n"]));
        if (n >= 1) return Math.min(n, MAX_INSTANCES);
        return vals[m.presence2] === "Oui" ? 2 : 1;   // données saisies avant l'ajout du « nombre de piscines »
    }

    // La fiche telle qu'elle s'affiche pour cet hôtel (avec ses piscines / jacuzzis supplémentaires)
    function getFiche(data, fid) {
        var base = fichesById[fid];
        if (!base || !base.multi || !data) return base;
        var n = instCount(base, ficheData(data, fid).vals);
        return n > base.multi.copieDe ? expand(base, n) : base;
    }

    function ficheDef(fid, data) { return data ? getFiche(data, fid) : fichesById[fid]; }

    function getInstances(data, fid) {
        var base = fichesById[fid];
        return base && base.multi ? instCount(base, ficheData(data, fid).vals) : 1;
    }

    function setInstances(data, fid, n) {
        var base = fichesById[fid];
        if (!base || !base.multi) return 1;
        n = Math.max(1, Math.min(MAX_INSTANCES, Math.floor(n) || 1));
        ficheData(data, fid).vals["x:n"] = n;
        return n;
    }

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
        if (g.inst && g.inst > instCount(fiche, vals)) return true;
        if (g.suit) {
            var master = fiche.groups[g.suit];
            if (master && master.presence && vals[master.presence] === "Non") return true;
        }
        if (g.siNombre && !(Number(vals[g.siNombre]) > 0)) return true;
        return false;
    }

    // Une condition « cellule = valeur » est remplie si la réponse est celle-là ET que la question
    // parente est elle-même visible (une question masquée masque toutes celles qui en dépendent).
    function condOk(fiche, cond, vals, self) {
        if (vals[cond.cell] !== cond.eq) return false;
        var parent = fiche.byCell[cond.cell];
        return !(parent && parent !== self && itemHidden(fiche, parent, vals));
    }

    function itemHidden(fiche, it, vals) {
        if (it.inst && it.inst > instCount(fiche, vals)) return true;
        if (it.showIf && !condOk(fiche, it.showIf, vals, it)) return true;
        if (it.showIfAny && !it.showIfAny.some(function (c) { return condOk(fiche, c, vals, it); })) return true;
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
        var js = formula.replace(/("[^"]*")|([A-Z]{1,2}\d+:[A-Z]{1,2}\d+)|(\b[A-Z]{1,2}\d+(?:#\d+)?(?![\w#]))|(&)/g,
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
        if (ligne) return lignePuissanceW(vals, ligne).total / 1000;   // saisi en W, le modèle attend des kW
        var it = fiche.byCell[ref];
        if (it && it.k === "calc" && it.formula) {
            var r = evalCalc(fiche, vals, it, stack);
            return typeof r === "number" ? r : 0;
        }
        if (it && it.k === "ligne2") return Number(vals[ref]) || 0;
        // cellule E des lignes d'éclairage : valeur saisie en W → kW
        var lig = null;
        fiche.items.forEach(function (x) { if (x.k === "ligne2" && x.cellB === ref) lig = x; });
        if (lig) return lignePuissanceW(vals, lig).unitaire / 1000;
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
        var fiche = getFiche(data, fid);
        return evalCalc(fiche, ficheData(data, fid).vals, item);
    }

    // Ligne d'éclairage : nombre × puissance unitaire. Sans puissance saisie, on prend la puissance type
    // de l'audit (LED 9 W, fluocompacte 18 W, tube fluo 36 W, halogène 50 W, SHP 150 W).
    function lignePuissanceW(vals, ligne) {
        var nb = Number(vals[ligne.cellA]) || 0;
        var saisie = vals[ligne.cellB];
        var saisi = saisie !== undefined && saisie !== null && saisie !== "" && !isNaN(Number(saisie));
        var unitaire = saisi ? Number(saisie) : (nb > 0 && ligne.defautW ? ligne.defautW : 0);
        return { nombre: nb, unitaire: unitaire, estimee: !saisi && unitaire > 0, total: nb * unitaire };
    }

    function ligneKw(data, fid, ligne) {
        var vals = ficheData(data, fid).vals;
        return lignePuissanceW(vals, ligne).total / 1000;
    }

    function ligneInfo(data, fid, ligne) {
        return lignePuissanceW(ficheData(data, fid).vals, ligne);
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
        var fiche = getFiche(data, fid);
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

    /* =========================
       PLAQUES SIGNALÉTIQUES DES POMPES DE FILTRATION
       Saisies (clés « x:E42.p » etc. dans les valeurs de la fiche) :
         .p puissance de la plaque (W) · .pt « utile » (sortie moteur) ou « absorbee » · .u tension (V)
         .i intensité (A) · .ph « mono » ou « tri » · .q débit nominal (m3/h) si la plaque l'indique
         .m marque · .mod modèle
       Calcul :
         puissance absorbée = P absorbée de la plaque, sinon U × I × cos φ (0,85 ; × √3 en triphasé),
                              sinon puissance utile ÷ 0,75
         débit = débit de la plaque ; sans lui, débit de catalogue du modèle ; sans lui, ordre de grandeur 1,75 m3/h par 100 W absorbés
         dimensionnement (règle du modèle Excel) : débit entre 1/4 et 1/2 du volume du bassin (m3/h)
    ========================= */

    function num(v) {
        var n = typeof v === "number" ? v : parseFloat(String(v === undefined || v === null ? "" : v).replace(",", "."));
        return isNaN(n) ? 0 : n;
    }

    // Compare marque et modèle sans tenir compte des accents, espaces, majuscules, ni de « 1.5 » / « 1,5 »
    function pompeKey(s) {
        return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/,/g, ".").replace(/[^a-z0-9.]/g, "");
    }

    function pompeCatalogue(marque, modele) {
        var m = pompeKey(marque), mod = pompeKey(modele);
        if (!m || !mod) return null;
        return (OV.pompesCatalogue || []).filter(function (c) {
            return pompeKey(c.marque) === m && pompeKey(c.modele) === mod;
        })[0] || null;
    }

    function pompeCalc(fiche, vals, it) {
        var k = it.cell;
        var p = num(vals[k + ".p"]), u = num(vals[k + ".u"]), i = num(vals[k + ".i"]), q = num(vals[k + ".q"]);
        var tri = vals[k + ".ph"] === "tri";
        var absorbee = vals[k + ".pt"] === "absorbee";
        var cat = pompeCatalogue(vals[k + ".m"], vals[k + ".mod"]);
        var res = { saisi: !!(p || (u && i) || q || isFilled(vals[k + ".m"]) || isFilled(vals[k + ".mod"])), releve: !!(p || (u && i) || q), pAbs: 0, methode: "", q: 0, qSource: "", vol: 0, min: 0, max: 0, verdict: null, certain: false, alertes: [], ecartPuissance: false };
        if (!res.saisi) return res;

        if (p && absorbee) { res.pAbs = p; res.methode = "puissance absorbée lue sur la plaque"; }
        else if (u && i) { res.pAbs = u * i * COS_PHI * (tri ? Math.sqrt(3) : 1); res.methode = "U × I × cos φ (" + String(COS_PHI).replace(".", ",") + ")" + (tri ? " × √3" : ""); }
        else if (p) { res.pAbs = p / ETA_MOTEUR; res.methode = "puissance utile ÷ rendement moteur (" + String(ETA_MOTEUR).replace(".", ",") + ")"; }
        res.pAbs = Math.round(res.pAbs);

        if (q > 0) { res.q = q; res.qSource = "plaque"; }
        else if (cat) { res.q = cat.q; res.qSource = "catalogue"; }
        else if (res.pAbs > 0) { res.q = Math.round(res.pAbs * Q_PAR_W * 10) / 10; res.qSource = "estimation"; }
        res.certain = res.qSource === "plaque";

        res.vol = it.volCell ? cellNumber(fiche, vals, it.volCell) : 0;
        if (res.vol > 0 && res.q > 0) {
            res.min = Math.round(res.vol / 4 * 10) / 10;
            res.max = Math.round(res.vol / 2 * 10) / 10;
            res.verdict = res.q < res.min ? "sous" : (res.q > res.max ? "sur" : "ok");
            if (res.verdict !== "ok") {
                var f1 = function (x) { return String(x).replace(".", ","); };
                res.alertes.push({
                    niv: res.certain ? "attention" : "info",
                    msg: (res.certain ? "Débit de la plaque " : (res.qSource === "catalogue" ? "Débit de catalogue (indicatif) " : "Débit estimé (indicatif) ")) + f1(res.q) + " m³/h : " +
                        (res.verdict === "sous" ? "sous-dimensionnée" : "surdimensionnée") +
                        " (le modèle attend entre " + f1(res.min) + " et " + f1(res.max) + " m³/h, soit 1/4 à 1/2 du volume de " + f1(res.vol) + " m³)."
                });
            }
        }
        return res;
    }

    function pompesDe(fiche, vals, puisCell) {
        return fiche.items.filter(function (x) { return x.k === "pompe" && x.puisCell === puisCell && !itemHidden(fiche, x, vals); });
    }

    // Écrit dans la fiche ce que les plaques permettent de déduire : puissance de la pompe (somme des pompes)
    // et « pompe 1 bien dimensionnée ? » quand la plaque donne le débit. Une réponse saisie à la main n'est jamais remplacée.
    function autoFill(data, fid) {
        var fiche = getFiche(data, fid);
        var fd = ficheData(data, fid);
        var vals = fd.vals;
        fd.auto = fd.auto || {};
        var changed = [];
        function put(cell, v) {
            var cur = vals[cell];
            if (isFilled(cur) && !fd.auto[cell]) return;
            fd.auto[cell] = true;
            if (cur !== v) { vals[cell] = v; changed.push(cell); }
        }
        var totals = {};
        fiche.items.forEach(function (it) {
            if (it.k !== "pompe" || itemHidden(fiche, it, vals)) return;
            var c = pompeCalc(fiche, vals, it);
            if (!c.saisi || !c.pAbs) return;
            totals[it.puisCell] = (totals[it.puisCell] || 0) + c.pAbs;
            if (it.pump === 1 && c.certain && c.verdict) put(it.okCell, c.verdict === "ok" ? "Oui" : "Non");
        });
        Object.keys(totals).forEach(function (cell) { put(cell, totals[cell]); });
        return changed;
    }

    // Plaques déjà lues sur les photos de l'audit : écrites une seule fois à la première ouverture du RC de l'hôtel.
    function seedKnown(hotelIndex, data) {
        data.seeded = data.seeded || {};
        if (data.seeded.plaques) return false;
        data.seeded.plaques = true;
        var ref = hotelRef(hotelIndex);
        var known = OV.plaquesConnues && ref && OV.plaquesConnues[ref.nom];
        if (!known) return false;
        var any = false;
        Object.keys(known).forEach(function (fid) {
            if (fid === "source" || !fichesById[fid]) return;
            var k = known[fid];
            var fd = ficheData(data, fid);
            fd.auto = fd.auto || {};
            (k.pompes || []).forEach(function (p) {
                if (isFilled(fd.vals[p.cell + ".p"]) || isFilled(fd.vals[p.cell + ".i"])) return;
                ["m", "mod", "p", "pt", "u", "i", "ph"].forEach(function (s) {
                    if (p[s] !== undefined && !isFilled(fd.vals[p.cell + "." + s])) fd.vals[p.cell + "." + s] = p[s];
                });
                fd.vals[p.cell + ".src"] = known.source;
                any = true;
            });
            Object.keys(k.chauffage || {}).forEach(function (c) {
                if (isFilled(fd.vals[c])) return;
                fd.vals[c] = k.chauffage[c];
                fd.auto[c] = true;
                any = true;
            });
            autoFill(data, fid);
        });
        return any;
    }

    // La question est-elle renseignée ? (même règle que dans analyze)
    function itemFilled(fd, it) {
        if (it.k === "ligne2") return isFilled(fd.vals[it.cellA]) || isFilled(fd.vals[it.cellB]);
        if (it.k === "pompe") return !!(num(fd.vals[it.cell + ".p"]) || (num(fd.vals[it.cell + ".u"]) && num(fd.vals[it.cell + ".i"])) || num(fd.vals[it.cell + ".q"]));
        if (it.cells) return it.cells.some(function (c) { return isFilled(fd.vals[c]); });
        return isFilled(fd.vals[it.cell]);
    }

    function analyze(data, fid) {
        var fiche = getFiche(data, fid);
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
            if (it.k === "pompe") {
                if (itemHidden(fiche, it, vals)) return;
                var pc = pompeCalc(fiche, vals, it);
                res.total++;
                if (pc.releve) res.done++;
                else manque(it.cell, "Plaque de la pompe " + it.pump + " (photo, marque, modèle, puissance, tension, intensité)", it.groupe);
                pc.alertes.forEach(function (a) { res.alertes.push({ niv: a.niv, cell: it.cell, label: "Pompe " + it.pump + (fiche.multi && it.inst ? " (" + fiche.multi.libelle + " " + it.inst + ")" : ""), msg: a.msg }); });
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
                if (defav) res.constats.push({ cell: it.cell, label: shortLabel(it.label), valeur: val, code: it.codeAction || null });
            }
        });

        if (lignesPresent) {
            res.total++;
            if (lignesRempli) res.done++;
            else manque("tableau", "Tableau de l'éclairage (nombre et puissance par type)", null);
        }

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
        SCHEMA.fiches.forEach(function (base) {
            if (!isConcernee(data, base.id)) return;
            var fiche = getFiche(data, base.id);
            var fd = ficheData(data, fiche.id);
            var cells = ["_general"];
            fiche.items.forEach(function (it) {
                if (it.k === "field" || it.k === "libre" || it.k === "action" || it.k === "pompe") cells.push(it.cell);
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
        var prefix = "";
        if (it && fiche.multi && it.inst) prefix = fiche.multi.libelle.charAt(0).toUpperCase() + fiche.multi.libelle.slice(1) + " " + it.inst + " - ";
        if (it && it.label) return prefix + shortLabel(it.label);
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
        var extensions = [];      // cellules des piscines / jacuzzis n°3 et suivants (absentes du modèle Excel)
        var plaquesOut = [];
        var fichesOut = [];
        var alertes = [];
        var analyses = analyzeAll(data);

        function write(feuille, cellule, valeur, extra) {
            var w = { feuille: feuille, cellule: cellule, valeur: valeur };
            if (extra) Object.keys(extra).forEach(function (k) { w[k] = extra[k]; });
            writes.push(w);
        }

        SCHEMA.fiches.forEach(function (baseFiche) {
            var fiche = getFiche(data, baseFiche.id);
            var concernee = isConcernee(data, fiche.id);
            var fd = ficheData(data, fiche.id);
            var vals = fd.vals;
            var an = analyses[fiche.id];
            var nbInst = fiche.multi ? instCount(fiche, vals) : null;
            var out = {
                id: fiche.id, feuille: fiche.feuille, titre: fiche.titre, concernee: concernee,
                avancement: { renseignes: an.done, attendus: an.total, pourcent: an.pct },
                actions: { retroCommissioning: [], mde: [] }
            };
            if (nbInst) out.nombreDe = { element: fiche.multi.libelle, nombre: nbInst, dansLeModele: fiche.multi.copieDe };
            fichesOut.push(out);
            if (!concernee) return;

            // à remplir ailleurs : consommations annuelles (Wiffor), gains et réduction (artefact Bungalow 2)
            out.aRemplirParWiffor = baseFiche.wiffor.map(function (w) { return { cellule: w.cell, libelle: w.label, unite: w.unite }; });
            out.aRemplirParArtefact = baseFiche.economie.map(function (e) { return { cellule: e.cell, libelle: e.label, nature: e.nature, formule: !!e.calcule }; });

            // cellule du modèle d'une cellule copiée (E20#3 → E20)
            function modelCell(c) { return String(c).replace(/#\d+$/, ""); }
            // écrit dans le modèle, ou, pour une piscine / un jacuzzi n°3 et suivants, dans les extensions
            function put(it, cell, valeur, extra) {
                if (it.ext) {
                    var e = { feuille: fiche.feuille, bloc: it.ext.bloc, instance: it.ext.instance, copieDe: fiche.multi.copieDe,
                              celluleModele: modelCell(cell), valeur: valeur };
                    if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; });
                    extensions.push(e);
                } else {
                    write(fiche.feuille, cell, valeur, extra);
                }
            }

            // plaques signalétiques : puissance de pompe commentée + photos de plaque rattachées à ce commentaire
            var plaqueParPuissance = {};
            fiche.items.forEach(function (it) {
                if (it.k === "pompe" && !itemHidden(fiche, it, vals)) (plaqueParPuissance[it.puisCell] = plaqueParPuissance[it.puisCell] || []).push(it);
            });
            function plaqueTexte(it, pc) {
                var f = function (x) { return String(x).replace(".", ","); };
                var parts = [];
                var nom = [vals[it.cell + ".m"], vals[it.cell + ".mod"]].filter(isFilled).join(" ");
                if (nom) parts.push(nom);
                if (num(vals[it.cell + ".p"])) parts.push(f(num(vals[it.cell + ".p"])) + " W " + (vals[it.cell + ".pt"] === "absorbee" ? "absorbés" : "utiles"));
                if (num(vals[it.cell + ".u"])) parts.push(f(num(vals[it.cell + ".u"])) + " V");
                if (num(vals[it.cell + ".i"])) parts.push(f(num(vals[it.cell + ".i"])) + " A");
                if (num(vals[it.cell + ".q"])) parts.push(f(num(vals[it.cell + ".q"])) + " m3/h");
                else if (pc.qSource === "catalogue") parts.push(f(pc.q) + " m3/h (catalogue)");
                return "Plaque pompe " + it.pump + " : " + parts.join(", ") + (pc.pAbs ? " (≈ " + pc.pAbs + " W absorbés)" : "");
            }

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
                (plaqueParPuissance[cell] || []).forEach(function (pi) {
                    var pc = pompeCalc(fiche, vals, pi);
                    ids = ids.concat((fd.photos[pi.cell] || []).filter(function (id) { return refs[id]; }));
                    if (pc.saisi) txt = (txt ? txt + " — " : "") + plaqueTexte(pi, pc);
                });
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

                if (it.k === "group" && it.presenceCell) {
                    // piscine / jacuzzi n°1 et n°2 : le nombre d'éléments remplace les cases « présent ? »
                    write(fiche.feuille, it.presenceCell, it.inst <= nbInst ? "Oui" : "Non", { libelle: it.nom + " : présent ?" });
                    return;
                }
                if (it.k === "group" && it.presence) {
                    if (isFilled(vals[it.presence]) && !groupHidden(fiche, it, vals)) {
                        write(fiche.feuille, it.presence, vals[it.presence], { libelle: it.nom + " : présent ?" });
                    }
                    return;
                }
                if (it.k === "ligne2") {
                    if (itemHidden(fiche, it, vals)) return;
                    var lp = lignePuissanceW(vals, it);
                    if (isFilled(vals[it.cellA])) write(fiche.feuille, it.cellA, Number(vals[it.cellA]), { libelle: it.label + " — nombre" });
                    if (lp.unitaire > 0 && (isFilled(vals[it.cellB]) || lp.estimee)) {
                        var lm = { libelle: it.label + " — puissance unitaire (kW)", saisieOrigine: lp.unitaire + " W" };
                        if (lp.estimee) { lm.estimee = true; lm.saisieOrigine += " (estimée : puissance type de l'audit)"; }
                        write(fiche.feuille, it.cellB, Number((lp.unitaire / 1000).toFixed(6)), lm);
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
                if (it.k === "calc") {
                    if (it.ecrire) {
                        var cv = evalCalc(fiche, vals, it);
                        if (typeof cv === "number") put(it, it.cell, Math.round(cv * 100) / 100,
                            { libelle: it.label, calculePar: "ViZion", note: it.noteModele });
                    }
                    return;
                }
                if (it.k === "pompe") {
                    if (itemHidden(fiche, it, vals)) return;
                    var pc = pompeCalc(fiche, vals, it);
                    if (!pc.saisi) return;
                    plaquesOut.push({
                        feuille: fiche.feuille, fiche: fiche.titre, element: fiche.multi ? fiche.multi.libelle : null,
                        instance: it.inst || null, pompe: it.pump,
                        celluleReponse: modelCell(it.okCell), cellulePuissance: modelCell(it.puisCell),
                        plaque: {
                            marque: vals[it.cell + ".m"] || null, modele: vals[it.cell + ".mod"] || null,
                            puissanceW: num(vals[it.cell + ".p"]) || null, typePuissance: vals[it.cell + ".pt"] === "absorbee" ? "absorbée" : "utile",
                            tensionV: num(vals[it.cell + ".u"]) || null, intensiteA: num(vals[it.cell + ".i"]) || null,
                            phases: vals[it.cell + ".ph"] === "tri" ? "triphasé" : "monophasé", debitM3h: num(vals[it.cell + ".q"]) || null
                        },
                        calcul: {
                            puissanceAbsorbeeW: pc.pAbs || null, methode: pc.methode,
                            debitM3h: pc.q || null, debitSource: pc.qSource, volumeM3: pc.vol || null,
                            bornesM3h: pc.max ? [pc.min, pc.max] : null,
                            dimensionnement: pc.verdict === "ok" ? "adaptée" : (pc.verdict === "sous" ? "sous-dimensionnée" : (pc.verdict === "sur" ? "surdimensionnée" : null)),
                            fiable: pc.certain
                        },
                        sourceDonnees: vals[it.cell + ".src"] || "saisie sur place"
                    });
                    return;
                }
                if (it.k !== "field") return;
                if (itemHidden(fiche, it, vals)) return;

                var meta = { libelle: shortLabel(it.label), section: section };
                if (fiche.multi && it.inst) meta.libelle = fiche.multi.libelle.charAt(0).toUpperCase() + fiche.multi.libelle.slice(1) + " " + it.inst + " — " + meta.libelle;
                if (fd.auto && fd.auto[it.cell]) meta.calculeParPlaque = true;
                if (it.noteModele) meta.note = it.noteModele;
                if (it.ecraseFormule) meta.ecraseFormule = true;   // la cellule du modèle contient une formule à remplacer
                if (it.cells) {
                    it.cells.forEach(function (c) {
                        if (isFilled(vals[c])) put(it, c, vals[c], meta);
                    });
                } else if (isFilled(vals[it.cell])) {
                    var value = vals[it.cell];
                    if (it.type === "nombre") value = Number(value);
                    put(it, it.cell, value, meta);
                }
                if (it.comment) {
                    var ct = commentFor(it.cell);
                    if (ct) put(it, it.comment, ct, { libelle: "Commentaire — " + meta.libelle });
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
            var fiche = getFiche(data, p.fiche);
            var pit = fiche.byCell[p.cell];
            var slot = SCHEMA.photos.emplacements[p.ref - 1] || null;
            return {
                ref: p.ref,
                fichier: "photos/" + photoFileName(p, fiche, labelOfCell(fiche, p.cell)),
                fiche: fiche.titre,
                feuille: fiche.feuille,
                champ: labelOfCell(fiche, p.cell),
                cellule: (p.cell === "_general" || /^x:/.test(p.cell) || (pit && pit.ext)) ? null : p.cell,
                instance: pit && pit.inst ? pit.inst : undefined,
                plaque: /^x:/.test(p.cell) || undefined,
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
        if (plaquesOut.length) json.plaques = plaquesOut;
        if (extensions.length) {
            json.extensions = extensions;
            json.blocsSupplementaires = SCHEMA.fiches.filter(function (f) { return f.multi; }).map(function (f) {
                var n = instCount(f, ficheData(data, f.id).vals);
                if (n <= f.multi.copieDe || !isConcernee(data, f.id)) return null;
                var list = [];
                for (var k = f.multi.copieDe + 1; k <= n; k++) list.push(k);
                return { feuille: f.feuille, bloc: f.id, element: f.multi.libelle, copieDe: f.multi.copieDe, instances: list };
            }).filter(Boolean);
        }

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
        isFilled: isFilled,
        itemFilled: itemFilled,
        getInstances: getInstances,
        setInstances: setInstances,
        pompeCalc: pompeCalc,
        autoFill: autoFill,
        seedKnown: seedKnown,
        pompeCatalogue: pompeCatalogue,
        ligneInfo: ligneInfo
    };

})();
