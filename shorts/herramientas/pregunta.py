"""Entonación de pregunta para Kokoro en español (la voz sola siempre termina cayendo, aunque el texto lleve ¿?).
Genera la frase seguida de otra palabra para que la última vocal suene plena, corta ahí y dibuja la curva: sílaba
fuerte baja y subida clara al final. Sirve para preguntas que terminan en vocal o en n, largas o de una sola palabra.
En guion.json basta con "pregunta": true en la escena (voz.py lo aplica solo).
Para rehacer solo una escena ya grabada:  python herramientas/pregunta.py episodios/01-moises 1"""
import json, re, sys, numpy as np, parselmouth, soundfile as sf
from parselmouth.praat import call
VOC = 'aeiou'; BASE = 178  # tono medio de ef_dora en Hz
def pregunta(k, texto, voz, idioma, vel, cima=310, largo=.215, suelo=.95, curva=1.35):
    limpio = re.sub(r'[«»,]+$', '', texto.strip()).lstrip('«'); assert limpio.endswith('?'), 'El texto debe terminar en ?'
    fon = k.tokenizer.phonemize(limpio, idioma).rstrip('?. '); assert fon[-1] in VOC + 'n', 'La pregunta debe terminar en vocal o en n'
    a, sr, tm = k.create_timed(fon + ' ˈapa estˈa?', voice=voz, lang=idioma, speed=vel, is_phonemes=True, sentence_pause=0, clause_pause=0)
    n = len(fon); assert ''.join(t.phoneme for t in tm[:n]) == fon; fin = tm[n - 1]
    s = parselmouth.Sound(a.astype(np.float64), sr); p = s.to_pitch_ac(time_step=.01, pitch_floor=90, pitch_ceiling=450); tr = [[]]
    for u, z in zip(p.xs(), p.selected_array['frequency']):
        if z > 0: tr[-1].append(u)
        elif tr[-1]: tr.append([])
    r = max((q for q in tr if len(q) > 3), key=lambda q: min(q[-1], fin.end + .02) - max(q[0], fin.start - .04)); r0, r1 = r[0], min(r[-1], fin.end + .035)
    s = s.extract_part(0, r1 + .012); d = s.duration; m = call(s, 'To Manipulation', .005, 90, 450); pt = call(m, 'Extract pitch tier')
    P = [(call(pt, 'Get time from index', i), call(pt, 'Get value at index', i)) for i in range(1, call(pt, 'Get number of points') + 1)]
    c0 = r0 - .42; antes = [v for t, v in P if c0 - .5 < t < c0]
    if len(antes) < 8: # pregunta muy corta: no hay frase previa de donde tomar el tono, se usa el normal de la voz
        c0 = -1; base = BASE; r0 = max(r0, r1 - .26)
    else: base = np.median(antes)
    bajo = base * suelo; q = call('Create PitchTier', 'p', 0, d)
    for t, v in P:
        if t < c0: call(q, 'Add point', t, v * 1.05)
    if c0 > 0: call(q, 'Add point', c0 + .02, base * 1.05); call(q, 'Add point', r0 - .2, bajo)
    else: call(q, 'Add point', 0, base * 1.04)
    call(q, 'Add point', max(.01, r0 - .1), bajo)
    for u in np.linspace(0, 1, 12): call(q, 'Add point', r0 + u * (r1 - r0), bajo * 1.06 * (cima / (bajo * 1.06)) ** (min(1, u / .92) ** curva))
    e = call('Create DurationTier', 'd', 0, d); f = largo / (r1 - r0)
    for t, v in [(0, 1), (r0 - .004, 1), (r0 + .004, f), (d, f)]: call(e, 'Add point', t, v)
    call([m, q], 'Replace pitch tier'); call([m, e], 'Replace duration tier'); a = call(m, 'Get resynthesis (overlap-add)').values[0].copy()
    L = int(.055 * sr); a[-L:] *= np.cos(np.linspace(0, np.pi / 2, L)) ** 1.5
    g, act = [], []
    for t in tm[:n]:
        if t.phoneme == ' ': g.append(act); act = []
        else: act.append(t)
    g.append(act); pal = texto.split(); assert len(g) == len(pal); ws = []
    for w, x in zip(pal, g): x = [t for t in x if re.match(r'\w|ˈ|ˌ', t.phoneme)] or x; ws.append([w, float(x[0].start), float(x[-1].end)])
    ws[-1][2] = len(a) / sr - .02; return a.astype(np.float32), ws
if __name__ == '__main__':
    from kokoro_onnx import Kokoro
    ep, num = sys.argv[1], int(sys.argv[2]); G = json.load(open(f'{ep}/guion.json')); T = json.load(open(f'{ep}/tiempos.json')); v = G['voz']
    e = next(x for x in G['escenas'] if x['id'] == num); t = next(x for x in T['escenas'] if x['id'] == num); x, sr = sf.read(f'{ep}/voz.wav', dtype='float32')
    a, ws = pregunta(Kokoro('modelos/kokoro-tiempos.onnx', 'modelos/voices-v1.0.bin'), e['texto'], v['nombre'], v['idioma'], e.get('velocidad', v['velocidad']))
    i = int(round(t['vozInicio'] * sr)); j = int(t['fin'] * sr); assert i + len(a) < j, 'No cabe en la escena: hay que regenerar todo con voz.py'
    x[i:j] = 0; x[i:i + len(a)] = a; sf.write(f'{ep}/voz.wav', x, sr); t['vozFin'] = round(t['vozInicio'] + len(a) / sr, 3)
    t['palabras'] = [{'p': w, 'i': round(t['vozInicio'] + p, 3), 'f': round(t['vozInicio'] + q, 3)} for w, p, q in ws]
    json.dump(T, open(f'{ep}/tiempos.json', 'w'), ensure_ascii=False, indent=1); print(f"Escena {num}: voz {t['vozInicio']} a {t['vozFin']} s; la escena sigue terminando en {t['fin']} s")
