/* Test hors ligne du remplissage d'un outil RC depuis un export ViZion, avec le moteur de BUNGALOW 2.
   Usage : node bungalow2/test-import.js <rc.js de l'artefact> <Outil_RC.xlsm vierge> <retro.json> <dossier photos> <sortie.xlsm>
   rc.js = outils/rc.js de l'artefact BUNGALOW 2 (à enregistrer à côté ; non versionné ici). */
const fs = require("fs"), vm = require("vm"), path = require("path");
const [rcjs, modele, jsonPath, photosDir, sortie] = process.argv.slice(2);
if (!sortie) { console.error("Usage : voir l'en-tête du fichier."); process.exit(2); }
const JSZip = require(path.join(__dirname, "..", "js", "vendor", "jszip.min.js"));
const g = { console, TextDecoder, TextEncoder, Math }; g.window = g; vm.createContext(g);
vm.runInContext(fs.readFileSync(rcjs, "utf8"), g);
vm.runInContext(fs.readFileSync(path.join(__dirname, "rc-vizion.js"), "utf8"), g);
(async () => {
    const J = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    const photos = {};
    for (const p of (J.photos && J.photos.liste) || []) {
        const f = path.join(photosDir, path.basename(p.fichier));
        if (fs.existsSync(f)) photos[p.fichier] = new Uint8Array(fs.readFileSync(f));
    }
    const r = await g.RCV.appliquer(JSZip, fs.readFileSync(modele), J, photos);
    const rap = r.rapport;
    console.log(JSON.stringify({ ecritures: rap.ecritures, rates: rap.rates, feuillesInconnues: rap.inconnues, surFormule: rap.surFormule,
        ecrases: rap.ecrases.length, detailEcrases: rap.ecrases.slice(0,5), lignesSyntheseAjoutees: rap.lignesSyntheseAjoutees, photos: rap.photos, nonPlaces: rap.nonPlaces, aRemplirParWiffor: rap.aRemplirParWiffor.length + " fiche(s)", aRemplirParArtefact: rap.aRemplirParArtefact.length + " fiche(s)" }, null, 1));
    fs.writeFileSync(sortie, r.out);
    process.exit(rap.rates.length || rap.inconnues.length || rap.surFormule.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
