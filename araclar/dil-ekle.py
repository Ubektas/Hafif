#!/usr/bin/env python3
"""dil/en.js sözlüğünü kaynak HTML'deki /*EN-BASLA*/ … /*EN-BITIR*/ arasına yazar.
Kullanım: python3 araclar/dil-ekle.py <kaynak.html>"""
import sys, re, os
yol = sys.argv[1]
s = open(yol, encoding="utf8").read()
en = open(os.path.join(os.path.dirname(__file__), "..", "dil", "en.js"), encoding="utf8").read().strip()
a, b = "/*EN-BASLA*/", "/*EN-BITIR*/"
i, j = s.index(a), s.index(b)
s = s[:i + len(a)] + "\n" + en + "\n" + s[j:]
open(yol, "w", encoding="utf8").write(s)
print("sözlük eklendi:", en.count('\n'), "satır")
