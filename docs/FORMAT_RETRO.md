# Format d'export Rétrocommissioning — ViZion → Bungalow 2

ViZion remplit les **13 fiches** (onglets oranges) du classeur **Outil_RC_V2.2.xlsm**
et exporte un dossier que l'artefact **Bungalow 2** utilise pour remplir le modèle Excel.

```
RC_<hotel>_<date-visite>.zip
├── retro.json            ← le contrat décrit ci-dessous
└── photos/
    ├── Ref01_Climatisation_general.jpg
    ├── Ref02_Eclairage_Puissance-installee.jpg
    └── …                 (maximum 40 emplacements dans le modèle)
```

Un export « JSON seul » (`RC_<hotel>_<date>.json`) est aussi possible.

## Principe : une liste d'écritures, rien à interpréter

`ecritures` est **la liste plate, complète et autoritaire** des cellules à écrire.
Bungalow 2 n'a pas à connaître la logique des fiches : il écrit chaque
`{feuille, cellule, valeur}` dans le classeur et ne touche à rien d'autre.

| Champ        | Rôle |
|--------------|------|
| `feuille`    | nom exact de l'onglet (`Climatisation`, `Electricité générale`, `Synthèse`, `Rapport`…) |
| `cellule`    | adresse A1 (toujours une cellule **de saisie** : jamais une formule, jamais une cellule fusionnée subordonnée) |
| `valeur`     | nombre, texte (`"Oui"`, `"Non"`, `"Bon"`…) ou symbole `☑`/`☐` (cases du Rapport) |
| `libelle`, `section`, `colonne`, `source` | informatifs (traçabilité, diagnostic) |
| `ecraseFormule` | la cellule du modèle contient une formule (défaut du modèle, ex. `ECS!D46`) : l'écraser par la valeur |
| `nouvelleLigne` | (Synthèse) la ligne est au-delà des 6 lignes libres : copier la mise en forme de la ligne précédente du tableau |

Les formules du modèle (consommation après actions, réductions, ratios…) ne sont **jamais écrites** :
Excel les recalcule. Exception volontaire : `ECS!D47` (cf. défauts du modèle ci-dessous).

## Structure complète

```jsonc
{
  "meta": {
    "format": "vizion-retrocommissioning", "formatVersion": 1,
    "modele": "Outil_RC_V2.2", "application": "ViZion",
    "exportDate": "...", "exportDateFormatted": "18/12/2026",
    "hotel": { "index": 3, "id": "le-kerveguen", "nomReferentiel": "...", "nom": "...", "commune": "..." },
    "agent": "Nom Prénom", "dateVisite": "2026-12-17"
  },
  "fiches": [                       // résumé par fiche (informatif)
    { "id": "clim", "feuille": "Climatisation", "titre": "Climatisation", "concernee": true,
      "avancement": { "attendus": 40, "renseignes": 31, "pourcent": 78 },
      "actions": { "retroCommissioning": ["…"], "mde": ["…"] },
      "aRemplirParWiffor":   [ { "cellule": "F4", "libelle": "Consommation annuelle…", "unite": "kWh/an" } ],
      "aRemplirParArtefact": [ { "cellule": "G36", "libelle": "Gain sur les actions…", "nature": "retro", "formule": false } ],
      "nombreDe": { "element": "piscine", "nombre": 3, "dansLeModele": 2 } }   // fiches Piscine / Jacuzzi seulement
  ],
  "synthese": {
    "feuille": "Synthèse",
    "pointsDeVerification": [ … ],  // les 27 points saisis dans ViZion
    "actionsRecensees": [ { "ligne": 36, "lot": "…", "point": "…", "action": "…", "source": "Piscine!C59", "nouvelleLigne": false } ]
  },
  "photos": {
    "feuille": "Photos", "max": 40,
    "liste": [ { "ref": 2, "fichier": "photos/Ref02_….jpg", "fiche": "Climatisation", "champ": "…",
                 "cellule": "D9", "legende": "…", "horsModele": false,
                 "emplacement": { "feuille": "Photos", "etiquette": "C4", "image": "C5" } } ]
  },
  "alertes": [ … ],                 // incohérences relevées par ViZion (information)
  "plaques": [ … ],                 // plaques signalétiques des pompes de filtration + calcul (voir plus bas)
  "extensions": [ … ],              // cellules des piscines / jacuzzis n°3 et + (voir plus bas), absent si ≤ 2
  "blocsSupplementaires": [ … ],
  "ecritures": [ { "feuille": "Piscine", "cellule": "C59", "valeur": "1 - Installer…", "libelle": "…" } ]
}
```

## Ce que les écritures couvrent

- **Fiches** : valeurs saisies (nombres, Oui/Non, Bon/Moyen/Mauvais, listes), choix multiples (une cellule par choix),
  champs masqués par un « Non » **non exportés**.
- **Actions** : écrites dans la cellule fusionnée `C…` sous la forme `n - texte` (n = 1..5), actions de
  rétro-commissioning puis MDE ; **gains** (kWh) dans les cellules « Gain sur les actions… ».
- **Commentaires** : colonne « Commentaires » de la fiche ; les références photo y sont ajoutées (`Réf. : 3, 4`).
  Une photo « générale » de fiche est rattachée au premier commentaire de la fiche.
- **Éclairage** : tableau Nombre × puissance unitaire ; ViZion saisit en W et **exporte en kW** (conversion déjà faite).
- **Synthèse** :
  - `A1` titre + nom de l'hôtel, `J4` agent, `J5` date de mise à jour ;
  - les **actions de l'audit** (rétro-commissioning et MDE de toutes les fiches retenues) recensées en lignes libres
    **36 à 41**, puis en nouvelles lignes (numérotation qui continue après 32) : colonnes B date, C lot,
    D point de vérification, J action à mener ;
  - les 27 points prédéfinis (lignes 9–35), colonnes B, E, G, H, I, J, K, L, M, N selon la saisie.
- **Rapport** : `A45` hôtel, `A46` date de visite, `A47` inspecteur ; cases `☑`/`☐` des fiches retenues
  (A49–A53, D49–D53, G50–G52). **Ne pas toucher aux autres cellules du Rapport** (formules).

## Ce que ViZion ne remplit plus (décembre 2026)

- **Consommations annuelles et ratios de consommation** (éclairage F4, piscine E4/E7/E13/E20/E26, chauffage D4/D57…,
  clim, ECS, froid…) : à remplir via **Wiffor**. Elles ne sont ni saisies ni exportées ; chaque fiche concernée les
  liste dans `aRemplirParWiffor` (cellule, libellé, unité).
- **Économies estimées** (gains rétro / MDE, consommation après actions, réduction) : à calculer par l'artefact
  Bungalow 2. Listées dans `aRemplirParArtefact` ; aucune écriture correspondante dans `ecritures`.
- La production photovoltaïque annuelle (PV D4) reste saisie dans ViZion (ce n'est pas une consommation).

## Piscines et jacuzzis en nombre variable

ViZion permet N piscines / N jacuzzis (1 à 8). Le modèle Excel n'a que **2 blocs** (piscine 1 / 2, jacuzzi 1 / 2).
- Cases « présent ? » : piscine 1 = `Oui` (E5) ; piscine 2 (E18) = `Oui` si N ≥ 2, sinon `Non` ; idem jacuzzi (E5 / E14).
- Éléments n°1 et n°2 : écritures normales dans `ecritures`.
- Éléments n°3 et suivants : cellules **copiées du bloc n°2** et exportées dans `extensions` :
  `{ feuille, bloc, instance, copieDe, celluleModele, valeur, libelle, section }` — `celluleModele` est la cellule
  du bloc n°`copieDe` (ex. `E21` = volume de la piscine 2 → volume de la piscine 3). `blocsSupplementaires` résume
  les blocs à créer (`{ feuille, bloc, copieDe, instances: [3, 4] }`).
- **À faire côté Excel / Bungalow 2** : insérer, sous le bloc n°2, autant de copies du bloc (lignes de description,
  entretien, performance — piscine : 18–30, 36–38, 49–57 ; jacuzzi : 14–22, 31–36, 41–43) que d'instances, copier
  formats et formules (références décalées), puis écrire `extensions`. Tant que ce n'est pas fait, le module
  Bungalow 2 les signale dans son rapport (`nonPlaces`) sans les écrire.

## Plaques signalétiques des pompes de filtration

La saisie d'une plaque (puissance, tension, intensité, débit) donne un bloc `plaques[]` :
`{ feuille, instance, pompe, celluleReponse, cellulePuissance, plaque{…}, calcul{ puissanceAbsorbeeW, methode, debitM3h,
debitSource, volumeM3, bornesM3h, dimensionnement, fiable }, sourceDonnees }`.
- Puissance absorbée = plaque absorbée, sinon U × I × cos φ (0,85 ; × √3 en triphasé), sinon puissance utile / 0,75.
- Dimensionnement : débit de la pompe comparé à ¼–½ du volume du bassin (règle du modèle). Débit lu sur la plaque =
  `fiable: true` ; sinon débit estimé (≈ 1,75 m³/h par 100 W absorbés) = indicatif seulement.
- `plaque.marque` et `plaque.modele` (texte ou `null`). Sans débit sur la plaque, un modèle présent dans
  `pompesCatalogue` (`js/retro-overlay.js`) donne `debitSource: "catalogue"` : débit annoncé à 10 mCE par des revendeurs,
  donc `fiable: false` (verdict indicatif, réponse « bien dimensionnée ? » jamais remplie automatiquement).
- ViZion remplit automatiquement la puissance de la pompe (E10 / E23…) et, si le débit vient de la plaque, la réponse
  « bien dimensionnée ? ». Le commentaire de la puissance rappelle la plaque et les photos de plaque (Réf.).
- Plaques déjà relevées sur les photos d'audit (Clos de la Rivière, marque seule pour Alamanda) reprises à la première ouverture de l'hôtel.

## Actions : liste TIPEE

Chaque ligne d'action de rétro-commissioning se choisit dans la liste TIPEE de la fiche (`js/retro-overlay.js`,
`actions`, repris de `rc.js` de Bungalow 2) ; texte exporté `n - CODE - libellé` (ou texte libre). Les lignes MDE
restent libres (remplies par l'artefact à partir de l'audit).

## Photos

- Numérotation **automatique** : fiches dans l'ordre des onglets, `_general` d'abord, puis champs dans l'ordre de la fiche.
- Nom : `Ref<NN>_<Fiche>_<Champ>.jpg` (sans accents, tirets). `NN` = numéro « Réf. : N » écrit dans le commentaire Excel.
- Placement dans l'onglet **Photos** : réf. N → cellule d'étiquette `["B","C","D","E"][(N-1)%4]` ligne `4 + 3·⌊(N-1)/4⌋`,
  image dans la ligne en dessous (même colonne), hauteur 100 pt. L'étiquette `Réf. : N` existe déjà dans le modèle.
  Au-delà de 40, `horsModele: true` (photo fournie dans le dossier mais sans emplacement).
- Le champ `legende` est facultatif : si présent, l'écrire à côté/sous l'étiquette ou dans le commentaire.

## Hypothèses à confirmer côté Bungalow 2

1. Valeurs de la Synthèse en `J4` (agent) et `J5` (date) — les étiquettes sont en `I4` / `I5`.
2. Les cellules GTB « Oui/Non » sont du texte `"Oui"` / `"Non"`.
3. Dates écrites en texte `jj/mm/aaaa`.
4. Macros du classeur (`ModRapport`) : elles ne font que la mise en page du Rapport ; conserver le `.xlsm` (`keep_vba`).

## Défauts constatés dans le modèle Outil_RC_V2.2 (à corriger à la source)

1. **ECS!D46/D47** : `D46` (« Température retour ») contient `=(D41-D45)` et « Ecart » `D47` n'a pas de formule →
   ViZion traite `D46` comme une saisie et écrit le calcul dans `D47`.
2. **Rapport!G165** (gain MDE chauffage) pointe `Chauffage!E77` (gain rétro) au lieu de `E78`.
2b. **Piscine!E50** (débit théorique de la pompe, Piscine 2) lit `F21` (colonne Commentaires) au lieu de `E21` (volume) :
    dès qu'un commentaire est saisi en F21 le résultat devient `#VALEUR!` (et `Rapport!F353` avec lui).
3. **Photovoltaique C5 / C6** : même libellé « Age de l'installation (ans) ».
4. Validations Oui/Non erronées sur des cellules numériques : Piscine `E13`, ECS `D74`, `D75`, `D95`, `D96`.
5. **Climatisation** colonne F : valeurs parasites « oui »/« non ».
6. **Synthèse** ligne 30 (Hottes) : pas de numéro.

## Régénérer / contrôler

```powershell
python -I scripts/build-retro-schema.py "<chemin>\Outil_RC_V2.2.xlsm" js/retro-schema.js Outil_RC_V2.2
node scripts/test-retro.js
```

Les écritures de test ne sortent jamais du schéma extrait du classeur (contrôlé par `test-retro.js`).

## Remplissage côté Bungalow 2 (module `bungalow2/rc-vizion.js`)

Module à ajouter à l'artefact (dépend de `rc.js` et JSZip) : `RCV.analyser(JSZip, classeur, json)` puis
`RCV.appliquer(JSZip, classeur, json, photos)` où `photos` = `{ "photos/Ref01_….jpg": Uint8Array }` lu dans le zip.

- écrit les `ecritures` avec le moteur de `rc.js` (XML des feuilles, macros/formules intactes) ;
- **Synthèse** : crée les lignes au-delà de 41 en copiant la mise en forme de la dernière ligne du tableau ;
- **Rapport** : écrit dans une seconde passe (`RC.ecrire` recopie l'onglet Rapport depuis son XML d'origine, une écriture directe y serait perdue) ;
- **Photos** : image posée sur la cellule `emplacement.image`, redimensionnée pour tenir dans la cellule, étiquette devenue `Réf. : N - Fiche` ;
  les photos `horsModele` ne sont pas placées ;
- rapport de passage : écritures faites, cellules refusées (`rates`), feuilles inconnues, cellules en formule, cellules déjà saisies écrasées.

Test hors ligne : `node bungalow2/test-import.js <rc.js> <Outil_RC.xlsm> <retro.json> <dossier photos> <sortie.xlsm>`
(vérifié le 18/12/2026 avec Excel : 968 écritures, 0 refusée, 40 photos placées, 48 actions en Synthèse lignes 36 à 83, 0 erreur de formule hors défaut E50 du modèle).
