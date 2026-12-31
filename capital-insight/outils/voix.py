"""Voix off Capital Insight : Supertonic 3, voix masculine n° 9 (poids sous licence OpenRAIL-M :
usage commercial gratuit, la voix de synthèse doit être signalée dans la vidéo ou sa description).
Usage : python voix.py <dossier_supertonic> <film.json> <dossier_wav> [part nparts] [dossier_whisper]
Avec Whisper, chaque phrase est enregistrée jusqu'à 4 fois et la prise la plus intelligible est gardée."""
import sys, os, json, hashlib, re, difflib, numpy as np, soundfile as sf, sherpa_onnx as s
D, F, O = sys.argv[1:4]; part, n = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (0, 1); W = sys.argv[6] if len(sys.argv) > 6 else None
os.makedirs(O, exist_ok=True); p = lambda f: f'{D}/{f}'
tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=1, supertonic=s.OfflineTtsSupertonicModelConfig(
    duration_predictor=p('duration_predictor.int8.onnx'), text_encoder=p('text_encoder.int8.onnx'), vector_estimator=p('vector_estimator.int8.onnx'),
    vocoder=p('vocoder.int8.onnx'), tts_json=p('tts.json'), unicode_indexer=p('unicode_indexer.bin'), voice_style=p('voice.bin')))))
asr = W and s.OfflineRecognizer.from_whisper(encoder=W + '/small-encoder.int8.onnx', decoder=W + '/small-decoder.int8.onnx', tokens=W + '/small-tokens.txt', language='fr', num_threads=1)
NB = set('zéro un une deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize vingt trente quarante cinquante soixante quatrevingt cent cents mille et virgule pour'.split())
def nz(t): return ''.join(w for w in re.findall(r"[a-zà-ÿœ]+", t.lower()) if w not in NB)
def note(a, sr, t):
    st = asr.create_stream(); st.accept_waveform(sr, a[:29 * sr]); asr.decode_stream(st); return difflib.SequenceMatcher(None, nz(t), nz(st.result.text), autojunk=False).ratio(), st.result.text
LENT = {'h3', 'h5', 'p1', 'c7', 'e7', 'f3', 'f5', 'g6', 'z1'}   # plus posé : accroche, idées clés, conclusion
i = 0
for c in json.load(open(F, encoding='utf8')):
    for j, t in enumerate(c['l']):
        i += 1
        if i % n != part: continue
        f = f"{O}/{c['id']}_{j}_{hashlib.md5(t.encode()).hexdigest()[:6]}.wav"
        if os.path.exists(f): continue
        best = None
        for prise in range(4 if asr else 1):
            g = s.GenerationConfig(); g.sid = 9; g.num_steps = 16; g.speed = .98 if c['id'] in LENT else 1.05; g.extra = {'lang': 'fr'}
            r = tts.generate(t, g); a = np.array(r.samples, 'float32'); q = note(a, r.sample_rate, t) if asr else (1, '')
            if best is None or q[0] > best[0]: best = (*q, a, r.sample_rate)
            if q[0] > .985: break
        sf.write(f, best[2], best[3]); print(f"{best[0]:.3f} {c['id']} {j} {len(best[2]) / best[3]:.1f}s" + ('' if best[0] > .97 else f'  <- {best[1]}'), flush=True)
