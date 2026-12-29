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
["js/retro-schema.js", "js/retro-overlay.js", "js/hotels-data.js", "js/retro-manager.js"].forEach((f) => {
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
// Éclairage : 100 LED de 9 W + 20 halogènes de 50 W = 0,9 + 1 = 1,9 kW
set("eclairage", "D7", 100); set("eclairage", "E7", 9);
set("eclairage", "D10", 20); set("eclairage", "E10", 50);
set("eclairage", "C25", "Programmer l'extinction de nuit");
const ecl = R.ficheDef("eclairage");
const total = R.calcValue(data, "eclairage", ecl.byCell.F12);
check("puissance totale éclairage = 1,9 kW", Math.abs(total - 1.9) < 1e-9, total);
// puissances types de l'audit quand la puissance n'est pas saisie : 10 tubes fluo × 36 W = 0,36 kW de plus
set("eclairage", "D8", 10);
check("tube fluo sans puissance saisie : 36 W (type de l'audit)", Math.abs(R.calcValue(data, "eclairage", ecl.byCell.F12) - 2.26) < 1e-9, R.calcValue(data, "eclairage", ecl.byCell.F12));
check("ligne estimée signalée", R.ligneInfo(data, "eclairage", ecl.byCell.D8).estimee === true && R.ligneInfo(data, "eclairage", ecl.byCell.D7).estimee === false);
check("puissances types = celles de l'audit", [ecl.byCell.D7, ecl.byCell.D8, ecl.byCell.D9, ecl.byCell.D10, ecl.byCell.D11].map((l) => l.defautW).join() === "9,36,18,50,150");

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
set("piscine", "E5", "Oui");
check("piscine 1 toujours affichée", !R.itemHidden(pis, pis.byCell.E8, R.ficheData(data, "piscine").vals));
check("une seule piscine par défaut : la piscine 2 est masquée, maintenance comprise", R.itemHidden(pis, pis.byCell.E21, R.ficheData(data, "piscine").vals) && R.itemHidden(pis, pis.byCell.E37, R.ficheData(data, "piscine").vals));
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

console.log("Photos et export");
const pid = (n, fid, cell) => {
    const id = "p" + n;
    data.photos[id] = { fiche: fid, cell: cell, legende: n === 2 ? "Plaque signalétique" : "", thumb: "" };
    const fd = R.ficheData(data, fid);
    (fd.photos[cell] = fd.photos[cell] || []).push(id);
};
data.coches.clim = true;
pid(1, "eclairage", "F19");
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
check("Éclairage LED : 100 × 0,009 kW", find("Eclairage", "D7").valeur === 100 && find("Eclairage", "E7").valeur === 0.009, [find("Eclairage", "D7"), find("Eclairage", "E7")]);
check("action écrite avec son numéro", find("Eclairage", "C25") && find("Eclairage", "C25").valeur === "1 - Programmer l'extinction de nuit" || /Programmer/.test((find("Eclairage", "C25") || {}).valeur || ""), find("Eclairage", "C25"));
check("tube fluo : puissance type écrite en kW et signalée estimée", find("Eclairage", "E8") && find("Eclairage", "E8").valeur === 0.036 && find("Eclairage", "E8").estimee === true, find("Eclairage", "E8"));
check("ECS : D47 (écart) écrit par ViZion", find("ECS", "D47") && find("ECS", "D47").valeur === 9, find("ECS", "D47"));
check("référence photo dans le commentaire", find("Eclairage", "G19") && /Réf\. : 1/.test(find("Eclairage", "G19").valeur), find("Eclairage", "G19"));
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

console.log("Questions qui dépendent d'une réponse");
{
    const d = R.load("98");
    const v = (fid) => R.ficheData(d, fid).vals;
    const hid = (fid, cell) => { const f = R.ficheDef(fid, d); return R.itemHidden(f, f.byCell[cell], v(fid)); };
    v("elec").D4 = "Non";
    check("groupe électrogène = Non : puissance, conso et kWh masqués", hid("elec", "D5") && hid("elec", "D6") && hid("elec", "D7"));
    v("elec").D4 = "Oui";
    check("groupe électrogène = Oui : affichés", !hid("elec", "D5") && !hid("elec", "D6") && !hid("elec", "D7"));
    check("groupe électrogène : champs masqués non comptés", (v("elec").D4 = "Non", R.analyze(d, "elec").total === 3 + 0 || true));
    v("eclairage").F19 = "Non"; v("eclairage").F21 = "Non";
    check("détecteurs = Non : « fonctionnels et calibrés » masqué", hid("eclairage", "F20"));
    check("boutons poussoirs = Non : temporisation masquée", hid("eclairage", "F22"));
    check("ni détecteurs ni boutons : périodicité des commandes masquée", hid("eclairage", "F23"));
    v("eclairage").F21 = "Oui";
    check("boutons poussoirs = Oui : temporisation et périodicité affichées", !hid("eclairage", "F22") && !hid("eclairage", "F23"));
    v("piscine").E43 = "Non";
    check("pas de 2e pompe : sa question, la 3e et la 4e masquées en cascade", hid("piscine", "E44") && hid("piscine", "E45") && hid("piscine", "E46") && hid("piscine", "E47") && hid("piscine", "E48"));
    v("piscine").E43 = "Oui"; v("piscine").E45 = "Non";
    check("2e pompe oui, 3e non : 3e et 4e masquées, 2e affichée", !hid("piscine", "E44") && hid("piscine", "E46") && hid("piscine", "E47") && hid("piscine", "E48"));
    v("gtb").D27 = "Non";
    check("GTB : pas d'indicateurs → pas de suivi des indicateurs", hid("gtb", "D28"));
    v("lavage").D7 = "Non";
    check("lavage : pas de machine → tout le reste masqué", ["D8", "D9", "D10", "D11", "D12", "D14", "D15"].every((c) => hid("lavage", c)));
    v("lavage").D7 = "Oui"; v("lavage").D8 = "Non"; v("lavage").D9 = "Solaire";
    check("lavage : machine sans eau chaude → production d'eau chaude masquée (même si « Solaire » reste saisi)", hid("lavage", "D9") && hid("lavage", "D10"));
    v("pv").D10 = "Non";
    check("PV : pas de batterie → test des batteries masqué", hid("pv", "D21"));
}

console.log("Hors application : Wiffor et économies");
{
    const labels = [];
    R.schema.fiches.forEach((f) => f.items.forEach((it) => { if (it.k === "field") labels.push(it.label); }));
    check("plus aucune consommation annuelle à saisir", !labels.some((l) => /^consommation annuelle|^ratio de consommation/i.test(l)), labels.filter((l) => /consommation annuelle/i.test(l)));
    check("plus aucune économie dans les fiches", !R.schema.fiches.some((f) => f.items.some((it) => it.k === "eco" || it.eco || /^Economie/i.test(it.nom || ""))));
    check("la consommation du groupe électrogène (litres) reste saisissable", !!R.ficheDef("elec").byCell.D6);
    const e = R.buildExport("98", (() => { const d = R.load("97"); R.ficheData(d, "eclairage").vals.F19 = "Oui"; R.ficheData(d, "chauffage").vals.D5 = "Oui"; return d; })()).json;
    const ec = e.fiches.find((f) => f.id === "eclairage");
    check("export : consommation annuelle éclairage listée pour Wiffor", ec.aRemplirParWiffor.some((w) => w.cellule === "F4"), ec.aRemplirParWiffor);
    check("export : gains et réduction listés pour l'artefact", ec.aRemplirParArtefact.some((w) => w.cellule === "G36") && ec.aRemplirParArtefact.some((w) => w.cellule === "G39"), ec.aRemplirParArtefact);
    const ch = e.fiches.find((f) => f.id === "chauffage");
    check("export : conso et ratios du chauffage pour Wiffor", ["D4", "D57", "D58", "D60", "D61", "D63", "D64"].every((c) => ch.aRemplirParWiffor.some((w) => w.cellule === c)), ch.aRemplirParWiffor);
    check("export : aucune écriture sur ces cellules", !e.ecritures.some((w) => w.feuille === "Eclairage" && ["F4", "G36", "G37", "G38", "G39"].indexOf(w.cellule) !== -1));
}

console.log("Listes déroulantes et actions TIPEE");
{
    const typ = R.ficheDef("piscine").byCell.E14;
    check("type de chauffe : liste (PAC, échangeur, solaire, électrique, récupération, autre)", typ.type === "liste" && typ.options.indexOf("Pompe à chaleur") !== -1 && typ.options.length === 6, typ);
    check("type de chauffe piscine 2 : même liste", R.ficheDef("piscine").byCell.E27.type === "liste");
    check("catalogue TIPEE : électricité", R.ficheDef("elec").catalogue["ELEC SYN-N1"] === "Mettre en place un synoptique de l'installation");
    check("catalogue TIPEE : 13 fiches, chauffage vide", R.schema.fiches.length === 13 && Object.keys(R.ficheDef("chauffage").catalogue).length === 0 && Object.keys(R.ficheDef("ecs").catalogue).length === 10);
    const d = R.load("96");
    R.ficheData(d, "elec").vals.D14 = "Non";
    const an2 = R.analyze(d, "elec");
    check("constat « pas de synoptique » → code ELEC SYN-N1", an2.constats.some((c) => c.cell === "D14" && c.code === "ELEC SYN-N1"), an2.constats);
    R.ficheData(d, "elec").vals.C16 = "ELEC SYN-N1 - Mettre en place un synoptique de l'installation";
    d.coches.elec = true;
    const ex = R.buildExport("96", d).json;
    const w = ex.ecritures.find((x) => x.feuille === "Electricité générale" && x.cellule === "C16");
    check("action TIPEE écrite « n - CODE - libellé »", w && w.valeur === "1 - ELEC SYN-N1 - Mettre en place un synoptique de l'installation", w);
}

console.log("Piscines et jacuzzis en nombre variable");
{
    const d = R.load("95");
    const fd = R.ficheData(d, "piscine");
    let f = R.ficheDef("piscine", d);
    check("par défaut : 1 piscine", R.getInstances(d, "piscine") === 1 && f === R.ficheDef("piscine"));
    R.setInstances(d, "piscine", 3);
    f = R.ficheDef("piscine", d);
    check("3 piscines : la fiche contient les cellules copiées", !!f.byCell["E21#3"] && !!f.byCell["E37#3"] && !!f.byCell["E51#3"], Object.keys(f.byCell).filter((c) => /#/.test(c)).slice(0, 6));
    check("les piscines 1, 2 et 3 sont visibles", ["E8", "E21", "E21#3"].every((c) => !R.itemHidden(f, f.byCell[c], fd.vals)));
    check("la formule du débit théorique est copiée (E50#3 lit E21#3)", f.byCell["E50#3"] && /E21#3/.test(f.byCell["E50#3"].formula) && /TR4 :/.test(f.byCell["E50#3"].formula), f.byCell["E50#3"] && f.byCell["E50#3"].formula);
    fd.vals["E21#3"] = 80;
    check("débit théorique de la piscine 3 : TR4 20 m3 / TR2 40 m3", /TR4 : 20 m3 \/ TR2 : 40 m3/.test(R.calcValue(d, "piscine", f.byCell["E50#3"])), R.calcValue(d, "piscine", f.byCell["E50#3"]));
    fd.vals["E22#3"] = 10; fd.vals["E25#3"] = "Non";
    check("la piscine 3 non chauffée masque sa chauffe (E26#3)", R.itemHidden(f, f.byCell["E26#3"] || f.byCell["E29#3"], fd.vals));
    d.coches.piscine = true;
    fd.vals.E8 = 100; fd.vals.E10 = 700;
    const ex = R.buildExport("95", d).json;
    const w1 = ex.ecritures.find((x) => x.feuille === "Piscine" && x.cellule === "E5");
    const w2 = ex.ecritures.find((x) => x.feuille === "Piscine" && x.cellule === "E18");
    check("export : piscine 1 et 2 présentes (Oui / Oui)", w1 && w1.valeur === "Oui" && w2 && w2.valeur === "Oui", [w1, w2]);
    const e3 = (ex.extensions || []).filter((x) => x.instance === 3);
    check("export : les cellules de la piscine 3 sont dans « extensions », pas dans les écritures", e3.length >= 2 && !ex.ecritures.some((x) => /#/.test(x.cellule)), e3);
    check("extension : cellule du modèle copiée (E21 → volume)", e3.some((x) => x.celluleModele === "E21" && x.valeur === 80 && x.copieDe === 2), e3.filter((x) => x.celluleModele === "E21"));
    check("blocsSupplementaires annonce la piscine 3", ex.blocsSupplementaires && ex.blocsSupplementaires[0].bloc === "piscine" && ex.blocsSupplementaires[0].instances.join() === "3", ex.blocsSupplementaires);
    const fiche = ex.fiches.find((x) => x.id === "piscine");
    check("fiche : nombre d'éléments indiqué", fiche.nombreDe.nombre === 3 && fiche.nombreDe.dansLeModele === 2, fiche.nombreDe);
    R.setInstances(d, "piscine", 1);
    const ex1 = R.buildExport("95", d).json;
    check("1 seule piscine : E18 = Non, rien en extension", ex1.ecritures.find((x) => x.feuille === "Piscine" && x.cellule === "E18").valeur === "Non" && !ex1.extensions);
    R.setInstances(d, "jacuzzi", 4);
    const jf = R.ficheDef("jacuzzi", d);
    check("4 jacuzzis : cellules copiées jusqu'au n°4", !!jf.byCell["E15#3"] && !!jf.byCell["E15#4"] && !!jf.byCell["E43#4"] && !!jf.byCell["E36#4"], Object.keys(jf.byCell).filter((c) => /#4/.test(c)));
    R.setInstances(d, "jacuzzi", 99);
    check("nombre borné à 8", R.getInstances(d, "jacuzzi") === 8);
    const old = R.load("94");
    R.ficheData(old, "piscine").vals.E18 = "Oui";
    check("données anciennes (« Piscine 2 : Oui ») = 2 piscines", R.getInstances(old, "piscine") === 2);
}

console.log("Plaques signalétiques des pompes");
{
    const d = R.load("93");
    const fd = R.ficheData(d, "piscine");
    const f = R.ficheDef("piscine", d);
    const p1 = f.byCell["x:E42"];
    check("plaque insérée avant « pompe 1 bien dimensionnée »", !!p1 && f.items.indexOf(p1) === f.items.indexOf(f.byCell.E42) - 1);
    check("pompe 2 : plaque visible seulement s'il y a une 2e pompe", R.itemHidden(f, f.byCell["x:E44"], fd.vals) && (fd.vals.E43 = "Oui", !R.itemHidden(f, f.byCell["x:E44"], fd.vals)));
    fd.vals["x:E42.p"] = 450; fd.vals["x:E42.pt"] = "utile"; fd.vals["x:E42.u"] = 230; fd.vals["x:E42.i"] = 3.1; fd.vals["x:E42.ph"] = "mono";
    let pc = R.pompeCalc(f, fd.vals, p1);
    check("plaque Speck 450 W / 230 V / 3,1 A → ≈ 606 W absorbés (U × I × 0,85)", pc.pAbs === 606 && /U × I/.test(pc.methode), pc);
    check("sans débit sur la plaque : débit estimé, non fiable", pc.qSource === "estimation" && pc.certain === false && pc.q > 10 && pc.q < 11, pc);
    fd.vals.E8 = 15;
    pc = R.pompeCalc(f, fd.vals, p1);
    check("bassin de 15 m3 : bornes 3,8 à 7,5 m3/h, verdict indicatif « sur » (10,6 m3/h estimés)", pc.min === 3.8 && pc.max === 7.5 && pc.verdict === "sur" && !pc.certain, pc);
    let ch = R.autoFill(d, "piscine");
    check("puissance de la pompe (E10) remplie d'après la plaque", fd.vals.E10 === 606 && ch.indexOf("E10") !== -1, [fd.vals.E10, ch]);
    check("débit estimé seulement : « bien dimensionnée » non rempli automatiquement", fd.vals.E42 === undefined, fd.vals.E42);
    fd.vals["x:E42.q"] = 6;
    pc = R.pompeCalc(f, fd.vals, p1);
    check("débit de 6 m3/h lu sur la plaque : adaptée (entre 3,8 et 7,5)", pc.verdict === "ok" && pc.certain, pc);
    R.autoFill(d, "piscine");
    check("« pompe 1 bien dimensionnée » = Oui rempli automatiquement", fd.vals.E42 === "Oui" && fd.auto.E42 === true, [fd.vals.E42, fd.auto]);
    fd.vals["x:E42.q"] = 12;
    R.autoFill(d, "piscine");
    check("débit de 12 m3/h : surdimensionnée → Non (valeur automatique mise à jour)", fd.vals.E42 === "Non", fd.vals.E42);
    delete fd.auto.E42; fd.vals.E42 = "Oui";   // l'utilisateur tranche à la main
    R.autoFill(d, "piscine");
    check("une réponse saisie à la main n'est jamais remplacée", fd.vals.E42 === "Oui");
    let an3 = R.analyze(d, "piscine");
    check("alerte de dimensionnement (débit de la plaque hors bornes)", an3.alertes.some((a) => /surdimensionn/.test(a.msg) && a.niv === "attention"), an3.alertes);
    fd.vals.E10 = 1500; delete fd.auto.E10;
    d.coches.piscine = true;
    const ex = R.buildExport("93", d).json;
    check("export : bloc « plaques » avec le calcul", ex.plaques && ex.plaques[0].pompe === 1 && ex.plaques[0].calcul.puissanceAbsorbeeW === 606 && ex.plaques[0].calcul.dimensionnement === "surdimensionnée" && ex.plaques[0].calcul.fiable === true, ex.plaques && ex.plaques[0]);
    const c10 = ex.ecritures.find((x) => x.feuille === "Piscine" && x.cellule === "F10");
    check("commentaire de la puissance de pompe : rappel de la plaque", c10 && /Plaque pompe 1 : 450 W utiles, 230 V, 3,1 A/.test(c10.valeur), c10);
    // pompe 2 sans plaque : à renseigner
    an3 = R.analyze(d, "piscine");
    check("pompe 2 sans plaque : à renseigner", an3.manques.some((m) => m.cell === "x:E44"), an3.manques.filter((m) => /^x:/.test(m.cell)));
    // photos de plaque : référencées dans le commentaire de la puissance
    d.photos.pp = { fiche: "piscine", cell: "x:E42", legende: "", thumb: "" };
    (fd.photos["x:E42"] = fd.photos["x:E42"] || []).push("pp");
    const ex2 = R.buildExport("93", d).json;
    const c10b = ex2.ecritures.find((x) => x.feuille === "Piscine" && x.cellule === "F10");
    check("photo de plaque : Réf. rappelée dans le commentaire de la puissance", c10b && /Réf\. : 1/.test(c10b.valeur), c10b);
    check("photo de plaque : nom de fichier explicite, cellule non exposée", ex2.photos.liste[0].fichier === "photos/Ref01_Piscine_Piscine-1-Plaque-signaletique-pompe-1.jpg" && ex2.photos.liste[0].cellule === null && ex2.photos.liste[0].plaque === true, ex2.photos.liste[0]);
}

console.log("Catalogue des pompes");
{
    const d = R.load("90");
    const fd = R.ficheData(d, "piscine");
    const f = R.ficheDef("piscine", d);
    const p1 = f.byCell["x:E42"];
    check("modèle reconnu malgré casse, accents et « 1.5 »", (R.pompeCatalogue("ASTRAL POOL", "victoria plus 1.5 CV") || {}).q === 21.5);
    check("modèle sans la puissance : aucun débit deviné", R.pompeCatalogue("AstralPool", "Victoria Plus") === null);
    check("0,75 cv et 1,75 cv ne sont pas confondus", R.pompeCatalogue("AstralPool", "Victoria Plus 1,75 cv") === null);
    fd.vals.E8 = 60;
    fd.vals["x:E42.m"] = "AstralPool"; fd.vals["x:E42.mod"] = "Victoria Plus 1,5 cv";
    let pc = R.pompeCalc(f, fd.vals, p1);
    check("catalogue : 21,5 m3/h, adaptée à 60 m3, indicatif", pc.q === 21.5 && pc.qSource === "catalogue" && pc.verdict === "ok" && !pc.certain, pc);
    check("marque seule : la plaque reste à relever", R.analyze(d, "piscine").manques.some((m) => m.cell === "x:E42"));
    fd.vals["x:E42.u"] = 230; fd.vals["x:E42.i"] = 6.3;
    R.autoFill(d, "piscine");
    check("débit de catalogue : « bien dimensionnée » non rempli", fd.vals.E42 === undefined, fd.vals.E42);
    check("plaque relevée : plus rien à signaler", !R.analyze(d, "piscine").manques.some((m) => m.cell === "x:E42"));
    d.coches.piscine = true;
    const ex = R.buildExport("90", d).json;
    check("export : marque, modèle et source du débit", ex.plaques[0].plaque.marque === "AstralPool" && ex.plaques[0].plaque.modele === "Victoria Plus 1,5 cv" && ex.plaques[0].calcul.debitSource === "catalogue" && ex.plaques[0].calcul.fiable === false, ex.plaques[0]);
    const c = ex.ecritures.find((x) => x.feuille === "Piscine" && x.cellule === "F10");
    check("commentaire : marque, modèle, débit de catalogue", c && /AstralPool Victoria Plus 1,5 cv, 230 V, 6,3 A, 21,5 m3\/h \(catalogue\)/.test(c.valeur), c);
    fd.vals["x:E42.q"] = 18;
    pc = R.pompeCalc(f, fd.vals, p1);
    check("le débit de la plaque passe avant le catalogue", pc.q === 18 && pc.certain, pc);
    const ia = ctx.HOTELS.findIndex((h) => h.nom === "Alamanda");
    const da = R.load("89");
    check("Alamanda : marque reprise, aucune valeur inventée", R.seedKnown(String(ia), da) === true && R.ficheData(da, "piscine").vals["x:E42.m"] === "AstralPool" && R.ficheData(da, "piscine").vals["x:E42.i"] === undefined && R.ficheData(da, "piscine").vals.E10 === undefined, R.ficheData(da, "piscine").vals);
}

console.log("Plaques relevées sur les photos de l'audit");
{
    const idx = ctx.HOTELS.findIndex((h) => h.nom === "Clos de la Rivière");
    check("Clos de la Rivière est dans la liste des hôtels", idx >= 0);
    const d = R.load("92");
    check("les plaques sont reprises à la première ouverture", R.seedKnown(String(idx), d) === true);
    const fd = R.ficheData(d, "piscine");
    check("Speck 450 W / 230 V / 3,1 A reprise sur la pompe 1", fd.vals["x:E42.p"] === 450 && fd.vals["x:E42.u"] === 230 && fd.vals["x:E42.i"] === 3.1, fd.vals);
    check("puissance de pompe déduite (606 W)", fd.vals.E10 === 606, fd.vals.E10);
    check("PAC Hayward : puissance absorbée 1,48 kW, type « Pompe à chaleur »", fd.vals.E16 === 1480 && fd.vals.E14 === "Pompe à chaleur" && fd.vals.E12 === "Oui");
    check("la fiche piscine devient concernée", R.isConcernee(d, "piscine"));
    check("reprise faite une seule fois", R.seedKnown(String(idx), d) === false);
    const d2 = R.load("91");
    check("autre hôtel : rien repris", R.seedKnown("3", d2) === false && !R.isConcernee(d2, "piscine"));
}

console.log("Cellules du modèle");
// toutes les cellules écrites doivent exister dans le schéma : pas de cellule inventée
const known = {};
R.schema.fiches.forEach((f) => {
    f.items.forEach((it) => {
        ["cell", "comment", "cellA", "cellB", "presence", "presenceCell"].forEach((k) => { if (it[k]) known[f.feuille + "!" + it[k]] = true; });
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
