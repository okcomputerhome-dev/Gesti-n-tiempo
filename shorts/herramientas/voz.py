"""Genera la narración de un episodio y los tiempos de cada palabra.
Uso: python herramientas/voz.py episodios/01-moises [velocidad]"""
import json, sys, re, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from pregunta import pregunta
ep = sys.argv[1]; vel = float(sys.argv[2]) if len(sys.argv) > 2 else None
g = json.load(open(f'{ep}/guion.json')); v = g['voz']; vel = vel or v.get('velocidad', .86)
k = Kokoro('modelos/kokoro-tiempos.onnx', 'modelos/voices-v1.0.bin')
SR = 24000; audio = []; t0 = v.get('inicio', .35); audio.append(np.zeros(int(t0 * SR), np.float32)); esc = []
def palabras(tm, texto):  # agrupa fonemas en palabras usando los espacios
    pal = texto.split(); grupos, act = [], []
    for x in tm:
        if x.phoneme == ' ': grupos.append(act); act = []
        else: act.append(x)
    grupos.append(act); grupos = [q for q in grupos if q]
    assert len(grupos) == len(pal), (texto, len(grupos), len(pal), [''.join(s.phoneme for s in q) for q in grupos])
    r = []
    for w, q in zip(pal, grupos): son = [f for f in q if re.match(r'\w|ˈ|ˌ', f.phoneme)] or q; r.append([w, float(son[0].start), float(son[-1].end)])
    return r
def afirma(texto, ve):
    a, sr, tm = k.create_timed(texto, voice=v['nombre'], lang=v['idioma'], speed=ve, sentence_pause=v.get('pausaFrase', .38), clause_pause=v.get('pausaComa', .16))
    return a.astype(np.float32), palabras(tm, texto)
def recorta(a, ws):  # quita el silencio de los bordes para que las pausas entre trozos sean exactas
    on = np.where(np.abs(a) > .012)[0]; i, j = max(0, on[0] - 480), min(len(a), on[-1] + 960); b = a[i:j].copy(); b[:240] *= np.linspace(0, 1, 240); b[-480:] *= np.linspace(1, 0, 480)
    return b, [[w, max(0, p - i / SR), min(len(b) / SR, q - i / SR)] for w, p, q in ws]
def escena(e):
    ve = e.get('velocidad', vel)
    if e.get('pregunta'): return pregunta(k, e['texto'], v['nombre'], v['idioma'], ve)  # Kokoro no sube el tono en las preguntas: ver pregunta.py
    # se dicen aparte y se vuelven a unir con pausas: cada ¿...? (con su entonación) y las frases de "separa" (cuando pegadas al resto salen mal pronunciadas)
    aparte = [re.escape(q) for q in e.get('separa', [])] + ([r'«?¿[^?]*\?»?,?'] if v.get('entonaPreguntas') and '¿' in e['texto'] else [])
    if not aparte: return afirma(e['texto'], ve)
    trozos = [q.strip() for q in re.split(f"({'|'.join(aparte)})", e['texto']) if q.strip()]; assert ' '.join(trozos) == e['texto'], trozos
    a, ws, aj = np.zeros(0, np.float32), [], iter(e.get('preguntas', []))  # aj: ajustes de cada pregunta, en orden
    for i, q in enumerate(trozos):
        if '¿' in q: o = dict(next(aj, {})); b, w = recorta(*pregunta(k, q, v['nombre'], v['idioma'], o.pop('velocidad', ve), **o))
        else: b, w = recorta(*afirma(q, ve))
        if i: a = np.concatenate([a, np.zeros(int((.3 if trozos[i - 1].endswith(',') or len(trozos[i - 1].split()) == 1 else v.get('pausaFrase', .38)) * SR), np.float32)])
        ws += [[p, x + len(a) / SR, y + len(a) / SR] for p, x, y in w]; a = np.concatenate([a, b])
    return a, ws
for e in g['escenas']:
    a, pw = escena(e); ini = sum(map(len, audio)) / SR; fin = ini + len(a) / SR
    audio.append(a); audio.append(np.zeros(int(e.get('pausaFinal', v.get('pausaEscena', .75)) * SR), np.float32))
    esc.append({'id': e['id'], 'nombre': e['nombre'], 'vozInicio': round(ini, 3), 'vozFin': round(fin, 3), 'palabras': [{'p': w, 'i': round(ini + p, 3), 'f': round(ini + q, 3)} for w, p, q in pw]})
    print(f"Escena {e['id']} {e['nombre']:<10} voz {len(a)/SR:5.2f} s  ({ini:5.2f} a {fin:5.2f})")
x = np.concatenate(audio); sf.write(f'{ep}/voz.wav', x, SR)
for i, e in enumerate(esc): e['inicio'] = 0 if i == 0 else round((esc[i - 1]['vozFin'] + e['vozInicio']) / 2 - .05, 3)
for i, e in enumerate(esc): e['fin'] = esc[i + 1]['inicio'] if i + 1 < len(esc) else round(len(x) / SR, 3)
json.dump({'duracion': round(len(x) / SR, 3), 'escenas': esc}, open(f'{ep}/tiempos.json', 'w'), ensure_ascii=False, indent=1)
print('TOTAL', round(len(x) / SR, 2), 's')
