"""Banda sonora original del episodio 1, sintetizada desde cero (sin muestras ni material de terceros).
Uso: python herramientas/musica.py episodios/01-moises  ->  musica.wav y efectos.wav"""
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
# 1. Gancho: marimba juguetona
s = E[1]; bt = (s['fin'] - .0)/8; arpegio(.02, bt, [(0, D[1:], 4), (4, G[1:], 2), (6, A[1:], 2)]); bajo(.02, bt, [(0, 38), (2, 45), (4, 43), (6, 45)]); sec(mus, .02, bt, tema, marimba, .2); sec(mus, .02, bt, [(a, m + 12, d) for a, m, d in tema if a >= 4], flauta, .045, .25)
for i in range(16): pon(mus, .02 + i*bt/2, huevito(), .05 if i % 2 else .025, .4)
# 2. Faraón: marcha gruñona de fagot
s = E[2]; t0 = s['inicio']; bt = (s['fin'] - t0)/24; ra0, ra1 = (w(2, 'hay') - t0)/bt, (wf(2, 'conejos') - t0)/bt
mar = [(0, 50), (1, 53), (2, 52), (2.5, 50), (3, 49), (4, 50), (5, 45), (6, 46), (6.5, 45), (7, 44)]; fur = [(0, 50), (.5, 50), (1, 56), (1.5, 57), (2, 50), (2.5, 50), (3, 58), (3.5, 57), (4, 55), (4.5, 53), (5, 52), (5.5, 53), (6, 49), (6.5, 52), (7, 50)]; fin2 = [(0, 50), (1, 53), (2, 52), (3, 49), (4, 46), (5, 45), (6, 44), (6.5, 45), (7, 38)]
for k, fr in enumerate([mar, fur, fin2]):
    for be, m in fr: pon(mus, t0 + (k*8 + be)*bt, fagot(m, .22 if k < 2 else .3), .2, -.15); pon(mus, t0 + (k*8 + be)*bt, pizz(m + 12), .08, .2)
for i in range(24): m = [38, 45, 38, 44][i % 4]; pon(mus, t0 + i*bt, fagot(m, .16), .13); pon(mus, t0 + (i + .5)*bt, pizz(62), .05, .3); pon(mus, t0 + (i + .5)*bt, pizz(65), .05, .35); pon(mus, t0 + i*bt, pandero(), .17 if ra0 - .5 < i < ra1 else .1)
# 3. Mamá: arpa cálida; luego la "sirena"
s = E[3]; t0 = s['inicio']; tm = w(3, 'lloraba') - .1; bt = (tm - t0)/12; arpegio(t0, bt, [(0, G[1:], 4), (4, Em[1:], 2), (6, [48, 55, 60, 64], 2), (8, D[1:], 2), (10, A[1:], 2)], .12); pon(mus, t0, colchon([55, 59, 62], 4*bt), .1); pon(mus, t0 + 4*bt, colchon([52, 59, 64], 4*bt), .1); pon(mus, t0 + 8*bt, colchon([50, 57, 62], 4*bt), .1); bajo(t0, bt, [(0, 43), (4, 40), (6, 36), (8, 38), (10, 45)], .12); sec(mus, t0, bt, [(0, 74, 1.4), (1.5, 71, .5), (2, 67, 1.6), (4, 71, 1), (5, 67, 1), (6, 72, 1.5), (8, 69, 1), (9, 66, 1), (10, 69, 1.4)], flauta, .07, .2)
d = s['fin'] - tm; bt = d/8
for i in range(8): pon(mus, tm + i*bt, flauta(81 if i % 2 == 0 else 76, bt*.86), .05 + .012*min(i, 4), .15); pon(mus, tm + i*bt, pandero(), .13); [pon(mus, tm + (i + q/4)*bt, pizz(57 + (q % 2)*3 + (i % 2)*2), .06, -.3) for q in range(4)]
# 4. Canastita: nana
s = E[4]; t0 = s['inicio']; bt = (s['fin'] - t0)/8; arpegio(t0, bt, [(0, D[1:], 2), (2, Bm[1:], 2), (4, G[1:], 2), (6, A[1:], 2)], .12); [pon(mus, t0 + b*bt, colchon(c, 2*bt), .11) for b, c in [(0, [50, 57, 62, 66]), (2, [47, 54, 62]), (4, [43, 55, 62, 67]), (6, [45, 57, 61, 64])]]; sec(mus, t0, bt, tema, flauta, .08, .15); sec(mus, t0, bt, [(a, m + 12) for a, m, *_ in tema], caja, .045, -.2)
# 5. Espía: pizzicato en puntas de pie; luego entra la princesa
s = E[5]; t0 = s['inicio']; tp = w(5, 'quién') - .35; bt = (tp - t0)/8
for be, m in [(0, 52), (.5, 55), (1, 59), (2, 58), (3, 57), (3.5, 55), (4, 52), (4.5, 55), (5, 59), (6, 63), (6.5, 64), (7, 52)]: pon(mus, t0 + be*bt, pizz(m), .2, -.1); pon(mus, t0 + be*bt, pizz(m + 12), .09, .2)
for i in range(8): pon(mus, t0 + i*bt, pizz(40 if i % 2 == 0 else 47), .15); pon(mus, t0 + (i + .5)*bt, huevito(), .07, .4)
lustre(tp + .1, [52, 56, 59, 64, 68, 71, 76, 80, 83, 88], .06, .1); bt = (s['fin'] - tp)/8
arpegio(tp, bt, [(1, [52, 56, 59, 64], 3), (4, [45, 57, 60, 64], 2), (6, [52, 56, 59, 64], 2)], .11); sec(mus, tp, bt, [(1.2, 76, .8), (2, 77, .5), (2.5, 80, .5), (3, 81, .9), (4, 83, .9), (5, 81, .4), (5.5, 80, .4), (6, 77, .5), (6.5, 76, 1.2)], flauta, .085, .2); [pon(mus, tp + b*bt, pandero(), .13) for b in (1, 2.5, 3, 4, 5, 6)]; bajo(tp, bt, [(1, 40), (4, 45), (6, 40)], .13)
# 6. Ternura: cajita de música
s = E[6]; t0 = s['inicio']; bt = (s['fin'] - t0)/8; tr = w(6, 'derritió'); arpegio(t0, bt, [(0, G[1:], 2), (2, Em[1:], 2), (4, [48, 55, 60, 64], 2), (6, D[1:], 2)], .09, caja); [pon(mus, t0 + b*bt, colchon(c, 2*bt), .1) for b, c in [(0, [55, 59, 62]), (2, [52, 59, 64]), (4, [48, 55, 64]), (6, [50, 57, 62, 66])]]; sec(mus, t0, bt, [(0, 86), (.5, 83), (1, 79), (2, 83), (3, 79), (3.5, 76), (4, 84), (4.5, 83), (5, 79), (6, 81), (6.5, 78), (7, 74)], caja, .1, .1); lustre(tr, [62, 66, 69, 74, 78, 81, 86, 90], .06, .08, caja)
# 7. Sorpresa: polca alegre
s = E[7]; t0 = s['inicio']; bt = (s['fin'] - t0)/20; ac = [D, D, G, G, A, A, D, D, G, A]; mel = [(0, 74), (.5, 78), (1, 81), (1.5, 78), (2, 74), (3, 78), (4, 79), (4.5, 83), (5, 79), (6, 76), (7, 73), (8, 74), (8.5, 76), (9, 78), (10, 81), (11, 78), (12, 74), (12.5, 78), (13, 81), (13.5, 78), (14, 86), (15, 81), (16, 83), (16.5, 81), (17, 79), (17.5, 76), (18, 73), (18.5, 76), (19, 74)]
for k, c in enumerate(ac): b = k*2; pon(mus, t0 + b*bt, marimba(c[0]), .19); pon(mus, t0 + (b + 1)*bt, marimba(c[0] + 7 if c[0] < 45 else c[0] - 5), .15); [pon(mus, t0 + (b + q)*bt, pizz(n), .06, .3) for q in (.5, 1.5) for n in c[2:4]]; [pon(mus, t0 + (b + q)*bt, huevito(), .06, .4) for q in (0, .5, 1, 1.5)]; pon(mus, t0 + b*bt, pandero(), .12)
sec(mus, t0, bt, [(b, m - 5 if m > 82 else m) for b, m in mel], marimba, .15, -.1); sec(mus, t0, bt, [(b, m, .4) for b, m in mel if b >= 12], flauta, .055, .25)
# 8. Atardecer: tema completo y cadencia final
s = E[8]; t0 = s['inicio']; bt = (T['duracion'] - 3.0 - t0)/12; ch = [(0, D), (2, Bm), (4, G), (6, A), (8, G), (10, A), (12, D)]
arpegio(t0, bt, [(b, c[1:], 2) for b, c in ch[:-1]], .12); [pon(mus, t0 + b*bt, colchon(c[1:], (2 if b < 12 else 3.2)*bt), .14) for b, c in ch]; bajo(t0, bt, [(b, c[0] if c[0] > 40 else c[0] + 12) for b, c in ch], .13)
sec(mus, t0, bt, tema + [(8, 67, .9), (9, 71, .9), (10, 73, .9), (11, 76, .9), (12, 74, 2.6)], flauta, .095, .1); sec(mus, t0, bt, [(a, m + 12) for a, m, *_ in tema if a >= 4] + [(8, 79), (9, 83), (10, 85), (11, 88), (12, 86)], caja, .05, -.25); lustre(t0 + 12*bt, [50, 57, 62, 66, 69, 74, 78, 81, 86], .085, .1)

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
agua(0, E[1]['fin']); agua(w(4, 'y'), E[7]['inicio'] + .2); agua(E[7]['inicio'], E[8]['inicio'], .025); agua(E[8]['inicio'], T['duracion'], .045)
pon(fx, w(1, 'marinero') - .18, plop(), .3); nv = w(1, 'navegó') - .1; pon(fx, nv, chap(.35), .1, -.3); pon(fx, nv + .86, chap(), .16, .1)
for i in range(1, 8): pon(fx, E[i + 1]['inicio'] - .28, silbido(.55), .1)
i2 = E[2]['inicio']; a, b = w(2, 'hay') - .1, wf(2, 'conejos') + .1; k = np.ceil((a - i2)*5.25/np.pi)
while i2 + k*np.pi/5.25 < b: pon(fx, i2 + k*np.pi/5.25, pum(), .3); k += 1
mu = w(2, 'multiplican')
for i in range(11): n0 = 0 if i < 1 else 1 if i < 3 else 2 if i < 6 else 3; pon(fx, mu + n0*.3 + (i % 3)*.05, plop(380 + 40*i, 1000 + 60*i, .1), .13, -.5 + i*.1)
pon(fx, w(2, 'dio') + .32, silbido(.45, 900, 6000), .22); pon(fx, wf(2, 'varones') + .1, silbido(.2, 1500, 8000), .3); pon(fx, wf(2, 'varones') + .27, pum(), .25)
for i in range(3): pon(fx, w(3, 'tres') + i*.42 + .12, caja(88 + i*3), .1, -.4)
t = w(3, 'lloraba')
while t < E[3]['fin'] - .25: pon(fx, t, tin(rng.uniform(1800, 3400)), .035, rng.uniform(.1, .8)); t += rng.uniform(.05, .11)
t = E[4]['inicio'] + .1
while t < w(4, 'y') - .6: pon(fx, t, ruido(.1, 1800, 6500, lambda q: np.exp(-q*40)*np.minimum(1, q/.01)), .12, rng.uniform(-.4, .4)); t += .24
pon(fx, w(4, 'y') - .5, plop(400, 900), .15); pon(fx, w(4, 'flotar') - .1, chap(.4), .09)
for q, g in [(w(5, 'escondida') - .05, .13), (w(5, 'como') - .05, .09), (w(5, 'quién') - .3, .13)]: pon(fx, q, ruido(.45, 1500, 7000, lambda t: np.sin(np.pi*t/.45)*(.6 + .4*np.sin(t*70))), g)
for i in range(4): pon(fx, w(5, 'hija') + i*.12, caja(84 + [0, 4, 7, 12][i]), .07, .3)
pon(fx, w(6, 'abrió') + .1, silbido(.5, 600, 4000), .16)
sa = w(7, 'salió') - .1; fu = w(7, 'fue') - .15; vu = w(7, 'a', 0) - .05
for a, n in [(sa, 6), (fu, 4), (vu, 6)]:
    pon(fx, a, silbido(.6, 700, 5000), .14); [pon(fx, a + .02 + i*.13, pum(.6), .13) for i in range(n)]
pon(fx, sa + .72, ruido(.3, 1200, 5000, lambda t: np.exp(-t*9)), .13)
ca = w(7, 'encima') + .25; pon(fx, ca - .5, silbido(.5, 400, 2500), .12); pon(fx, ca, pum(1.2), .42)
for i in range(14): pon(fx, ca + .02 + i*.055 + rng.uniform(0, .03), moneda(rng.uniform(2200, 3900)), .1*(1 - i*.045), .2 + rng.uniform(-.3, .4))
for i in range(5): pon(fx, E[8]['inicio'] + 6.2 + i*.8, caja(86 + [0, 5, 2, 7, 9][i]), .03, rng.uniform(-.6, .6))
# reverberación suave
n = int(1.7*SR); ir = rng.normal(size=(n, 2))*np.exp(-np.arange(n)/SR*3.6)[:, None]; ir = np.stack([filtro(ir[:, c], [250, 5500], 'band') for c in (0, 1)], 1); ir /= np.sqrt((ir**2).sum(0))
def sala(x, h): return x + h*np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
mus = sala(mus, .28); fx = sala(fx, .12); L = int(T['duracion']*SR); fade = np.clip((T['duracion'] - np.arange(L)/SR)/1.1, 0, 1)[:, None]
mus = mus[:L]*fade; fx = fx[:L]*fade; mus *= .5/np.abs(mus).max(); print('pico efectos', round(float(np.abs(fx).max()), 2)); fx = np.tanh(fx*1.1)*.8
sf.write(f'{ep}/musica.wav', mus, SR); sf.write(f'{ep}/efectos.wav', fx, SR); print('ok', L/SR)
