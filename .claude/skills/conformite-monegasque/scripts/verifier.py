#!/usr/bin/env python3
"""Premier contrôle de documents monégasques : mentions de facture, termes français, totaux.

Usage : verifier.py FICHIER_OU_DOSSIER... [--type auto|facture|avoir|commande|autre] [--json] [--demo]
Lit les PDF contenant du texte (pdftotext) et les .txt/.md/.html. Ne lit ni les scans ni les photos.
Un résultat sert à dégrossir : confirmer chaque alerte dans le document.
Code de sortie : 0 rien à signaler, 1 alertes, 2 fichier non lu.
"""
import argparse, datetime, html, json, os, re, shutil, subprocess, sys, unicodedata

ESP = r'[ \u00a0\u202f]'
MIL = r"[ \u00a0\u202f.'’]"
NB = rf'-?\d{{1,3}}(?:{MIL}\d{{3}})+,\d{{2}}|-?\d+[.,]\d{{2}}'
FRANCAIS = [
    (r'\bSIRE[NT]\b', 'SIREN ou SIRET : à Monaco, n° RCI'),
    (r'\bR\.?C\.?S\.?\b(?! ?Monaco\b.*RCI)', 'RCS : à Monaco, RCI'),
    (r'\b(?:code )?(?:APE|NAF)\b', 'code APE ou NAF : français'),
    (r'\bURSSAF\b', 'URSSAF : à Monaco, Caisses Sociales (CCSS, CAR, CMRC)'),
    (r'\bC\.?S\.?G\b|\bCRDS\b', 'CSG ou CRDS : aucune trouvée à Monaco'),
    (r'prélèvement à la source', 'prélèvement à la source : français'),
    (r'\bDSN\b', 'DSN : déclaration française'),
    (r'\bCNIL\b', 'CNIL : à Monaco, APDP'),
    (r'\bRGPD\b', 'RGPD : à Monaco, loi n° 1.565'),
    (r'indemnité forfaitaire', 'indemnité forfaitaire de recouvrement (40 €) : aucune règle monégasque trouvée'),
    (r'\bCGI\b|code général des impôts', 'CGI : à Monaco, Code des taxes'),
    (r'L\.? ?441-\d+', 'article L441 du Code de commerce français'),
    (r'293 ?B', 'article 293 B du CGI : à Monaco, « TVA non applicable, article 87 du Code des Taxes »'),
    (r'\bCERFA\b', 'CERFA : formulaire français'),
    (r'\bDGFiP\b', 'DGFiP : à Monaco, Direction des Services Fiscaux'),
    (r'151[,.]67', '151,67 h : à Monaco, 169 h par mois'),
    (r'liasse fiscale|compte de résultat', 'présentation française des comptes : à Monaco, « compte de pertes et profits »'),
    (r'\b(?:SASU?|EURL)\b', 'SAS, SASU ou EURL : forme française, normal seulement pour un tiers français'),
]


ALCOOL = re.compile(r'\b(?:champagne|vins?|bières?|whisky|vodka|rhum|gin|cognac|liqueurs?|prosecco|spiritueux)\b(?!aigre)', re.I)
MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split()


def premiere_date(t, etiquette):
    """Date écrite juste après l’étiquette, sur la même ligne ; None si la mise en page ne le permet pas."""
    m = re.search(etiquette + r'[ \t]*(\d{1,2})(?:er)?(?:[/.\-](\d{1,2})[/.\-]|[ ]+(' + '|'.join(MOIS) + r')[ ]+)(\d{4}|\d{2})\b', t, re.I)
    if not m:
        return None
    try:
        return datetime.date(int(m[4]) + (2000 if len(m[4]) == 2 else 0), int(m[2]) if m[2] else MOIS.index(m[3].lower()) + 1, int(m[1]))
    except ValueError:
        return None


def lire(f):
    if f.lower().endswith('.pdf'):
        if not shutil.which('pdftotext'):
            return None, 'pdftotext absent (installer poppler-utils)'
        r = subprocess.run(['pdftotext', '-layout', f, '-'], capture_output=True, text=True, errors='replace')
        if r.returncode:
            return None, 'PDF illisible : ' + r.stderr.strip()[:80]
        if len(r.stdout.split()) < 15:
            return None, 'scan ou photo sans texte : regarder l’image'
        return r.stdout, None
    if f.lower().endswith(('.txt', '.md', '.html', '.htm')):
        s = open(f, encoding='utf-8', errors='replace').read()
        if f.lower().endswith(('.html', '.htm')):
            s = html.unescape(re.sub(r'<(style|script).*?</\1>|<[^>]+>', ' ', s, flags=re.S | re.I))
        return s, None
    return None, 'format non lu par le script : regarder le document'


def montant(s):
    s = re.sub(r"[ \u00a0\u202f'’]", '', s)
    return float(re.sub(r'\.(?=\d{3})', '', s).replace(',', '.')) if ',' in s else float(s)


def deviner(t, nom):
    h = (nom + ' ' + ' '.join(t.split()[:120])).lower()
    for typ, re_ in (('avoir', r'\bavoir\b|note de crédit'), ('commande', r'bon de commande|purchase order'),
                     ('autre', r'relevé|bulletin|relance|avis de|bon de|contrat|devis|demande|attestation|déclaration'),
                     ('facture', r'\bfacture\b|\binvoice\b')):
        if re.search(re_, nom.lower()):
            return typ
    for typ, re_ in (('commande', r'bon de commande'), ('facture', r'\bfacture\b|\binvoice\b'), ('avoir', r'\bavoir\b')):
        if re.search(re_, h):
            return typ
    return 'autre'


def controler(t, typ, demo=False):
    A = []  # (niveau, point, détail)
    t = re.sub(r'[ \t]{3,}', '  ', unicodedata.normalize('NFC', t))  # mise en page large
    plat = re.sub(r'\s+', ' ', t)
    # À droite, une facture française reçue par une société monégasque reste française
    monaco = bool(re.search(r'\bMonaco\b|\bRCI\b', plat, re.I))
    for rx, msg in FRANCAIS:
        m = re.search(rx, plat, 0 if rx.startswith(r'\b') and rx[2:3].isupper() else re.I)
        if m:
            i = m.start()
            A.append(('à vérifier', 'terme français', f'{msg} — « …{plat[max(0, i - 25):m.end() + 25]}… »'))
    if not monaco:
        A.append(('à vérifier', 'émetteur', 'aucune mention de Monaco ni de RCI : l’émetteur est-il monégasque ?'))
    if typ in ('facture', 'avoir', 'commande'):
        rci = re.search(r'\bR\.?C\.?I\.?\b[^\n]{0,40}?\d{2}\s?[SPC]\s?\d{4,5}|\bR\.?C\.?I\.?\b', t)
        if not rci:
            A.append(('absent', 'n° RCI', 'loi n° 721, art. 18 (extrait)'))
        elif t[:rci.start()].count('\n') > max(12, t.count('\n') * .6):
            A.append(('à vérifier', 'n° RCI en tête', 'trouvé seulement en bas du document'))
        if re.search(r'\bS\.?A\.?(?:M|R\.?L)\b\.?', plat) and not re.search(r'capital', plat, re.I):
            A.append(('absent', 'capital social', 'Code de commerce, art. 35-2 (SARL) ou 36 (SAM)'))
    if typ in ('facture', 'avoir'):
        ttc = re.search(rf'(?:total\s*t\.?t\.?c|net à payer|à payer|total à régler)[^\d\n-]{{0,40}}({NB})', t, re.I)
        ht = re.search(rf'(?:total|montant|base)\s*(?:h\.?t\b\.?|hors taxes?)[^\d\n-]{{0,40}}({NB})', t, re.I)
        petit = ht and abs(montant(ht[1])) <= 150
        tests = [
            ('n° de TVA de l’émetteur', r'\bFR' + ESP + r'?\d{2}(?:' + ESP + r'?\d){9}\b|TVA[^\n]{0,30}FR', 'A-153 bis, I, 2°'),
            ('date', r'\d{1,2}[/.\-]\d{1,2}[/.\-]\d{2,4}|\d{4}-\d{2}-\d{2}|\d{1,2}(?:er)?\s+(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)', 'A-153 bis, I, 6°'),
            ('quantité par ligne', r'\bqu?an?t(?:it)?é?s?\b|\bqté\b|\bqte\b|nombre|\bqty\b', 'A-153 bis, I, 8°'),
            ('prix unitaire hors taxes', r'p\.?\s?u\.?\b|prix\s*(?:[€e]|eur)?\s*(?:unit|net|h\.?\s?t)|unitaire|unit price', 'A-153 bis, I, 8°'),
            ('taux de TVA', r'\b(?:20|10|5,5|2,1)(?:,0+)?' + ESP + r'?%|exonér|autoliquidation|TVA non applicable', 'A-153 bis, I, 8°'),
            ('total hors taxes', r'(?:total|montant|base|sous-total)[^\n]{0,14}(?:h\.?t\b|hors tax)|\bht\b', 'A-153 bis, I, 11°'),
            ('montant de la taxe', r't\.?v\.?a\.?[^\n]{0,60}(?:\n[^\n]*){0,3}?' + f'(?:{NB})|TVA non applicable|exonér|autoliquidation', 'A-153 bis, I, 11°'),
            ('date de livraison ou de prestation', r'livr|prestation|réalis|exécut|intervention|période|achev|service', 'A-153 bis, I, 10°, si elle diffère de la date d’émission'),
        ]
        for nom, rx, ref in tests:
            if not re.search(rx, t, re.I):
                if nom.startswith('n° de TVA') and (petit or typ == 'avoir'):
                    A.append(('à vérifier', nom, 'absent, mais toléré à 150 € HT ou moins et sur un avoir (A-153 bis, II)'))
                else:
                    A.append(('absent', nom, ref))
        if typ == 'avoir' and not re.search(r'factures?[^\n]{0,60}\d', t, re.I):
            A.append(('absent', 'référence de la facture d’origine', 'Code des taxes, art. 71, I, 5°'))
        for l in t.split('\n'):
            if ALCOOL.search(l) and re.search(rf'(?<![\d,])(?:5,50?|10(?:,0+)?){ESP}?%', l):
                A.append(('à vérifier', 'taux de TVA', f'alcool hors du taux de 20 % (art. 51 et 52-0) — « {l.strip()[:90]} »'))
        em = premiere_date(t, r'(?:^|\n|\s)date(?:\s+(?:de\s+)?(?:la\s+)?(?:facture|d.émission))?\s*:?')
        li = premiere_date(t, r'(?:livraison du|livré(?:e|s)? le|date de livraison|achevé(?:e)? le)\s*:?')
        if em and li and em < li:
            A.append(('à vérifier', 'dates', f'facture du {em:%d/%m/%Y}, livraison du {li:%d/%m/%Y} : acompte ou erreur ? (art. 71, I, 3°)'))
        # Totaux par taux : une ligne « TVA 20 % … montant »
        par = {}
        for m in re.finditer(rf'TVA\s*(?:à\s*)?(20|10|5,5|2,1)(?:,0+)?{ESP}?%([^\n]*)', t, re.I):
            v = re.findall(NB, m[2])
            if v:
                par[m[1]] = montant(v[-1])
        if not (ht and ttc and par):
            A.append(('non contrôlé', 'calcul des totaux', 'montants non reconnus : refaire le calcul à la main'))
        else:
            h, c, tv = montant(ht[1]), montant(ttc[1]), sum(par.values())
            if abs(h + tv - c) > .02:
                A.append(('à vérifier', 'totaux', f'HT {h:.2f} + TVA {tv:.2f} = {h + tv:.2f}, imprimé {c:.2f} (acompte, avoir ou lecture ?)'))
            if len(par) == 1:
                k = next(iter(par)); att = h * float(k.replace(',', '.')) / 100
                if abs(att - par[k]) > .06:
                    A.append(('à vérifier', 'calcul de la TVA', f'{h:.2f} × {k} % = {att:.2f}, imprimé {par[k]:.2f}'))
            elif not re.search(rf'total\s*(?:de la\s*)?(?:TVA|taxes?)|TVA totale|TVA à payer', t, re.I):
                A.append(('absent', 'total de TVA', 'plusieurs taux : A-153 bis, I, 11° demande aussi la taxe à payer'))
    if demo:
        if not re.search(r'sp[ée]cimen', plat, re.I):
            A.append(('absent', 'SPÉCIMEN', 'document de démonstration sans mention'))
        for m in re.finditer(r'\bMC(\d{2})(?:\s?\d{4}){2}', plat):
            if m[1] != '00':
                A.append(('à vérifier', 'IBAN', f'clé {m[1]} : un IBAN de démonstration garde la clé 00')); break
    return A


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('chemins', nargs='+'); p.add_argument('--type', default='auto', choices=['auto', 'facture', 'avoir', 'commande', 'autre'])
    p.add_argument('--json', action='store_true'); p.add_argument('--demo', action='store_true', help='vérifie aussi SPÉCIMEN et IBAN à clé 00')
    a = p.parse_args(); F = []
    for c in a.chemins:
        if os.path.isdir(c):
            F += [os.path.join(d, f) for d, _, fs in os.walk(c) for f in sorted(fs) if f.lower().endswith(('.pdf', '.txt', '.md', '.html', '.htm', '.jpg', '.jpeg', '.png'))]
        else:
            F.append(c)
    R = []
    for f in F:
        t, err = lire(f) if os.path.exists(f) else (None, 'fichier introuvable')
        typ = a.type if a.type != 'auto' or t is None else deviner(t, unicodedata.normalize('NFC', os.path.basename(f)))
        R.append({'fichier': f, 'type': typ, 'non_lu': err, 'alertes': [] if t is None else [dict(zip(('niveau', 'point', 'detail'), x)) for x in controler(t, typ, a.demo)]})
    if a.json:
        print(json.dumps(R, ensure_ascii=False, indent=1))
    else:
        for r in R:
            print(f"\n{r['fichier']} [{r['type']}]")
            if r['non_lu']: print('  NON LU :', r['non_lu'])
            elif not r['alertes']: print('  rien à signaler dans les points contrôlés')
            for x in r['alertes']: print(f"  {x['niveau'].upper()} : {x['point']} ({x['detail']})")
        al = sum(any(x['niveau'] != 'non contrôlé' for x in r['alertes']) for r in R); nl = sum(bool(r['non_lu']) for r in R)
        print(f"\n{len(R)} document(s), {al} avec alerte, {nl} non lu(s). Confirmer chaque alerte ; le fond (taux, dates, cohérence) reste à contrôler.")
    sys.exit(1 if any(x['niveau'] != 'non contrôlé' for r in R for x in r['alertes']) else 2 if any(r['non_lu'] for r in R) else 0)


if __name__ == '__main__':
    main()
