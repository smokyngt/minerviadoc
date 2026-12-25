"""Classeur Excel -> societes/<société>/classeur.json.  Usage : extraire.py classeur.xlsx "Nom dans le classeur" societe"""
import json, pathlib, sys
from collections import Counter
import openpyxl  # python -m pip install openpyxl

if len(sys.argv) != 4: sys.exit(__doc__)
fichier, nom, societe = sys.argv[1:]
sortie = pathlib.Path(__file__).resolve().parents[4] / 'minervia/generateur/societes' / societe / 'classeur.json'
if sortie.exists(): sys.exit(f'{sortie} existe déjà : rien n’est remplacé.')
feuille = openpyxl.load_workbook(fichier, read_only=True, data_only=True).worksheets[0]
lignes, noms = [], Counter()
for r in feuille.iter_rows(min_row=28, values_only=True):   # le tableau commence sous la ligne 27
    if len(r) < 7 or not r[1]: continue
    noms[str(r[1]).strip()] += 1
    if nom.lower() in str(r[1]).lower():
        lignes.append(dict(zip(('dossier', 'tiers', 'groupe', 'typologie', 'nom'), (str(c or '').strip() for c in r[2:7]))))
trouves = [n for n in noms if nom.lower() in n.lower()]
if len(trouves) != 1: sys.exit(f'{len(trouves)} société(s) pour « {nom} ». Noms du classeur : ' + ', '.join(noms))
doubles = [n for n, k in Counter(l['nom'] for l in lignes).items() if k > 1]
sortie.parent.mkdir(parents=True, exist_ok=True)
sortie.write_text(json.dumps(lignes, ensure_ascii=False, indent=0), encoding='utf-8')
print(len(lignes), 'lignes pour', trouves[0], '->', sortie)
if doubles: print('ATTENTION, noms en double :', doubles[:10])
for (d, t), k in sorted(Counter((l['dossier'], l['typologie']) for l in lignes).items()): print(f'{k:5}  {d} / {t}')
