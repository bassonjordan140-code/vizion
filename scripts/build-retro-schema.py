#!/usr/bin/env python3
"""
Génère js/retro-schema.js à partir du modèle Excel "Outil_RC_Vx.y.xlsm".

Le schéma décrit, pour chaque feuille de fiche (onglets orange), les champs à remplir
et la cellule exacte où chacun doit atterrir dans le modèle. Il sert de contrat entre
ViZion (qui saisit) et l'artefact Bungalow 2 (qui remplit le modèle) : quand le modèle
change, on relance ce script puis on relit le diff de js/retro-schema.js.

Usage :
    python scripts/build-retro-schema.py "<chemin>/Outil_RC_V2.2.xlsm" [js/retro-schema.js] [nom du modèle]
"""
import json
import os
import re
import sys

import openpyxl
from openpyxl.utils import get_column_letter, column_index_from_string

FICHES = [
    # (id, feuille, titre court, case à cocher du Rapport)
    ("elec", "Electricité générale", "Électricité générale", "A49"),
    ("eclairage", "Eclairage", "Éclairage", "A50"),
    ("piscine", "Piscine", "Piscine", "A51"),
    ("jacuzzi", "Jacuzzi", "Jacuzzi", "A52"),
    ("ventilation", "Ventilation", "Ventilation", "A53"),
    ("clim", "Climatisation", "Climatisation", "D49"),
    ("chauffage", "Chauffage", "Chauffage", "D51"),
    ("ecs", "ECS", "Eau chaude sanitaire", "D52"),
    ("pv", "Photovoltaique", "Photovoltaïque", "D50"),
    ("froid", "Cuisine froid", "Cuisine – Froid", "G52"),
    ("cuisson", "Cuisine cuisson", "Cuisine – Cuisson", "G51"),
    ("lavage", "Cuisine lavage", "Cuisine – Lavage", "G50"),
    ("gtb", "GTB", "GTB", "D53"),
]

UNIT_RE = re.compile(r"(kwh|kw|kva|kwf|kwc|kwe|°c|m3|m²|m2|%|l/an|h/jour|l/jour|l/|h/)|(?<![a-zà-ü])(w|ans)(?![a-zà-ü])", re.I)
NUM_START = re.compile(
    r"^(nb|nombre|volume|ratio|eer|rendement|surface|puissance|débit|en litre|en kwh|"
    r"énergie solaire|energie solaire|productivité|taux de couverture|différentiel|"
    r"consommation|age de|température|temperature|période de la filtration|part gaz|"
    r"écart|ecart)",
    re.I,
)
TEXT_FORCE = re.compile(r"^(type|moyen|fréquence|frequence|classe|orientation|durée|période de chauffe|"
                        r"quelle est|fluide)", re.I)


def fill_key(cell):
    f = cell.fill
    if f is None or f.fill_type is None:
        return None
    col = f.fgColor
    if col is None:
        return None
    if col.type == "rgb":
        return col.rgb
    if col.type == "theme":
        return "t%s/%.2f" % (col.theme, col.tint or 0)
    if col.type == "indexed":
        return "i%s" % col.indexed
    return None


def norm(text):
    text = (text or "").replace("’", "'").replace("\xa0", " ")
    text = re.sub(r"\s+", " ", text).strip().lower()
    return text


def clean(text):
    return re.sub(r"\s+", " ", str(text).replace("\xa0", " ").replace("\n", " ")).strip()


def expand_sqref(sqref):
    cells = set()
    for part in str(sqref).split():
        if ":" in part:
            a, b = part.split(":")
            ma = re.match(r"([A-Z]+)(\d+)", a)
            mb = re.match(r"([A-Z]+)(\d+)", b)
            for c in range(column_index_from_string(ma.group(1)), column_index_from_string(mb.group(1)) + 1):
                for r in range(int(ma.group(2)), int(mb.group(2)) + 1):
                    cells.add("%s%d" % (get_column_letter(c), r))
        else:
            cells.add(part)
    return cells


def paren_units(label):
    """Parenthèses du libellé qui portent une unité (hors 'Préciser ...')."""
    out = []
    for txt in re.findall(r"\(([^)]*)\)", label):
        t = txt.strip()
        if "préciser" in t.lower() or "preciser" in t.lower():
            continue
        if UNIT_RE.search(t):
            out.append(re.sub(r"\s*:\s*$", "", t))
    return out


def unit_of(label):
    u = paren_units(label)
    return u[-1] if u else ""


def is_numeric_label(label):
    l = clean(label)
    if TEXT_FORCE.match(l):
        return False
    if NUM_START.match(l):
        return True
    return bool(paren_units(l))


def build_fiche(ws, fid, feuille, titre, case):
    merged_anchor = {}
    covered = set()
    for rng in ws.merged_cells.ranges:
        merged_anchor[(rng.min_row, rng.min_col)] = rng
        for r in range(rng.min_row, rng.max_row + 1):
            for c in range(rng.min_col, rng.max_col + 1):
                if (r, c) != (rng.min_row, rng.min_col):
                    covered.add((r, c))

    valid = {}
    valid_all = {}
    for dv in ws.data_validations.dataValidation:
        f1 = (dv.formula1 or "").strip('"')
        lst = [o.strip() for o in f1.split(",")]
        for ref in expand_sqref(dv.sqref):
            valid[ref] = lst
            valid_all.setdefault(ref, []).append(lst)

    comment_col = None
    for row in ws.iter_rows(min_row=1, max_row=12):
        for c in row:
            if c.value == "Commentaires":
                comment_col = c.column
                break
        if comment_col:
            break

    def span_end(r, c):
        rng = merged_anchor.get((r, c))
        return rng.max_col if rng else c

    def rowspan(r, c):
        rng = merged_anchor.get((r, c))
        return (rng.max_row - rng.min_row + 1) if rng else 1

    items = []
    section = ""
    sub = ""
    cur_group = None      # dernier groupe de niveau 1 (id)
    cur_group2 = None
    seq = {"retro": 0, "mde": 0}
    max_row = ws.max_row

    def ref(col, row):
        return "%s%d" % (get_column_letter(col), row)

    r = 1
    while r <= max_row:
        bcell = ws.cell(r, 2)
        ccell = ws.cell(r, 3)

        # Bandeaux de section (colonne B)
        if bcell.value is not None and (r, 2) not in covered:
            bf = fill_key(bcell)
            txt = clean(bcell.value)
            if bf == "FF188989":
                r += 1
                continue
            if bf in ("t7/0.00", "FFFFC000"):
                section = txt
                items.append({"k": "section", "nom": txt})
                sub = ""
                cur_group = cur_group2 = None
                r += 1
                continue
            sub = txt
            items.append({"k": "sub", "nom": txt})

        # GTB : 10 lignes libres "postes de consommation mesurés par la GTB" (cellules C5:C14 fusionnées C:D)
        if fid == "gtb" and 5 <= r <= 14:
            items.append({"k": "libre", "id": "gtb.%s" % ref(3, r), "cell": ref(3, r), "n": r - 4,
                          "label": "Poste mesuré par la GTB n°%d" % (r - 4), "groupe": cur_group2})
            r += 1
            continue

        if ccell.value is None or (r, 3) in covered:
            r += 1
            continue

        label_raw = ccell.value
        # Formule dans la colonne libellé : ignorée (aucune dans le modèle actuel)
        if isinstance(label_raw, str) and label_raw.startswith("="):
            r += 1
            continue
        label = clean(label_raw)
        cf = fill_key(ccell)
        end_c = span_end(r, 3)
        val_col = end_c + 1
        val_cell = ws.cell(r, val_col)
        val_ref = ref(val_col, r)
        cm_ref = ref(comment_col, r) if comment_col else None

        # --- Éclairage : tableau Nb × PU (traité à part) -------------------
        if fid == "eclairage" and r == 6:
            r += 1
            continue
        if fid == "eclairage" and 7 <= r <= 11:
            items.append({
                "k": "ligne2", "id": "eclairage.%s" % ref(3, r), "label": label,
                "cellA": ref(4, r), "cellB": ref(5, r), "calc": ref(6, r),
                "labelA": "Nombre", "labelB": "Puissance unitaire (W)", "convertitWversKw": True, "groupe": cur_group,
            })
            r += 1
            continue
        if fid == "eclairage" and r == 12:
            items.append({"k": "calc", "id": "eclairage.F12", "label": label, "cell": "F12",
                          "formula": "SUM(F7:F11)", "unite": "kW", "groupe": cur_group})
            r += 1
            continue

        # --- Actions correctives ------------------------------------------
        if re.match(r"^\d\s*-", label):
            nature = "mde" if ("MDE" in sub.upper()) else "retro"
            n = int(label[0])
            items.append({"k": "action", "id": "%s.%s" % (fid, ref(3, r)), "nature": nature, "n": n,
                          "cell": ref(3, r), "prefixe": label_raw if isinstance(label_raw, str) else "%d - " % n})
            r += 1
            continue

        # --- Économies -----------------------------------------------------
        if label.lower().startswith("gain sur les actions"):
            nature = "retro" if "rétro" in label.lower() or "retro" in label.lower() else "mde"
            items.append({"k": "eco", "id": "%s.%s" % (fid, val_ref), "nature": nature, "label": label,
                          "cell": val_ref, "unite": "kWh"})
            r += 1
            continue
        if label.lower().startswith("consommation après toutes") or label.lower().startswith("réduction de la consommation"):
            f = val_cell.value if isinstance(val_cell.value, str) and str(val_cell.value).startswith("=") else None
            items.append({"k": "calc", "id": "%s.%s" % (fid, val_ref), "label": label, "cell": val_ref,
                          "formula": f[1:] if f else None, "eco": True})
            r += 1
            continue

        # --- Titres de groupe ----------------------------------------------
        reaches_comment = bool(comment_col) and end_c >= comment_col
        is_header = False
        niv = 2
        if cf == "t0/-0.35":
            is_header, niv = True, 1
        elif cf in ("t0/-0.15", "t6/0.60"):
            is_header, niv = True, 2
        elif reaches_comment:
            is_header, niv = True, 2
        elif cf == "t0/-0.05" and reaches_comment:
            is_header, niv = True, 2

        if is_header:
            pres = None
            if valid.get(val_ref) == ["Oui", "Non"] and not reaches_comment:
                pres = val_ref
            gid = "%s.G%d" % (fid, r)
            items.append({"k": "group", "niv": niv, "nom": label, "id": gid,
                          "presence": pres, "cle": norm(label)})
            if niv == 1:
                cur_group, cur_group2 = gid, None
            else:
                cur_group2 = gid
            r += 1
            continue

        # --- Champs --------------------------------------------------------
        span = rowspan(r, 3)
        opts = valid.get(val_ref)
        formula = val_cell.value if isinstance(val_cell.value, str) and val_cell.value.startswith("=") else None

        if formula:
            items.append({"k": "calc", "id": "%s.%s" % (fid, val_ref), "label": label, "cell": val_ref,
                          "formula": formula[1:], "unite": unit_of(label), "groupe": cur_group})
            r += 1
            continue

        item = {"k": "field", "id": "%s.%s" % (fid, val_ref), "label": label, "cell": val_ref,
                "groupe": cur_group, "groupe2": cur_group2, "section": section}
        if cm_ref and comment_col and cm_ref != val_ref:
            item["comment"] = cm_ref
        lists = valid_all.get(val_ref, [])
        etat_list = ["Bon", "Moyen", "Mauvais"]
        if etat_list in lists and norm(label).startswith("etat"):
            opts = etat_list
        question = "?" in label
        numeric = is_numeric_label(label)
        if opts == ["Oui", "Non"] and numeric and not question and not label.lower().startswith("présence"):
            # validation Oui/Non posée par erreur sur une cellule numérique du modèle
            opts = None
            item["noteModele"] = "Le modèle impose Oui/Non sur cette cellule alors qu'elle attend un nombre."
        if opts == ["Oui", "Non"]:
            item["type"] = "oui_non"
        elif opts == etat_list:
            item["type"] = "etat"
        elif opts:
            item["type"] = "liste"
            item["options"] = opts
        elif numeric:
            item["type"] = "nombre"
            u = unit_of(label)
            if u:
                item["unite"] = u
        elif fid == "gtb" and question:
            item["type"] = "oui_non"          # la cellule du modèle est libre : on y écrira "Oui" / "Non"
        else:
            item["type"] = "texte"

        if span > 1:
            # Libellé fusionné sur plusieurs lignes : une cellule de valeur par ligne (jusqu'à N choix)
            item["cells"] = [ref(val_col, r + i) for i in range(span)]
            item["type"] = "liste_multiple"
            item["options"] = valid.get(val_ref) or []
            item["max"] = span
            if cm_ref:
                item["comment"] = cm_ref

        low = norm(label)
        if "si oui" in low or "si, oui" in low:
            item["precision"] = "oui"
        elif "préciser si" in low or "préciser s" in low or "préciser" in low:
            item["precision"] = "toujours"

        items.append(item)
        r += span

    return {
        "id": fid, "feuille": feuille, "titre": titre, "caseRapport": case,
        "colCommentaires": get_column_letter(comment_col) if comment_col else None,
        "items": items,
    }


# --- Liens de dépendance (affichage conditionnel) ---------------------------------
def apply_model_fixes(fiche):
    """Corrections de défauts constatés dans le modèle Outil_RC_V2.2 (à signaler à son auteur)."""
    items = fiche["items"]
    if fiche["id"] == "ecs":
        # Bloc SOLAIRE : la formule est posée sur "Température retour" (D46) au lieu de "Ecart" (D47).
        for i, it in enumerate(items):
            if it.get("cell") == "D46" and it["k"] == "calc":
                items[i] = {"k": "field", "id": "ecs.D46", "label": "Température retour (°C) :", "cell": "D46",
                            "comment": "E46", "groupe": it.get("groupe"), "groupe2": None,
                            "section": "Entretien/Maintenance", "type": "nombre", "unite": "°C",
                            "noteModele": "Dans le modèle, D46 contient une formule (D41-D45) à la place de la saisie : "
                                          "ViZion l'écrase par la valeur relevée.",
                            "ecraseFormule": True}
            if it.get("cell") == "D47" and it["k"] == "field":
                items[i] = {"k": "calc", "id": "ecs.D47", "label": "Ecart (°C) :", "cell": "D47",
                            "formula": "(D41-D46)", "unite": "°C", "groupe": it.get("groupe"),
                            "ecrire": True,
                            "noteModele": "Calculé par ViZion (D41-D46) : la cellule D47 du modèle n'a pas de formule."}
    if fiche["id"] == "piscine":
        # Piscine 2 : la formule du débit théorique lit F21 (colonne Commentaires) au lieu de E21 (volume).
        for it in items:
            if it.get("cell") == "E50" and it["k"] == "calc" and "F21" in (it.get("formula") or ""):
                it["formula"] = it["formula"].replace("F21", "E21")
                it["noteModele"] = ("Le modèle calcule ce débit sur F21 (colonne Commentaires) au lieu de E21 (volume) : "
                                    "le résultat Excel est faux/0 ; corrigez la formule d'E50 dans le modèle.")
    if fiche["id"] == "pv":
        for it in items:
            if it.get("cell") == "D6":
                it["noteModele"] = "Libellé en double dans le modèle (D5 et D6 portent le même intitulé)."
    if fiche["id"] == "chauffage":
        for it in items:
            if it.get("cell") == "D9" or it.get("cell") == "D16":
                pass


def link_dependencies(fiche):
    """Ajoute 'presence' (id de groupe maître) et 'showIf' sur les champs gouvernés."""
    items = fiche["items"]
    masters = {}   # cle -> id du groupe maître (celui qui porte une case Oui/Non)
    for it in items:
        if it["k"] == "group" and it.get("presence"):
            masters.setdefault(it["cle"], it)
    alias = {
        ("ecs", "solaire"): "solaire avec appoint",
        ("froid", "chambre froide positive"): None,
    }
    for it in items:
        if it["k"] != "group":
            continue
        if it.get("presence"):
            continue
        key = it["cle"]
        key = alias.get((fiche["id"], key), key) or key
        m = masters.get(key)
        if m is not None:
            it["suit"] = m["id"]

    # règles explicites par fiche : champ maître (libellé) -> n champs suivants
    explicit = {
        "piscine": [("est-ce-que la pisicine est chauffée", 5), ("possèdent une", 1)],
        "ecs": [("présence d'une boucle ecs", 2), ("présence d'un circuit primaire", 2)],
        "lavage": [("le site est-il equipé d'une machine", 5)],
    }
    rules = explicit.get(fiche["id"], [])
    fields = [it for it in items if it["k"] in ("field", "calc")]
    for i, it in enumerate(items):
        if it["k"] != "field" or it.get("type") != "oui_non":
            continue
        low = norm(it["label"])
        for key, n in rules:
            if key in low:
                followed = 0
                j = i + 1
                while j < len(items) and followed < n:
                    nxt = items[j]
                    if nxt["k"] in ("field", "calc"):
                        nxt["showIf"] = {"cell": it["cell"], "eq": "Oui"}
                        followed += 1
                    elif nxt["k"] in ("group", "section"):
                        break
                    j += 1

    if fiche["id"] == "lavage":
        for it in items:
            if it["k"] == "field" and it["cell"] in ("D10", "D11"):
                it["showIf"] = {"cell": "D9", "eq": "Solaire"}

    if fiche["id"] == "froid":
        # le groupe de matériel n'apparaît que si le nombre correspondant est renseigné (> 0)
        counts = {
            "chambre froide positive": "D7", "chambre froide négative": "D8",
            "armoire frigorifique positive": "D9", "armoire frigorifique négative": "D10",
            "buffet réfrigéré": "D14", "cellule de refroidissement": "D15", "meuble froid": "D16",
        }
        for it in items:
            if it["k"] == "group" and it["niv"] == 1 and it["cle"] in counts:
                it["siNombre"] = counts[it["cle"]]


def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), "..", "js", "retro-schema.js")
    wb = openpyxl.load_workbook(src, keep_vba=True)
    modele = sys.argv[3] if len(sys.argv) > 3 else os.path.splitext(os.path.basename(src))[0]
    schema = {"modele": modele, "fiches": []}

    for fid, feuille, titre, case in FICHES:
        ws = wb[feuille]
        fiche = build_fiche(ws, fid, feuille, titre, case)
        apply_model_fixes(fiche)
        link_dependencies(fiche)
        schema["fiches"].append(fiche)

    # Synthèse : points de vérification prédéfinis + colonnes à remplir
    ws = wb["Synthèse"]
    points = []
    last_num = None
    for r in range(9, ws.max_row + 1):
        lot = ws.cell(r, 3).value
        point = ws.cell(r, 4).value
        if not lot and not point:
            continue
        points.append({
            "ligne": r,
            "numero": ws.cell(r, 1).value,
            "lot": clean(lot) if lot else "",
            "point": clean(point) if point else "",
            "vigilance": clean(ws.cell(r, 6).value) if ws.cell(r, 6).value else "",
        })
    free_rows = [r for r in range(9, ws.max_row + 1)
                 if not ws.cell(r, 3).value and not ws.cell(r, 4).value]
    schema["synthese"] = {
        "feuille": "Synthèse",
        "premiereLigne": 9,
        "lignesLibres": free_rows,
        "colonnes": {
            "date": "B", "acteur": "E", "description": "G", "derive": "H", "cause": "I",
            "action": "J", "impactInstallation": "K", "acteurAction": "L",
            "dateResolution": "M", "impactEconomie": "N",
        },
        "cellules": {"hotel": "A1", "agent": "J4", "date": "J5"},
        "points": points,
    }

    # Photos : 40 emplacements, 4 par ligne, étiquette en ligne 4,7,10,... ; l'image va dans la ligne dessous
    slots = []
    for n in range(1, 41):
        col = "BCDE"[(n - 1) % 4]
        row = 4 + 3 * ((n - 1) // 4)
        slots.append({"ref": n, "etiquette": "%s%d" % (col, row), "image": "%s%d" % (col, row + 1)})
    schema["photos"] = {"feuille": "Photos", "max": 40, "emplacements": slots}

    # Page de garde du Rapport (cases à cocher + identité)
    schema["rapport"] = {
        "feuille": "Rapport",
        "hotel": "A45", "dateVisite": "A46", "inspecteur": "A47",
        "coche": "☑", "decoche": "☐",
    }

    js = "/* Généré par scripts/build-retro-schema.py à partir de %s — ne pas modifier à la main. */\n" % schema["modele"]
    js += "window.RETRO_SCHEMA = " + json.dumps(schema, ensure_ascii=False, indent=1) + ";\n"
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(js)

    n_fields = sum(1 for f in schema["fiches"] for i in f["items"] if i["k"] in ("field", "ligne2"))
    print("OK", out, "-", len(schema["fiches"]), "fiches,", n_fields, "champs,",
          len(points), "points de synthèse")


if __name__ == "__main__":
    main()
