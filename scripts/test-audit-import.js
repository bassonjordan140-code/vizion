/* Test hors navigateur de js/audit-import.js (lecture, vérification, rattachement des photos).
   Usage : node scripts/test-audit-import.js [audit.zip ...]   (zips facultatifs : essais réels) */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const ctx = { console, Blob, File: undefined };
ctx.window = ctx; vm.createContext(ctx);
["js/secteur-config.js", "js/hotels-data.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }));
ctx.HotelManager = { listStartedHotelIndexes: () => ["3"] };
vm.runInContext(fs.readFileSync(path.join(root, "js/audit-import.js"), "utf8"), ctx, { filename: "audit-import.js" });
const AI = ctx.AuditImport;

let fails = 0;
function check(label, ok, extra) { console.log((ok ? "  ok  " : "  KO  ") + label + (ok ? "" : "  -> " + JSON.stringify(extra))); if (!ok) fails++; }
function throws(fn) { try { fn(); return null; } catch (e) { return e.message; } }

const audit = (over) => Object.assign({
    meta: { formatVersion: 2, hotel: { index: 3, id: "le-kerveguen", nomReferentiel: "Le Kervéguen" } },
    siteInfo: { nom: "Le Kervéguen", commune: "Saint-Paul" },
    batiments: [{
        id: "b_a", nom: "A",
        secteurs: {
            hebergements: { 1: { nom: "Bungalow", nbChambres: null, periode: null, periodeChauffage: "x" } },
            bar: { 1: { nom: "Bar lobby", cyclesLaveLinge: null } },
            customPc: { 1: { nom: "Hall" } },
            inconnu: { 1: {} }
        },
        secteursPersonnalisesLabels: { customPc: "Partie commune", customVide: "Vide" }
    }],
    photos: [{ fichier: "photos/A/001_hebergement_1_general.jpg", batimentId: "b_a", cle: "hebergement_1_general" }]
}, over || {});

console.log("Lecture et conversion");
let plan = AI.buildPlan(audit(), ["photos/A/001_hebergement_1_general.jpg"]);
check("hôtel 3 reconnu, remplacement signalé", plan.hotelIndex === 3 && plan.existant === true && plan.hotelNom === "Le Kervéguen");
const snap = plan.snapshots.b_a;
check("fiches rangées dans la clé de leur secteur", snap.hebergementsData[1].nom === "Bungalow" && snap.barData[1].nom === "Bar lobby", Object.keys(snap));
check("null remis à la valeur de l'app (\"\" pour les périodes, 0 pour nbChambres)", snap.hebergementsData[1].nbChambres === 0 && snap.hebergementsData[1].periode === "" && snap.hebergementsData[1].periodeChauffage === "x");
check("cycles de blanchisserie null → 0", snap.barData[1].cyclesLaveLinge === 0);
check("secteur personnalisé : données + libellés, y compris un secteur vide", snap.customSecteurData.customPc[1].nom === "Hall" && snap.customSecteurs.length === 2 && snap.customSecteurs.some((s) => s.id === "customVide" && s.label === "Vide"), snap.customSecteurs);
check("secteurs actifs = secteurs fixes non vides", snap.activeSecteurs.join() === "hebergements,bar", snap.activeSecteurs);
check("secteur inconnu ignoré et signalé", plan.avertissements.some((a) => /inconnu/.test(a)), plan.avertissements);
check("photo rattachée par le manifeste", plan.photos.length === 1 && plan.photos[0].cle === "hebergement_1_general" && plan.photos[0].batimentId === "b_a");
check("bâtiment : niveaux par défaut 1", plan.buildings[0].niveaux === 1);

console.log("Photos");
const noManifest = audit(); delete noManifest.photos;
plan = AI.buildPlan(noManifest, ["photos/A/001_hebergement_1_general.jpg", "photos/A/002_bar_Bar lobby_vitrine.jpg", "photos/A/003_customPc_Hall_general.jpg", "photos/A/004_bar_Inconnu_x.jpg", "photos/Autre/005_bar_Bar lobby_x.jpg"]);
check("sans manifeste : le numéro d'une fiche reste tel quel (hébergement)", plan.photos.some((p) => p.cle === "hebergement_1_general"), plan.photos);
check("sans manifeste : nom de fiche → numéro (bar_Bar lobby_vitrine → bar_1_vitrine)", plan.photos.some((p) => p.cle === "bar_1_vitrine"), plan.photos);
check("sans manifeste : secteur personnalisé", plan.photos.some((p) => p.cle === "customPc_1_general"), plan.photos);
check("sans manifeste : fiche inconnue ou dossier inconnu → non rattachées", plan.photosIgnorees.length === 2, plan.photosIgnorees);
const dup = audit(); delete dup.photos; dup.batiments[0].secteurs.bar = { 1: { nom: "Bar" }, 2: { nom: "Bar" } };
plan = AI.buildPlan(dup, ["photos/A/001_bar_Bar_vitrine.jpg"]);
check("deux fiches de même nom : photo non rattachée (jamais devinée)", plan.photos.length === 0 && plan.photosIgnorees.length === 1);
plan = AI.buildPlan(audit({ photos: [{ fichier: "photos/A/absent.jpg", batimentId: "b_a", cle: "x_1_y" }, { fichier: "photos/A/001_hebergement_1_general.jpg", batimentId: "inconnu", cle: "x_1_y" }] }), ["photos/A/001_hebergement_1_general.jpg"]);
check("manifeste : fichier absent ou bâtiment inconnu → ignoré", plan.photos.length === 0 && plan.photosIgnorees.length === 2);

console.log("Refus");
check("pas un audit", /pas un audit/.test(throws(() => AI.buildPlan({ foo: 1 }, []))));
check("format 1 refusé", /formatVersion/.test(throws(() => AI.buildPlan(audit({ meta: { formatVersion: 1, hotel: { index: 3 } } }), []))));
check("hôtel hors liste (app trop ancienne)", /mettez l'application à jour/.test(throws(() => AI.buildPlan(audit({ meta: { formatVersion: 2, hotel: { index: 9999, nomReferentiel: "Nouveau" } } }), []))));
check("hôtel sans index", /Hôtel inconnu/.test(throws(() => AI.buildPlan(audit({ meta: { formatVersion: 2, hotel: { index: null } } }), []))));
check("aucun bâtiment", /aucun bâtiment/.test(throws(() => AI.buildPlan(audit({ batiments: [] }), []))));
check("identifiants de bâtiment en double", /double/.test(throws(() => AI.buildPlan(audit({ batiments: [audit().batiments[0], audit().batiments[0]] }), []))));

// fichiers d'essai réels
const JSZip = require(path.join(root, "js/vendor/jszip.min.js"));
(async () => {
    for (const f of process.argv.slice(2)) {
        console.log("Fichier réel : " + path.basename(f));
        const zip = await JSZip.loadAsync(fs.readFileSync(f));
        const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir);
        const a = JSON.parse(await zip.file("audit.json").async("string"));
        const p = AI.buildPlan(a, names);
        const nPhotosZip = names.filter((n) => /^photos\/.*\.jpe?g$/i.test(n)).length;
        check(a.meta.hotel.nomReferentiel + " : toutes les photos du zip rattachées", p.photos.length === nPhotosZip && p.photosIgnorees.length === 0, { rattachees: p.photos.length, zip: nPhotosZip, ignorees: p.photosIgnorees });
        // même résultat sans manifeste ? (export natif de l'app)
        const b = JSON.parse(JSON.stringify(a)); delete b.photos;
        const q = AI.buildPlan(b, names);
        console.log("      sans manifeste : " + q.photos.length + "/" + nPhotosZip + " rattachées");
    }
    console.log(fails ? "\n" + fails + " échec(s)" : "\nTout est bon");
    process.exit(fails ? 1 : 0);
})();
