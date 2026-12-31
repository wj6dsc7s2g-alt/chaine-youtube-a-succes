"""Fabrique la voix, le son et le calage des Shorts décrits dans <documentaire>/shorts/shorts.json.
Usage : python shorts.py <documentaire> <dossier_supertonic> <dossier_travail> [dossier_whisper]
Dans shorts.json : {texte dit=texte affiché}, *mot en couleur*, et | sépare les sous-titres."""
import sys, os, re, json, glob, hashlib, subprocess, numpy as np, soundfile as sf
D, T, W = sys.argv[1:4]; A = sys.argv[4:5]; H = os.path.dirname(os.path.abspath(__file__)); Q = json.load(open(f'{D}/shorts/shorts.json', encoding='utf8'))
net = lambda x: re.sub(r'\s+([.,])', r'\1', re.sub(r'\s+', ' ', x.replace('*', ''))).strip()
dit = lambda x: net(re.sub(r'\{([^=}]*)=[^}]*\}', r'\1', x)); vu = lambda x: re.sub(r'\{[^=}]*=([^}]*)\}', r'\1', x).strip()
os.makedirs(W, exist_ok=True); json.dump([{'id': q['id'], 'l': [dit(x.replace('|', '')) for x in q['l']]} for q in Q], open(f'{W}/voix.json', 'w', encoding='utf8'), ensure_ascii=False)
subprocess.run([sys.executable, f'{H}/voix.py', T, f'{W}/voix.json', f'{W}/wav', '0', '1', *A], check=True, stderr=subprocess.DEVNULL)
def pauses(x, sr):
    h = sr // 100; e = np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x) - h, h)]) < .012; r = []; st = None
    for i, v in enumerate([*e, False]):
        if v and st is None: st = i
        if not v and st is not None:
            if i - st >= 10 and st > 5 and i < len(e) - 5: r.append((st / 100, i / 100))
            st = None
    return r
out = {}
for q in Q:
    d = f"{W}/{q['id']}"; os.makedirs(d, exist_ok=True); L = [dit(x.replace('|', '')) for x in q['l']]
    json.dump([{'id': q['id'], 't': 'Stat', 'p': {}, 'l': L, 'hold': 1.3}], open(d + '/film.json', 'w', encoding='utf8'), ensure_ascii=False); open(d + '/nombres.json', 'w').write('[]')
    subprocess.run([sys.executable, f'{H}/montage.py', d, f'{W}/wav', f'{H}/../studio', '[0.12, 0.24, 1.3]'], check=True)
    t = json.load(open(d + '/timing.json')); B = t['scenes'][0]['beats']; caps = []
    for j, x in enumerate(q['l']):
        a, sr = sf.read(glob.glob(f"{W}/wav/{q['id']}_{j}_{hashlib.md5(L[j].encode()).hexdigest()[:6]}.wav")[0]); i = np.where(np.abs(a) > .008)[0]; a = a[max(0, i[0] - 900):i[-1] + 2400]; dur = len(a) / sr
        m = [c.strip() for c in x.split('|')]; n = np.cumsum([0] + [len(dit(c)) for c in m]) / sum(len(dit(c)) for c in m) * dur; fixe = {0: 0., len(m): dur}
        ps = [p for p in pauses(a, sr) if p[0] > .2 and p[1] < dur - .3]; voix = dur - sum(q - p for p, q in ps); parle = lambda z: z - sum(max(0, min(z, q) - p) for p, q in ps)   # temps de parole hors silences
        n = np.array(n) / dur * voix
        for p0, p1 in sorted(ps, key=lambda p: p[0] - p[1]):   # silences les plus longs d'abord, accrochés à une ponctuation proche
            k = min((k for k in range(1, len(m)) if k not in fixe), key=lambda k: abs(n[k] - parle(p0)) + (0 if re.search(r'[.,:?!]\*?\}?\*?$', m[k - 1]) else .35), default=None)
            if k and abs(n[k] - parle(p0)) + (0 if re.search(r'[.,:?!]\*?\}?\*?$', m[k - 1]) else .35) < .9: fixe[k] = p1
        ks = sorted(fixe); ks = [k for i, k in enumerate(ks) if i == 0 or fixe[k] > max(fixe[z] for z in ks[:i])]; z = np.interp(n, [n[k] for k in ks], [fixe[k] for k in ks])
        fin = B[j + 1] if j + 1 < len(B) else B[j] + dur + .5
        for k, c in enumerate(m): caps.append([round(B[j] + z[k], 2), round(B[j] + z[k + 1] if k + 1 < len(m) else fin, 2), vu(c)])
    out[q['id']] = {'dur': t['total'], 'beats': B, 'caps': caps}; print(q['id'], t['total'], 's | sous-titre le plus court %.2f s' % min(b - a for a, b, _ in caps))
json.dump(out, open(f'{D}/shorts/timing.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
