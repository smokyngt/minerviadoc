"""Contrôle final d'une société : liste attendue, index, fichiers, texte des PDF.
Usage : controler.py societe [--fusion]     --fusion réunit d'abord les index-1.csv, index-2.csv… de --part"""
import csv, json, pathlib, re, sys
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
import pymupdf  # python -m pip install pymupdf

RACINE = pathlib.Path(__file__).resolve().parents[4] / 'minervia'
INTERDITS = re.compile(r'SIREN|SIRET|\bRCS\b|URSSAF|\bCNIL\b|DGFiP|CERFA|liasse fiscale|compte de résultat|undefined|\bNaN\b|\[object', re.I)
serre = lambda s: re.sub(r'[\s\u00a0\u202f.’\']', '', s)

def lire(a):
    chemin, r = a
    try:
        with pymupdf.open(chemin) as doc:
            if r['support'] != 'PDF texte': return []
            t = '\n'.join(p.get_text() for p in doc)
    except Exception as e: return [f'illisible : {e}']
    z, pb = serre(t), []
    if m := INTERDITS.search(t): pb.append('terme à revoir « ' + m[0] + ' »')
    if 'SPÉCIMEN' not in t: pb.append('mention SPÉCIMEN absente')
    if r['numero'] and serre(r['numero']) not in z: pb.append('numéro absent')
    for k in ('ht', 'ttc') if r['typologie'] in ('Facture', 'Devis', 'Bon de commande', 'Avoir client', 'Avoir fournisseur') else ('ttc',):
        if r[k] and r[k].replace('.', ',').lstrip('-') not in z and str(round(float(r[k]))) not in z and not (r['typologie'] == 'Facture d’exportateur' and serre(f'{float(r[k]):,.2f}') in z): pb.append(k + ' absent')
    return pb

def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    soc = sys.argv[1]; D = RACINE / 'clients' / soc; G = RACINE / 'generateur/societes' / soc
    attendus = [l['nom'].strip() for f in ('classeur', 'supplement') if (G / f'{f}.json').exists() for l in json.loads((G / f'{f}.json').read_text(encoding='utf-8'))]
    ouvrir = lambda p: list(csv.DictReader(open(p, encoding='utf-8-sig', newline=''), delimiter=';'))
    parts = sorted(D.glob('index-*.csv'))
    if '--fusion' in sys.argv and parts:
        lignes = [r for p in parts for r in ouvrir(p)]; rang = {n: i for i, n in enumerate(attendus)}
        if len(lignes) != len(attendus): sys.exit(f'Fusion refusée : {len(lignes)} documents dans {len(parts)} parties, {len(attendus)} attendus. Une partie manque sans doute.')
        lignes.sort(key=lambda r: rang.get(r['nom_classeur'].strip(), 10**9))
        with open(D / 'index.csv', 'w', encoding='utf-8-sig', newline='') as f:
            w = csv.DictWriter(f, list(lignes[0]), delimiter=';', lineterminator='\n'); w.writeheader(); w.writerows(lignes)
        for p in parts: p.unlink()
        parts = []
    I = ouvrir(D / 'index.csv'); idx = Counter(r['nom_classeur'].strip() for r in I); cites = {r['fichier'].replace('\\', '/') for r in I}
    F = {p.relative_to(D).as_posix() for p in D.rglob('*') if p.is_file() and not p.name.startswith('index')}
    erreurs = 0
    def dire(titre, l):
        nonlocal erreurs; l = sorted(l); erreurs += len(l); print(f'{"OK " if not l else "NON"} {titre} : {len(l)}', *[f'\n      {x}' for x in l[:8]])
    print(f'{soc} : {len(attendus)} attendus, {len(I)} dans l’index, {len(F)} fichiers')
    dire('documents manquants', set(attendus) - set(idx)); dire('documents non prévus', set(idx) - set(attendus))
    dire('noms en double', [n for n, k in (Counter(attendus) | idx).items() if k > 1])
    dire('fichiers cités mais absents', cites - F); dire('fichiers absents de l’index', F - cites)
    dire('index partiels non réunis (relancer avec --fusion)', [p.name for p in parts])
    dire('noms abrégés', [f for f in F if re.search(r'\b(BDC|BDL|BDS|RIB) ', f)])
    ok = [r for r in I if r['fichier'].replace('\\', '/') in F]; bilan = Counter(); ex = {}
    with ProcessPoolExecutor() as pool:
        for r, pb in zip(ok, pool.map(lire, [(str(D / r['fichier']), r) for r in ok], chunksize=40)):
            for p in pb: bilan[(p, r['typologie'])] += 1; ex.setdefault((p, r['typologie']), r['fichier'])
    texte = sum(r['support'] == 'PDF texte' for r in ok)
    print(f'{"OK " if not bilan else "À VOIR"} lecture : {texte} PDF lus, {len(ok) - texte} scans ou photos ouverts mais NON lus (à regarder)')
    for (p, t), k in bilan.most_common(30): print(f'      {k:4}  {p} | {t} | ex. {ex[(p, t)]}')
    print('Supports :', dict(Counter(r['support'] for r in I)), '| mises en page :', len({r['gabarit'] for r in I}))
    sys.exit(1 if erreurs or bilan else 0)

if __name__ == '__main__': main()
