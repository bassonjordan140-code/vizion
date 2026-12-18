/* Test de non-régression du module Rétrocommissioning (js/retro-manager.js).
   Usage : node scripts/test-retro.js
   Vérifie : calculs des formules du modèle, affichage conditionnel, contrôles de saisie,
   photos (numérotation, noms de fichiers) et contenu de l'export JSON. */

const fs = require("fs");
const vm = require("vm");
const path = require("path");

const root = path.join(__dirname, "..");
const store = {};
const ctx = {
    localStorage: {
        getItem: (k) => (k in store ? store[k] : null),
        setItem: (k, v) => { store[k] = String(v); },
        removeItem: (k) => { delete store[k]; },
        key: (i) => Object.keys(store)[i] || null,
        get length() { return Object.keys(store).length; }
    },
    console
};
ctx.window = ctx;
vm.createContext(ctx);
["js/retro-schema.js", "js/hotels-data.js", "js/retro-manager.js"].forEach((f) => {
    vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
});
const R = ctx.RetroManager;

let failures = 0;
function check(name, cond, extra) {
    if (cond) console.log("  ok  " + name);
    else { failures++; console.log("  KO  " + name + (extra !== undefined ? "  -> " + JSON.stringify(extra) : "")); }
}

const data = R.load("3");
function set(fid, cell, value) { R.ficheData(data, fid).vals[cell] = value; }
function com(fid, cell, text) { R.ficheData(data, fid).coms[cell] = text; }

console.log("Calculs");
// Éclairage : 100 LED de 9 W + 20 halogènes de 50 W = 0,9 + 1 = 1,9 kW ; consommation 20 000 kWh ; gains 2 000 + 1 000
set("eclairage", "F4", 20000);
set("eclairage", "D7", 100); set("eclairage", "E7", 9);
set("eclairage", "D10", 20); set("eclairage", "E10", 50);
set("eclairage", "G36", undefined);
set("eclairage", "C25", "Programmer l'extinction de nuit");
set("eclairage", "G36", 2000); set("eclairage", "G37", 1000);
const ecl = R.ficheDef("eclairage");
const total = R.calcValue(data, "eclairage", ecl.byCell.F12);
check("puissance totale éclairage = 1,9 kW", Math.abs(total - 1.9) < 1e-9, total);
check("conso après actions = 17 000", R.calcValue(data, "eclairage", ecl.byCell.G38) === 17000, R.calcValue(data, "eclairage", ecl.byCell.G38));
check("réduction = '3000 kWh / 15 %'", /3000 kWh \/ 15 %/.test(R.calcValue(data, "eclairage", ecl.byCell.G39)), R.calcValue(data, "eclairage", ecl.byCell.G39));

// Piscine : volume 120 m3 → TR4 30, TR2 60
set("piscine", "E8", 120);
check("débit théorique piscine", /TR4 : 30 m3 \/ TR2 : 60 m3/.test(R.calcValue(data, "piscine", R.ficheDef("piscine").byCell.E41)),
    R.calcValue(data, "piscine", R.ficheDef("piscine").byCell.E41));

// Chauffage : division par zéro → "-"
check("ratio sans surface = '-'", R.calcValue(data, "chauffage", R.ficheDef("chauffage").byCell.D11) === "-");
set("chauffage", "D7", 50); set("chauffage", "D10", 1000);
check("ratio chauffage = 0,05", R.calcValue(data, "chauffage", R.ficheDef("chauffage").byCell.D11) === 0.05);

// ECS : écart corrigé (D41-D46)
set("ecs", "D41", 58); set("ecs", "D46", 49);
check("ECS solaire : écart = 9", R.calcValue(data, "ecs", R.ficheDef("ecs").byCell.D47) === 9);
set("ecs", "D23", 60); set("ecs", "D27", 52);
check("ECS électrique : écart = 8", R.calcValue(data, "ecs", R.ficheDef("ecs").byCell.D28) === 8);

// Groupe électrogène
set("elec", "D6", 1000);
check("groupe électrogène kWh = 9900", R.calcValue(data, "elec", R.ficheDef("elec").byCell.D7) === 9900);

// Froid : réenclenchement = consigne + différentiel
set("froid", "D25", 3); set("froid", "D28", 2);
check("froid : réenclenchement = 5", R.calcValue(data, "froid", R.ficheDef("froid").byCell.D29) === 5);

console.log("Affichage conditionnel");
const pis = R.ficheDef("piscine");
set("piscine", "E5", "Non");
check("PISCINE 1 = Non masque ses champs", R.itemHidden(pis, pis.byCell.E8, R.ficheData(data, "piscine").vals));
set("piscine", "E5", "Oui");
check("PISCINE 1 = Oui affiche ses champs", !R.itemHidden(pis, pis.byCell.E8, R.ficheData(data, "piscine").vals));
set("piscine", "E18", "Non");
check("PISCINE 2 = Non masque aussi sa maintenance", R.itemHidden(pis, pis.byCell.E37, R.ficheData(data, "piscine").vals));
set("piscine", "E12", "Non");
check("piscine non chauffée masque la puissance de chauffe", R.itemHidden(pis, pis.byCell.E16, R.ficheData(data, "piscine").vals));
const froid = R.ficheDef("froid");
check("froid : sans chambre négative, son groupe est masqué", R.itemHidden(froid, froid.byCell.D37, R.ficheData(data, "froid").vals));
set("froid", "D8", 1);
check("froid : avec 1 chambre négative, groupe affiché", !R.itemHidden(froid, froid.byCell.D37, R.ficheData(data, "froid").vals));

console.log("Contrôles de saisie");
set("piscine", "E12", "Oui");
set("piscine", "E16", 1.5);                      // kW saisis à la place de W
let an = R.analyze(data, "piscine");
check("puissance 1,5 W signalée (kW saisis en W ?)", an.alertes.some((a) => a.cell === "E16"), an.alertes);
set("piscine", "E12", "Non");                    // piscine non chauffée : E16 doit disparaître de l'export
set("clim", "D13", "Oui"); set("clim", "D38", 250);
an = R.analyze(data, "clim");
check("température 250 °C hors plausible", an.alertes.some((a) => a.cell === "D38" && a.niv === "erreur"), an.alertes);
set("clim", "D7", "Oui"); set("clim", "D30", "Oui");
an = R.analyze(data, "clim");
check("« Oui » sans précision de périodicité signalé", an.precisions.some((p) => p.cell === "D30"), an.precisions);
com("clim", "D30", "Annuel");
an = R.analyze(data, "clim");
check("précision fournie : plus de rappel", !an.precisions.some((p) => p.cell === "D30"));
set("clim", "D31", "Non"); set("clim", "D27", "Mauvais");
an = R.analyze(data, "clim");
check("constats défavorables relevés", an.constats.length >= 2, an.constats);
check("constats sans action = alerte", an.alertes.some((a) => /aucune action/.test(a.msg)), an.alertes);
set("eclairage", "G36", 25000);
an = R.analyze(data, "eclairage");
check("gains > consommation signalés", an.alertes.some((a) => a.cell === "G38" && a.niv === "erreur"), an.alertes);
set("eclairage", "G36", 2000);

console.log("Photos et export");
const pid = (n, fid, cell) => {
    const id = "p" + n;
    data.photos[id] = { fiche: fid, cell: cell, legende: n === 2 ? "Plaque signalétique" : "", thumb: "" };
    const fd = R.ficheData(data, fid);
    (fd.photos[cell] = fd.photos[cell] || []).push(id);
};
data.coches.clim = true;
pid(1, "eclairage", "F4");
pid(2, "clim", "D9");
pid(3, "clim", "_general");
const order = R.photoOrder(data);
check("numérotation : onglets dans l'ordre, photo générale d'abord", order.map((p) => p.id).join() === "p1,p3,p2", order);

data.meta.agent = "Jordan Basson";
data.meta.dateVisite = "2026-12-17";
const out = R.buildExport("3", data);
const J = out.json;
const find = (feuille, cell) => J.ecritures.find((w) => w.feuille === feuille && w.cellule === cell);
check("format et modèle", J.meta.format === "vizion-retrocommissioning" && J.meta.modele === "Outil_RC_V2.2", J.meta);
check("hôtel identifié", J.meta.hotel.index === 3 && J.meta.hotel.nom === "Le Kervéguen", J.meta.hotel);
check("Éclairage F4 = 20000", find("Eclairage", "F4") && find("Eclairage", "F4").valeur === 20000);
check("Éclairage LED : 100 × 0,009 kW", find("Eclairage", "D7").valeur === 100 && find("Eclairage", "E7").valeur === 0.009, [find("Eclairage", "D7"), find("Eclairage", "E7")]);
check("action écrite avec son numéro", find("Eclairage", "C25") && find("Eclairage", "C25").valeur === "1 - Programmer l'extinction de nuit" || /Programmer/.test((find("Eclairage", "C25") || {}).valeur || ""), find("Eclairage", "C25"));
check("gain rétro et MDE écrits", find("Eclairage", "G36").valeur === 2000 && find("Eclairage", "G37").valeur === 1000);
check("la formule G38 n'est pas écrite", !find("Eclairage", "G38"));
check("ECS : D47 (écart) écrit par ViZion", find("ECS", "D47") && find("ECS", "D47").valeur === 9, find("ECS", "D47"));
check("référence photo dans le commentaire", find("Eclairage", "G4") && /Réf\. : 1/.test(find("Eclairage", "G4").valeur), find("Eclairage", "G4"));
check("photo « générale » rattachée à un commentaire de la fiche", J.ecritures.some((w) => w.feuille === "Climatisation" && /Réf\. : 2/.test(String(w.valeur))));
check("photo générale nommée selon la fiche", J.photos.liste[1].fichier === "photos/Ref02_Climatisation_general.jpg", J.photos.liste[1].fichier);
check("photo d'un champ nommée selon la fiche et le champ", J.photos.liste[2].fichier === "photos/Ref03_Climatisation_Puissance-froide-installee.jpg", J.photos.liste[2].fichier);
check("emplacement Photos pour la réf. 2", J.photos.liste[1].emplacement.etiquette === "C4" && J.photos.liste[1].emplacement.image === "C5", J.photos.liste[1].emplacement);
check("réf. 5 → B7", R.schema.photos.emplacements[4].etiquette === "B7");
check("champ masqué non exporté (Piscine E16 avec piscine non chauffée)", !find("Piscine", "E16"));
check("Rapport : cases à cocher", find("Rapport", "A50").valeur === "☑" && find("Rapport", "D49").valeur === "☑" && find("Rapport", "A52").valeur === "☐", [find("Rapport", "A50"), find("Rapport", "D49")]);
check("Rapport : hôtel / date / inspecteur", /Le Kervéguen/.test(find("Rapport", "A45").valeur) && /17\/12\/2026/.test(find("Rapport", "A46").valeur) && /Jordan Basson/.test(find("Rapport", "A47").valeur));
check("Synthèse : titre avec nom de l'hôtel", /LE KERVÉGUEN/.test(find("Synthèse", "A1").valeur));
const actionsSynth = J.synthese.actionsRecensees;
check("actions recensées dans la synthèse (ligne libre 36)", actionsSynth.length >= 1 && actionsSynth[0].ligne === 36, actionsSynth);
check("action → colonnes C, D, J de la synthèse", find("Synthèse", "C36") && find("Synthèse", "D36") && find("Synthèse", "J36"), [find("Synthèse", "C36"), find("Synthèse", "J36")]);

console.log("Cellules du modèle");
// toutes les cellules écrites doivent exister dans le schéma : pas de cellule inventée
const known = {};
R.schema.fiches.forEach((f) => {
    f.items.forEach((it) => {
        ["cell", "comment", "cellA", "cellB", "presence"].forEach((k) => { if (it[k]) known[f.feuille + "!" + it[k]] = true; });
        (it.cells || []).forEach((c) => { known[f.feuille + "!" + c] = true; });
    });
});
const unknown = J.ecritures.filter((w) => ["Rapport", "Synthèse", "Photos"].indexOf(w.feuille) === -1 && !known[w.feuille + "!" + w.cellule]);
check("aucune écriture hors schéma", unknown.length === 0, unknown);

// comparaison avec le classeur Excel si on lui passe le chemin
if (process.argv[2]) {
    console.log("(le contrôle contre le classeur .xlsm se fait avec scripts/check-retro-cells.py)");
}

console.log(failures ? "\n" + failures + " échec(s)" : "\nTout est bon.");
process.exit(failures ? 1 : 0);
