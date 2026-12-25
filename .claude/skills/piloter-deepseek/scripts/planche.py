"""Réunit des documents en planches d'images à regarder.  Usage : planche.py dossier prefixe [par_planche=8]"""
import pathlib, sys
import pymupdf  # python -m pip install pymupdf

if len(sys.argv) < 3: sys.exit(__doc__)
par = int(sys.argv[3]) if len(sys.argv) > 3 else 8
W, H, COL = 480, 690, 4
pages = [(f, i) for f in sorted(pathlib.Path(sys.argv[1]).rglob('*')) if f.suffix in ('.pdf', '.jpg') for i in range(len(pymupdf.open(f)))]
for n in range(0, len(pages), par):
    lot = pages[n:n + par]; pl = pymupdf.open(); p = pl.new_page(width=COL * W, height=-(-len(lot) // COL) * H)
    p.draw_rect(p.rect, fill=(.55, .55, .55))
    for j, (f, i) in enumerate(lot):
        x, y = j % COL * W, j // COL * H
        p.insert_text((x + 6, y + 13), f.stem[:62], fontsize=11, color=(1, 1, 1))
        p.insert_image(pymupdf.Rect(x + 5, y + 18, x + W - 5, y + H - 4), pixmap=pymupdf.open(f)[i].get_pixmap(dpi=100))
    s = f'{sys.argv[2]}-{n // par:02}.png'; p.get_pixmap().save(s); print(s, len(lot), 'pages')
