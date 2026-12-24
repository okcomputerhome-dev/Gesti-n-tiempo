"""Transcribe un audio y lo compara con el guion.
Uso: python herramientas/transcribir.py episodios/01-moises archivo.wav"""
import json, sys, re, unicodedata, difflib, numpy as np, soundfile as sf, sherpa_onnx
from scipy.signal import resample_poly
ep, wav = sys.argv[1:3]; M = 'modelos/whisper/sherpa-onnx-whisper-small/small'
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{M}-encoder.int8.onnx', decoder=f'{M}-decoder.int8.onnx', tokens=f'{M}-tokens.txt', language='es', task='transcribe', num_threads=4)
x, sr = sf.read(wav, dtype='float32'); x = x.mean(1) if x.ndim > 1 else x
if sr != 16000: x = resample_poly(x, 16000 // np.gcd(sr, 16000), sr // np.gcd(sr, 16000)).astype(np.float32)
norm = lambda s: re.findall(r'\w+', unicodedata.normalize('NFC', s.lower()))
T = json.load(open(f'{ep}/tiempos.json')); G = json.load(open(f'{ep}/guion.json')); mal = tot = 0
for e, t in zip(G['escenas'], T['escenas']):
    s = r.create_stream(); s.accept_waveform(16000, x[int(max(0, t['vozInicio'] - .25) * 16000):int((t['vozFin'] + .3) * 16000)]); r.decode_stream(s)
    a, b = norm(e['texto']), norm(s.result.text); tot += len(a)
    dif = [(' '.join(a[i:j]), ' '.join(b[k:l])) for op, i, j, k, l in difflib.SequenceMatcher(None, a, b, False).get_opcodes() if op != 'equal']
    mal += sum(max(1, len(d[0].split())) for d in dif)
    print(f"[{e['id']}] {s.result.text.strip()}"); [print(f'     guion «{p}» -> oído «{q}»') for p, q in dif]
print(f'{tot} palabras, {mal} con diferencia')
