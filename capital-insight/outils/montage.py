"""Calage + mixage. Usage : python montage.py <documentaire> <dossier_wav> <projet_remotion>
Produit studio/public/<id>.wav et .m4a (48 kHz stéréo), timing.json et sous-titres.srt. Musique et effets sont synthétisés ici : aucun droit tiers."""
import subprocess, sys, json, glob, hashlib, re, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt, sosfiltfilt, fftconvolve
D, W, P = sys.argv[1:4]; SR = 48000; rng = np.random.default_rng(7)
film = json.load(open(f'{D}/film.json', encoding='utf8'))
LEAD, GAP, TAIL = json.loads(sys.argv[4]) if len(sys.argv) > 4 else (.4, .5, .7)   # 4e argument facultatif : [avant, entre, après] en secondes
PAUSE = {'h3': .5, 'h5': .6, 'p1': .5, 'f3': .6, 'f5': .7, 'c7': .5, 'e7': .7, 'g6': .5, 'e5': .5, 'z1': .9, 'd8': .4}   # respirations dramatiques
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def coupe(a):
    i = np.where(np.abs(a) > .008)[0]; return a[max(0, i[0] - 900):i[-1] + 2400]
t = 0; scenes = []; clips = []; subs = []
for s in film:
    st = t; t += LEAD if s['l'] else 0; beats = []
    for j, x in enumerate(s['l']):
        f = glob.glob(f"{W}/{s['id']}_{j}_{hashlib.md5(x.encode()).hexdigest()[:6]}.wav")[0]
        a, sr = sf.read(f, dtype='float32'); a = coupe(resample_poly(a, SR // 100, sr // 100).astype("float32") if sr != SR else a)
        beats.append(round(t - st, 3)); clips.append((t, a)); subs.append((t, t + len(a) / SR, x)); t += len(a) / SR + (GAP + PAUSE.get(s['id'], 0) if j < len(s['l']) - 1 else 0)
    t += s.get('hold', TAIL + PAUSE.get(s['id'], 0)); scenes.append({'id': s['id'], 'start': round(st, 3), 'dur': round(t - st, 3), 'beats': beats})
T = t; N = int((T + .05) * SR); at = {s['id']: s for s in scenes}
# --- voix : passe-haut, présence, compression douce
v = np.zeros(N, 'float32')
for z, a in clips: i = int(z * SR); a = a[:N - i]; v[i:i + len(a)] += a
v = sosfilt(butter(2, 70, 'highpass', fs=SR, output='sos'), v); v += .22 * bp(v, 2500, 6000) + .10 * bp(v, 85, 170)
env = np.sqrt(np.maximum(lp(v ** 2, 12, 1), 1e-9)); v *= np.minimum(1, (.10 / env)) ** .35; v *= .2 / np.sqrt((v[np.abs(v) > .02] ** 2).mean())
present = np.clip(lp((np.sqrt(np.maximum(lp(v ** 2, 8, 1), 0)) > .02).astype(float), 1.2, 1), 0, 1)
# --- musique : nappe en ré mineur, note grave, piano espacé, pouls selon la tension
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
TENS = {'h': .55, 'p': .35, 'c': .45, 'd': .5, 'e': .4, 'f': .35, 'g': .35, 'z': .45, 'l': .8, 's': .72}
FORT = {'h1': .5, 'h3': .75, 'h5': .8, 'c4': .9, 'c4a': .75, 'c5': .95, 'c6': .7, 'c8': .8, 'c9': .85, 'c10': .8, 'c11': .55, 'd5': .6, 'd6': .65, 'd7': .85, 'd8': 1, 'd9': .9, 'e2': .55, 'f3': .7, 'f4': .6, 'g1': .8, 'e5': .85, 'e6': .4, 'e7': .75, 'd6b': .7, 'd6c': .75, 'c3b': .6, 'g2': .7, 'z1': .7, 'z2': .6}
tg = np.arange(N) / SR; ten = np.zeros(N)
for s in scenes: ten[int(s['start'] * SR):int((s['start'] + s['dur']) * SR) + 1] = FORT.get(s['id'], TENS[s['id'][0]])
ten = sosfiltfilt(butter(1, .25, 'lowpass', fs=SR, output='sos'), ten[::1]) if N < 1e6 else np.interp(tg, tg[::4800], np.convolve(np.pad(ten[::4800], 15, 'edge'), np.ones(31) / 31, 'valid'))
AC = [(38, [50, 57, 62, 65]), (34, [50, 58, 62, 65]), (41, [48, 57, 60, 65]), (36, [48, 55, 60, 64]), (31, [50, 55, 58, 62]), (38, [50, 57, 62, 65]), (34, [53, 58, 62, 69]), (33, [49, 57, 61, 64])]
BAR = 8.0; mus = np.zeros((N, 2))
def pose(x, z, g=1., pan=0.):
    i = int(z * SR); 
    if i >= N or i < 0: return
    x = x[:N - i]; mus[i:i + len(x), 0] += x * g * (1 - pan) ; mus[i:i + len(x), 1] += x * g * (1 + pan)
L = int((BAR + 4) * SR); u = np.arange(L) / SR; ev = np.minimum(1, u / 3) * np.minimum(1, (BAR + 4 - u) / 4)
for b in range(int(T / BAR) + 1):
    ba, ch = AC[b % 8]
    for m, pan in zip(ch, (-.5, .3, -.2, .5)):
        for det in (-.12, .11):
            f = hz(m + det); x = sum(np.sin(2 * np.pi * f * k * u + rng.random() * 6) / k ** 1.9 for k in (1, 2, 3, 4)); pose(x * ev * (1 + .25 * np.sin(2 * np.pi * .13 * u + m)), b * BAR, .018, pan)
    pose((np.sin(2 * np.pi * hz(ba) * u) + .45 * np.sin(4 * np.pi * hz(ba) * u) + .2 * np.sin(6 * np.pi * hz(ba) * u)) * ev, b * BAR, .055)
    for h, m in ((0, ch[2] + 12), (3, ch[3] + 12), (5.5, ch[1] + 12)) if b % 2 else ((0, ch[3] + 12), (4, ch[2] + 12)):
        w = np.arange(int(4.5 * SR)) / SR; f = hz(m); x = sum(np.sin(2 * np.pi * f * k * np.sqrt(1 + .0004 * k * k) * w) * np.exp(-w * (0.9 + .55 * k)) / k ** 1.3 for k in range(1, 7)) * np.minimum(1, w / .006); pose(x, b * BAR + h, .05, rng.uniform(-.3, .3))
nappe = mus.copy(); mus[:] = 0; k = np.arange(int(.5 * SR)) / SR; coup = np.sin(2 * np.pi * (48 * k + 5 * (1 - np.exp(-k * 28)))) * np.exp(-k * 9); tic = bp(rng.normal(size=len(k)), 3000, 7000) * np.exp(-k * 90)
for i in range(int(T / .5)):
    z = i * .5; g = np.interp(z, tg[::4800], ten[::4800])
    if g > .5 and i % 2 == 0: pose(coup, z, .30 * (g - .42)); 
    if g > .62: pose(tic, z, .05 * (g - .5), .35 * (-1) ** i)
pouls = mus.copy(); mus[:] = 0
# --- effets : impact, souffle, montée, tic de compteur
def bruit(d, f0, f1):
    n = int(d * SR); x = rng.normal(size=n); o = np.zeros(n); c = 24
    for i in range(c): a, z = i * n // c, (i + 1) * n // c; f = f0 * (f1 / f0) ** (i / c); o[a:z] = bp(x[max(0, a - 2000):z], f * .7, min(20000, f * 1.4))[-(z - a):]
    return o
def impact(g=1): w = np.arange(int(3.2 * SR)) / SR; return g * (np.sin(2 * np.pi * (38 * w + 9 * (1 - np.exp(-w * 14)))) * np.exp(-w * 1.9) + .25 * lp(rng.normal(size=len(w)), 420) * np.exp(-w * 3.5))
def souffle(d=1.1): x = bruit(d, 300, 5000); n = len(x); return x * np.sin(np.pi * np.arange(n) / n) ** 2
def montee(d=2.4): x = bruit(d, 200, 7000); n = len(x); return x * (np.arange(n) / n) ** 2.4
for s in scenes:
    f = next(q for q in film if q['id'] == s['id']); z = s['start']
    if f['t'] in ('Chapter', 'Intro'): pose(montee(), z - 2.3, .10); pose(souffle(1.2), z - .5, .16); pose(impact(), z + .1, .34)
    elif f['t'] in ('Photo', 'Split', 'Crisis'): pose(souffle(.9), z - .35, .075); pose(impact(.6), z, .20)
    elif f['t'] != 'Outro': pose(souffle(.7), z - .25, .04, rng.uniform(-.4, .4))
    if s['id'] in ('c4', 'd8', 'c9', 'd7'): pose(impact(), z + (s['beats'][0 if s['id'] == 'c4' else 1] if s['id'] in ('c4', 'd7') else .9), .36)
    if s['id'] == 'd8': pose(montee(2), z - 1.9, .12)
    for n, b in enumerate(s['beats']):
        if f['t'] in ('Trio', 'Lessons', 'Timeline', 'Stat', 'Bars'): pose(impact(.35)[:SR], z + b + .15, .16)
w = np.arange(int(2.6 * SR)) / SR; ir = np.stack([rng.normal(size=len(w)) * np.exp(-w * 2.6) for _ in (0, 1)], 1); ir = sosfilt(butter(1, [180, 4200], 'bandpass', fs=SR, output='sos'), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0))
rev = lambda x: np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
nappe = nappe + .5 * rev(nappe); nappe /= np.sqrt((nappe ** 2).mean()); fx = mus + .3 * rev(mus)
duck = (1 - .62 * present)[:, None]; fade = np.minimum(1, np.minimum(tg / .4, np.maximum(0, T - tg) / 3.5))[:, None]
music = (nappe * .052 * (.55 + .75 * ten)[:, None] + pouls) * duck * fade; fx = fx * (1 - .35 * present)[:, None]
piece = rng.normal(size=N) * .00025
out = v[:, None] + music + fx + piece[:, None]; pk = np.abs(out).max(); out = np.tanh(out / max(pk, 1) * 1.15) / 1.15 * .84
nom = D.rstrip('/').split('/')[-1]; sf.write(f'{P}/public/{nom}.wav', out, SR, subtype='PCM_16')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{P}/public/{nom}.wav', '-c:a', 'aac', '-b:a', '256k', f'{P}/public/{nom}.m4a'], check=True)
json.dump({'total': round(T, 3), 'scenes': scenes}, open(f'{D}/timing.json', 'w'), indent=0)
vm = np.abs(v) > .02; print('durée %.1f s | voix/musique %.1f dB | crête %.2f | max silence entre voix %.1f s' % (T, 20 * np.log10(np.sqrt((v[vm] ** 2).mean()) / np.sqrt((music[vm] ** 2).mean())), np.abs(out).max(), max(b[0] - a[1] for a, b in zip(subs, subs[1:]))))
# --- sous-titres
NB = json.load(open(f'{D}/nombres.json', encoding='utf8')); hm = lambda x: '%02d:%02d:%02d,%03d' % (x // 3600, x % 3600 // 60, x % 60, x % 1 * 1000); o = []; n = 1
for a, z, x in subs:
    for k, r in NB: x = re.sub(k, r, x, flags=re.I)
    mots = x.split(); blocs = []; cur = ''
    for m in mots:
        if len(cur) + len(m) > 78 or (cur[-1:] in '.?!:' and len(cur) > 30): blocs.append(cur); cur = m
        else: cur = (cur + ' ' + m).strip()
    blocs.append(cur); tot = sum(map(len, blocs)); c = a
    for q in blocs:
        d = (z - a) * len(q) / tot; p = q
        if len(q) > 42: i = min((i for i, ch in enumerate(q) if ch == ' '), key=lambda i: abs(i - len(q) / 2)); p = q[:i] + '\n' + q[i + 1:]
        o.append(f'{n}\n{hm(c)} --> {hm(c + d)}\n{p}\n'); n += 1; c += d
open(f'{D}/sous-titres.srt', 'w', encoding='utf8').write('\n'.join(o))
