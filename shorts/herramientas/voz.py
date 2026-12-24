"""Genera la narración de un episodio y los tiempos de cada palabra.
Uso: python herramientas/voz.py episodios/01-moises [velocidad]"""
import json, sys, re, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from pregunta import pregunta
ep = sys.argv[1]; vel = float(sys.argv[2]) if len(sys.argv) > 2 else None
g = json.load(open(f'{ep}/guion.json')); v = g['voz']; vel = vel or v.get('velocidad', .86)
k = Kokoro('modelos/kokoro-tiempos.onnx', 'modelos/voices-v1.0.bin')
SR = 24000; audio = []; t0 = v.get('inicio', .35); audio.append(np.zeros(int(t0 * SR), np.float32)); esc = []
for e in g['escenas']:
    if e.get('pregunta'):  # Kokoro no sube el tono en las preguntas: ver pregunta.py
        a, pw = pregunta(k, e['texto'], v['nombre'], v['idioma'], e.get('velocidad', vel)); ini = sum(map(len, audio)) / SR
        ws = [{'p': w, 'i': round(ini + p, 3), 'f': round(ini + q, 3)} for w, p, q in pw]
        audio.append(a); fin = ini + len(a) / SR; audio.append(np.zeros(int(e.get('pausaFinal', v.get('pausaEscena', .75)) * SR), np.float32))
        esc.append({'id': e['id'], 'nombre': e['nombre'], 'vozInicio': round(ini, 3), 'vozFin': round(fin, 3), 'palabras': ws}); print(f"Escena {e['id']} (pregunta) voz {len(a)/SR:5.2f} s"); continue
    a, sr, tm = k.create_timed(e['texto'], voice=v['nombre'], lang=v['idioma'], speed=e.get('velocidad', vel),
                               sentence_pause=v.get('pausaFrase', .38), clause_pause=v.get('pausaComa', .16))
    pal = e['texto'].split(); ini = sum(map(len, audio)) / SR
    # agrupa fonemas en palabras usando los espacios
    grupos, act = [], []
    for x in tm:
        s = x.phoneme if hasattr(x, 'phoneme') else x[0]; a0, a1 = (x.start, x.end) if hasattr(x, 'start') else (x[1], x[2])
        if s == ' ': grupos.append(act); act = []
        else: act.append((s, a0, a1))
    grupos.append(act); grupos = [q for q in grupos if q]
    assert len(grupos) == len(pal), (e['id'], len(grupos), len(pal), [''.join(s for s, *_ in q) for q in grupos])
    ws = []
    for w, q in zip(pal, grupos):
        son = [f for f in q if re.match(r'\w|ˈ|ˌ', f[0])] or q
        ws.append({'p': w, 'i': round(ini + son[0][1], 3), 'f': round(ini + son[-1][2], 3)})
    audio.append(a.astype(np.float32)); fin = ini + len(a) / SR; pausa = e.get('pausaFinal', v.get('pausaEscena', .75))
    audio.append(np.zeros(int(pausa * SR), np.float32))
    esc.append({'id': e['id'], 'nombre': e['nombre'], 'vozInicio': round(ini, 3), 'vozFin': round(fin, 3), 'palabras': ws})
    print(f"Escena {e['id']} {e['nombre']:<10} voz {len(a)/SR:5.2f} s  ({ini:5.2f} a {fin:5.2f})")
x = np.concatenate(audio); sf.write(f'{ep}/voz.wav', x, SR)
for i, e in enumerate(esc): e['inicio'] = 0 if i == 0 else round((esc[i - 1]['vozFin'] + e['vozInicio']) / 2 - .05, 3)
for i, e in enumerate(esc): e['fin'] = esc[i + 1]['inicio'] if i + 1 < len(esc) else round(len(x) / SR, 3)
json.dump({'duracion': round(len(x) / SR, 3), 'escenas': esc}, open(f'{ep}/tiempos.json', 'w'), ensure_ascii=False, indent=1)
print('TOTAL', round(len(x) / SR, 2), 's')
