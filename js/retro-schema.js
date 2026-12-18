/* Généré par scripts/build-retro-schema.py à partir de Outil_RC_V2.2 — ne pas modifier à la main. */
window.RETRO_SCHEMA = {
 "modele": "Outil_RC_V2.2",
 "fiches": [
  {
   "id": "elec",
   "feuille": "Electricité générale",
   "titre": "Électricité générale",
   "caseRapport": "A49",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "elec.D4",
     "label": "Présence d'un groupe électrogène",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "elec.D5",
     "label": "Puissance du groupe électrogène (kVA)",
     "cell": "D5",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E5",
     "type": "nombre",
     "unite": "kVA"
    },
    {
     "k": "field",
     "id": "elec.D6",
     "label": "Consommation groupe électrogène (l/an)",
     "cell": "D6",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E6",
     "type": "nombre",
     "unite": "l/an"
    },
    {
     "k": "calc",
     "id": "elec.D7",
     "label": "Consommation groupe électrogène (kWh/an) avec PCI de 9,9 kWh/L",
     "cell": "D7",
     "formula": "D6*9.9",
     "unite": "kWh/an",
     "groupe": null
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "INSTALLATION",
     "id": "elec.G9",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "elec.D10",
     "label": "Le TGBT et les tableaux divisionnaires sont-ils correctement étiquettés?",
     "cell": "D10",
     "groupe": "elec.G9",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E10",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "elec.D11",
     "label": "L'installation présente t-elle des risques ? Si oui, préciser les risques (absence de plastron, cables mal connectés ou dénudés)?",
     "cell": "D11",
     "groupe": "elec.G9",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E11",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "elec.D12",
     "label": "Les tableaux sont-ils munis de compteurs? Si oui, indiquer les postes mesurés dans les commentaires.",
     "cell": "D12",
     "groupe": "elec.G9",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E12",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SYNOPTIQUE",
     "id": "elec.G13",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "elec.D14",
     "label": "Un synoptique de l'installation est-il présent? Si, oui, préciser s'il est à jour dans espace commentaire.",
     "cell": "D14",
     "groupe": "elec.G13",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E14",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "elec.C16",
     "nature": "retro",
     "n": 1,
     "cell": "C16",
     "prefixe": "1 -"
    },
    {
     "k": "action",
     "id": "elec.C17",
     "nature": "retro",
     "n": 2,
     "cell": "C17",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "elec.C18",
     "nature": "retro",
     "n": 3,
     "cell": "C18",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "elec.C19",
     "nature": "retro",
     "n": 4,
     "cell": "C19",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "elec.C20",
     "nature": "retro",
     "n": 5,
     "cell": "C20",
     "prefixe": "5 - "
    }
   ]
  },
  {
   "id": "eclairage",
   "feuille": "Eclairage",
   "titre": "Éclairage",
   "caseRapport": "A50",
   "colCommentaires": "G",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "eclairage.F4",
     "label": "Consommation annuelle Eclairage (kWh/an) :",
     "cell": "F4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "G4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "DÉTAILS SUR L'ÉCLAIRAGE",
     "id": "eclairage.G5",
     "presence": null,
     "cle": "détails sur l'éclairage"
    },
    {
     "k": "ligne2",
     "id": "eclairage.C7",
     "label": "LED",
     "cellA": "D7",
     "cellB": "E7",
     "calc": "F7",
     "labelA": "Nombre",
     "labelB": "Puissance unitaire (W)",
     "convertitWversKw": true,
     "groupe": "eclairage.G5"
    },
    {
     "k": "ligne2",
     "id": "eclairage.C8",
     "label": "Fluorescent",
     "cellA": "D8",
     "cellB": "E8",
     "calc": "F8",
     "labelA": "Nombre",
     "labelB": "Puissance unitaire (W)",
     "convertitWversKw": true,
     "groupe": "eclairage.G5"
    },
    {
     "k": "ligne2",
     "id": "eclairage.C9",
     "label": "Fluocompact",
     "cellA": "D9",
     "cellB": "E9",
     "calc": "F9",
     "labelA": "Nombre",
     "labelB": "Puissance unitaire (W)",
     "convertitWversKw": true,
     "groupe": "eclairage.G5"
    },
    {
     "k": "ligne2",
     "id": "eclairage.C10",
     "label": "Halogène",
     "cellA": "D10",
     "cellB": "E10",
     "calc": "F10",
     "labelA": "Nombre",
     "labelB": "Puissance unitaire (W)",
     "convertitWversKw": true,
     "groupe": "eclairage.G5"
    },
    {
     "k": "ligne2",
     "id": "eclairage.C11",
     "label": "SHP",
     "cellA": "D11",
     "cellB": "E11",
     "calc": "F11",
     "labelA": "Nombre",
     "labelB": "Puissance unitaire (W)",
     "convertitWversKw": true,
     "groupe": "eclairage.G5"
    },
    {
     "k": "calc",
     "id": "eclairage.F12",
     "label": "Puissance totale",
     "cell": "F12",
     "formula": "SUM(F7:F11)",
     "unite": "kW",
     "groupe": "eclairage.G5"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "eclairage.G14",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "eclairage.F15",
     "label": "L'hôtel a-t-il fait l'objet d'un relamping ? Si oui, préciser la date.",
     "cell": "F15",
     "groupe": null,
     "groupe2": "eclairage.G14",
     "section": "Entretien/Maintenance",
     "comment": "G15",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "eclairage.F16",
     "label": "Les luminaires sont-ils facilement accessibles?",
     "cell": "F16",
     "groupe": null,
     "groupe2": "eclairage.G14",
     "section": "Entretien/Maintenance",
     "comment": "G16",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "eclairage.F17",
     "label": "L'hôtel dispose t-il d'un stock pour le remplacment des luminaires défaillants ?",
     "cell": "F17",
     "groupe": null,
     "groupe2": "eclairage.G14",
     "section": "Entretien/Maintenance",
     "comment": "G17",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "COMMANDES",
     "id": "eclairage.G18",
     "presence": null,
     "cle": "commandes"
    },
    {
     "k": "field",
     "id": "eclairage.F19",
     "label": "Des détecteurs sont-ils présents?",
     "cell": "F19",
     "groupe": "eclairage.G18",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "G19",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "eclairage.F20",
     "label": "Sont-ils fonctionnels et correctement calibrés",
     "cell": "F20",
     "groupe": "eclairage.G18",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "G20",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "eclairage.F21",
     "label": "Des boutons poussoirs sont-ils présents?",
     "cell": "F21",
     "groupe": "eclairage.G18",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "G21",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "eclairage.F22",
     "label": "La temporisation des boutons poussoirs est-elle adaptée à l'usage",
     "cell": "F22",
     "groupe": "eclairage.G18",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "G22",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "eclairage.F23",
     "label": "Quelle est la périodicité de vérification des commandes ?",
     "cell": "F23",
     "groupe": "eclairage.G18",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "G23",
     "type": "texte"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "eclairage.C25",
     "nature": "retro",
     "n": 1,
     "cell": "C25",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "eclairage.C26",
     "nature": "retro",
     "n": 2,
     "cell": "C26",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "eclairage.C27",
     "nature": "retro",
     "n": 3,
     "cell": "C27",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "eclairage.C28",
     "nature": "retro",
     "n": 4,
     "cell": "C28",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "eclairage.C29",
     "nature": "retro",
     "n": 5,
     "cell": "C29",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "eclairage.C30",
     "nature": "mde",
     "n": 1,
     "cell": "C30",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "eclairage.C31",
     "nature": "mde",
     "n": 2,
     "cell": "C31",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "eclairage.C32",
     "nature": "mde",
     "n": 3,
     "cell": "C32",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "eclairage.C33",
     "nature": "mde",
     "n": 4,
     "cell": "C33",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "eclairage.C34",
     "nature": "mde",
     "n": 5,
     "cell": "C34",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "eclairage.G36",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "G36",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "eclairage.G37",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "G37",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "eclairage.G38",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "G38",
     "formula": "F4-(G36+G37)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "eclairage.G39",
     "label": "Réduction de la consommation du poste éclairage :",
     "cell": "G39",
     "formula": "IFERROR(ROUND((G36+G37),0) & \" kWh / \" & ROUND(((F4-G38)/F4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "piscine",
   "feuille": "Piscine",
   "titre": "Piscine",
   "caseRapport": "A51",
   "colCommentaires": "F",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "piscine.E4",
     "label": "Consommation annuelle Piscine (kWh/an) :",
     "cell": "E4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "PISCINE 1",
     "id": "piscine.G5",
     "presence": "E5",
     "cle": "piscine 1"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Filtration",
     "id": "piscine.G6",
     "presence": null,
     "cle": "filtration"
    },
    {
     "k": "field",
     "id": "piscine.E7",
     "label": "Consommation annuelle de la filtration (kWh/an) :",
     "cell": "E7",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G6",
     "section": "Caractéristiques principales",
     "comment": "F7",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "piscine.E8",
     "label": "Volume (m3)",
     "cell": "E8",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G6",
     "section": "Caractéristiques principales",
     "comment": "F8",
     "type": "nombre",
     "unite": "m3"
    },
    {
     "k": "field",
     "id": "piscine.E9",
     "label": "Période de la filtration (h/jour)",
     "cell": "E9",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G6",
     "section": "Caractéristiques principales",
     "comment": "F9",
     "type": "nombre",
     "unite": "h/jour"
    },
    {
     "k": "field",
     "id": "piscine.E10",
     "label": "Puissance de la pompe (W)",
     "cell": "E10",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G6",
     "section": "Caractéristiques principales",
     "comment": "F10",
     "type": "nombre",
     "unite": "W"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Chauffage",
     "id": "piscine.G11",
     "presence": null,
     "cle": "chauffage"
    },
    {
     "k": "field",
     "id": "piscine.E12",
     "label": "Est-ce-que la pisicine est chauffée ?",
     "cell": "E12",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G11",
     "section": "Caractéristiques principales",
     "comment": "F12",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E13",
     "label": "Consommation annuelle du chauffage (kWh/an) :",
     "cell": "E13",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G11",
     "section": "Caractéristiques principales",
     "comment": "F13",
     "noteModele": "Le modèle impose Oui/Non sur cette cellule alors qu'elle attend un nombre.",
     "type": "nombre",
     "unite": "kWh/an",
     "showIf": {
      "cell": "E12",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E14",
     "label": "Type de chauffe",
     "cell": "E14",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G11",
     "section": "Caractéristiques principales",
     "comment": "F14",
     "type": "texte",
     "showIf": {
      "cell": "E12",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E15",
     "label": "Période de Chauffe",
     "cell": "E15",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G11",
     "section": "Caractéristiques principales",
     "comment": "F15",
     "type": "texte",
     "showIf": {
      "cell": "E12",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E16",
     "label": "Puissance (W):",
     "cell": "E16",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G11",
     "section": "Caractéristiques principales",
     "comment": "F16",
     "type": "nombre",
     "unite": "W",
     "showIf": {
      "cell": "E12",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E17",
     "label": "Température de l'eau (°C)",
     "cell": "E17",
     "groupe": "piscine.G5",
     "groupe2": "piscine.G11",
     "section": "Caractéristiques principales",
     "comment": "F17",
     "type": "nombre",
     "unite": "°C",
     "showIf": {
      "cell": "E12",
      "eq": "Oui"
     }
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "PISCINE 2",
     "id": "piscine.G18",
     "presence": "E18",
     "cle": "piscine 2"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Filtration",
     "id": "piscine.G19",
     "presence": null,
     "cle": "filtration"
    },
    {
     "k": "field",
     "id": "piscine.E20",
     "label": "Consommation annuelle de la filtration (kWh/an) :",
     "cell": "E20",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G19",
     "section": "Caractéristiques principales",
     "comment": "F20",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "piscine.E21",
     "label": "Volume (m3)",
     "cell": "E21",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G19",
     "section": "Caractéristiques principales",
     "comment": "F21",
     "type": "nombre",
     "unite": "m3"
    },
    {
     "k": "field",
     "id": "piscine.E22",
     "label": "Période de la filtration (h/jour)",
     "cell": "E22",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G19",
     "section": "Caractéristiques principales",
     "comment": "F22",
     "type": "nombre",
     "unite": "h/jour"
    },
    {
     "k": "field",
     "id": "piscine.E23",
     "label": "Puissance de la pompe (W)",
     "cell": "E23",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G19",
     "section": "Caractéristiques principales",
     "comment": "F23",
     "type": "nombre",
     "unite": "W"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Chauffage",
     "id": "piscine.G24",
     "presence": null,
     "cle": "chauffage"
    },
    {
     "k": "field",
     "id": "piscine.E25",
     "label": "Est-ce-que la pisicine est chauffée ?",
     "cell": "E25",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G24",
     "section": "Caractéristiques principales",
     "comment": "F25",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E26",
     "label": "Consommation annuelle du chauffage (kWh/an) :",
     "cell": "E26",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G24",
     "section": "Caractéristiques principales",
     "comment": "F26",
     "type": "nombre",
     "unite": "kWh/an",
     "showIf": {
      "cell": "E25",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E27",
     "label": "Type de chauffe",
     "cell": "E27",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G24",
     "section": "Caractéristiques principales",
     "comment": "F27",
     "type": "texte",
     "showIf": {
      "cell": "E25",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E28",
     "label": "Période de Chauffe",
     "cell": "E28",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G24",
     "section": "Caractéristiques principales",
     "comment": "F28",
     "type": "texte",
     "showIf": {
      "cell": "E25",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E29",
     "label": "Puissance (W):",
     "cell": "E29",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G24",
     "section": "Caractéristiques principales",
     "comment": "F29",
     "type": "nombre",
     "unite": "W",
     "showIf": {
      "cell": "E25",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E30",
     "label": "Température de l'eau (°C)",
     "cell": "E30",
     "groupe": "piscine.G18",
     "groupe2": "piscine.G24",
     "section": "Caractéristiques principales",
     "comment": "F30",
     "type": "nombre",
     "unite": "°C",
     "showIf": {
      "cell": "E25",
      "eq": "Oui"
     }
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "piscine.G32",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "PISCINE 1",
     "id": "piscine.G33",
     "presence": null,
     "cle": "piscine 1",
     "suit": "piscine.G5"
    },
    {
     "k": "field",
     "id": "piscine.E34",
     "label": "L'installation fait-elle l'objet d'un d'entretien régulier par l'hôtel? Si oui, indiquer la périodicité de l'entretien dans l'espace commentaire",
     "cell": "E34",
     "groupe": null,
     "groupe2": "piscine.G33",
     "section": "Entretien/Maintenance",
     "comment": "F34",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "piscine.E35",
     "label": "L'installation fait-elle l'objet d'un d'entretien régulier par un pisciniste ? Si oui, indiquer la périodicité de l'entretien dans l'espace commentaire",
     "cell": "E35",
     "groupe": null,
     "groupe2": "piscine.G33",
     "section": "Entretien/Maintenance",
     "comment": "F35",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "PISCINE 2",
     "id": "piscine.G36",
     "presence": null,
     "cle": "piscine 2",
     "suit": "piscine.G18"
    },
    {
     "k": "field",
     "id": "piscine.E37",
     "label": "L'installation fait-elle l'objet d'un d'entretien régulier par l'hôtel? Si oui, indiquer la périodicité de l'entretien dans l'espace commentaire",
     "cell": "E37",
     "groupe": null,
     "groupe2": "piscine.G36",
     "section": "Entretien/Maintenance",
     "comment": "F37",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "piscine.E38",
     "label": "L'installation fait-elle l'objet d'un d'entretien régulier par un pisciniste ? Si oui, indiquer la périodicité de l'entretien dans l'espace commentaire",
     "cell": "E38",
     "groupe": null,
     "groupe2": "piscine.G36",
     "section": "Entretien/Maintenance",
     "comment": "F38",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Performance de l'installation"
    },
    {
     "k": "sub",
     "nom": "Théorique"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "PISCINE 1",
     "id": "piscine.G40",
     "presence": null,
     "cle": "piscine 1",
     "suit": "piscine.G5"
    },
    {
     "k": "calc",
     "id": "piscine.E41",
     "label": "Débit théorique de la pompe (entre 1/4 et 1/2 du volume de la piscine) (m3/h) :",
     "cell": "E41",
     "formula": " \"TR4 : \" & ROUND((E8/4),0)&\" m3 / TR2 : \"& ROUND((E8/2),0)&\" m3\"",
     "unite": "m3/h",
     "groupe": null
    },
    {
     "k": "field",
     "id": "piscine.E42",
     "label": "La pompe 1 est-elle bien dimensionnée?",
     "cell": "E42",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F42",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E43",
     "label": "L'établissement possèdent une deuxième pompe de filtration",
     "cell": "E43",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F43",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E44",
     "label": "La pompe 2 est-elle bien dimensionnée?",
     "cell": "E44",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F44",
     "type": "oui_non",
     "showIf": {
      "cell": "E43",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E45",
     "label": "L'établissement possèdent une troisième pompe de filtration",
     "cell": "E45",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F45",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E46",
     "label": "La pompe 3 est-elle bien dimensionnée?",
     "cell": "E46",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F46",
     "type": "oui_non",
     "showIf": {
      "cell": "E45",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E47",
     "label": "L'établissement possèdent une quatrième pompe de filtration",
     "cell": "E47",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F47",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E48",
     "label": "La pompe 4 est-elle bien dimensionnée?",
     "cell": "E48",
     "groupe": null,
     "groupe2": "piscine.G40",
     "section": "Performance de l'installation",
     "comment": "F48",
     "type": "oui_non",
     "showIf": {
      "cell": "E47",
      "eq": "Oui"
     }
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "PISCINE 2",
     "id": "piscine.G49",
     "presence": null,
     "cle": "piscine 2",
     "suit": "piscine.G18"
    },
    {
     "k": "calc",
     "id": "piscine.E50",
     "label": "Débit théorique de la pompe (entre 1/4 et 1/2 du volume de la piscine) (m3/h) :",
     "cell": "E50",
     "formula": " \"TR4 : \" & ROUND((E21/4),0)&\" m3 / TR2 : \"& ROUND((E21/2),0)&\" m3\"",
     "unite": "m3/h",
     "groupe": null,
     "noteModele": "Le modèle calcule ce débit sur F21 (colonne Commentaires) au lieu de E21 (volume) : le résultat Excel est faux/0 ; corrigez la formule d'E50 dans le modèle."
    },
    {
     "k": "field",
     "id": "piscine.E51",
     "label": "La pompe 1 est-elle bien dimensionnée?",
     "cell": "E51",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F51",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E52",
     "label": "L'établissement possèdent une deuxième pompe de filtration",
     "cell": "E52",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F52",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E53",
     "label": "La pompe 2 est-elle bien dimensionnée?",
     "cell": "E53",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F53",
     "type": "oui_non",
     "showIf": {
      "cell": "E52",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E54",
     "label": "L'établissement possèdent une troisième pompe de filtration",
     "cell": "E54",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F54",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E55",
     "label": "La pompe 3 est-elle bien dimensionnée?",
     "cell": "E55",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F55",
     "type": "oui_non",
     "showIf": {
      "cell": "E54",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "piscine.E56",
     "label": "L'établissement possèdent une quatrième pompe de filtration",
     "cell": "E56",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F56",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "piscine.E57",
     "label": "La pompe 4 est-elle bien dimensionnée?",
     "cell": "E57",
     "groupe": null,
     "groupe2": "piscine.G49",
     "section": "Performance de l'installation",
     "comment": "F57",
     "type": "oui_non",
     "showIf": {
      "cell": "E56",
      "eq": "Oui"
     }
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "piscine.C59",
     "nature": "retro",
     "n": 1,
     "cell": "C59",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "piscine.C60",
     "nature": "retro",
     "n": 2,
     "cell": "C60",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "piscine.C61",
     "nature": "retro",
     "n": 3,
     "cell": "C61",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "piscine.C62",
     "nature": "retro",
     "n": 4,
     "cell": "C62",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "piscine.C63",
     "nature": "retro",
     "n": 5,
     "cell": "C63",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "piscine.C64",
     "nature": "mde",
     "n": 1,
     "cell": "C64",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "piscine.C65",
     "nature": "mde",
     "n": 2,
     "cell": "C65",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "piscine.C66",
     "nature": "mde",
     "n": 3,
     "cell": "C66",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "piscine.C67",
     "nature": "mde",
     "n": 4,
     "cell": "C67",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "piscine.C68",
     "nature": "mde",
     "n": 5,
     "cell": "C68",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "piscine.F70",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "F70",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "piscine.F71",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "F71",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "piscine.F72",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "F72",
     "formula": "E4-(F70+F71)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "piscine.F73",
     "label": "Réduction de la consommation du poste piscine :",
     "cell": "F73",
     "formula": "IFERROR(ROUND((F70+F71),0) & \" kWh / \" & ROUND(((E4-F72)/E4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "jacuzzi",
   "feuille": "Jacuzzi",
   "titre": "Jacuzzi",
   "caseRapport": "A52",
   "colCommentaires": "F",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "jacuzzi.E4",
     "label": "Consommation annuelle Jacuzzi (kWh/an) :",
     "cell": "E4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "JACUZZI 1",
     "id": "jacuzzi.G5",
     "presence": "E5",
     "cle": "jacuzzi 1"
    },
    {
     "k": "field",
     "id": "jacuzzi.E6",
     "label": "Nombre de jacuzzi",
     "cell": "E6",
     "groupe": "jacuzzi.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F6",
     "type": "nombre"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Filtration",
     "id": "jacuzzi.G7",
     "presence": null,
     "cle": "filtration"
    },
    {
     "k": "field",
     "id": "jacuzzi.E8",
     "label": "Volume total (m3)",
     "cell": "E8",
     "groupe": "jacuzzi.G5",
     "groupe2": "jacuzzi.G7",
     "section": "Caractéristiques principales",
     "comment": "F8",
     "type": "nombre",
     "unite": "m3"
    },
    {
     "k": "field",
     "id": "jacuzzi.E9",
     "label": "Période de la filtration (h/jour)",
     "cell": "E9",
     "groupe": "jacuzzi.G5",
     "groupe2": "jacuzzi.G7",
     "section": "Caractéristiques principales",
     "comment": "F9",
     "type": "nombre",
     "unite": "h/jour"
    },
    {
     "k": "field",
     "id": "jacuzzi.E10",
     "label": "Puissance de la pompe (W)",
     "cell": "E10",
     "groupe": "jacuzzi.G5",
     "groupe2": "jacuzzi.G7",
     "section": "Caractéristiques principales",
     "comment": "F10",
     "type": "nombre",
     "unite": "W"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Chauffage",
     "id": "jacuzzi.G11",
     "presence": null,
     "cle": "chauffage"
    },
    {
     "k": "field",
     "id": "jacuzzi.E12",
     "label": "Puissance (W):",
     "cell": "E12",
     "groupe": "jacuzzi.G5",
     "groupe2": "jacuzzi.G11",
     "section": "Caractéristiques principales",
     "comment": "F12",
     "type": "nombre",
     "unite": "W"
    },
    {
     "k": "field",
     "id": "jacuzzi.E13",
     "label": "Température de l'eau (°C)",
     "cell": "E13",
     "groupe": "jacuzzi.G5",
     "groupe2": "jacuzzi.G11",
     "section": "Caractéristiques principales",
     "comment": "F13",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "JACUZZI 2",
     "id": "jacuzzi.G14",
     "presence": "E14",
     "cle": "jacuzzi 2"
    },
    {
     "k": "field",
     "id": "jacuzzi.E15",
     "label": "Nombre de jacuzzi",
     "cell": "E15",
     "groupe": "jacuzzi.G14",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F15",
     "type": "nombre"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Filtration",
     "id": "jacuzzi.G16",
     "presence": null,
     "cle": "filtration"
    },
    {
     "k": "field",
     "id": "jacuzzi.E17",
     "label": "Volume total (m3)",
     "cell": "E17",
     "groupe": "jacuzzi.G14",
     "groupe2": "jacuzzi.G16",
     "section": "Caractéristiques principales",
     "comment": "F17",
     "type": "nombre",
     "unite": "m3"
    },
    {
     "k": "field",
     "id": "jacuzzi.E18",
     "label": "Période de la filtration (h/jour)",
     "cell": "E18",
     "groupe": "jacuzzi.G14",
     "groupe2": "jacuzzi.G16",
     "section": "Caractéristiques principales",
     "comment": "F18",
     "type": "nombre",
     "unite": "h/jour"
    },
    {
     "k": "field",
     "id": "jacuzzi.E19",
     "label": "Puissance de la pompe (W)",
     "cell": "E19",
     "groupe": "jacuzzi.G14",
     "groupe2": "jacuzzi.G16",
     "section": "Caractéristiques principales",
     "comment": "F19",
     "type": "nombre",
     "unite": "W"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Chauffage",
     "id": "jacuzzi.G20",
     "presence": null,
     "cle": "chauffage"
    },
    {
     "k": "field",
     "id": "jacuzzi.E21",
     "label": "Puissance (W):",
     "cell": "E21",
     "groupe": "jacuzzi.G14",
     "groupe2": "jacuzzi.G20",
     "section": "Caractéristiques principales",
     "comment": "F21",
     "type": "nombre",
     "unite": "W"
    },
    {
     "k": "field",
     "id": "jacuzzi.E22",
     "label": "Température de l'eau (°C)",
     "cell": "E22",
     "groupe": "jacuzzi.G14",
     "groupe2": "jacuzzi.G20",
     "section": "Caractéristiques principales",
     "comment": "F22",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "INSTALLATION",
     "id": "jacuzzi.G24",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "JACUZZI 1",
     "id": "jacuzzi.G25",
     "presence": null,
     "cle": "jacuzzi 1",
     "suit": "jacuzzi.G5"
    },
    {
     "k": "field",
     "id": "jacuzzi.E26",
     "label": "Type d'entretien réalisé par l'hôtel",
     "cell": "E26",
     "groupe": "jacuzzi.G24",
     "groupe2": "jacuzzi.G25",
     "section": "Entretien/Maintenance",
     "comment": "F26",
     "type": "liste_multiple",
     "options": [
      "Nettoyage de filtres",
      "Remplacement de filtres",
      "Remplacement d'eau",
      "Nettoyage du jacuzzi"
     ],
     "cells": [
      "E26",
      "E27",
      "E28",
      "E29"
     ],
     "max": 4
    },
    {
     "k": "field",
     "id": "jacuzzi.E30",
     "label": "Quelle est la périodicité de l'entretien de l'installation ?",
     "cell": "E30",
     "groupe": "jacuzzi.G24",
     "groupe2": "jacuzzi.G25",
     "section": "Entretien/Maintenance",
     "comment": "F30",
     "type": "texte"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "JACUZZI 2",
     "id": "jacuzzi.G31",
     "presence": null,
     "cle": "jacuzzi 2",
     "suit": "jacuzzi.G14"
    },
    {
     "k": "field",
     "id": "jacuzzi.E32",
     "label": "Type d'entretien réalisé par l'hôtel",
     "cell": "E32",
     "groupe": "jacuzzi.G24",
     "groupe2": "jacuzzi.G31",
     "section": "Entretien/Maintenance",
     "comment": "F32",
     "type": "liste_multiple",
     "options": [
      "Nettoyage de filtres",
      "Remplacement de filtres",
      "Remplacement d'eau",
      "Nettoyage du jacuzzi"
     ],
     "cells": [
      "E32",
      "E33",
      "E34",
      "E35"
     ],
     "max": 4
    },
    {
     "k": "field",
     "id": "jacuzzi.E36",
     "label": "Quelle est la périodicité de l'entretien de l'installation ?",
     "cell": "E36",
     "groupe": "jacuzzi.G24",
     "groupe2": "jacuzzi.G31",
     "section": "Entretien/Maintenance",
     "comment": "F36",
     "type": "texte"
    },
    {
     "k": "section",
     "nom": "Performance de l'installation"
    },
    {
     "k": "sub",
     "nom": "Théorique"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "JACUZZI 1",
     "id": "jacuzzi.G38",
     "presence": null,
     "cle": "jacuzzi 1",
     "suit": "jacuzzi.G5"
    },
    {
     "k": "field",
     "id": "jacuzzi.E39",
     "label": "Nb de remplacement annuelle du volume d'eau",
     "cell": "E39",
     "groupe": "jacuzzi.G38",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F39",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "jacuzzi.E40",
     "label": "Volume d'eau remplacée par an (m3)",
     "cell": "E40",
     "groupe": "jacuzzi.G38",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F40",
     "type": "nombre",
     "unite": "m3"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "JACUZZI 2",
     "id": "jacuzzi.G41",
     "presence": null,
     "cle": "jacuzzi 2",
     "suit": "jacuzzi.G14"
    },
    {
     "k": "field",
     "id": "jacuzzi.E42",
     "label": "Nb de remplacement annuelle du volume d'eau",
     "cell": "E42",
     "groupe": "jacuzzi.G41",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F42",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "jacuzzi.E43",
     "label": "Volume d'eau remplacée par an",
     "cell": "E43",
     "groupe": "jacuzzi.G41",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F43",
     "type": "nombre"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "jacuzzi.C45",
     "nature": "retro",
     "n": 1,
     "cell": "C45",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C46",
     "nature": "retro",
     "n": 2,
     "cell": "C46",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C47",
     "nature": "retro",
     "n": 3,
     "cell": "C47",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C48",
     "nature": "retro",
     "n": 4,
     "cell": "C48",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C49",
     "nature": "retro",
     "n": 5,
     "cell": "C49",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "jacuzzi.C50",
     "nature": "mde",
     "n": 1,
     "cell": "C50",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C51",
     "nature": "mde",
     "n": 2,
     "cell": "C51",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C52",
     "nature": "mde",
     "n": 3,
     "cell": "C52",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C53",
     "nature": "mde",
     "n": 4,
     "cell": "C53",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "jacuzzi.C54",
     "nature": "mde",
     "n": 5,
     "cell": "C54",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "jacuzzi.F56",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "F56",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "jacuzzi.F57",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "F57",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "jacuzzi.F58",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "F58",
     "formula": "E4-(F56+F57)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "jacuzzi.F59",
     "label": "Réduction de la consommation du poste jacuzzi :",
     "cell": "F59",
     "formula": "IFERROR(ROUND((F56+F57),0) & \" kWh / \" & ROUND(((E4-F58)/E4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "ventilation",
   "feuille": "Ventilation",
   "titre": "Ventilation",
   "caseRapport": "A53",
   "colCommentaires": "F",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "ventilation.E4",
     "label": "Consommation annuelle Ventilation (kWh/an) :",
     "cell": "E4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "VMC Simple Flux",
     "id": "ventilation.G5",
     "presence": "E5",
     "cle": "vmc simple flux"
    },
    {
     "k": "field",
     "id": "ventilation.E6",
     "label": "Nombre d'équipements",
     "cell": "E6",
     "groupe": "ventilation.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F6",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ventilation.E7",
     "label": "Puissance ventilateur (kW)",
     "cell": "E7",
     "groupe": "ventilation.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F7",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "VMC Double Flux",
     "id": "ventilation.G8",
     "presence": "E8",
     "cle": "vmc double flux"
    },
    {
     "k": "field",
     "id": "ventilation.E9",
     "label": "Nombre d'équipements",
     "cell": "E9",
     "groupe": "ventilation.G8",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F9",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ventilation.E10",
     "label": "Puissance ventilateur (kW)",
     "cell": "E10",
     "groupe": "ventilation.G8",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F10",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CTA",
     "id": "ventilation.G11",
     "presence": "E11",
     "cle": "cta"
    },
    {
     "k": "field",
     "id": "ventilation.E12",
     "label": "Nombre d'équipements",
     "cell": "E12",
     "groupe": "ventilation.G11",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F12",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ventilation.E13",
     "label": "Puissance ventilateur (kW)",
     "cell": "E13",
     "groupe": "ventilation.G11",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F13",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "field",
     "id": "ventilation.E14",
     "label": "Puissance batterie froide (kWf)",
     "cell": "E14",
     "groupe": "ventilation.G11",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "F14",
     "type": "nombre",
     "unite": "kWf"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "VMC Simple Flux",
     "id": "ventilation.G16",
     "presence": null,
     "cle": "vmc simple flux",
     "suit": "ventilation.G5"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "ventilation.G17",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "ventilation.E18",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "E18",
     "groupe": "ventilation.G16",
     "groupe2": "ventilation.G17",
     "section": "Entretien/Maintenance",
     "comment": "F18",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ventilation.E19",
     "label": "Les filtres font-ils l'objet d'un entretien régulier ? Si oui, indiquer la périodicité de l'entretien des filtres dans l'espace commentaire.",
     "cell": "E19",
     "groupe": "ventilation.G16",
     "groupe2": "ventilation.G17",
     "section": "Entretien/Maintenance",
     "comment": "F19",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "RESEAUX",
     "id": "ventilation.G20",
     "presence": null,
     "cle": "reseaux"
    },
    {
     "k": "field",
     "id": "ventilation.E21",
     "label": "Les réseaux sont-ils étanchent ?",
     "cell": "E21",
     "groupe": "ventilation.G16",
     "groupe2": "ventilation.G20",
     "section": "Entretien/Maintenance",
     "comment": "F21",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ventilation.G22",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ventilation.E23",
     "label": "Un synoptique de l'installation est-il présent? Si, oui, préciser s'il est à jour dans espace commentaire.",
     "cell": "E23",
     "groupe": "ventilation.G16",
     "groupe2": "ventilation.G22",
     "section": "Entretien/Maintenance",
     "comment": "F23",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "VMC Double Flux",
     "id": "ventilation.G24",
     "presence": null,
     "cle": "vmc double flux",
     "suit": "ventilation.G8"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "ventilation.G25",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "ventilation.E26",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "E26",
     "groupe": "ventilation.G24",
     "groupe2": "ventilation.G25",
     "section": "Entretien/Maintenance",
     "comment": "F26",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ventilation.E27",
     "label": "Les filtres font-ils l'objet d'un entretien régulier ? Si oui, indiquer la périodicité de l'entretien des filtres dans l'espace commentaire.",
     "cell": "E27",
     "groupe": "ventilation.G24",
     "groupe2": "ventilation.G25",
     "section": "Entretien/Maintenance",
     "comment": "F27",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "RESEAUX",
     "id": "ventilation.G28",
     "presence": null,
     "cle": "reseaux"
    },
    {
     "k": "field",
     "id": "ventilation.E29",
     "label": "Les réseaux sont-ils étanchent ?",
     "cell": "E29",
     "groupe": "ventilation.G24",
     "groupe2": "ventilation.G28",
     "section": "Entretien/Maintenance",
     "comment": "F29",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ventilation.G30",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ventilation.E31",
     "label": "Un synoptique de l'installation est-il présent? Si, oui, préciser s'il est à jour dans espace commentaire.",
     "cell": "E31",
     "groupe": "ventilation.G24",
     "groupe2": "ventilation.G30",
     "section": "Entretien/Maintenance",
     "comment": "F31",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CTA",
     "id": "ventilation.G32",
     "presence": null,
     "cle": "cta",
     "suit": "ventilation.G11"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "ventilation.G33",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "ventilation.E34",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "E34",
     "groupe": "ventilation.G32",
     "groupe2": "ventilation.G33",
     "section": "Entretien/Maintenance",
     "comment": "F34",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ventilation.E35",
     "label": "Les filtres font-ils l'objet d'un entretien régulier ? Si oui, indiquer la périodicité de l'entretien des filtres dans l'espace commentaire.",
     "cell": "E35",
     "groupe": "ventilation.G32",
     "groupe2": "ventilation.G33",
     "section": "Entretien/Maintenance",
     "comment": "F35",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "RESEAUX",
     "id": "ventilation.G36",
     "presence": null,
     "cle": "reseaux"
    },
    {
     "k": "field",
     "id": "ventilation.E37",
     "label": "Les réseaux sont-ils étanchent ?",
     "cell": "E37",
     "groupe": "ventilation.G32",
     "groupe2": "ventilation.G36",
     "section": "Entretien/Maintenance",
     "comment": "F37",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ventilation.G38",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ventilation.E39",
     "label": "Un synoptique de l'installation est-il présent? Si, oui, préciser s'il est à jour dans espace commentaire.",
     "cell": "E39",
     "groupe": "ventilation.G32",
     "groupe2": "ventilation.G38",
     "section": "Entretien/Maintenance",
     "comment": "F39",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Performance de l'installation"
    },
    {
     "k": "sub",
     "nom": "Théorique"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "VMC Simple Flux",
     "id": "ventilation.G41",
     "presence": null,
     "cle": "vmc simple flux",
     "suit": "ventilation.G5"
    },
    {
     "k": "field",
     "id": "ventilation.E42",
     "label": "Débit de soufflage (m3/h)",
     "cell": "E42",
     "groupe": "ventilation.G41",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F42",
     "type": "nombre",
     "unite": "m3/h"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "VMC Double Flux",
     "id": "ventilation.G43",
     "presence": null,
     "cle": "vmc double flux",
     "suit": "ventilation.G8"
    },
    {
     "k": "field",
     "id": "ventilation.E44",
     "label": "Débit de soufflage (m3/h)",
     "cell": "E44",
     "groupe": "ventilation.G43",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F44",
     "type": "nombre",
     "unite": "m3/h"
    },
    {
     "k": "field",
     "id": "ventilation.E45",
     "label": "Température d'air soufflé (°C)",
     "cell": "E45",
     "groupe": "ventilation.G43",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F45",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ventilation.E46",
     "label": "Températures d'air extrait (°C)",
     "cell": "E46",
     "groupe": "ventilation.G43",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F46",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CTA",
     "id": "ventilation.G47",
     "presence": null,
     "cle": "cta",
     "suit": "ventilation.G11"
    },
    {
     "k": "field",
     "id": "ventilation.E48",
     "label": "Débit de soufflage (m3/h)",
     "cell": "E48",
     "groupe": "ventilation.G47",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F48",
     "type": "nombre",
     "unite": "m3/h"
    },
    {
     "k": "field",
     "id": "ventilation.E49",
     "label": "Températures de soufflage (°C)",
     "cell": "E49",
     "groupe": "ventilation.G47",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F49",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ventilation.E50",
     "label": "Températures de reprise (°C)",
     "cell": "E50",
     "groupe": "ventilation.G47",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "F50",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "ventilation.C52",
     "nature": "retro",
     "n": 1,
     "cell": "C52",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "ventilation.C53",
     "nature": "retro",
     "n": 2,
     "cell": "C53",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "ventilation.C54",
     "nature": "retro",
     "n": 3,
     "cell": "C54",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "ventilation.C55",
     "nature": "retro",
     "n": 4,
     "cell": "C55",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "ventilation.C56",
     "nature": "retro",
     "n": 5,
     "cell": "C56",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "ventilation.C57",
     "nature": "mde",
     "n": 1,
     "cell": "C57",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "ventilation.C58",
     "nature": "mde",
     "n": 2,
     "cell": "C58",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "ventilation.C59",
     "nature": "mde",
     "n": 3,
     "cell": "C59",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "ventilation.C60",
     "nature": "mde",
     "n": 4,
     "cell": "C60",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "ventilation.C61",
     "nature": "mde",
     "n": 5,
     "cell": "C61",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "ventilation.F63",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "F63",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "ventilation.F64",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "F64",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "ventilation.F65",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "F65",
     "formula": "E4-(F63+F64)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "ventilation.F66",
     "label": "Réduction de la consommation du poste ventilation :",
     "cell": "F66",
     "formula": "IFERROR(ROUND((F63+F64),0) & \" kWh / \" & ROUND(((E4-F65)/E4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "clim",
   "feuille": "Climatisation",
   "titre": "Climatisation",
   "caseRapport": "D49",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "clim.D4",
     "label": "Consommation annuelle climatisation (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "clim.D5",
     "label": "surface climatisée (m²) :",
     "cell": "D5",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E5",
     "type": "nombre",
     "unite": "m²"
    },
    {
     "k": "field",
     "id": "clim.D6",
     "label": "Ratio de puissance installée (kWf/m²) :",
     "cell": "D6",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E6",
     "type": "nombre",
     "unite": "kWf/m²"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "Split",
     "id": "clim.G7",
     "presence": "D7",
     "cle": "split"
    },
    {
     "k": "field",
     "id": "clim.D8",
     "label": "Nombre d'équipements",
     "cell": "D8",
     "groupe": "clim.G7",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "clim.D9",
     "label": "Puissance froide installée (kWf)",
     "cell": "D9",
     "groupe": "clim.G7",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E9",
     "type": "nombre",
     "unite": "kWf"
    },
    {
     "k": "field",
     "id": "clim.D10",
     "label": "Puissance électrique installée (kW)",
     "cell": "D10",
     "groupe": "clim.G7",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "field",
     "id": "clim.D11",
     "label": "EER moyen de l'installation",
     "cell": "D11",
     "groupe": "clim.G7",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E11",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "clim.D12",
     "label": "Type de fluide frigorigène",
     "cell": "D12",
     "groupe": "clim.G7",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E12",
     "type": "texte"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "GEG",
     "id": "clim.G13",
     "presence": "D13",
     "cle": "geg"
    },
    {
     "k": "field",
     "id": "clim.D14",
     "label": "Nombre d'équipements",
     "cell": "D14",
     "groupe": "clim.G13",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E14",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "clim.D15",
     "label": "Puissance froide installée (kWf)",
     "cell": "D15",
     "groupe": "clim.G13",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E15",
     "type": "nombre",
     "unite": "kWf"
    },
    {
     "k": "field",
     "id": "clim.D16",
     "label": "Puissance électrique installée (kW)",
     "cell": "D16",
     "groupe": "clim.G13",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E16",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "field",
     "id": "clim.D17",
     "label": "EER moyen de l'installation",
     "cell": "D17",
     "groupe": "clim.G13",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E17",
     "type": "nombre"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "DRV",
     "id": "clim.G18",
     "presence": "D18",
     "cle": "drv"
    },
    {
     "k": "field",
     "id": "clim.D19",
     "label": "Nombre d'équipements",
     "cell": "D19",
     "groupe": "clim.G18",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E19",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "clim.D20",
     "label": "Puissance froide installée (kWf)",
     "cell": "D20",
     "groupe": "clim.G18",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E20",
     "type": "nombre",
     "unite": "kWf"
    },
    {
     "k": "field",
     "id": "clim.D21",
     "label": "Puissance électrique installée (kW)",
     "cell": "D21",
     "groupe": "clim.G18",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E21",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "field",
     "id": "clim.D22",
     "label": "EER moyen de l'installation",
     "cell": "D22",
     "groupe": "clim.G18",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E22",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "clim.D23",
     "label": "Type de fluide frigorigène",
     "cell": "D23",
     "groupe": "clim.G18",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E23",
     "type": "texte"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SPLIT",
     "id": "clim.G25",
     "presence": null,
     "cle": "split",
     "suit": "clim.G7"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "clim.G26",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "clim.D27",
     "label": "Etat général :",
     "cell": "D27",
     "groupe": "clim.G25",
     "groupe2": "clim.G26",
     "section": "Entretien/Maintenance",
     "comment": "E27",
     "type": "etat"
    },
    {
     "k": "field",
     "id": "clim.D28",
     "label": "Température de consigne moyenne des locaux (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D28",
     "groupe": "clim.G25",
     "groupe2": "clim.G26",
     "section": "Entretien/Maintenance",
     "comment": "E28",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D29",
     "label": "Niveau de bruit (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D29",
     "groupe": "clim.G25",
     "groupe2": "clim.G26",
     "section": "Entretien/Maintenance",
     "comment": "E29",
     "type": "texte",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D30",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D30",
     "groupe": "clim.G25",
     "groupe2": "clim.G26",
     "section": "Entretien/Maintenance",
     "comment": "E30",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "clim.D31",
     "label": "Les unités sont-elles à l'abri du soleil ?",
     "cell": "D31",
     "groupe": "clim.G25",
     "groupe2": "clim.G26",
     "section": "Entretien/Maintenance",
     "comment": "E31",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "clim.D32",
     "label": "Les unités sont-elles correctement ventilées ?",
     "cell": "D32",
     "groupe": "clim.G25",
     "groupe2": "clim.G26",
     "section": "Entretien/Maintenance",
     "comment": "E32",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "clim.G33",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "clim.D34",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D34",
     "groupe": "clim.G25",
     "groupe2": "clim.G33",
     "section": "Entretien/Maintenance",
     "comment": "E34",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "GEG",
     "id": "clim.G35",
     "presence": null,
     "cle": "geg",
     "suit": "clim.G13"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "clim.G36",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "clim.D37",
     "label": "Etat général (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D37",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E37",
     "type": "etat",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D38",
     "label": "Température aller (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D38",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E38",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D39",
     "label": "Température retour (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D39",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E39",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D40",
     "label": "Température de soufflage (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D40",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E40",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D41",
     "label": "Température de consigne moyenne des locaux (°C) :",
     "cell": "D41",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E41",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "clim.D42",
     "label": "Débit d'eau (m3/h) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D42",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E42",
     "type": "nombre",
     "unite": "m3/h",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D43",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D43",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E43",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "clim.D44",
     "label": "Les unités sont-elles à l'abri du soleil ?",
     "cell": "D44",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E44",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "clim.D45",
     "label": "Les unités sont-elles correctement ventilées ?",
     "cell": "D45",
     "groupe": "clim.G35",
     "groupe2": "clim.G36",
     "section": "Entretien/Maintenance",
     "comment": "E45",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "clim.G46",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "clim.D47",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D47",
     "groupe": "clim.G35",
     "groupe2": "clim.G46",
     "section": "Entretien/Maintenance",
     "comment": "E47",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "clim.G48",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "clim.D49",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D49",
     "groupe": "clim.G35",
     "groupe2": "clim.G48",
     "section": "Entretien/Maintenance",
     "comment": "E49",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "DRV",
     "id": "clim.G50",
     "presence": null,
     "cle": "drv",
     "suit": "clim.G18"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "clim.G51",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "clim.D52",
     "label": "Etat général (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D52",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E52",
     "type": "etat",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D53",
     "label": "Température aller (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D53",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E53",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D54",
     "label": "Température retour (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D54",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E54",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D55",
     "label": "Température de soufflage (°C) (Préciser si conforme dans l'espace commentaire) :",
     "cell": "D55",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E55",
     "type": "nombre",
     "unite": "°C",
     "precision": "toujours"
    },
    {
     "k": "field",
     "id": "clim.D56",
     "label": "Température de consigne moyenne des locaux (°C) :",
     "cell": "D56",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E56",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "clim.D57",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D57",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E57",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "clim.D58",
     "label": "Les unités sont-elles à l'abri du soleil ?",
     "cell": "D58",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E58",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "clim.D59",
     "label": "Les unités sont-elles correctement ventilées ?",
     "cell": "D59",
     "groupe": "clim.G50",
     "groupe2": "clim.G51",
     "section": "Entretien/Maintenance",
     "comment": "E59",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "clim.G60",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "clim.D61",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D61",
     "groupe": "clim.G50",
     "groupe2": "clim.G60",
     "section": "Entretien/Maintenance",
     "comment": "E61",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "clim.G62",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "clim.D63",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D63",
     "groupe": "clim.G50",
     "groupe2": "clim.G62",
     "section": "Entretien/Maintenance",
     "comment": "E63",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Performance de l'installation"
    },
    {
     "k": "sub",
     "nom": "Théorique"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SPLIT",
     "id": "clim.G65",
     "presence": null,
     "cle": "split",
     "suit": "clim.G7"
    },
    {
     "k": "field",
     "id": "clim.D66",
     "label": "Consommation annuelle (kWh) :",
     "cell": "D66",
     "groupe": "clim.G65",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E66",
     "type": "nombre",
     "unite": "kWh"
    },
    {
     "k": "field",
     "id": "clim.D67",
     "label": "Ratio de consommation (kWh/m²)",
     "cell": "D67",
     "groupe": "clim.G65",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E67",
     "type": "nombre",
     "unite": "kWh/m²"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "GEG",
     "id": "clim.G68",
     "presence": null,
     "cle": "geg",
     "suit": "clim.G13"
    },
    {
     "k": "field",
     "id": "clim.D69",
     "label": "Consommation annuelle (kWh) :",
     "cell": "D69",
     "groupe": "clim.G68",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E69",
     "type": "nombre",
     "unite": "kWh"
    },
    {
     "k": "field",
     "id": "clim.D70",
     "label": "Ratio de consommation (kWh/m²)",
     "cell": "D70",
     "groupe": "clim.G68",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E70",
     "type": "nombre",
     "unite": "kWh/m²"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "DRV",
     "id": "clim.G71",
     "presence": null,
     "cle": "drv",
     "suit": "clim.G18"
    },
    {
     "k": "field",
     "id": "clim.D72",
     "label": "Consommation annuelle (kWh) :",
     "cell": "D72",
     "groupe": "clim.G71",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E72",
     "type": "nombre",
     "unite": "kWh"
    },
    {
     "k": "field",
     "id": "clim.D73",
     "label": "Ratio de consommation (kWh/m²)",
     "cell": "D73",
     "groupe": "clim.G71",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E73",
     "type": "nombre",
     "unite": "kWh/m²"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "clim.C75",
     "nature": "retro",
     "n": 1,
     "cell": "C75",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "clim.C76",
     "nature": "retro",
     "n": 2,
     "cell": "C76",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "clim.C77",
     "nature": "retro",
     "n": 3,
     "cell": "C77",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "clim.C78",
     "nature": "retro",
     "n": 4,
     "cell": "C78",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "clim.C79",
     "nature": "retro",
     "n": 5,
     "cell": "C79",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "clim.C80",
     "nature": "mde",
     "n": 1,
     "cell": "C80",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "clim.C81",
     "nature": "mde",
     "n": 2,
     "cell": "C81",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "clim.C82",
     "nature": "mde",
     "n": 3,
     "cell": "C82",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "clim.C83",
     "nature": "mde",
     "n": 4,
     "cell": "C83",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "clim.C84",
     "nature": "mde",
     "n": 5,
     "cell": "C84",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "clim.E86",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E86",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "clim.E87",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E87",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "clim.E88",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E88",
     "formula": "D4-(E86+E87)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "clim.E89",
     "label": "Réduction de la consommation du poste climatisation :",
     "cell": "E89",
     "formula": "IFERROR(ROUND((E86+E87),0) & \" kWh / \" & ROUND(((D4-E88)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "chauffage",
   "feuille": "Chauffage",
   "titre": "Chauffage",
   "caseRapport": "D51",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "chauffage.D4",
     "label": "Consommation annuelle chauffage (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CONVECTEUR ELECTRIQUE",
     "id": "chauffage.G5",
     "presence": "D5",
     "cle": "convecteur electrique"
    },
    {
     "k": "field",
     "id": "chauffage.D6",
     "label": "Nb de convecteur :",
     "cell": "D6",
     "groupe": "chauffage.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E6",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "chauffage.D7",
     "label": "Puissance chaude installée (kWc) :",
     "cell": "D7",
     "groupe": "chauffage.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E7",
     "type": "nombre",
     "unite": "kWc"
    },
    {
     "k": "field",
     "id": "chauffage.D8",
     "label": "Puissance électrique installée (kWe) :",
     "cell": "D8",
     "groupe": "chauffage.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "nombre",
     "unite": "kWe"
    },
    {
     "k": "field",
     "id": "chauffage.D9",
     "label": "EER moyen de l'installation :",
     "cell": "D9",
     "groupe": "chauffage.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E9",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "chauffage.D10",
     "label": "Surface chauffée (m²) :",
     "cell": "D10",
     "groupe": "chauffage.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "nombre",
     "unite": "m²"
    },
    {
     "k": "calc",
     "id": "chauffage.D11",
     "label": "Ratio de puissance installée (kWc/m²) :",
     "cell": "D11",
     "formula": "IFERROR(D7/D10,\"-\")",
     "unite": "kWc/m²",
     "groupe": "chauffage.G5"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SPLIT REVERSIBLE",
     "id": "chauffage.G12",
     "presence": "D12",
     "cle": "split reversible"
    },
    {
     "k": "field",
     "id": "chauffage.D13",
     "label": "Nb de convecteur :",
     "cell": "D13",
     "groupe": "chauffage.G12",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E13",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "chauffage.D14",
     "label": "Puissance chaude installée (kWc) :",
     "cell": "D14",
     "groupe": "chauffage.G12",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E14",
     "type": "nombre",
     "unite": "kWc"
    },
    {
     "k": "field",
     "id": "chauffage.D15",
     "label": "Puissance électrique installée (kWe) :",
     "cell": "D15",
     "groupe": "chauffage.G12",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E15",
     "type": "nombre",
     "unite": "kWe"
    },
    {
     "k": "field",
     "id": "chauffage.D16",
     "label": "EER moyen de l'installation :",
     "cell": "D16",
     "groupe": "chauffage.G12",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E16",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "chauffage.D17",
     "label": "Surface chauffée (m²) :",
     "cell": "D17",
     "groupe": "chauffage.G12",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E17",
     "type": "nombre",
     "unite": "m²"
    },
    {
     "k": "calc",
     "id": "chauffage.D18",
     "label": "Ratio de puissance installée (kWc/m²) :",
     "cell": "D18",
     "formula": "IFERROR(D14/D17,\"-\")",
     "unite": "kWc/m²",
     "groupe": "chauffage.G12"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CHAUDIERE + EMETTEURS",
     "id": "chauffage.G19",
     "presence": "D19",
     "cle": "chaudiere + emetteurs"
    },
    {
     "k": "field",
     "id": "chauffage.D20",
     "label": "Nb d'émetteurs :",
     "cell": "D20",
     "groupe": "chauffage.G19",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E20",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "chauffage.D21",
     "label": "Puissance chaude installée (kWc) :",
     "cell": "D21",
     "groupe": "chauffage.G19",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E21",
     "type": "nombre",
     "unite": "kWc"
    },
    {
     "k": "field",
     "id": "chauffage.D22",
     "label": "Rendement moyen de l'installation",
     "cell": "D22",
     "groupe": "chauffage.G19",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E22",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "chauffage.D23",
     "label": "Surface chauffée (m²) :",
     "cell": "D23",
     "groupe": "chauffage.G19",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E23",
     "type": "nombre",
     "unite": "m²"
    },
    {
     "k": "calc",
     "id": "chauffage.D24",
     "label": "Ratio de puissance installée (kWc/m²) :",
     "cell": "D24",
     "formula": "IFERROR(D21/D23,\"-\")",
     "unite": "kWc/m²",
     "groupe": "chauffage.G19"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CONVECTEUR ELECTRIQUE",
     "id": "chauffage.G26",
     "presence": null,
     "cle": "convecteur electrique",
     "suit": "chauffage.G5"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "chauffage.G27",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "chauffage.D28",
     "label": "Etat général :",
     "cell": "D28",
     "groupe": "chauffage.G26",
     "groupe2": "chauffage.G27",
     "section": "Entretien/Maintenance",
     "comment": "E28",
     "type": "etat"
    },
    {
     "k": "field",
     "id": "chauffage.D29",
     "label": "Température de consigne moyenne des locaux (°C) :",
     "cell": "D29",
     "groupe": "chauffage.G26",
     "groupe2": "chauffage.G27",
     "section": "Entretien/Maintenance",
     "comment": "E29",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D30",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation",
     "cell": "D30",
     "groupe": "chauffage.G26",
     "groupe2": "chauffage.G27",
     "section": "Entretien/Maintenance",
     "comment": "E30",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SPLIT REVERSIBLE",
     "id": "chauffage.G31",
     "presence": null,
     "cle": "split reversible",
     "suit": "chauffage.G12"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "chauffage.G32",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "chauffage.D33",
     "label": "Etat général :",
     "cell": "D33",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E33",
     "type": "etat"
    },
    {
     "k": "field",
     "id": "chauffage.D34",
     "label": "Température de soufflage (°C) :",
     "cell": "D34",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E34",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D35",
     "label": "Température de consigne moyenne des locaux (°C) :",
     "cell": "D35",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E35",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D36",
     "label": "Niveau de bruit :",
     "cell": "D36",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E36",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "chauffage.D37",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation",
     "cell": "D37",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E37",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "chauffage.D38",
     "label": "Les unités sont-elles à l'abri du soleil ?",
     "cell": "D38",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E38",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "chauffage.D39",
     "label": "Les unités sont-elles correctement ventilées ?",
     "cell": "D39",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G32",
     "section": "Entretien/Maintenance",
     "comment": "E39",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "chauffage.G40",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "chauffage.D41",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D41",
     "groupe": "chauffage.G31",
     "groupe2": "chauffage.G40",
     "section": "Entretien/Maintenance",
     "comment": "E41",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CHAUDIERE + EMETTEURS",
     "id": "chauffage.G42",
     "presence": null,
     "cle": "chaudiere + emetteurs",
     "suit": "chauffage.G19"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION",
     "id": "chauffage.G43",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "chauffage.D44",
     "label": "Etat général :",
     "cell": "D44",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E44",
     "type": "etat"
    },
    {
     "k": "field",
     "id": "chauffage.D45",
     "label": "Température aller (°C) :",
     "cell": "D45",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E45",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D46",
     "label": "Température retour (°C) :",
     "cell": "D46",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E46",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D47",
     "label": "Température de soufflage (°C) :",
     "cell": "D47",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E47",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D48",
     "label": "Température de consigne moyenne des locaux (°C) :",
     "cell": "D48",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E48",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "chauffage.D49",
     "label": "Débit d'eau (m3/h) :",
     "cell": "D49",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E49",
     "type": "nombre",
     "unite": "m3/h"
    },
    {
     "k": "field",
     "id": "chauffage.D50",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation",
     "cell": "D50",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G43",
     "section": "Entretien/Maintenance",
     "comment": "E50",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "chauffage.G51",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "chauffage.D52",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D52",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G51",
     "section": "Entretien/Maintenance",
     "comment": "E52",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "chauffage.G53",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "chauffage.D54",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour",
     "cell": "D54",
     "groupe": "chauffage.G42",
     "groupe2": "chauffage.G53",
     "section": "Entretien/Maintenance",
     "comment": "E54",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Performance de l'installation"
    },
    {
     "k": "sub",
     "nom": "Théorique"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CONVECTEUR ELECTRIQUE",
     "id": "chauffage.G56",
     "presence": null,
     "cle": "convecteur electrique",
     "suit": "chauffage.G5"
    },
    {
     "k": "field",
     "id": "chauffage.D57",
     "label": "Consommation annuelle (kWh) :",
     "cell": "D57",
     "groupe": "chauffage.G56",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E57",
     "type": "nombre",
     "unite": "kWh"
    },
    {
     "k": "field",
     "id": "chauffage.D58",
     "label": "Ratio de consommation (kWh/m²)",
     "cell": "D58",
     "groupe": "chauffage.G56",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E58",
     "type": "nombre",
     "unite": "kWh/m²"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SPLIT REVERSIBLE",
     "id": "chauffage.G59",
     "presence": null,
     "cle": "split reversible",
     "suit": "chauffage.G12"
    },
    {
     "k": "field",
     "id": "chauffage.D60",
     "label": "Consommation annuelle (kWh) :",
     "cell": "D60",
     "groupe": "chauffage.G59",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E60",
     "type": "nombre",
     "unite": "kWh"
    },
    {
     "k": "field",
     "id": "chauffage.D61",
     "label": "Ratio de consommation (kWh/m²)",
     "cell": "D61",
     "groupe": "chauffage.G59",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E61",
     "type": "nombre",
     "unite": "kWh/m²"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CHAUDIERE + EMETTEURS",
     "id": "chauffage.G62",
     "presence": null,
     "cle": "chaudiere + emetteurs",
     "suit": "chauffage.G19"
    },
    {
     "k": "field",
     "id": "chauffage.D63",
     "label": "Consommation annuelle (kWh) :",
     "cell": "D63",
     "groupe": "chauffage.G62",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E63",
     "type": "nombre",
     "unite": "kWh"
    },
    {
     "k": "field",
     "id": "chauffage.D64",
     "label": "Ratio de consommation (kWh/m²)",
     "cell": "D64",
     "groupe": "chauffage.G62",
     "groupe2": null,
     "section": "Performance de l'installation",
     "comment": "E64",
     "type": "nombre",
     "unite": "kWh/m²"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "chauffage.C66",
     "nature": "retro",
     "n": 1,
     "cell": "C66",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "chauffage.C67",
     "nature": "retro",
     "n": 2,
     "cell": "C67",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "chauffage.C68",
     "nature": "retro",
     "n": 3,
     "cell": "C68",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "chauffage.C69",
     "nature": "retro",
     "n": 4,
     "cell": "C69",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "chauffage.C70",
     "nature": "retro",
     "n": 5,
     "cell": "C70",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "chauffage.C71",
     "nature": "mde",
     "n": 1,
     "cell": "C71",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "chauffage.C72",
     "nature": "mde",
     "n": 2,
     "cell": "C72",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "chauffage.C73",
     "nature": "mde",
     "n": 3,
     "cell": "C73",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "chauffage.C74",
     "nature": "mde",
     "n": 4,
     "cell": "C74",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "chauffage.C75",
     "nature": "mde",
     "n": 5,
     "cell": "C75",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "chauffage.E77",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E77",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "chauffage.E78",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E78",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "chauffage.E79",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E79",
     "formula": "D4-(E77+E78)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "chauffage.E80",
     "label": "Réduction de la consommation du poste chauffage :",
     "cell": "E80",
     "formula": "IFERROR(ROUND((E77+E78),0) & \" kWh / \" & ROUND(((D4-E79)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "ecs",
   "feuille": "ECS",
   "titre": "Eau chaude sanitaire",
   "caseRapport": "D52",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "ecs.D4",
     "label": "Consommation annuelle eau chaude (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "ELECTRIQUE",
     "id": "ecs.G5",
     "presence": "D5",
     "cle": "electrique"
    },
    {
     "k": "field",
     "id": "ecs.D6",
     "label": "Nb de ballons :",
     "cell": "D6",
     "groupe": "ecs.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E6",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D7",
     "label": "Volume :",
     "cell": "D7",
     "groupe": "ecs.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E7",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D8",
     "label": "Puissance résistance électrique (kW) :",
     "cell": "D8",
     "groupe": "ecs.G5",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SOLAIRE AVEC APPOINT",
     "id": "ecs.G9",
     "presence": "D9",
     "cle": "solaire avec appoint"
    },
    {
     "k": "field",
     "id": "ecs.D10",
     "label": "Nb de ballons :",
     "cell": "D10",
     "groupe": "ecs.G9",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D11",
     "label": "Volume :",
     "cell": "D11",
     "groupe": "ecs.G9",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E11",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D12",
     "label": "Surface de capteur solaire (m²) :",
     "cell": "D12",
     "groupe": "ecs.G9",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E12",
     "type": "nombre",
     "unite": "m²"
    },
    {
     "k": "field",
     "id": "ecs.D13",
     "label": "Puissance résistance électrique (kW) :",
     "cell": "D13",
     "groupe": "ecs.G9",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E13",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "GAZ",
     "id": "ecs.G14",
     "presence": "D14",
     "cle": "gaz"
    },
    {
     "k": "field",
     "id": "ecs.D15",
     "label": "Nb de ballons :",
     "cell": "D15",
     "groupe": "ecs.G14",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E15",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D16",
     "label": "Volume :",
     "cell": "D16",
     "groupe": "ecs.G14",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E16",
     "type": "nombre"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "FUEL",
     "id": "ecs.G17",
     "presence": "D17",
     "cle": "fuel"
    },
    {
     "k": "field",
     "id": "ecs.D18",
     "label": "Nb de ballons :",
     "cell": "D18",
     "groupe": "ecs.G17",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E18",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D19",
     "label": "Volume :",
     "cell": "D19",
     "groupe": "ecs.G17",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E19",
     "type": "nombre"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "ELECTRIQUE",
     "id": "ecs.G21",
     "presence": null,
     "cle": "electrique",
     "suit": "ecs.G5"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "BOUCLES DE DISTRIBUTION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G22",
     "presence": null,
     "cle": "boucles de distribution (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D23",
     "label": "Température de distribution (°C) :",
     "cell": "D23",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G22",
     "section": "Entretien/Maintenance",
     "comment": "E23",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D24",
     "label": "Température en sortie de ballon électrique (°C) :",
     "cell": "D24",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G22",
     "section": "Entretien/Maintenance",
     "comment": "E24",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D25",
     "label": "Température eau froide (°C) :",
     "cell": "D25",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G22",
     "section": "Entretien/Maintenance",
     "comment": "E25",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D26",
     "label": "Présence d’une boucle ECS",
     "cell": "D26",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G22",
     "section": "Entretien/Maintenance",
     "comment": "E26",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D27",
     "label": "Température retour (°C) :",
     "cell": "D27",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G22",
     "section": "Entretien/Maintenance",
     "comment": "E27",
     "type": "nombre",
     "unite": "°C",
     "showIf": {
      "cell": "D26",
      "eq": "Oui"
     }
    },
    {
     "k": "calc",
     "id": "ecs.D28",
     "label": "Ecart (°C) :",
     "cell": "D28",
     "formula": "(D23-D27)",
     "unite": "°C",
     "groupe": "ecs.G21",
     "showIf": {
      "cell": "D26",
      "eq": "Oui"
     }
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G29",
     "presence": null,
     "cle": "installation (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D30",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D30",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G29",
     "section": "Entretien/Maintenance",
     "comment": "E30",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "POMPES ET RESEAUX",
     "id": "ecs.G31",
     "presence": null,
     "cle": "pompes et reseaux"
    },
    {
     "k": "field",
     "id": "ecs.D32",
     "label": "Les pompes font-elle l'objet d'un contrat d'entretien régulier ? Si oui, indiquer la périodicité de l'entretien des pompes dans l'espace commentaire.",
     "cell": "D32",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G31",
     "section": "Entretien/Maintenance",
     "comment": "E32",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ecs.D33",
     "label": "Des anomalies ont - elles été constatées sur les pompes",
     "cell": "D33",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G31",
     "section": "Entretien/Maintenance",
     "comment": "E33",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D34",
     "label": "Fuite au niveau des réseaux",
     "cell": "D34",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G31",
     "section": "Entretien/Maintenance",
     "comment": "E34",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "ecs.G35",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "ecs.D36",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D36",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G35",
     "section": "Entretien/Maintenance",
     "comment": "E36",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ecs.G37",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ecs.D38",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D38",
     "groupe": "ecs.G21",
     "groupe2": "ecs.G37",
     "section": "Entretien/Maintenance",
     "comment": "E38",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SOLAIRE AVEC APPOINT",
     "id": "ecs.G39",
     "presence": null,
     "cle": "solaire avec appoint",
     "suit": "ecs.G9"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "BOUCLES DE DISTRIBUTION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G40",
     "presence": null,
     "cle": "boucles de distribution (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D41",
     "label": "Température de distribution (°C) :",
     "cell": "D41",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E41",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D42",
     "label": "Température en entrée de ballon solaire (°C) :",
     "cell": "D42",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E42",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D43",
     "label": "Température en sortie de ballon solaire (°C) :",
     "cell": "D43",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E43",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D44",
     "label": "Température en sortie de ballon électrique (°C) :",
     "cell": "D44",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E44",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D45",
     "label": "Température eau froide (°C) :",
     "cell": "D45",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E45",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D46",
     "label": "Température retour (°C) :",
     "cell": "D46",
     "comment": "E46",
     "groupe": "ecs.G39",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "type": "nombre",
     "unite": "°C",
     "noteModele": "Dans le modèle, D46 contient une formule (D41-D45) à la place de la saisie : ViZion l'écrase par la valeur relevée.",
     "ecraseFormule": true
    },
    {
     "k": "calc",
     "id": "ecs.D47",
     "label": "Ecart (°C) :",
     "cell": "D47",
     "formula": "(D41-D46)",
     "unite": "°C",
     "groupe": "ecs.G39",
     "ecrire": true,
     "noteModele": "Calculé par ViZion (D41-D46) : la cellule D47 du modèle n'a pas de formule."
    },
    {
     "k": "field",
     "id": "ecs.D48",
     "label": "Débit circuit primaire (m3/h) :",
     "cell": "D48",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E48",
     "type": "nombre",
     "unite": "m3/h"
    },
    {
     "k": "field",
     "id": "ecs.D49",
     "label": "Débit circuit secondaire (m3/h) :",
     "cell": "D49",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G40",
     "section": "Entretien/Maintenance",
     "comment": "E49",
     "type": "nombre",
     "unite": "m3/h"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G50",
     "presence": null,
     "cle": "installation (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D51",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D51",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G50",
     "section": "Entretien/Maintenance",
     "comment": "E51",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CAPTEUR",
     "id": "ecs.G52",
     "presence": null,
     "cle": "capteur"
    },
    {
     "k": "field",
     "id": "ecs.D53",
     "label": "Les panneaux font-elle l'objet d'un contrat d'entretien régulier ? Si oui, indiquer la périodicité de l'entretien des panneaux dans l'espace commentaire.",
     "cell": "D53",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G52",
     "section": "Entretien/Maintenance",
     "comment": "E53",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ecs.D54",
     "label": "Présence de condensation sur le panneau",
     "cell": "D54",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G52",
     "section": "Entretien/Maintenance",
     "comment": "E54",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D55",
     "label": "Propreté du verre du panneau",
     "cell": "D55",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G52",
     "section": "Entretien/Maintenance",
     "comment": "E55",
     "type": "etat"
    },
    {
     "k": "field",
     "id": "ecs.D56",
     "label": "Fuite au niveau des capteurs",
     "cell": "D56",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G52",
     "section": "Entretien/Maintenance",
     "comment": "E56",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "POMPES ET RESEAUX",
     "id": "ecs.G57",
     "presence": null,
     "cle": "pompes et reseaux"
    },
    {
     "k": "field",
     "id": "ecs.D58",
     "label": "Les pompes font-elle l'objet d'un contrat d'entretien régulier ? Si oui, indiquer la périodicité de l'entretien des pompes dans l'espace commentaire.",
     "cell": "D58",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G57",
     "section": "Entretien/Maintenance",
     "comment": "E58",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ecs.D59",
     "label": "Des anomalies ont - elles été constatées sur les pompes",
     "cell": "D59",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G57",
     "section": "Entretien/Maintenance",
     "comment": "E59",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D60",
     "label": "Fuite au niveau des réseaux",
     "cell": "D60",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G57",
     "section": "Entretien/Maintenance",
     "comment": "E60",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "ecs.G61",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "ecs.D62",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D62",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G61",
     "section": "Entretien/Maintenance",
     "comment": "E62",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ecs.G63",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ecs.D64",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D64",
     "groupe": "ecs.G39",
     "groupe2": "ecs.G63",
     "section": "Entretien/Maintenance",
     "comment": "E64",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "GAZ",
     "id": "ecs.G65",
     "presence": null,
     "cle": "gaz",
     "suit": "ecs.G14"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "BOUCLES DE DISTRIBUTION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G66",
     "presence": null,
     "cle": "boucles de distribution (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D67",
     "label": "Température de distribution (°C) :",
     "cell": "D67",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E67",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D68",
     "label": "Température en sortie de ballon électrique (°C) :",
     "cell": "D68",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E68",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D69",
     "label": "Température eau froide (°C) :",
     "cell": "D69",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E69",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D70",
     "label": "Présence d’une boucle ECS",
     "cell": "D70",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E70",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D71",
     "label": "Température retour (°C) :",
     "cell": "D71",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E71",
     "type": "nombre",
     "unite": "°C",
     "showIf": {
      "cell": "D70",
      "eq": "Oui"
     }
    },
    {
     "k": "calc",
     "id": "ecs.D72",
     "label": "Ecart (°C) :",
     "cell": "D72",
     "formula": "(D67-D71)",
     "unite": "°C",
     "groupe": "ecs.G65",
     "showIf": {
      "cell": "D70",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "ecs.D73",
     "label": "Présence d’un circuit primaire et d’un circuit secondaire",
     "cell": "D73",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E73",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D74",
     "label": "Débit circuit primaire (m3/h) :",
     "cell": "D74",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E74",
     "noteModele": "Le modèle impose Oui/Non sur cette cellule alors qu'elle attend un nombre.",
     "type": "nombre",
     "unite": "m3/h",
     "showIf": {
      "cell": "D73",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "ecs.D75",
     "label": "Débit circuit secondaire (m3/h) :",
     "cell": "D75",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G66",
     "section": "Entretien/Maintenance",
     "comment": "E75",
     "noteModele": "Le modèle impose Oui/Non sur cette cellule alors qu'elle attend un nombre.",
     "type": "nombre",
     "unite": "m3/h",
     "showIf": {
      "cell": "D73",
      "eq": "Oui"
     }
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G76",
     "presence": null,
     "cle": "installation (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D77",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D77",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G76",
     "section": "Entretien/Maintenance",
     "comment": "E77",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "POMPES ET RESEAUX",
     "id": "ecs.G78",
     "presence": null,
     "cle": "pompes et reseaux"
    },
    {
     "k": "field",
     "id": "ecs.D79",
     "label": "Les pompes font-elle l'objet d'un contrat d'entretien régulier ? Si oui, indiquer la périodicité de l'entretien des pompes dans l'espace commentaire.",
     "cell": "D79",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G78",
     "section": "Entretien/Maintenance",
     "comment": "E79",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ecs.D80",
     "label": "Des anomalies ont - elles été constatées sur les pompes",
     "cell": "D80",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G78",
     "section": "Entretien/Maintenance",
     "comment": "E80",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D81",
     "label": "Fuite au niveau des réseaux",
     "cell": "D81",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G78",
     "section": "Entretien/Maintenance",
     "comment": "E81",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "ecs.G82",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "ecs.D83",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D83",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G82",
     "section": "Entretien/Maintenance",
     "comment": "E83",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ecs.G84",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ecs.D85",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D85",
     "groupe": "ecs.G65",
     "groupe2": "ecs.G84",
     "section": "Entretien/Maintenance",
     "comment": "E85",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "FUEL",
     "id": "ecs.G86",
     "presence": null,
     "cle": "fuel",
     "suit": "ecs.G17"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "BOUCLES DE DISTRIBUTION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G87",
     "presence": null,
     "cle": "boucles de distribution (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D88",
     "label": "Température de distribution (°C) :",
     "cell": "D88",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E88",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D89",
     "label": "Température en sortie de ballon électrique (°C) :",
     "cell": "D89",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E89",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D90",
     "label": "Température eau froide (°C) :",
     "cell": "D90",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E90",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "ecs.D91",
     "label": "Présence d’une boucle ECS",
     "cell": "D91",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E91",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D92",
     "label": "Température retour (°C) :",
     "cell": "D92",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E92",
     "type": "nombre",
     "unite": "°C",
     "showIf": {
      "cell": "D91",
      "eq": "Oui"
     }
    },
    {
     "k": "calc",
     "id": "ecs.D93",
     "label": "Ecart (°C) :",
     "cell": "D93",
     "formula": "(D88-D92)",
     "unite": "°C",
     "groupe": "ecs.G86",
     "showIf": {
      "cell": "D91",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "ecs.D94",
     "label": "Présence d’un circuit primaire et d’un circuit secondaire",
     "cell": "D94",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E94",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D95",
     "label": "Débit circuit primaire (m3/h) :",
     "cell": "D95",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E95",
     "noteModele": "Le modèle impose Oui/Non sur cette cellule alors qu'elle attend un nombre.",
     "type": "nombre",
     "unite": "m3/h",
     "showIf": {
      "cell": "D94",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "ecs.D96",
     "label": "Débit circuit secondaire (m3/h) :",
     "cell": "D96",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G87",
     "section": "Entretien/Maintenance",
     "comment": "E96",
     "noteModele": "Le modèle impose Oui/Non sur cette cellule alors qu'elle attend un nombre.",
     "type": "nombre",
     "unite": "m3/h",
     "showIf": {
      "cell": "D94",
      "eq": "Oui"
     }
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "INSTALLATION (Préciser si conforme / non conforme dans l'espace commentaire)",
     "id": "ecs.G97",
     "presence": null,
     "cle": "installation (préciser si conforme / non conforme dans l'espace commentaire)"
    },
    {
     "k": "field",
     "id": "ecs.D98",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D98",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G97",
     "section": "Entretien/Maintenance",
     "comment": "E98",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "POMPES ET RESEAUX",
     "id": "ecs.G99",
     "presence": null,
     "cle": "pompes et reseaux"
    },
    {
     "k": "field",
     "id": "ecs.D100",
     "label": "Les pompes font-elle l'objet d'un contrat d'entretien régulier ? Si oui, indiquer la périodicité de l'entretien des pompes dans l'espace commentaire.",
     "cell": "D100",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G99",
     "section": "Entretien/Maintenance",
     "comment": "E100",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "ecs.D101",
     "label": "Des anomalies ont - elles été constatées sur les pompes",
     "cell": "D101",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G99",
     "section": "Entretien/Maintenance",
     "comment": "E101",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "ecs.D102",
     "label": "Fuite au niveau des réseaux",
     "cell": "D102",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G99",
     "section": "Entretien/Maintenance",
     "comment": "E102",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "ecs.G103",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "ecs.D104",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D104",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G103",
     "section": "Entretien/Maintenance",
     "comment": "E104",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SYNOPTIQUE",
     "id": "ecs.G105",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "ecs.D106",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D106",
     "groupe": "ecs.G86",
     "groupe2": "ecs.G105",
     "section": "Entretien/Maintenance",
     "comment": "E106",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Performance de l'installation"
    },
    {
     "k": "sub",
     "nom": "Théorique"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "BESOIN EN EAU CHAUDE",
     "id": "ecs.G108",
     "presence": null,
     "cle": "besoin en eau chaude"
    },
    {
     "k": "field",
     "id": "ecs.D109",
     "label": "En litre/jour :",
     "cell": "D109",
     "groupe": null,
     "groupe2": "ecs.G108",
     "section": "Performance de l'installation",
     "comment": "E109",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D110",
     "label": "En kWh/jour :",
     "cell": "D110",
     "groupe": null,
     "groupe2": "ecs.G108",
     "section": "Performance de l'installation",
     "comment": "E110",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D111",
     "label": "En litre/an :",
     "cell": "D111",
     "groupe": null,
     "groupe2": "ecs.G108",
     "section": "Performance de l'installation",
     "comment": "E111",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D112",
     "label": "En kWh/an :",
     "cell": "D112",
     "groupe": null,
     "groupe2": "ecs.G108",
     "section": "Performance de l'installation",
     "comment": "E112",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D113",
     "label": "En kWh :",
     "cell": "D113",
     "groupe": null,
     "groupe2": "ecs.G108",
     "section": "Performance de l'installation",
     "comment": "E113",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D114",
     "label": "En kWh/m² :",
     "cell": "D114",
     "groupe": null,
     "groupe2": "ecs.G108",
     "section": "Performance de l'installation",
     "comment": "E114",
     "type": "nombre"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "SOLAIRE",
     "id": "ecs.G115",
     "presence": null,
     "cle": "solaire",
     "suit": "ecs.G9"
    },
    {
     "k": "field",
     "id": "ecs.D116",
     "label": "Energie solaire estimée",
     "cell": "D116",
     "groupe": null,
     "groupe2": "ecs.G115",
     "section": "Performance de l'installation",
     "comment": "E116",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D117",
     "label": "Productivité solaire",
     "cell": "D117",
     "groupe": null,
     "groupe2": "ecs.G115",
     "section": "Performance de l'installation",
     "comment": "E117",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "ecs.D118",
     "label": "Taux de couverture annuelle",
     "cell": "D118",
     "groupe": null,
     "groupe2": "ecs.G115",
     "section": "Performance de l'installation",
     "comment": "E118",
     "type": "nombre"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "ecs.C120",
     "nature": "retro",
     "n": 1,
     "cell": "C120",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "ecs.C121",
     "nature": "retro",
     "n": 2,
     "cell": "C121",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "ecs.C122",
     "nature": "retro",
     "n": 3,
     "cell": "C122",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "ecs.C123",
     "nature": "retro",
     "n": 4,
     "cell": "C123",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "ecs.C124",
     "nature": "retro",
     "n": 5,
     "cell": "C124",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action MDE sur l'instalation"
    },
    {
     "k": "action",
     "id": "ecs.C125",
     "nature": "mde",
     "n": 1,
     "cell": "C125",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "ecs.C126",
     "nature": "mde",
     "n": 2,
     "cell": "C126",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "ecs.C127",
     "nature": "mde",
     "n": 3,
     "cell": "C127",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "ecs.C128",
     "nature": "mde",
     "n": 4,
     "cell": "C128",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "ecs.C129",
     "nature": "mde",
     "n": 5,
     "cell": "C129",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "ecs.E131",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E131",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "ecs.E132",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E132",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "ecs.E133",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E133",
     "formula": "D4-(E131+E132)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "ecs.E134",
     "label": "Réduction de la consommation du poste ECS :",
     "cell": "E134",
     "formula": "IFERROR(ROUND((E131+E132),0) & \" kWh / \" & ROUND(((D4-E133)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "pv",
   "feuille": "Photovoltaique",
   "titre": "Photovoltaïque",
   "caseRapport": "D50",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "pv.D4",
     "label": "Production annuelle photovoltaïque (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "pv.D5",
     "label": "Age de l'installation (ans) :",
     "cell": "D5",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E5",
     "type": "nombre",
     "unite": "ans"
    },
    {
     "k": "field",
     "id": "pv.D6",
     "label": "Age de l'installation (ans) :",
     "cell": "D6",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E6",
     "type": "nombre",
     "unite": "ans",
     "noteModele": "Libellé en double dans le modèle (D5 et D6 portent le même intitulé)."
    },
    {
     "k": "field",
     "id": "pv.D7",
     "label": "Puissance Crête (kWc) :",
     "cell": "D7",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E7",
     "type": "nombre",
     "unite": "kWc"
    },
    {
     "k": "field",
     "id": "pv.D8",
     "label": "Type de consommation :",
     "cell": "D8",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "liste",
     "options": [
      "Autoconso.",
      "Revente totale",
      "Autoconso. + revente"
     ]
    },
    {
     "k": "field",
     "id": "pv.D9",
     "label": "Orientation :",
     "cell": "D9",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E9",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "pv.D10",
     "label": "Présence batterie stockage :",
     "cell": "D10",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "pv.D11",
     "label": "Nb d'onduleur :",
     "cell": "D11",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E11",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "pv.D12",
     "label": "Puissance onduleur kW :",
     "cell": "D12",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E12",
     "type": "nombre"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "INSTALLATION",
     "id": "pv.G14",
     "presence": null,
     "cle": "installation"
    },
    {
     "k": "field",
     "id": "pv.D15",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D15",
     "groupe": "pv.G14",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E15",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "PANNEAUX",
     "id": "pv.G16",
     "presence": null,
     "cle": "panneaux"
    },
    {
     "k": "field",
     "id": "pv.D17",
     "label": "Les panneaux font-elle l'objet d'un contrat d'entretien régulier ? Si oui, indiquer la périodicité de l'entretien des panneaux dans l'espace commentaire.",
     "cell": "D17",
     "groupe": "pv.G16",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E17",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "pv.D18",
     "label": "Propreté ou défaut des panneaux",
     "cell": "D18",
     "groupe": "pv.G16",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E18",
     "type": "texte"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "BATTERIES ET ONDULEURS",
     "id": "pv.G19",
     "presence": null,
     "cle": "batteries et onduleurs"
    },
    {
     "k": "field",
     "id": "pv.D20",
     "label": "Les onduleurs sont-ils correctement protégés?",
     "cell": "D20",
     "groupe": "pv.G19",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E20",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "pv.D21",
     "label": "Les batteries font-elles l'objet de test régulier? Si oui, indiquer la périodicité des tests dans l'espace commentaire.",
     "cell": "D21",
     "groupe": "pv.G19",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E21",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "SYNOPTIQUE",
     "id": "pv.G22",
     "presence": null,
     "cle": "synoptique"
    },
    {
     "k": "field",
     "id": "pv.D23",
     "label": "Un synoptique de l'installation est-il présent ? Si oui, indiquer si le synoptique est à jour dans l'espace commentaire",
     "cell": "D23",
     "groupe": "pv.G22",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E23",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "pv.C25",
     "nature": "retro",
     "n": 1,
     "cell": "C25",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "pv.C26",
     "nature": "retro",
     "n": 2,
     "cell": "C26",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "pv.C27",
     "nature": "retro",
     "n": 3,
     "cell": "C27",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "pv.C28",
     "nature": "retro",
     "n": 4,
     "cell": "C28",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "pv.C29",
     "nature": "retro",
     "n": 5,
     "cell": "C29",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "pv.E31",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E31",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "pv.E32",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E32",
     "formula": "D4-E31",
     "eco": true
    },
    {
     "k": "calc",
     "id": "pv.E33",
     "label": "Réduction de la consommation du poste photovoltaïque :",
     "cell": "E33",
     "formula": "IFERROR(ROUND((E31),0) & \" kWh / \" & ROUND(((D4-E32)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "froid",
   "feuille": "Cuisine froid",
   "titre": "Cuisine – Froid",
   "caseRapport": "G52",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "froid.D4",
     "label": "Consommation annuelle cuisine (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "froid.D5",
     "label": "Présence d'un optimiseur de réseau :",
     "cell": "D5",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E5",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "EQUIPEMENTS DE FROID",
     "id": "froid.G6",
     "presence": null,
     "cle": "equipements de froid"
    },
    {
     "k": "field",
     "id": "froid.D7",
     "label": "Nombre de chambre froide positive :",
     "cell": "D7",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E7",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D8",
     "label": "Nombre de chambre froide négative :",
     "cell": "D8",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D9",
     "label": "Nombre d'armoires frigorifiques positives :",
     "cell": "D9",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E9",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D10",
     "label": "Nombre d'armoires frigorifiques négatives :",
     "cell": "D10",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D11",
     "label": "Nombre de réfrigérateurs :",
     "cell": "D11",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E11",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D12",
     "label": "Nombre de congélateurs :",
     "cell": "D12",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E12",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D13",
     "label": "Nombre de machines à glacons :",
     "cell": "D13",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E13",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D14",
     "label": "Nombre de buffets réfrigérées :",
     "cell": "D14",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E14",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D15",
     "label": "Nombre de cellules de refroidissements :",
     "cell": "D15",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E15",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D16",
     "label": "Nombre de meuble froid :",
     "cell": "D16",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E16",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "froid.D17",
     "label": "Classe des équipements :",
     "cell": "D17",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E17",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "froid.D18",
     "label": "Puissance froide totale installée (kWf) :",
     "cell": "D18",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E18",
     "type": "nombre",
     "unite": "kWf"
    },
    {
     "k": "field",
     "id": "froid.D19",
     "label": "Puissance électrique totale installée (kWe) :",
     "cell": "D19",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E19",
     "type": "nombre",
     "unite": "kWe"
    },
    {
     "k": "field",
     "id": "froid.D20",
     "label": "Fluide frigorigène :",
     "cell": "D20",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E20",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "froid.D21",
     "label": "EER moyen :",
     "cell": "D21",
     "groupe": "froid.G6",
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E21",
     "type": "nombre"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CHAMBRE FROIDE POSITIVE",
     "id": "froid.G23",
     "presence": null,
     "cle": "chambre froide positive",
     "siNombre": "D7"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G24",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D25",
     "label": "Température de consigne (°C) :",
     "cell": "D25",
     "groupe": "froid.G23",
     "groupe2": "froid.G24",
     "section": "Entretien/Maintenance",
     "comment": "E25",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D26",
     "label": "Température minimale (°C) :",
     "cell": "D26",
     "groupe": "froid.G23",
     "groupe2": "froid.G24",
     "section": "Entretien/Maintenance",
     "comment": "E26",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D27",
     "label": "Température maximale (°C) :",
     "cell": "D27",
     "groupe": "froid.G23",
     "groupe2": "froid.G24",
     "section": "Entretien/Maintenance",
     "comment": "E27",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D28",
     "label": "différentiel (°C) :",
     "cell": "D28",
     "groupe": "froid.G23",
     "groupe2": "froid.G24",
     "section": "Entretien/Maintenance",
     "comment": "E28",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D29",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D29",
     "formula": "D25+D28",
     "unite": "°C",
     "groupe": "froid.G23"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G30",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D31",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D31",
     "groupe": "froid.G23",
     "groupe2": "froid.G30",
     "section": "Entretien/Maintenance",
     "comment": "E31",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "UNITE EXTERIEUR",
     "id": "froid.G32",
     "presence": null,
     "cle": "unite exterieur"
    },
    {
     "k": "field",
     "id": "froid.D33",
     "label": "Les unités sont-elles à l'abris du soleil",
     "cell": "D33",
     "groupe": "froid.G23",
     "groupe2": "froid.G32",
     "section": "Entretien/Maintenance",
     "comment": "E33",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "froid.D34",
     "label": "Les unités sont-elles correctement ventilées",
     "cell": "D34",
     "groupe": "froid.G23",
     "groupe2": "froid.G32",
     "section": "Entretien/Maintenance",
     "comment": "E34",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CHAMBRE FROIDE NÉGATIVE",
     "id": "froid.G35",
     "presence": null,
     "cle": "chambre froide négative",
     "siNombre": "D8"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G36",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D37",
     "label": "Température de consigne (°C) :",
     "cell": "D37",
     "groupe": "froid.G35",
     "groupe2": "froid.G36",
     "section": "Entretien/Maintenance",
     "comment": "E37",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D38",
     "label": "Température minimale (°C) :",
     "cell": "D38",
     "groupe": "froid.G35",
     "groupe2": "froid.G36",
     "section": "Entretien/Maintenance",
     "comment": "E38",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D39",
     "label": "Température maximale (°C) :",
     "cell": "D39",
     "groupe": "froid.G35",
     "groupe2": "froid.G36",
     "section": "Entretien/Maintenance",
     "comment": "E39",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D40",
     "label": "différentiel (°C) :",
     "cell": "D40",
     "groupe": "froid.G35",
     "groupe2": "froid.G36",
     "section": "Entretien/Maintenance",
     "comment": "E40",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D41",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D41",
     "formula": "D37+D40",
     "unite": "°C",
     "groupe": "froid.G35"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G42",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D43",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D43",
     "groupe": "froid.G35",
     "groupe2": "froid.G42",
     "section": "Entretien/Maintenance",
     "comment": "E43",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "UNITE EXTERIEUR",
     "id": "froid.G44",
     "presence": null,
     "cle": "unite exterieur"
    },
    {
     "k": "field",
     "id": "froid.D45",
     "label": "Les unités sont-elles à l'abris du soleil",
     "cell": "D45",
     "groupe": "froid.G35",
     "groupe2": "froid.G44",
     "section": "Entretien/Maintenance",
     "comment": "E45",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "froid.D46",
     "label": "Les unités sont-elles correctement ventilées",
     "cell": "D46",
     "groupe": "froid.G35",
     "groupe2": "froid.G44",
     "section": "Entretien/Maintenance",
     "comment": "E46",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "DEGIVRAGE",
     "id": "froid.G47",
     "presence": null,
     "cle": "degivrage"
    },
    {
     "k": "field",
     "id": "froid.D48",
     "label": "Moyen de dégivrage",
     "cell": "D48",
     "groupe": "froid.G35",
     "groupe2": "froid.G47",
     "section": "Entretien/Maintenance",
     "comment": "E48",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "froid.D49",
     "label": "Fréquence de dévigrage",
     "cell": "D49",
     "groupe": "froid.G35",
     "groupe2": "froid.G47",
     "section": "Entretien/Maintenance",
     "comment": "E49",
     "type": "texte"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "ARMOIRE FRIGORIFIQUE POSITIVE",
     "id": "froid.G50",
     "presence": null,
     "cle": "armoire frigorifique positive",
     "siNombre": "D9"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G51",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D52",
     "label": "Température de consigne (°C) :",
     "cell": "D52",
     "groupe": "froid.G50",
     "groupe2": "froid.G51",
     "section": "Entretien/Maintenance",
     "comment": "E52",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D53",
     "label": "différentiel (°C) :",
     "cell": "D53",
     "groupe": "froid.G50",
     "groupe2": "froid.G51",
     "section": "Entretien/Maintenance",
     "comment": "E53",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D54",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D54",
     "formula": "D52+D53",
     "unite": "°C",
     "groupe": "froid.G50"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G55",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D56",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D56",
     "groupe": "froid.G50",
     "groupe2": "froid.G55",
     "section": "Entretien/Maintenance",
     "comment": "E56",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "ARMOIRE FRIGORIFIQUE NÉGATIVE",
     "id": "froid.G57",
     "presence": null,
     "cle": "armoire frigorifique négative",
     "siNombre": "D10"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G58",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D59",
     "label": "Température de consigne (°C) :",
     "cell": "D59",
     "groupe": "froid.G57",
     "groupe2": "froid.G58",
     "section": "Entretien/Maintenance",
     "comment": "E59",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D60",
     "label": "différentiel (°C) :",
     "cell": "D60",
     "groupe": "froid.G57",
     "groupe2": "froid.G58",
     "section": "Entretien/Maintenance",
     "comment": "E60",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D61",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D61",
     "formula": "D59+D60",
     "unite": "°C",
     "groupe": "froid.G57"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G62",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D63",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D63",
     "groupe": "froid.G57",
     "groupe2": "froid.G62",
     "section": "Entretien/Maintenance",
     "comment": "E63",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "DEGIVRAGE",
     "id": "froid.G64",
     "presence": null,
     "cle": "degivrage"
    },
    {
     "k": "field",
     "id": "froid.D65",
     "label": "Moyen de dégivrage",
     "cell": "D65",
     "groupe": "froid.G57",
     "groupe2": "froid.G64",
     "section": "Entretien/Maintenance",
     "comment": "E65",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "froid.D66",
     "label": "Fréquence de dévigrage",
     "cell": "D66",
     "groupe": "froid.G57",
     "groupe2": "froid.G64",
     "section": "Entretien/Maintenance",
     "comment": "E66",
     "type": "texte"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "BUFFET RÉFRIGÉRÉ",
     "id": "froid.G67",
     "presence": null,
     "cle": "buffet réfrigéré",
     "siNombre": "D14"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G68",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D69",
     "label": "Température de consigne (°C) :",
     "cell": "D69",
     "groupe": "froid.G67",
     "groupe2": "froid.G68",
     "section": "Entretien/Maintenance",
     "comment": "E69",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D70",
     "label": "différentiel (°C) :",
     "cell": "D70",
     "groupe": "froid.G67",
     "groupe2": "froid.G68",
     "section": "Entretien/Maintenance",
     "comment": "E70",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D71",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D71",
     "formula": "D69+D70",
     "unite": "°C",
     "groupe": "froid.G67"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G72",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D73",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D73",
     "groupe": "froid.G67",
     "groupe2": "froid.G72",
     "section": "Entretien/Maintenance",
     "comment": "E73",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "CELLULE DE REFROIDISSEMENT",
     "id": "froid.G74",
     "presence": null,
     "cle": "cellule de refroidissement",
     "siNombre": "D15"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G75",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D76",
     "label": "Température de consigne (°C) :",
     "cell": "D76",
     "groupe": "froid.G74",
     "groupe2": "froid.G75",
     "section": "Entretien/Maintenance",
     "comment": "E76",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D77",
     "label": "différentiel (°C) :",
     "cell": "D77",
     "groupe": "froid.G74",
     "groupe2": "froid.G75",
     "section": "Entretien/Maintenance",
     "comment": "E77",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D78",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D78",
     "formula": "D76+D77",
     "unite": "°C",
     "groupe": "froid.G74"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G79",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D80",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D80",
     "groupe": "froid.G74",
     "groupe2": "froid.G79",
     "section": "Entretien/Maintenance",
     "comment": "E80",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "MEUBLE FROID",
     "id": "froid.G81",
     "presence": null,
     "cle": "meuble froid",
     "siNombre": "D16"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "TEMPERATURE",
     "id": "froid.G82",
     "presence": null,
     "cle": "temperature"
    },
    {
     "k": "field",
     "id": "froid.D83",
     "label": "Température de consigne (°C) :",
     "cell": "D83",
     "groupe": "froid.G81",
     "groupe2": "froid.G82",
     "section": "Entretien/Maintenance",
     "comment": "E83",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "field",
     "id": "froid.D84",
     "label": "différentiel (°C) :",
     "cell": "D84",
     "groupe": "froid.G81",
     "groupe2": "froid.G82",
     "section": "Entretien/Maintenance",
     "comment": "E84",
     "type": "nombre",
     "unite": "°C"
    },
    {
     "k": "calc",
     "id": "froid.D85",
     "label": "Température de réenclenchement (°C) :",
     "cell": "D85",
     "formula": "D83+D84",
     "unite": "°C",
     "groupe": "froid.G81"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "CALORIFUGE",
     "id": "froid.G86",
     "presence": null,
     "cle": "calorifuge"
    },
    {
     "k": "field",
     "id": "froid.D87",
     "label": "Etat des calorifuges de l'installation",
     "cell": "D87",
     "groupe": "froid.G81",
     "groupe2": "froid.G86",
     "section": "Entretien/Maintenance",
     "comment": "E87",
     "type": "etat"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "DEGIVRAGE",
     "id": "froid.G88",
     "presence": null,
     "cle": "degivrage"
    },
    {
     "k": "field",
     "id": "froid.D89",
     "label": "Moyen de dégivrage",
     "cell": "D89",
     "groupe": "froid.G81",
     "groupe2": "froid.G88",
     "section": "Entretien/Maintenance",
     "comment": "E89",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "froid.D90",
     "label": "Fréquence de dévigrage",
     "cell": "D90",
     "groupe": "froid.G81",
     "groupe2": "froid.G88",
     "section": "Entretien/Maintenance",
     "comment": "E90",
     "type": "texte"
    },
    {
     "k": "group",
     "niv": 1,
     "nom": "ENTRTIEN",
     "id": "froid.G91",
     "presence": null,
     "cle": "entrtien"
    },
    {
     "k": "field",
     "id": "froid.D92",
     "label": "La cuisine fait-elle l'objet d'un contrat d'entretien/maintenance? Si oui, indiquer la périodicité de l'entretien de l'installation dans l'espace commentaire.",
     "cell": "D92",
     "groupe": "froid.G91",
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E92",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "froid.C94",
     "nature": "retro",
     "n": 1,
     "cell": "C94",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "froid.C95",
     "nature": "retro",
     "n": 2,
     "cell": "C95",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "froid.C96",
     "nature": "retro",
     "n": 3,
     "cell": "C96",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "froid.C97",
     "nature": "retro",
     "n": 4,
     "cell": "C97",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "froid.C98",
     "nature": "retro",
     "n": 5,
     "cell": "C98",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action de MDE"
    },
    {
     "k": "action",
     "id": "froid.C99",
     "nature": "mde",
     "n": 1,
     "cell": "C99",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "froid.C100",
     "nature": "mde",
     "n": 2,
     "cell": "C100",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "froid.C101",
     "nature": "mde",
     "n": 3,
     "cell": "C101",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "froid.C102",
     "nature": "mde",
     "n": 4,
     "cell": "C102",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "froid.C103",
     "nature": "mde",
     "n": 5,
     "cell": "C103",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "froid.E105",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E105",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "froid.E106",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E106",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "froid.E107",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E107",
     "formula": "D4-(E105+E106)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "froid.E108",
     "label": "Réduction de la consommation du poste cuisine froid :",
     "cell": "E108",
     "formula": "IFERROR(ROUND((E105+E106),0) & \" kWh / \" & ROUND(((D4-E107)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "cuisson",
   "feuille": "Cuisine cuisson",
   "titre": "Cuisine – Cuisson",
   "caseRapport": "G51",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "cuisson.D4",
     "label": "Consommation annuelle cuisine (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "cuisson.D5",
     "label": "Présence d'un optimiseur de réseau :",
     "cell": "D5",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E5",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "EQUIPEMENTS",
     "id": "cuisson.G6",
     "presence": null,
     "cle": "equipements"
    },
    {
     "k": "field",
     "id": "cuisson.D7",
     "label": "Nombre d'équipements élerctriques :",
     "cell": "D7",
     "groupe": null,
     "groupe2": "cuisson.G6",
     "section": "Caractéristiques principales",
     "comment": "E7",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "cuisson.D8",
     "label": "Puissance électrique installée (kW) :",
     "cell": "D8",
     "groupe": null,
     "groupe2": "cuisson.G6",
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "field",
     "id": "cuisson.D9",
     "label": "Nombre d'équipements à gaz :",
     "cell": "D9",
     "groupe": null,
     "groupe2": "cuisson.G6",
     "section": "Caractéristiques principales",
     "comment": "E9",
     "type": "nombre"
    },
    {
     "k": "field",
     "id": "cuisson.D10",
     "label": "Puissance gaz installée (kW) :",
     "cell": "D10",
     "groupe": null,
     "groupe2": "cuisson.G6",
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "nombre",
     "unite": "kW"
    },
    {
     "k": "field",
     "id": "cuisson.D11",
     "label": "Part gaz :",
     "cell": "D11",
     "groupe": null,
     "groupe2": "cuisson.G6",
     "section": "Caractéristiques principales",
     "comment": "E11",
     "type": "nombre"
    },
    {
     "k": "section",
     "nom": "Fonctionnement Cuisson"
    },
    {
     "k": "field",
     "id": "cuisson.D13",
     "label": "L'usage de la hotte est-elle limitée à la période de cuisson?",
     "cell": "D13",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement Cuisson",
     "comment": "E13",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "cuisson.D14",
     "label": "La hotte est -elle équipée d'une variation de vitesse ?",
     "cell": "D14",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement Cuisson",
     "comment": "E14",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "cuisson.D15",
     "label": "Durée de fonction de la hotte",
     "cell": "D15",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement Cuisson",
     "comment": "E15",
     "type": "texte"
    },
    {
     "k": "field",
     "id": "cuisson.D16",
     "label": "Y a-t-il présence d'un caisson de compensation ?",
     "cell": "D16",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement Cuisson",
     "comment": "E16",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "cuisson.D17",
     "label": "La salle de restauration à côté de la cuisine ? Si, oui et elle fermée ou ouverte ? Si elle est fermé, préciser si elle est climatisé.",
     "cell": "D17",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement Cuisson",
     "comment": "E17",
     "type": "oui_non",
     "precision": "oui"
    },
    {
     "k": "field",
     "id": "cuisson.D18",
     "label": "Type de fonction de la cuisson",
     "cell": "D18",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement Cuisson",
     "comment": "E18",
     "type": "liste",
     "options": [
      "Allumage en début de service",
      "Allumage en début de journée"
     ]
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "cuisson.C20",
     "nature": "retro",
     "n": 1,
     "cell": "C20",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "cuisson.C21",
     "nature": "retro",
     "n": 2,
     "cell": "C21",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "cuisson.C22",
     "nature": "retro",
     "n": 3,
     "cell": "C22",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "cuisson.C23",
     "nature": "retro",
     "n": 4,
     "cell": "C23",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "cuisson.C24",
     "nature": "retro",
     "n": 5,
     "cell": "C24",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action de MDE"
    },
    {
     "k": "action",
     "id": "cuisson.C25",
     "nature": "mde",
     "n": 1,
     "cell": "C25",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "cuisson.C26",
     "nature": "mde",
     "n": 2,
     "cell": "C26",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "cuisson.C27",
     "nature": "mde",
     "n": 3,
     "cell": "C27",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "cuisson.C28",
     "nature": "mde",
     "n": 4,
     "cell": "C28",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "cuisson.C29",
     "nature": "mde",
     "n": 5,
     "cell": "C29",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "cuisson.E31",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E31",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "cuisson.E32",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E32",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "cuisson.E33",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E33",
     "formula": "D4-(E31+E32)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "cuisson.E34",
     "label": "Réduction de la consommation du poste cuisine cuisson :",
     "cell": "E34",
     "formula": "IFERROR(ROUND((E31+E32),0) & \" kWh / \" & ROUND(((D4-E33)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "lavage",
   "feuille": "Cuisine lavage",
   "titre": "Cuisine – Lavage",
   "caseRapport": "G50",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "field",
     "id": "lavage.D4",
     "label": "Consommation annuelle cuisine (kWh/an) :",
     "cell": "D4",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E4",
     "type": "nombre",
     "unite": "kWh/an"
    },
    {
     "k": "field",
     "id": "lavage.D5",
     "label": "Présence d'un optimiseur de réseau :",
     "cell": "D5",
     "groupe": null,
     "groupe2": null,
     "section": "Caractéristiques principales",
     "comment": "E5",
     "type": "oui_non"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "EQUIPEMENTS DE LAVAGE",
     "id": "lavage.G6",
     "presence": null,
     "cle": "equipements de lavage"
    },
    {
     "k": "field",
     "id": "lavage.D7",
     "label": "Le site est-il equipé d'une machine à laver ?",
     "cell": "D7",
     "groupe": null,
     "groupe2": "lavage.G6",
     "section": "Caractéristiques principales",
     "comment": "E7",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "lavage.D8",
     "label": "La machine à laver est-elle alimentée en eau chaude ?",
     "cell": "D8",
     "groupe": null,
     "groupe2": "lavage.G6",
     "section": "Caractéristiques principales",
     "comment": "E8",
     "type": "oui_non",
     "showIf": {
      "cell": "D7",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "lavage.D9",
     "label": "Moyen de production eau chaude :",
     "cell": "D9",
     "groupe": null,
     "groupe2": "lavage.G6",
     "section": "Caractéristiques principales",
     "comment": "E9",
     "type": "liste",
     "options": [
      "Solaire",
      "Électrique"
     ],
     "showIf": {
      "cell": "D7",
      "eq": "Oui"
     }
    },
    {
     "k": "field",
     "id": "lavage.D10",
     "label": "Volume du ballon solaire (m3)",
     "cell": "D10",
     "groupe": null,
     "groupe2": "lavage.G6",
     "section": "Caractéristiques principales",
     "comment": "E10",
     "type": "nombre",
     "unite": "m3",
     "showIf": {
      "cell": "D9",
      "eq": "Solaire"
     }
    },
    {
     "k": "field",
     "id": "lavage.D11",
     "label": "Surface de l'installation solaire (m²) :",
     "cell": "D11",
     "groupe": null,
     "groupe2": "lavage.G6",
     "section": "Caractéristiques principales",
     "comment": "E11",
     "type": "nombre",
     "unite": "m²",
     "showIf": {
      "cell": "D9",
      "eq": "Solaire"
     }
    },
    {
     "k": "field",
     "id": "lavage.D12",
     "label": "Puissance électrique installée (kWe) :",
     "cell": "D12",
     "groupe": null,
     "groupe2": "lavage.G6",
     "section": "Caractéristiques principales",
     "comment": "E12",
     "type": "nombre",
     "unite": "kWe",
     "showIf": {
      "cell": "D7",
      "eq": "Oui"
     }
    },
    {
     "k": "section",
     "nom": "Fonctionnement"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "field",
     "id": "lavage.D14",
     "label": "Le lavage se fait-il régulièrement ou attend-on que les machines soient pleines ?",
     "cell": "D14",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement",
     "comment": "E14",
     "type": "liste",
     "options": [
      "Pleine",
      "Régulière"
     ]
    },
    {
     "k": "field",
     "id": "lavage.D15",
     "label": "Le personnel est-il sensibilisé ?",
     "cell": "D15",
     "groupe": null,
     "groupe2": null,
     "section": "Fonctionnement",
     "comment": "E15",
     "type": "oui_non"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "lavage.C17",
     "nature": "retro",
     "n": 1,
     "cell": "C17",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "lavage.C18",
     "nature": "retro",
     "n": 2,
     "cell": "C18",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "lavage.C19",
     "nature": "retro",
     "n": 3,
     "cell": "C19",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "lavage.C20",
     "nature": "retro",
     "n": 4,
     "cell": "C20",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "lavage.C21",
     "nature": "retro",
     "n": 5,
     "cell": "C21",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action de MDE"
    },
    {
     "k": "action",
     "id": "lavage.C22",
     "nature": "mde",
     "n": 1,
     "cell": "C22",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "lavage.C23",
     "nature": "mde",
     "n": 2,
     "cell": "C23",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "lavage.C24",
     "nature": "mde",
     "n": 3,
     "cell": "C24",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "lavage.C25",
     "nature": "mde",
     "n": 4,
     "cell": "C25",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "lavage.C26",
     "nature": "mde",
     "n": 5,
     "cell": "C26",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "lavage.E28",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E28",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "lavage.E29",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E29",
     "unite": "kWh"
    },
    {
     "k": "calc",
     "id": "lavage.E30",
     "label": "Consommation après toutes les actions (kWh) :",
     "cell": "E30",
     "formula": "D4-(E28+E29)",
     "eco": true
    },
    {
     "k": "calc",
     "id": "lavage.E31",
     "label": "Réduction de la consommation du poste cuisine lavage :",
     "cell": "E31",
     "formula": "IFERROR(ROUND((E28+E29),0) & \" kWh / \" & ROUND(((D4-E30)/D4)*100,1) &\" %\",\"-\")",
     "eco": true
    }
   ]
  },
  {
   "id": "gtb",
   "feuille": "GTB",
   "titre": "GTB",
   "caseRapport": "D53",
   "colCommentaires": "E",
   "items": [
    {
     "k": "section",
     "nom": "Caractéristiques principales"
    },
    {
     "k": "sub",
     "nom": "Description"
    },
    {
     "k": "group",
     "niv": 2,
     "nom": "Postes de consommations mesurées par la GTB",
     "id": "gtb.G4",
     "presence": null,
     "cle": "postes de consommations mesurées par la gtb"
    },
    {
     "k": "libre",
     "id": "gtb.C5",
     "cell": "C5",
     "n": 1,
     "label": "Poste mesuré par la GTB n°1",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C6",
     "cell": "C6",
     "n": 2,
     "label": "Poste mesuré par la GTB n°2",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C7",
     "cell": "C7",
     "n": 3,
     "label": "Poste mesuré par la GTB n°3",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C8",
     "cell": "C8",
     "n": 4,
     "label": "Poste mesuré par la GTB n°4",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C9",
     "cell": "C9",
     "n": 5,
     "label": "Poste mesuré par la GTB n°5",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C10",
     "cell": "C10",
     "n": 6,
     "label": "Poste mesuré par la GTB n°6",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C11",
     "cell": "C11",
     "n": 7,
     "label": "Poste mesuré par la GTB n°7",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C12",
     "cell": "C12",
     "n": 8,
     "label": "Poste mesuré par la GTB n°8",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C13",
     "cell": "C13",
     "n": 9,
     "label": "Poste mesuré par la GTB n°9",
     "groupe": "gtb.G4"
    },
    {
     "k": "libre",
     "id": "gtb.C14",
     "cell": "C14",
     "n": 10,
     "label": "Poste mesuré par la GTB n°10",
     "groupe": "gtb.G4"
    },
    {
     "k": "section",
     "nom": "Points suivis par la GTB"
    },
    {
     "k": "sub",
     "nom": "Etat des lieux"
    },
    {
     "k": "field",
     "id": "gtb.D16",
     "label": "La GTB suit-elle la consommation globale du site ?",
     "cell": "D16",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E16",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D17",
     "label": "La GTB suit-elle l'installation d'eau chaude ?",
     "cell": "D17",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E17",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D18",
     "label": "La GTB suit-elle l'installation de climatisation ?",
     "cell": "D18",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E18",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D19",
     "label": "La GTB suit-elle l'installation de piscine ? (si présente)",
     "cell": "D19",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E19",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D20",
     "label": "La GTB suit-elle l'installation d'éclairage ?",
     "cell": "D20",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E20",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D21",
     "label": "La GTB suit-elle l'installation des cuisines ?",
     "cell": "D21",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E21",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D22",
     "label": "La GTB suit-elle l'installation photovoltaique ? (si présente)",
     "cell": "D22",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E22",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D23",
     "label": "La GTB permet elle le pilotage des installations ?",
     "cell": "D23",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E23",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D24",
     "label": "Des remontées d'alarme sont-elles présentent sur la GTC ?",
     "cell": "D24",
     "groupe": null,
     "groupe2": null,
     "section": "Points suivis par la GTB",
     "comment": "E24",
     "type": "oui_non"
    },
    {
     "k": "section",
     "nom": "Entretien/Maintenance"
    },
    {
     "k": "field",
     "id": "gtb.D26",
     "label": "L'installation fait-elle l'objet d'un contrat d'entretien/maintenance?",
     "cell": "D26",
     "groupe": null,
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E26",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D27",
     "label": "Des indicateurs clés sont-ils remontés ?",
     "cell": "D27",
     "groupe": null,
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E27",
     "type": "oui_non"
    },
    {
     "k": "field",
     "id": "gtb.D28",
     "label": "Les indicateurs font-ils l'objet d'un suivi/d'une analyse ?",
     "cell": "D28",
     "groupe": null,
     "groupe2": null,
     "section": "Entretien/Maintenance",
     "comment": "E28",
     "type": "oui_non"
    },
    {
     "k": "section",
     "nom": "Actions correctives"
    },
    {
     "k": "sub",
     "nom": "Action de rétro-comissioning"
    },
    {
     "k": "action",
     "id": "gtb.C30",
     "nature": "retro",
     "n": 1,
     "cell": "C30",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "gtb.C31",
     "nature": "retro",
     "n": 2,
     "cell": "C31",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "gtb.C32",
     "nature": "retro",
     "n": 3,
     "cell": "C32",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "gtb.C33",
     "nature": "retro",
     "n": 4,
     "cell": "C33",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "gtb.C34",
     "nature": "retro",
     "n": 5,
     "cell": "C34",
     "prefixe": "5 - "
    },
    {
     "k": "sub",
     "nom": "Action de MDE"
    },
    {
     "k": "action",
     "id": "gtb.C35",
     "nature": "mde",
     "n": 1,
     "cell": "C35",
     "prefixe": "1 - "
    },
    {
     "k": "action",
     "id": "gtb.C36",
     "nature": "mde",
     "n": 2,
     "cell": "C36",
     "prefixe": "2 - "
    },
    {
     "k": "action",
     "id": "gtb.C37",
     "nature": "mde",
     "n": 3,
     "cell": "C37",
     "prefixe": "3 - "
    },
    {
     "k": "action",
     "id": "gtb.C38",
     "nature": "mde",
     "n": 4,
     "cell": "C38",
     "prefixe": "4 - "
    },
    {
     "k": "action",
     "id": "gtb.C39",
     "nature": "mde",
     "n": 5,
     "cell": "C39",
     "prefixe": "5 - "
    },
    {
     "k": "section",
     "nom": "Economie"
    },
    {
     "k": "sub",
     "nom": "Economie estimé"
    },
    {
     "k": "eco",
     "id": "gtb.E41",
     "nature": "retro",
     "label": "Gain sur les actions de rétro-comissioning (kWh) :",
     "cell": "E41",
     "unite": "kWh"
    },
    {
     "k": "eco",
     "id": "gtb.E42",
     "nature": "mde",
     "label": "Gain sur les actions MDE (kWh) :",
     "cell": "E42",
     "unite": "kWh"
    }
   ]
  }
 ],
 "synthese": {
  "feuille": "Synthèse",
  "premiereLigne": 9,
  "lignesLibres": [
   36,
   37,
   38,
   39,
   40,
   41
  ],
  "colonnes": {
   "date": "B",
   "acteur": "E",
   "description": "G",
   "derive": "H",
   "cause": "I",
   "action": "J",
   "impactInstallation": "K",
   "acteurAction": "L",
   "dateResolution": "M",
   "impactEconomie": "N"
  },
  "cellules": {
   "hotel": "A1",
   "agent": "J4",
   "date": "J5"
  },
  "points": [
   {
    "ligne": 9,
    "numero": 1,
    "lot": "Eau chaude",
    "point": "Calorifuge",
    "vigilance": "Point de vigilance : Présence et mise en œuvre du calorifuge (réseaux en locaux techniques et dans le bâtiment, volumes de stockage…)"
   },
   {
    "ligne": 10,
    "numero": 2,
    "lot": "Eau chaude",
    "point": "Température de stockage, de bouclage et de distribution",
    "vigilance": "Point de vigilance : Vérifier les températures du ou des stockage(s), de la boucle (distribution)"
   },
   {
    "ligne": 11,
    "numero": 3,
    "lot": "Eau chaude",
    "point": "Synoptique",
    "vigilance": "Point de vigilance : Dans le cas d'existence du synoptique, vérifier que le synoptique soit cohérent avec l'installation"
   },
   {
    "ligne": 12,
    "numero": 4,
    "lot": "Eau chaude",
    "point": "Etat des panneaux",
    "vigilance": "Point de vigilance : Dans le cas d'une installation solaire, vérifier l'état des panneaux (entretien, nettoyage, fuite…)"
   },
   {
    "ligne": 13,
    "numero": 5,
    "lot": "Eau chaude",
    "point": "Etat des réseaux",
    "vigilance": "Point de vigilance : Vérifier l'état des réseaux et recherche des fuites, bon fonctionnement des pompes"
   },
   {
    "ligne": 14,
    "numero": 6,
    "lot": "Eau chaude",
    "point": "Contrat d'entretien",
    "vigilance": "Point de vigilance : Vérifier la présence d'un contrat d'entretien et de la périodicité"
   },
   {
    "ligne": 15,
    "numero": 7,
    "lot": "CVC",
    "point": "Calorifuge",
    "vigilance": "Point de vigilance : Présence et mise en œuvre du calorifuge (réseaux en extérieur, en locaux techniques et dans le bâtiment, volumes de stockage…)"
   },
   {
    "ligne": 16,
    "numero": 8,
    "lot": "CVC",
    "point": "Paramétrage",
    "vigilance": "Point de vigilance : Paramétrer les boucles de régulation (courbes de chauffe…) => je ne comprends pas : plutôt vérifier les paramétrages de la régulation (consigne boucle eau glacée, …)"
   },
   {
    "ligne": 17,
    "numero": 9,
    "lot": "CVC",
    "point": "Paramétrage",
    "vigilance": "Paramétrage des consignes d'ambiance et programmations horaires (Cas des DRV)"
   },
   {
    "ligne": 18,
    "numero": 10,
    "lot": "CVC",
    "point": "Paramétrage et entretien des auxiliaires",
    "vigilance": ""
   },
   {
    "ligne": 19,
    "numero": 11,
    "lot": "CVC",
    "point": "Etat des réseaux",
    "vigilance": "Point de vigilance : Vérifier l'état des réseaux et recherche des fuites"
   },
   {
    "ligne": 20,
    "numero": 12,
    "lot": "CVC",
    "point": "Contrat d'entretien",
    "vigilance": "Point de vigilance : Vérifier la présence d'un contrat d'entretien et de la périodicité"
   },
   {
    "ligne": 21,
    "numero": 13,
    "lot": "CVC",
    "point": "Qualité de l'air",
    "vigilance": "Point de vigilance : Vérifier l'espace suffisant entre les prises d'air neuf et de rejet d'air vicié. Vérifier l'implantation de la prise d'air neuf pour assurer sa qualité. Vérification de l'état des filtres"
   },
   {
    "ligne": 22,
    "numero": 14,
    "lot": "CVC",
    "point": "Etat des réseaux",
    "vigilance": "Point de vigilance : Vérifier l'étanchéité des réseaux"
   },
   {
    "ligne": 23,
    "numero": 15,
    "lot": "Eclairage/electricité",
    "point": "Etiquetage",
    "vigilance": "Présence effective d'un étiquetage des différents circuits et équipements techniques"
   },
   {
    "ligne": 24,
    "numero": 16,
    "lot": "Eclairage/electricité",
    "point": "Mesure",
    "vigilance": "Mesure des niveaux d'éclairement naturel et artificiel en plusieurs points"
   },
   {
    "ligne": 25,
    "numero": 17,
    "lot": "Eclairage/electricité",
    "point": "Synoptique",
    "vigilance": "Présence et vérification des synoptiques des tableaux électriques"
   },
   {
    "ligne": 26,
    "numero": 18,
    "lot": "Eclairage/electricité",
    "point": "Performance",
    "vigilance": "Inventaire des types de luminaires et relamping."
   },
   {
    "ligne": 27,
    "numero": 19,
    "lot": "Cuisine",
    "point": "Performance",
    "vigilance": "Inventaire des moyens de production de froid"
   },
   {
    "ligne": 28,
    "numero": 20,
    "lot": "Cuisine",
    "point": "CF",
    "vigilance": "Vérification état/vétusté des équipements, des périodicités des dégivrages, des consignes de température"
   },
   {
    "ligne": 29,
    "numero": 21,
    "lot": "Cuisine",
    "point": "Cuisson",
    "vigilance": "Inventaire des moyens de cuisson"
   },
   {
    "ligne": 30,
    "numero": null,
    "lot": "Cuisine",
    "point": "Hottes",
    "vigilance": "Présence variation de vitesse ou double vitesse sur la ou les hottes et caisson de compensation"
   },
   {
    "ligne": 31,
    "numero": 22,
    "lot": "Cuisine",
    "point": "Contrat d'entretien",
    "vigilance": "Point de vigilance : Vérifier la présence d'un contrat d'entretien des CF et de la périodicité."
   },
   {
    "ligne": 32,
    "numero": 23,
    "lot": "Cuisine",
    "point": "Eau chaude",
    "vigilance": "Point de vigilance : Moyen de production de l'eau chaude et état général"
   },
   {
    "ligne": 33,
    "numero": 24,
    "lot": "Cuisine",
    "point": "Lavage",
    "vigilance": "Point de vigilance : Moyen de production de l'eau chaude du lave vaiselle"
   },
   {
    "ligne": 34,
    "numero": 25,
    "lot": "Cuisine",
    "point": "Appel de puissance",
    "vigilance": "Point de vigilance : Optimiseur de réseau - présence ? État ?"
   },
   {
    "ligne": 35,
    "numero": 26,
    "lot": "Energie renouvelable",
    "point": "",
    "vigilance": "Point de vigilance : Productivité des panneaux"
   }
  ]
 },
 "photos": {
  "feuille": "Photos",
  "max": 40,
  "emplacements": [
   {
    "ref": 1,
    "etiquette": "B4",
    "image": "B5"
   },
   {
    "ref": 2,
    "etiquette": "C4",
    "image": "C5"
   },
   {
    "ref": 3,
    "etiquette": "D4",
    "image": "D5"
   },
   {
    "ref": 4,
    "etiquette": "E4",
    "image": "E5"
   },
   {
    "ref": 5,
    "etiquette": "B7",
    "image": "B8"
   },
   {
    "ref": 6,
    "etiquette": "C7",
    "image": "C8"
   },
   {
    "ref": 7,
    "etiquette": "D7",
    "image": "D8"
   },
   {
    "ref": 8,
    "etiquette": "E7",
    "image": "E8"
   },
   {
    "ref": 9,
    "etiquette": "B10",
    "image": "B11"
   },
   {
    "ref": 10,
    "etiquette": "C10",
    "image": "C11"
   },
   {
    "ref": 11,
    "etiquette": "D10",
    "image": "D11"
   },
   {
    "ref": 12,
    "etiquette": "E10",
    "image": "E11"
   },
   {
    "ref": 13,
    "etiquette": "B13",
    "image": "B14"
   },
   {
    "ref": 14,
    "etiquette": "C13",
    "image": "C14"
   },
   {
    "ref": 15,
    "etiquette": "D13",
    "image": "D14"
   },
   {
    "ref": 16,
    "etiquette": "E13",
    "image": "E14"
   },
   {
    "ref": 17,
    "etiquette": "B16",
    "image": "B17"
   },
   {
    "ref": 18,
    "etiquette": "C16",
    "image": "C17"
   },
   {
    "ref": 19,
    "etiquette": "D16",
    "image": "D17"
   },
   {
    "ref": 20,
    "etiquette": "E16",
    "image": "E17"
   },
   {
    "ref": 21,
    "etiquette": "B19",
    "image": "B20"
   },
   {
    "ref": 22,
    "etiquette": "C19",
    "image": "C20"
   },
   {
    "ref": 23,
    "etiquette": "D19",
    "image": "D20"
   },
   {
    "ref": 24,
    "etiquette": "E19",
    "image": "E20"
   },
   {
    "ref": 25,
    "etiquette": "B22",
    "image": "B23"
   },
   {
    "ref": 26,
    "etiquette": "C22",
    "image": "C23"
   },
   {
    "ref": 27,
    "etiquette": "D22",
    "image": "D23"
   },
   {
    "ref": 28,
    "etiquette": "E22",
    "image": "E23"
   },
   {
    "ref": 29,
    "etiquette": "B25",
    "image": "B26"
   },
   {
    "ref": 30,
    "etiquette": "C25",
    "image": "C26"
   },
   {
    "ref": 31,
    "etiquette": "D25",
    "image": "D26"
   },
   {
    "ref": 32,
    "etiquette": "E25",
    "image": "E26"
   },
   {
    "ref": 33,
    "etiquette": "B28",
    "image": "B29"
   },
   {
    "ref": 34,
    "etiquette": "C28",
    "image": "C29"
   },
   {
    "ref": 35,
    "etiquette": "D28",
    "image": "D29"
   },
   {
    "ref": 36,
    "etiquette": "E28",
    "image": "E29"
   },
   {
    "ref": 37,
    "etiquette": "B31",
    "image": "B32"
   },
   {
    "ref": 38,
    "etiquette": "C31",
    "image": "C32"
   },
   {
    "ref": 39,
    "etiquette": "D31",
    "image": "D32"
   },
   {
    "ref": 40,
    "etiquette": "E31",
    "image": "E32"
   }
  ]
 },
 "rapport": {
  "feuille": "Rapport",
  "hotel": "A45",
  "dateVisite": "A46",
  "inspecteur": "A47",
  "coche": "☑",
  "decoche": "☐"
 }
};
