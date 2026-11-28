#!/usr/bin/env python3
"""Web builds of Error404 Mono: WOFF2 for browsers, SharePoint brand center and Viva Connections.

Converts Error404Mono-{Regular,Bold}.ttf to web/Error404Mono-{Regular,Bold}.woff2 (Brotli, lossless:
same outlines, metrics and names as the TTF). Checks what the brand center needs to list the font:
a family name (name ID 1) and style (ID 2) in the Windows name records, and fsType 0 (installable).
Usage: python3 make_web.py        Needs: pip install fonttools brotli
"""
import os, sys
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'web')

def check(f, fn):
    nm = f['name']
    fam = nm.getName(1, 3, 1, 0x409); sty = nm.getName(2, 3, 1, 0x409)
    assert fam and str(fam) == 'Error404 Mono', f'{fn}: Windows family name missing or wrong: {fam}'
    assert sty and str(sty) in ('Regular', 'Bold'), f'{fn}: Windows style name missing: {sty}'
    assert f['OS/2'].fsType == 0, f'{fn}: fsType {f["OS/2"].fsType} restricts embedding'
    return f'{fam} {sty}'

def main():
    os.makedirs(OUT, exist_ok=True)
    for w in ('Regular', 'Bold'):
        src = os.path.join(HERE, f'Error404Mono-{w}.ttf'); dst = os.path.join(OUT, f'Error404Mono-{w}.woff2')
        f = TTFont(src); label = check(f, src)
        f.flavor = 'woff2'; f.save(dst)
        back = TTFont(dst); check(back, dst)
        assert back.getGlyphOrder() == TTFont(src).getGlyphOrder()
        print(f'{label}: {os.path.getsize(src):,} B ttf -> {os.path.getsize(dst):,} B woff2')

if __name__ == '__main__':
    main()
