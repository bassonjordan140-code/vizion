/* ============================================================
   ViZion — Rétrocommissioning : réglages propres à l'application,
   appliqués par-dessus le schéma généré à partir du classeur Outil_RC
   (js/retro-schema.js ne se modifie jamais à la main).

   Ce fichier dit :
   - quelles saisies ne se font PAS dans l'application (consommations
     annuelles = Wiffor ; économies = artefact Bungalow 2) ;
   - quelles questions disparaissent quand la réponse précédente est « Non » ;
   - les listes déroulantes, les puissances estimées de l'éclairage ;
   - le catalogue d'actions de niveau 1 de la plateforme TIPEE ;
   - les fiches où l'on peut ajouter des piscines / jacuzzis ;
   - les plaques signalétiques déjà lues sur les photos de l'audit.
============================================================ */

window.RETRO_OVERLAY = {

    /* ---------- 1. Hors application ---------- */

    // Champs dont le libellé commence ainsi : renseignés par Wiffor (mesures), pas sur le terrain.
    wiffor: /^(consommation annuelle|ratio de consommation)/i,

    /* ---------- 2. Questions qui dépendent d'une réponse « Oui » ----------
       [fiche, cellule masquée tant que..., cellule parente, valeur attendue].
       Une question masquée entraîne celles qui en dépendent (cascade). */
    deps: [
        ["elec", "D5", "D4", "Oui"],
        ["elec", "D6", "D4", "Oui"],
        ["elec", "D7", "D4", "Oui"],

        ["eclairage", "F20", "F19", "Oui"],
        ["eclairage", "F22", "F21", "Oui"],

        ["piscine", "E45", "E43", "Oui"],
        ["piscine", "E47", "E45", "Oui"],
        ["piscine", "E54", "E52", "Oui"],
        ["piscine", "E56", "E54", "Oui"],

        ["pv", "D21", "D10", "Oui"],

        ["lavage", "D9", "D8", "Oui"],
        ["lavage", "D14", "D7", "Oui"],
        ["lavage", "D15", "D7", "Oui"],

        ["gtb", "D28", "D27", "Oui"]
    ],

    // Visible si l'une OU l'autre des réponses est « Oui ».
    depsOu: [
        ["eclairage", "F23", [["F19", "Oui"], ["F21", "Oui"]]]
    ],

    /* ---------- 3. Listes déroulantes (mêmes choix que l'audit) ---------- */
    listes: {
        "piscine.E14": ["Pompe à chaleur", "Échangeur chaudière", "Solaire thermique", "Électrique direct", "Récupération de chaleur", "Autre"],
        "piscine.E27": ["Pompe à chaleur", "Échangeur chaudière", "Solaire thermique", "Électrique direct", "Récupération de chaleur", "Autre"]
    },

    /* ---------- 4. Éclairage : puissances unitaires estimées (W) ----------
       Les mêmes que dans l'audit et la mise à jour d'audit (LED 9, fluocompacte 18,
       tube fluorescent 36, halogène 50, sodium haute pression 150). Utilisées tant
       que la puissance n'est pas saisie : le total se calcule donc tout seul. */
    eclairage: {
        E7:  { defaut: 9,   choix: [5, 7, 9, 12, 18, 36] },
        E8:  { defaut: 36,  choix: [18, 28, 36, 58] },
        E9:  { defaut: 18,  choix: [11, 15, 18, 23] },
        E10: { defaut: 50,  choix: [20, 35, 50, 75, 100, 300] },
        E11: { defaut: 150, choix: [70, 100, 150, 250, 400] }
    },

    /* ---------- 5. Piscines et jacuzzis en nombre variable ----------
       Le modèle Excel n'a que deux blocs (1 et 2). Les suivants sont copiés
       du bloc 2 ; Bungalow 2 / l'Excel doivent savoir les accueillir
       (voir docs/FORMAT_RETRO.md, « Blocs supplémentaires »). */
    multi: {
        piscine: {
            libelle: "piscine", pluriel: "piscines", copieDe: 2, presence2: "E18",
            blocs: [
                { inst: 1, rows: [[5, 17], [33, 35], [40, 48]] },
                { inst: 2, rows: [[18, 30], [36, 38], [49, 57]] }
            ]
        },
        jacuzzi: {
            libelle: "jacuzzi", pluriel: "jacuzzis", copieDe: 2, presence2: "E14",
            blocs: [
                { inst: 1, rows: [[5, 13], [25, 30], [38, 40]] },
                { inst: 2, rows: [[14, 22], [31, 36], [41, 43]] }
            ]
        }
    },

    /* ---------- 6. Plaques signalétiques des pompes de filtration ----------
       Une fiche « plaque » est insérée avant chaque question « La pompe n est-elle
       bien dimensionnée ? ». [id, cellule de la réponse, n° de pompe, cellule du volume,
       cellule de la puissance de pompe, cellule « une autre pompe ? » (null pour la 1re)]. */
    pompes: {
        piscine: [
            ["piscine.X42", "E42", 1, "E8",  "E10", null],
            ["piscine.X44", "E44", 2, "E8",  "E10", "E43"],
            ["piscine.X46", "E46", 3, "E8",  "E10", "E45"],
            ["piscine.X48", "E48", 4, "E8",  "E10", "E47"],
            ["piscine.X51", "E51", 1, "E21", "E23", null],
            ["piscine.X53", "E53", 2, "E21", "E23", "E52"],
            ["piscine.X55", "E55", 3, "E21", "E23", "E54"],
            ["piscine.X57", "E57", 4, "E21", "E23", "E56"]
        ]
    },

    /* Débit de catalogue des pompes, pour les plaques qui n'indiquent pas le débit (cas courant).
       Débit annoncé à 10 m de hauteur (10 mCE), relevé chez des revendeurs (easypiscine, piscinemateriel,
       lespacepiscine), pas sur la fiche du constructeur : le verdict reste donc indicatif.
       Pour ajouter une pompe : une ligne { marque, modele, q }. */
    pompesCatalogue: [
        { marque: "AstralPool", modele: "Victoria Plus 0,75 cv", q: 11 },
        { marque: "AstralPool", modele: "Victoria Plus 1 cv", q: 16 },
        { marque: "AstralPool", modele: "Victoria Plus 1,5 cv", q: 21.5 },
        { marque: "AstralPool", modele: "Victoria Plus 2 cv", q: 26 },
        { marque: "AstralPool", modele: "Victoria Plus 3 cv", q: 34 }
    ],

    // Plaques déjà lues sur les photos de l'audit (écrites automatiquement dans l'app,
    // à la première ouverture du RC de l'hôtel). Clé = nom de l'hôtel dans hotels-data.js.
    plaquesConnues: {
        "Clos de la Rivière": {
            source: "audit 2026-05 : photos 037_piscine_1_pompe_plaque_0 et 034_piscine_1_chauffage_plaque",
            piscine: {
                pompes: [
                    // Speck Pumps AquaDrive, 230 V 50 Hz monophasé, sortie 450 W, 3,10 A, IP44, S1
                    { cell: "x:E42", m: "Speck Pumps", mod: "AquaDrive", p: 450, pt: "utile", u: 230, i: 3.1, ph: "mono" }
                ],
                // Pompe à chaleur Hayward ECPI15MA : puissance absorbée 1,48 kW, 6,4 A, R32
                chauffage: { E12: "Oui", E14: "Pompe à chaleur", E16: 1480 }
            }
        },
        // Seule l'étiquette de la marque se lit sur la photo : puissance, tension et intensité restent à relever.
        "Alamanda": {
            source: "audit : photo 059_piscine_1_pompe_0",
            piscine: { pompes: [{ cell: "x:E42", m: "AstralPool", mod: "Victoria Plus" }] }
        }
    },

    /* ---------- 7. Actions de niveau 1 de la plateforme TIPEE ----------
       Catalogue repris de l'outil BUNGALOW 2 (rc.js). Ligne écrite dans l'Excel :
       « n - CODE - libellé ». Chauffage : aucun code connu. */
    actions: {
        elec: {
            "ELEC TE-N1": "Etiqueter correctement l'ensemble des tableaux électriques",
            "ELEC SYN-N1": "Mettre en place un synoptique de l'installation",
            "ELEC CONT-EDF-N1": "Optimisation du contrat électrique"
        },
        eclairage: {
            "ECL ZON-N1": "Vérifier le zonage de l'éclairage",
            "ECL CMD-N1": "Vérifier la fonctionnalité des commandes (détecteurs de présence, gradateurs…)",
            "ECL TBP-N1": "Vérifier la temporisation des boutons poussoirs",
            "ECL FREQ-N1": "Ajuster la périodicité de vérification des commandes",
            "ECL STK-N1": "Prévoir un stock de luminaires de remplacement des luminaires défaillants",
            "ECL HORL-N1": "Action sur le temps d'éclairage des luminaires"
        },
        piscine: {
            "PISC ENT-N1": "Réaliser un entretien régulier en interne",
            "PISC CE-N1": "Mise en place d'un contrat d'entretien / maintenance externe",
            "PISC FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation",
            "PISC POMP-N1": "Vérifier et ajuster le débit de la pompe de circulation (1/4 à 1/2 du volume de la piscine)",
            "PISC DIM-N1": "Vérifier le dimensionnement de la pompe de circulation",
            "PISC TC-N1": "Abaissement de la température de consigne des piscines et jacuzzi",
            "PISC HORL-N1": "Programmation horaire des PAC des piscines et jacuzzi",
            "PISC FILT-N1": "Action sur le débit et la durée de filtration des pompes des piscines et jacuzzi",
            "PISC PAC-N1": "Changement de priorité PAC et résistance sur réglage des températures de consigne du jacuzzi"
        },
        jacuzzi: {
            "JAC ENT-N1": "Réaliser un entretien régulier en interne",
            "JAC CE-N1": "Mise en place d'un contrat d'entretien / maintenance externe",
            "JAC FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation",
            "JAC VOL-N1": "Limiter le remplacement des volumes d'eau annuels"
        },
        ventilation: {
            "VEN CE-N1": "Mise en place d'un contrat d'entretien / maintenance",
            "VEN FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation",
            "VEN FILT-N1": "Ajuster la périodicité de l'entretien des filtres",
            "VEN SYN-N1": "Mettre en place un synoptique de l'installation",
            "VEN DEB-N1": "Ajuster les débits de soufflage",
            "VEN TS-N1": "Ajuster les températures de soufflage",
            "VEN STOP-N1": "Arrêter l'installation en période d'inoccupation (sonde CO2, horloge)",
            "VEN CTA-N1": "Remise en marche de la centrale de traitement d'air (CTA)"
        },
        clim: {
            "CLIM CE-N1": "Mise en place d'un contrat d'entretien / maintenance",
            "CLIM FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation",
            "CLIM SYN-N1": "Mettre en place un synoptique de l'installation",
            "CLIM TC-N1": "Corriger / Ajuster les températures de consigne",
            "CLIM FCT-N1": "Réduire les temps de fonctionnement de l'installation",
            "CLIM STOP-N1": "Arrêt de la climatisation dans les locaux techniques et cuisines",
            "CLIM TEG-N1": "Optimisation de la température d'eau glacée",
            "CLIM GEST-N1": "Meilleure gestion de la climatisation des espaces communs en période d'inoccupation"
        },
        chauffage: {},
        ecs: {
            "ECS CE-N1": "Mise en place d'un contrat d'entretien / maintenance",
            "ECS FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation",
            "ECS FREQ CAPT-N1": "Ajuster la périodicité de l'entretien des capteurs solaires",
            "ECS FREQ POMP-N1": "Ajuster la périodicité de l'entretien des pompes de circulation",
            "ECS SYN-N1": "Mettre en place un synoptique de l'installation",
            "ECS PROD-N1": "Inspections de l'installation de production d'eau chaude",
            "ECS NET-N1": "Nettoyer les capteurs solaires",
            "ECS TC-N1": "Ajuster les températures de consigne du ballon ECS",
            "ECS STOP-N1": "Coupure des chauffe-eaux électriques en période d'inoccupation",
            "ECS REC-N1": "Augmentation de la température de bouclage"
        },
        pv: {
            "PV CE-N1": "Mise en place d'un contrat d'entretien / maintenance",
            "PV FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation",
            "PV NET-N1": "Nettoyer les panneaux photovoltaïques",
            "PV OND-N1": "Vérifier régulièrement les batteries des onduleurs",
            "PV SYN-N1": "Mettre en place un synoptique de l'installation"
        },
        froid: {
            "CUIF CE-N1": "Mise en place d'un contrat d'entretien / maintenance",
            "CUIF FREQ-N1": "Ajuster la périodicité de l'entretien de l'installation"
        },
        cuisson: {
            "CUIS FREQ-N1": "Ajuster la période d'utilisation de la hotte à la période de cuisson",
            "CUIS STOP-N1": "Arrêt systématique de l'ensemble des appareils de cuisson entre les services"
        },
        lavage: {
            "CUISL SENS-N1": "Sensibiliser le personnel aux durées de fonctionnement des machines à laver",
            "CUISL CYL-N1": "Optimiser les cycles de lavage avec des machines pleines"
        },
        gtb: {
            "OPT CE-N1": "Mise en place d'un contrat d'entretien / maintenance",
            "OPT IND-N1": "Vérifier la pertinence des indicateurs clés",
            "OPT ANA-N1": "Mettre en place une analyse régulière des indicateurs",
            "OPT CONT-N1": "Optimisation du contrat élec"
        }
    },

    // Constat défavorable (réponse défavorable à cette question) → code proposé par le bouton « + action ».
    // Même logique que l'analyse automatique de BUNGALOW 2.
    codesConstat: {
        "elec.D10": "ELEC TE-N1", "elec.D14": "ELEC SYN-N1",
        "eclairage.F17": "ECL STK-N1", "eclairage.F20": "ECL CMD-N1", "eclairage.F22": "ECL TBP-N1",
        "piscine.E34": "PISC ENT-N1", "piscine.E37": "PISC ENT-N1",
        "piscine.E35": "PISC CE-N1", "piscine.E38": "PISC CE-N1",
        "piscine.E42": "PISC DIM-N1", "piscine.E44": "PISC DIM-N1", "piscine.E46": "PISC DIM-N1", "piscine.E48": "PISC DIM-N1",
        "piscine.E51": "PISC DIM-N1", "piscine.E53": "PISC DIM-N1", "piscine.E55": "PISC DIM-N1", "piscine.E57": "PISC DIM-N1",
        "ventilation.E18": "VEN CE-N1", "ventilation.E26": "VEN CE-N1", "ventilation.E34": "VEN CE-N1",
        "ventilation.E19": "VEN FILT-N1", "ventilation.E27": "VEN FILT-N1", "ventilation.E35": "VEN FILT-N1",
        "ventilation.E23": "VEN SYN-N1", "ventilation.E31": "VEN SYN-N1", "ventilation.E39": "VEN SYN-N1",
        "clim.D30": "CLIM CE-N1", "clim.D43": "CLIM CE-N1", "clim.D57": "CLIM CE-N1",
        "clim.D49": "CLIM SYN-N1", "clim.D63": "CLIM SYN-N1",
        "ecs.D30": "ECS CE-N1", "ecs.D51": "ECS CE-N1", "ecs.D77": "ECS CE-N1", "ecs.D98": "ECS CE-N1",
        "ecs.D53": "ECS FREQ CAPT-N1",
        "ecs.D32": "ECS FREQ POMP-N1", "ecs.D58": "ECS FREQ POMP-N1", "ecs.D79": "ECS FREQ POMP-N1", "ecs.D100": "ECS FREQ POMP-N1",
        "ecs.D38": "ECS SYN-N1", "ecs.D64": "ECS SYN-N1", "ecs.D85": "ECS SYN-N1", "ecs.D106": "ECS SYN-N1",
        "ecs.D55": "ECS NET-N1",
        "pv.D15": "PV CE-N1", "pv.D17": "PV FREQ-N1", "pv.D21": "PV OND-N1", "pv.D23": "PV SYN-N1",
        "froid.D92": "CUIF CE-N1",
        "cuisson.D13": "CUIS FREQ-N1",
        "lavage.D15": "CUISL SENS-N1",
        "gtb.D26": "OPT CE-N1", "gtb.D27": "OPT IND-N1", "gtb.D28": "OPT ANA-N1"
    }
};
