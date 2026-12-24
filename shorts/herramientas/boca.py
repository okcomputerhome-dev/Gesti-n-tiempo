"""Energía de la voz por fotograma (0 a 1), para mover la boca de los personajes."""
import json, sys, numpy as np, soundfile as sf
ep = sys.argv[1]; x, sr = sf.read(f'{ep}/voz.wav'); n = sr // 30
r = np.array([np.sqrt(np.mean(x[max(0, i * n - n // 2):i * n + n] ** 2) + 1e-12) for i in range(len(x) // n)]); r = np.clip(r / np.percentile(r, 92), 0, 1) ** .8
json.dump([round(float(v), 3) for v in np.convolve(r, [.25, .5, .25], 'same')], open(f'{ep}/boca.json', 'w'))
