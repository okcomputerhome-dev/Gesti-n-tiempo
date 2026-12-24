"""Mezcla voz + música + efectos. La música baja sola cuando habla la voz. Salida a -14 LUFS, pico máximo -1,2 dBTP.
Uso: python herramientas/mezcla.py episodios/01-moises  ->  mezcla.wav"""
import json, re, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfiltfilt, sosfilt
ep = sys.argv[1]; SR = 48000
T = json.load(open(f'{ep}/tiempos.json')); N = int(round(T['duracion'] * SR))
v, r = sf.read(f'{ep}/voz.wav'); v = resample_poly(v, SR // r, 1); v = np.pad(v, (0, max(0, N - len(v))))[:N]
v = sosfiltfilt(butter(2, 75, 'high', fs=SR, output='sos'), v)
m, _ = sf.read(f'{ep}/musica.wav'); fx, _ = sf.read(f'{ep}/efectos.wav'); m, fx = m[:N], fx[:N]
rms = lambda x: np.sqrt(np.mean(np.square(x)) + 1e-12); db = lambda x: 20 * np.log10(x + 1e-12)
# actividad de la voz: sale de los tiempos reales de cada palabra, con colchón para no bombear entre palabras
act = np.zeros(N)
for e in T['escenas']:
    for w in e['palabras']: act[max(0, int((w['i'] - .16) * SR)):int((w['f'] + .30) * SR)] = 1
habla = act > 0
paso = 480; a = act[::paso]; y = np.zeros(len(a)); c = 0.
for i, x in enumerate(a): c += (x - c) * (1 - np.exp(-.01 / (.07 if x > c else .32))); y[i] = c
duck = np.interp(np.arange(N), np.arange(len(a)) * paso, y)
v *= .12 / rms(v[habla])                                  # nivel de referencia de la voz
# compresión suave de la voz para que las sílabas débiles no se pierdan
env = np.sqrt(sosfilt(butter(1, 12, 'low', fs=SR, output='sos'), v ** 2).clip(1e-9)); v *= (np.maximum(env, .05) / .12) ** -.28
v *= .12 / rms(v[habla])
nm = rms(m[habla]); m = m * (.12 * 10 ** (-9 / 20) / nm) * (10 ** (-8.5 * duck / 20))[:, None]
fx = fx * 1.0 * (10 ** (-4 * duck / 20))[:, None]
fondo = m + fx; mix = v[:, None] * .98 + fondo
sf.write(f'{ep}/mezcla.tmp.wav', mix * .5, SR, subtype='FLOAT')
def mide(f): 
    s = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = s[s.rindex('Summary'):]; return float(re.search(r'I:\s+(-?[\d.]+)', s)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', s)[1]), float(re.search(r'LRA:\s+(-?[\d.]+)', s)[1])
g = 0.
for _ in range(3):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{ep}/mezcla.tmp.wav', '-af', f'volume={g}dB,aresample=192000,alimiter=limit=0.84:attack=4:release=60:level=false,aresample={SR}', '-c:a', 'pcm_s24le', f'{ep}/mezcla.wav'], check=True)
    I, P, L = mide(f'{ep}/mezcla.wav'); g += -14 - I
import os; os.remove(f'{ep}/mezcla.tmp.wav')
print(f'LUFS {I}  pico {P} dBTP  LRA {L}')
print(f'voz sobre música al hablar: {db(rms(v[habla])) - db(rms(m[habla])):.1f} dB; sobre música+efectos: {db(rms(v[habla])) - db(rms(fondo[habla])):.1f} dB')
print(f'música sin voz vs con voz: {db(rms(m[~habla])) - db(rms(m[habla])):.1f} dB')
for e in T['escenas']:
    q = np.zeros(N, bool); q[int(e['inicio'] * SR):int(e['fin'] * SR)] = 1; q &= habla; print('escena', e['id'], f'voz/fondo {db(rms(v[q])) - db(rms(fondo[q])):.1f} dB')
