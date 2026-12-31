"""Actualise studio/src/data/series.json depuis FRED (gratuit, sans clé). Usage : python actualiser_donnees.py
Les séries de R. Shiller (sp, pe) ne sont pas touchées."""
import csv, io, json, os, urllib.request
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../studio/src/data/series.json'); D = json.load(open(P))
S = dict(ff=('FEDFUNDS', '1990', 1), cs=('CSUSHPINSA', '1987', 1), debt=('HHMSDODNS', '1970', 1000), hicp=('CP0000EZ19M086NEST', '1996', 1), tdsp=('TDSP', '2005', 1), un=('UNRATE', '1948', 1), walcl=('WALCL', '2002', 1000))
for k, (i, d, q) in S.items():
    try: t = urllib.request.urlopen(f'https://fred.stlouisfed.org/graph/fredgraph.csv?id={i}', timeout=40).read().decode()
    except Exception as e: print(k, 'non actualisée :', e); continue
    m = {}
    for a, b in list(csv.reader(io.StringIO(t)))[1:]:
        if b not in ('', '.') and a >= d: m[a[:7]] = round(float(b) / q) if q > 1 else float(b)
    if len(m) > 20: D[k] = [[a, b] for a, b in m.items()]; print(k, list(m.items())[-1])
json.dump(D, open(P, 'w'), separators=(',', ':'))
