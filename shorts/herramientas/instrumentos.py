"""Instrumentos, efectos y salida comunes de la serie, sintetizados desde cero (sin muestras ni material de terceros).
Cada episodio tiene su composición en episodios/NN-nombre/musica.py, que empieza con «from instrumentos import *»."""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
ep = sys.argv[1]; SR = 48000; T = json.load(open(f'{ep}/tiempos.json')); N = int((T['duracion'] + .5) * SR); rng = np.random.default_rng(7)
E = {e['id']: e for e in T['escenas']}
def w(i, p, n=0): return [x['i'] for x in E[i]['palabras'] if ''.join(c for c in x['p'].lower() if c.isalpha()) == p][n]
def wf(i, p, n=0): return [x['f'] for x in E[i]['palabras'] if ''.join(c for c in x['p'].lower() if c.isalpha()) == p][n]
mus = np.zeros((N, 2)); fx = np.zeros((N, 2)); seco = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
def pon(b, t, s, g=1., pan=0.):
    i = int(t * SR); 
    if i < 0: s = s[-i:]; i = 0
    s = s[:max(0, N - i)]; b[i:i + len(s), 0] += s * g * np.cos((pan + 1) * np.pi / 4); b[i:i + len(s), 1] += s * g * np.sin((pan + 1) * np.pi / 4)
def filtro(s, f, tipo): return sosfilt(butter(2, f, tipo, fs=SR, output='sos'), s)
def marimba(m, d=.9): t = tt(d); f = hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*5.5) + .3*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*16) + .08*np.sin(2*np.pi*9.2*f*t)*np.exp(-t*40)) * np.minimum(1, t/.003)
def arpa(m, d=1.8): t = tt(d); f = hz(m); return sum(np.sin(2*np.pi*f*k*t + k) * np.exp(-t*(1.6 + k*1.3)) / k**1.35 for k in range(1, 8)) * np.minimum(1, t/.004) * .7
def pizz(m, d=.4): t = tt(d); f = hz(m); return sum(np.sin(2*np.pi*f*k*t) * np.exp(-t*(9 + k*4)) / k**1.1 for k in range(1, 9)) * np.minimum(1, t/.003) * .75
def caja(m, d=1.6): t = tt(d); f = hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*3.2) + .4*np.sin(2*np.pi*2.005*f*t)*np.exp(-t*4.5) + .22*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*14)) * np.minimum(1, t/.002) * .8
def flauta(m, d):
    t = tt(d + .12); f = hz(m); v = 1 + .005*np.sin(2*np.pi*5.2*t)*np.minimum(1, t/.35); fa = 2*np.pi*np.cumsum(f*v)/SR
    s = np.sin(fa) + .22*np.sin(2*fa) + .07*np.sin(3*fa) + .03*filtro(rng.normal(size=len(t)), [f*.8, min(f*2.4, 20000)], 'band')
    return s * np.minimum(1, t/.055) * np.clip((d + .12 - t)/.12, 0, 1) * .8
def fagot(m, d=.24): t = tt(d); f = hz(m); return filtro(sum(np.sin(2*np.pi*f*k*t + .4*k)*a for k, a in enumerate([.6, 1, .8, .55, .35, .22, .14, .08], 1)), 1500, 'low') * np.minimum(1, t/.012) * np.clip((d - t)/.07, 0, 1) * .55
def colchon(ms, d):
    t = tt(d + .7); s = 0
    for m in ms:
        for de in (-.06, .05): f = hz(m + de); s = s + sum(np.sin(2*np.pi*f*k*t + m*k)/k**1.9 for k in range(1, 6))
    return s * np.minimum(1, t/.5) * np.clip((d + .7 - t)/.7, 0, 1) / len(ms) * .5
def pandero(g=1.): t = tt(.35); return (np.sin(2*np.pi*(62*t + 6*(1 - np.exp(-t*22))))*np.exp(-t*11) + .15*filtro(rng.normal(size=len(t)), 900, 'low')*np.exp(-t*45)) * g
def huevito(): t = tt(.07); return filtro(rng.normal(size=len(t)), 5500, 'high')*np.exp(-t*60)*.5
def sec(b, t0, bt, notas, inst, g, pan=0., **k):
    for x in notas:
        be, m = x[0], x[1]; pon(b, t0 + be*bt, inst(m, x[2]*bt) if inst in (flauta,) else inst(m, **k), g*(x[3] if len(x) > 3 else 1), pan)
def arpegio(t0, bt, ac, g=.11, inst=arpa, paso=.5):
    for i, (be, notas, largo) in enumerate(ac):
        for j in range(int(largo/paso)): pon(mus, t0 + (be + j*paso)*bt, inst(notas[[0, 1, 2, 3, 2, 1][j % 6] % len(notas)]), g*(1.15 if j % 4 == 0 else .85), -.3 + .15*(j % 4))
def bajo(t0, bt, xs, g=.16): 
    for be, m in xs: pon(mus, t0 + be*bt, marimba(m, 1.1), g); pon(mus, t0 + be*bt, arpa(m, 1.4), g*.35)
def lustre(t, ms, d=.045, g=.09, inst=arpa): 
    for i, m in enumerate(ms): pon(mus, t + i*d, inst(m), g, -.5 + i/len(ms))
D, Bm, G, A, Em, Fm = [50, 57, 62, 66, 69], [47, 54, 59, 62, 66], [43, 55, 59, 62, 67], [45, 57, 61, 64, 69], [40, 55, 59, 64, 67], [42, 54, 57, 61, 66]
tema = [(0, 69, .9), (1, 66, .5), (1.5, 69, .5), (2, 71, .9), (3, 74, .9), (4, 71, .5), (4.5, 69, .5), (5, 66, .9), (6, 64, .5), (6.5, 66, .5), (7, 64, .9)]

# ---------- efectos ----------
def ruido(d, lo, hi, env): s = rng.normal(size=int(d*SR)); return filtro(s, [lo, hi], 'band')*env(tt(d)[:len(s)])
def plop(f0=300, f1=900, d=.13): t = tt(d); f = f0*(f1/f0)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*16)*np.minimum(1, t/.004)
def chap(d=.5): return ruido(d, 500, 5000, lambda t: np.minimum(1, t/.02)*np.exp(-t*9))*.8
def silbido(d=.4, lo=500, hi=3500): return ruido(d, lo, hi, lambda t: np.sin(np.pi*t/d)**2)*.9
def pum(g=1.): t = tt(.28); return (np.sin(2*np.pi*(70*t + 5*(1 - np.exp(-t*30))))*np.exp(-t*14) + .25*filtro(rng.normal(size=len(t)), 500, 'low')*np.exp(-t*30))*g
def moneda(f=2600): t = tt(.7); return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*(7 + 4*i))/(i + 1) for i, r in enumerate([1, 1.51, 2.27, 3.1]))*.5
def tin(f): t = tt(.25); return np.sin(2*np.pi*f*t)*np.exp(-t*24) + .4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*40)
def agua(a, b, g=.05):
    n = int((b - a)*SR); s = filtro(rng.normal(size=n), [250, 1400], 'band'); t = np.arange(n)/SR; env = (.5 + .5*np.sin(2*np.pi*.42*t))*.7 + .3*np.abs(np.sin(2*np.pi*.9*t + 1)); pon(fx, a, s*env*np.clip(t/.4, 0, 1)*np.clip((n/SR - t)/.4, 0, 1), g)
    for k in range(int((b - a)*1.4)): pon(fx, a + rng.uniform(.2, b - a - .2), plop(rng.uniform(300, 500), rng.uniform(600, 900), .09), .025, rng.uniform(-.6, .6))
def ceramica(g=1.): t = tt(.5); return (sum(np.sin(2*np.pi*f*t + i)*np.exp(-t*(16 + 5*i)) for i, f in enumerate([620, 1130, 1790, 2650]))*.3 + .6*filtro(rng.normal(size=len(t)), [900, 6000], 'band')*np.exp(-t*24))*g
def cencerro(f=1250, d=.35): t = tt(d); return (np.sin(2*np.pi*f*t)*np.exp(-t*15) + .5*np.sin(2*np.pi*f*1.48*t)*np.exp(-t*20) + .2*np.sin(2*np.pi*f*2.9*t)*np.exp(-t*40))*np.minimum(1, t/.002)*.6
def resorte(f0=140, f1=420, d=.55): t = tt(d); f = f0 + (f1 - f0)*np.exp(-t*5)*(1 + .35*np.sin(2*np.pi*13*t)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5)*np.minimum(1, t/.004)
def papel(d=.5): return ruido(d, 1500, 8000, lambda t: np.sin(np.pi*np.minimum(1, t/d))*(.55 + .45*np.sin(t*62)**2))
def mordisco(): return ruido(.09, 900, 4500, lambda t: np.exp(-t*38)*np.minimum(1, t/.006))
def croar(f=165, d=.2, sube=1.25):
    # cuerda vocal en pulsos: es lo que hace que suene a rana y no a bocina
    t = tt(d); ph = np.cumsum(f*(1 + (sube - 1)*t/d))/SR; s = sum(np.sin(2*np.pi*k*ph)*a for k, a in enumerate([.5, .9, 1, .8, .9, .7, .45, .3, .2, .1], 1)); p = .5 + .5*np.sign(np.sin(2*np.pi*34*t)); p = filtro(p, 220, 'low'); return filtro(s*p, [260, 2600], 'band')*np.sin(np.pi*np.minimum(1, t/d))**.5*.35
def crepitar(a, b, g=.05, sube=.35, baja=.35):
    """Fuego amable: soplo grave que respira y chasquidos sueltos."""
    n = int((b - a)*SR); t = np.arange(n)/SR; env = np.clip(t/sube, 0, 1)*np.clip((n/SR - t)/baja, 0, 1); pon(fx, a, filtro(rng.normal(size=n), [120, 700], 'band')*(.75 + .25*np.sin(2*np.pi*.7*t))*env, g)
    for q in np.sort(rng.uniform(a, b, int((b - a)*13))): e = np.clip((q - a)/sube, 0, 1)*np.clip((b - q)/baja, 0, 1); pon(fx, q, ruido(.03, 1500, 7500, lambda t: np.exp(-t*rng.uniform(120, 320))), g*e*rng.uniform(.8, 3.2), rng.uniform(-.5, .5))
def viento(a, b, g=.05): n = int((b - a)*SR); t = np.arange(n)/SR; pon(fx, a, filtro(rng.normal(size=n), [280, 1100], 'band')*(.55 + .45*np.sin(2*np.pi*.33*t + .6))*np.clip(t/.5, 0, 1)*np.clip((n/SR - t)/.5, 0, 1), g)
def guarda():
    global mus, fx
    # reverberación suave
    n = int(1.7*SR); ir = rng.normal(size=(n, 2))*np.exp(-np.arange(n)/SR*3.6)[:, None]; ir = np.stack([filtro(ir[:, c], [250, 5500], 'band') for c in (0, 1)], 1); ir /= np.sqrt((ir**2).sum(0))
    def sala(x, h): return x + h*np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
    mus = sala(mus, .28); fx = sala(fx, .12); L = int(T['duracion']*SR); fade = np.clip((T['duracion'] - np.arange(L)/SR)/1.1, 0, 1)[:, None]
    mus = mus[:L]*fade; fx = fx[:L]*fade; mus *= .5/np.abs(mus).max(); print('pico efectos', round(float(np.abs(fx).max()), 2)); fx = np.tanh(fx*1.1)*.8
    sf.write(f'{ep}/musica.wav', mus, SR); sf.write(f'{ep}/efectos.wav', fx, SR); print('ok', L/SR)
