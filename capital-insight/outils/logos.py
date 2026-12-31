"""Crée les logos SVG (texte vectorisé) dans marque/. Usage : python logos.py"""
import math, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); F = TTFont(R + '/studio/public/fonts/montserrat-800.woff2'); G, C, U = F.getGlyphSet(), F.getBestCmap(), F['head'].unitsPerEm
def sigle(c, v='#19C994', x=0, y=0, k=1):
    r, cx, cy, o = 34, 43, 54, .8; a = [cx + r * math.cos(o), cy - r * math.sin(o), cx + r * math.cos(o), cy + r * math.sin(o)]
    return f'<g transform="translate({x} {y}) scale({k})"><path d="M{a[0]:.3f} {a[1]:.3f}A{r} {r} 0 1 0 {a[2]:.3f} {a[3]:.3f}" fill="none" stroke="{c}" stroke-width="15"/><rect x="81" y="4.5" width="15" height="91" fill="{v}"/></g>'
def mot(t, x, y, s, c):
    o = ''; k = s / U
    for ch in t:
        g = G[C[ord(ch)]]; p = SVGPathPen(G); g.draw(p); o += f'<path transform="translate({x:.2f} {y}) scale({k:.5f} {-k:.5f})" d="{p.getCommands()}" fill="{c}"/>'; x += g.width * k + .035 * s
    return o
def svg(n, w, h, b, f=None): open(f'{R}/marque/{n}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">' + (f'<rect width="{w}" height="{h}" fill="{f}"/>' if f else '') + b + '</svg>')
for n, c in (('clair', '#F4F6F8'), ('sombre', '#101820')):
    svg(f'sigle-{n}', 100, 100, sigle(c)); svg(f'logo-{n}', 440, 120, sigle(c, x=6, y=10) + mot('CAPITAL', 140, 56, 50, c) + mot('INSIGHT', 140, 108, 50, c))
svg('sigle-monochrome-blanc', 100, 100, sigle('#FFFFFF', '#FFFFFF')); svg('photo-de-profil', 800, 800, sigle('#F4F6F8', x=155, y=150, k=5), '#101820')
