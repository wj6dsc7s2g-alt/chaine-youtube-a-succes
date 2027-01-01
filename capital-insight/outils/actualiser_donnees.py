"""Actualise studio/src/data/series.json depuis FRED (gratuit, sans clé). Usage : python actualiser_donnees.py
Les séries de R. Shiller (sp, pe, et reel : rendement réel dividendes réinvestis) ne sont pas touchées."""
import csv, io, json, os, urllib.request
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../studio/src/data/series.json'); D = json.load(open(P))
S = dict(ff=('FEDFUNDS', '1990', 1), cs=('CSUSHPINSA', '1987', 1), debt=('HHMSDODNS', '1970', 1000), hicp=('CP0000EZ19M086NEST', '1996', 1), tdsp=('TDSP', '2005', 1), un=('UNRATE', '1948', 1), walcl=('WALCL', '2002', 1000),
    eur=('ECBASSETSW', '1999', 1000), bce=('ECBDFR', '1999', 1), hfr=('CP0000FRM086NEST', '2016-11', 1))
for k, (i, d, q) in S.items():
    try: t = urllib.request.urlopen(f'https://fred.stlouisfed.org/graph/fredgraph.csv?id={i}', timeout=40).read().decode()
    except Exception as e: print(k, 'non actualisée :', e); continue
    m = {}
    for a, b in list(csv.reader(io.StringIO(t)))[1:]:
        if b not in ('', '.') and a >= d: m[a[:7]] = round(float(b) / q) if q > 1 else float(b)
    if len(m) > 20: D[k] = [[a, b] for a, b in m.items()]; print(k, list(m.items())[-1])
# séries dérivées : inflation zone euro sur un an, indice français ramené à 100 en novembre 2016
h = dict(D['hicp']); k = [a for a, _ in D['hicp']]; D['ipce'] = [[k[i], round(100 * (h[k[i]] / h[k[i - 12]] - 1), 2)] for i in range(12, len(k))]
b = D['hfr'][0][1]; D['hfr'] = [[a, round(v / b * 100, 2)] for a, v in D['hfr']]
# film 4 : inflation française (annuelle, puis mensuelle sur un an), prix du gaz européen, États-Unis depuis 1970
def brut(i): return {a[:7]: float(b) for a, b in list(csv.reader(io.StringIO(urllib.request.urlopen(f'https://fred.stlouisfed.org/graph/fredgraph.csv?id={i}', timeout=40).read().decode())))[1:] if b not in ('', '.')}
def an(d): return {k: round(100 * (v / d[f'{int(k[:4]) - 1}{k[4:]}'] - 1), 2) for k, v in d.items() if f'{int(k[:4]) - 1}{k[4:]}' in d}
for k, f, d in (('fran', lambda: brut('FPCPITOTLZGFRA'), '1965'), ('frm', lambda: an(brut('CP0000FRM086NEST')), '2019-12'), ('gaz', lambda: brut('PNGASEUUSDM'), '2019-01'), ('usi', lambda: an(brut('CPIAUCNS')), '1970'), ('ffl', lambda: brut('FEDFUNDS'), '1970')):
    try: D[k] = [[a, round(b, 2)] for a, b in f().items() if a >= d]; print(k, D[k][-1])
    except Exception as e: print(k, 'non actualisée :', e)
json.dump(D, open(P, 'w'), separators=(',', ':'))
