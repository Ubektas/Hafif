#!/usr/bin/env python3
"""dil/en.js (ve varsa de.js, fr.js, es.js) sözlüklerini kaynak HTML'deki /*EN-BASLA*/ … /*EN-BITIR*/ arasına yazar.
Kullanım: python3 araclar/dil-ekle.py <kaynak.html>"""
import sys, os
yol = sys.argv[1]
s = open(yol, encoding="utf8").read()
d = os.path.join(os.path.dirname(__file__), "..", "dil")
parca = []
for ad in ("en", "de", "fr", "es"):
    f = os.path.join(d, ad + ".js")
    if os.path.exists(f):
        parca.append(open(f, encoding="utf8").read().strip())
a, b = "/*EN-BASLA*/", "/*EN-BITIR*/"
i, j = s.index(a), s.index(b)
s = s[:i + len(a)] + "\n" + "\n".join(parca) + "\n" + s[j:]
open(yol, "w", encoding="utf8").write(s)
print("sözlük eklendi:", len(parca), "dil")
