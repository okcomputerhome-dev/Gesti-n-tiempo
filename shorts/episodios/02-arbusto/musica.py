"""Banda sonora original del episodio 2. Reutiliza el tema de la serie y suma fuego, desierto y una rana.
Uso: PYTHONPATH=herramientas python episodios/02-arbusto/musica.py episodios/02-arbusto  ->  musica.wav y efectos.wav"""
from instrumentos import *
C, Dm, Bb, F = [48, 55, 60, 64, 67], [50, 57, 62, 65, 69], [46, 53, 58, 62, 65], [41, 53, 57, 60, 65]
def dur(i): return E[i]['fin'] - E[i]['inicio']
def lecho(t0, bt, xs, g=.1):
    for be, ms, d in xs: pon(mus, t0 + be*bt, colchon(ms, d*bt), g)
# 1. Gancho: el tema de la serie en cajita, con brillo de fuego mágico
s = E[1]; bt = s['fin']/8; arpegio(.02, bt, [(0, D[1:], 2), (2, Bm[1:], 2), (4, G[1:], 2), (6, A[1:], 2)], .11); lecho(.02, bt, [(0, D[1:], 2), (2, Bm[1:], 2), (4, G[1:], 2), (6, A[1:], 2)], .08); sec(mus, .02, bt, [(a, m + 12, d) for a, m, d in tema], caja, .13); sec(mus, .02, bt, tema, marimba, .13); bajo(.02, bt, [(0, 38), (2, 47), (4, 43), (6, 45)], .13); lustre(w(1, 'hojita') + .1, [74, 78, 81, 86, 90, 93], .05, .06, caja)
# 2. Palacio: marcha coqueta que se enfurruña; tras el pisotón, trombón triste
s = E[2]; t0 = s['inicio']; en = w(2, 'pero'); go = w(2, 'manera') + .3; bt = (en - t0)/6
for i in range(6): pon(mus, t0 + i*bt, pizz([38, 45, 43, 45, 38, 45][i]), .2); pon(mus, t0 + (i + .5)*bt, pizz(62 if i % 2 else 66), .08, .3); pon(mus, t0 + i*bt, pandero(), .09)
sec(mus, t0, bt, [(0, 74), (.5, 78), (1, 81), (2, 79), (2.5, 78), (3, 76), (4, 78), (4.5, 81), (5, 86)], marimba, .16, -.1); sec(mus, t0, bt, [(0, 86), (1, 93), (3, 88), (5, 98)], caja, .045, .3)
n = 14; bt = (go - en)/n; gr = [50, 50, 51, 50, 53, 50, 54, 50, 55, 53, 56, 54, 57, 58]
for i in range(n): pon(mus, en + i*bt, fagot(gr[i] - 12, .2), .1 + .008*i, -.15); pon(mus, en + i*bt, pizz(gr[i]), .05 + .006*i, .2); pon(mus, en + i*bt, pandero(), .06 + .008*i)
q = E[2]['fin'] - w(2, 'cosa'); bt = q/4
for i, m in enumerate([54, 53, 52, 49]): pon(mus, w(2, 'cosa') + i*bt, fagot(m, bt*(.8 if i < 3 else 1.1)), .2); pon(mus, w(2, 'cosa') + i*bt, fagot(m - 12, bt*(.8 if i < 3 else 1.1)), .11)
# 3. Desierto: caravana. Flauta que camina, pandero y arpa; remata con alegría
s = E[3]; t0 = s['inicio']; de = w(3, 'de') - .3; bt = (de - t0)/10; arpegio(t0, bt, [(0, Dm[1:], 2), (2, Bb[1:], 2), (4, F[1:], 2), (6, C[1:], 2), (8, Dm[1:], 2)], .11); bajo(t0, bt, [(0, 38), (2, 46), (4, 41), (6, 48), (8, 38)], .14)
for i in range(20): pon(mus, t0 + i*bt/2, huevito(), .07 if i % 2 else .03, .4); (i % 4 in (0, 3)) and pon(mus, t0 + i*bt/2, pandero(), .12)
sec(mus, t0, bt, [(0, 69, .9), (1, 74, .5), (1.5, 72, .5), (2, 70, .9), (3, 65, .9), (4, 69, .5), (4.5, 70, .5), (5, 72, .9), (6, 67, .5), (6.5, 69, .5), (7, 70, .5), (7.5, 67, .5), (8, 69, 1.7)], flauta, .085, .15)
bt = (s['fin'] - de)/4; sec(mus, de, bt, [(0, 74), (.5, 78), (1, 81), (1.5, 78), (2, 79), (2.5, 83), (3, 81), (3.5, 86)], marimba, .17); [pon(mus, de + b*bt, marimba(m), .19) for b, m in [(0, 38), (1, 45), (2, 43), (3, 45)]]; [pon(mus, de + (b + .5)*bt, pizz(m), .06, .3) for b in range(4) for m in (62, 66)]
# 4. El arbusto: puntas de pie, asombro mágico, pausa curiosa
s = E[4]; t0 = s['inicio']; vi = w(4, 'vio'); un = w(4, 'un', 1) - .4; es = w(4, 'y') - .3; ac = w(4, 'y', 1) - .1
for i, m in enumerate([50, 57, 53, 57]): pon(mus, t0 + i*(vi - t0)/4, pizz(m), .16); pon(mus, t0 + (i + .5)*(vi - t0)/4, huevito(), .05, .4)
pon(mus, vi, colchon([53, 59, 62, 68], un - vi), .1); lustre(vi + .05, [62, 65, 68, 71, 74], .07, .07)
bt = (es - un)/6; lustre(un, [50, 57, 62, 66, 69, 74, 78, 81, 86, 90], .055, .09); lecho(un, bt, [(0, D[1:], 2), (2, [46, 53, 58, 62, 65], 2), (4, D[1:], 2)], .12); arpegio(un, bt, [(1, D[1:], 1), (2, Bb[1:], 2), (4, D[1:], 2)], .1, caja); sec(mus, un, bt, [(1, 78, .9), (2, 77, .9), (3, 74, .9), (4, 78, 1.8)], flauta, .07, .2)
for a, m in [(es + .16, 57), (es + .34, 63), (w(4, 'pensó') + .12, 56), (w(4, 'pensó') + .3, 62)]: pon(mus, a, pizz(m), .17); pon(mus, a, pizz(m + 12), .08, .2)
bt = (s['fin'] - ac)/6
for i, m in enumerate([50, 53, 55, 56, 57, 61]): pon(mus, ac + i*bt, pizz(m), .17, -.1); pon(mus, ac + i*bt, pizz(m + 12), .08, .2)
# 5. La voz: colchón que se abre y una campanita por palabra, siempre subiendo
s = E[5]; t0 = s['inicio']; ha = w(5, 'moisés') - .1; er = w(5, 'era') - .05; bt = (ha - t0)/2; lecho(t0, bt, [(0, [50, 57, 62], 2)], .11); arpegio(t0, bt, [(0, D[1:], 2)], .08)
bt = (er - ha)/6; lecho(ha, bt, [(0, G[1:], 2), (2, Em[1:], 1), (3, [45, 52, 57, 61], 1), (4, Bm[1:], 1), (5, A[1:], 1)], .14); esc = [62, 66, 67, 69, 71, 73, 74, 76, 78, 81]
for i, x in enumerate(E[5]['palabras'][4:14]): pon(mus, x['i'] + .05, caja(esc[i] + 12), .065, -.3 + i*.06); pon(mus, x['i'] + .05, arpa(esc[i]), .08, .2)
lustre(er, [38, 50, 57, 62, 66, 69, 74, 78, 81, 86, 90], .05, .11); lecho(er, 1., [(0, D, s['fin'] - er + .2)], .2); sec(mus, er, 1., [(.25, 78, .5), (.75, 81, .9)], flauta, .08)
# 6. Excusas: el fagot del faraón y luego un vals de pretextos
s = E[6]; t0 = s['inicio']; va = w(6, 'vas'); my = w(6, 'y'); yo = w(6, 'yo'); lecho(t0, 1., [(0, [50, 57, 62, 66], va - t0)], .1); n = 8; bt = (my - va)/n
for i, m in enumerate([50, 53, 52, 49, 50, 45, 46, 44]): pon(mus, va + i*bt, fagot(m, .24), .18, -.15); pon(mus, va + i*bt, pizz(m + 12), .07, .2); pon(mus, va + i*bt, pandero(), .1)
bt = (yo - my)/8; sec(mus, my, bt, [(0, 62), (1, 66), (2, 69), (3, 68), (3.5, 69), (4, 74), (4.5, 73), (5, 71), (5.5, 69), (6, 67), (6.5, 66), (7, 64)], marimba, .15); [pon(mus, my + b*bt, pizz(m), .13) for b, m in [(0, 38), (2, 45), (4, 43), (6, 45)]]; [pon(mus, my + (b + 1)*bt, pizz(m), .06, .3) for b in (0, 2, 4, 6) for m in (57, 62)]
nb = 15; bt = (s['fin'] - yo)/nb; ac3 = [Dm, Dm, Bb, A, Dm]
for k, c in enumerate(ac3): pon(mus, yo + k*3*bt, pizz(c[0] - (12 if c[0] > 48 else 0)), .19); [pon(mus, yo + (k*3 + q)*bt, pizz(m), .07, .3) for q in (1, 2) for m in c[2:4]]; [pon(mus, yo + (k*3 + q)*bt, huevito(), .05, .4) for q in (1, 2)]
sec(mus, yo, bt, [(0, 69), (1, 74), (3, 73), (3.5, 74), (4, 76), (5, 77), (6, 74), (7, 70), (8, 65), (9, 64), (9.5, 65), (10, 67), (11, 61), (12, 62), (13, 61), (13.5, 59), (14, 57)], marimba, .13, -.1); sec(mus, yo, bt, [(12, 50), (14, 45)], lambda m: fagot(m, .2), .07)
# 7. La promesa: nana cálida; Aarón llega con el tema
s = E[7]; t0 = s['inicio']; hs = w(7, 'hasta') - .1; bt = (hs - t0)/8; lecho(t0, bt, [(0, G[1:], 2), (2, Em[1:], 2), (4, D[1:], 2), (6, A[1:], 2)], .15); arpegio(t0, bt, [(0, G[1:], 2), (2, Em[1:], 2), (4, D[1:], 2), (6, A[1:], 2)], .1); sec(mus, t0, bt, [(0, 71, 1.4), (2, 74, 1.4), (4, 78, 1.4), (5.5, 76, .5), (6, 73, 1.6)], flauta, .08, .15); lustre(w(7, 'yo'), [62, 66, 69, 74, 78, 81, 86], .07, .08, caja)
bt = (s['fin'] - hs)/8; arpegio(hs, bt, [(0, D[1:], 2), (2, G[1:], 1), (3, A[1:], 1), (4, Bm[1:], 2), (6, G[1:], 1), (7, A[1:], 1)], .11); bajo(hs, bt, [(0, 38), (2, 43), (3, 45), (4, 47), (6, 43), (7, 45)], .14); sec(mus, hs, bt, tema, marimba, .15); sec(mus, hs, bt, [(a, m + 12, d) for a, m, d in tema if a >= 4], flauta, .06, .25); [pon(mus, hs + i*bt/2, huevito(), .05, .4) for i in range(16)]; lecho(hs, bt, [(4, Bm[1:], 2), (6, [43, 55, 59, 62], 2)], .12)
# 8. Atardecer con el tema completo; luego la mesa del faraón, suspenso... ¡y rana!
s = E[8]; t0 = s['inicio']; fy = w(8, 'y') - .4; bt = (fy - t0)/8; ch = [(0, D), (2, Bm), (4, G), (6, A)]; arpegio(t0, bt, [(b, c[1:], 2) for b, c in ch], .12); lecho(t0, bt, [(b, c[1:], 2) for b, c in ch], .14); bajo(t0, bt, [(b, c[0] if c[0] > 40 else c[0] + 12) for b, c in ch], .13); sec(mus, t0, bt, tema, flauta, .1, .1); sec(mus, t0, bt, [(a, m + 12) for a, m, *_ in tema if a >= 4], caja, .05, -.25); [pon(mus, t0 + i*bt, pandero(), .08) for i in range(8)]
pr = w(8, 'próximo') - .25; cu = w(8, 'cuento'); ra = w(8, 'ranas') - .06; so = ra + .72; n = 8; bt = (pr - fy)/n
for i, m in enumerate([38, 41, 40, 37, 38, 45, 46, 44]): pon(mus, fy + i*bt, fagot(m + 12, .2), .17, -.15); pon(mus, fy + i*bt, pizz(m + 24), .07, .2); pon(mus, fy + i*bt, pandero(), .1)
q = ra - .32; n = 22; bt = (q - pr)/n
for i in range(n): pon(mus, pr + i*bt, pizz([50, 51][i % 2] + (i//6)), .05 + .004*i, -.2 + .4*(i % 2))
for i, m in enumerate([50, 51, 52, 53]): pon(mus, pr + i*(q - pr)/4, fagot(m - 12, .3), .1 + .02*i)
lustre(ra, [50, 54, 57, 62, 66, 69, 74, 78, 81, 86, 90, 93], .055, .1); bt = .3; f0 = so
sec(mus, f0, bt, [(0, 74), (.5, 78), (1, 81), (1.5, 78), (2, 79), (2.5, 83), (3, 81), (4, 76), (4.5, 79), (5, 78), (6, 73), (7, 74), (8, 86)], marimba, .17); [pon(mus, f0 + b*bt, marimba(m), .19) for b, m in [(0, 38), (1, 45), (2, 43), (3, 45), (4, 40), (5, 38), (6, 45), (7, 38), (8, 38)]]; [pon(mus, f0 + (b + .5)*bt, pizz(m), .06, .3) for b in range(7) for m in (62, 66)]; [pon(mus, f0 + b*bt, pandero(), .12) for b in (0, 1, 2, 3, 4, 5, 6, 7)]; lustre(f0 + 7*bt, [50, 57, 62, 66, 69, 74, 78], .04, .09)

# ---------- efectos ----------
for i in range(1, 8): pon(fx, E[i + 1]['inicio'] - .28, silbido(.55), .09)
crepitar(0, E[1]['fin'] + .1, .1, .05); crepitar(un - .1, es + .2, .09); crepitar(ac + .3, E[5]['fin'], .055); crepitar(E[6]['inicio'], E[6]['fin'], .035); crepitar(E[7]['inicio'], E[7]['fin'], .03)
viento(E[3]['inicio'], E[3]['fin'] + .2, .07); viento(E[4]['inicio'], E[4]['fin'], .04); viento(E[8]['inicio'], fy, .035)
pon(fx, w(1, 'fuego') - .05, ruido(.6, 200, 1600, lambda t: np.sin(np.pi*np.minimum(1, t/.6))**2), .16)
for i in range(4): pon(fx, w(1, 'hojita') + .02 + i*.09, tin([2100, 2650, 3150, 4200][i]), .05, -.3 + i*.2)
# palacio
cr = w(2, 'creció')
for i in range(3): pon(fx, cr + i*.42, plop(320 + 110*i, 760 + 200*i, .15), .24)
pon(fx, w(2, 'enojó') + .05, ruido(.5, 2500, 9000, lambda t: np.minimum(1, t/.04)*np.exp(-t*5)), .1); pon(fx, go - .22, silbido(.24, 400, 2500), .12); pon(fx, go, pum(1.5), .5)
for i in range(9): pon(fx, go + .1 + i*.045, tin(rng.uniform(900, 1700)), .05*(1 - i*.08), .5)
for i, d in enumerate([.94, 1.2, 1.44]): pon(fx, go + d, ceramica(), [.15, .17, .2][i], .35)
# desierto: remolino, pasos, cencerro y mordisquitos
rm = w(3, 'y') - .32; pon(fx, rm, ruido(.95, 250, 2200, lambda t: np.sin(np.pi*t/.95)**1.5*(.7 + .3*np.sin(t*40))), .22)
for i in range(4): pon(fx, w(3, 'cuarenta') + [0, .5, 1, 1.45][i], plop(420 + 60*i, 700 + 60*i, .1), .13)
ov = w(3, 'cuidando')
for i in range(6): pon(fx, ov - .45 + i*.2, cencerro(1180 + 70*(i % 2)), .07, -.5)
for i in range(3): pon(fx, ov + .55 + i*.27, mordisco(), .1, -.4)
pon(fx, de + .02, resorte(160, 330, .4), .1, -.2); pon(fx, w(3, 'pastor') + .2, cencerro(1300), .1, -.4)
# curiosidad
pon(fx, vi + .1, plop(500, 1300, .14), .16); [pon(fx, vi + .2 + i*.12, cencerro(1200 + 80*i), .06, .3) for i in range(2)]
for a in (es + .16, w(4, 'pensó') + .12): pon(fx, a, plop(420, 980, .12), .17, -.3); pon(fx, a + .05, plop(560, 1240, .12), .14, .3)
# la voz del arbusto: un soplo de luz por palabra
for i, x in enumerate(E[5]['palabras'][4:14]): pon(fx, x['i'] - .06, ruido(.42, 500, 3000, lambda t: np.sin(np.pi*np.minimum(1, t/.42))**2), .035 + .004*i)
m1 = w(5, 'moisés'); sa = w(5, 'sandalias'); pon(fx, m1 - .02, plop(380, 820, .12), .12, -.3)
for v in (sa + .1, sa + .62): pon(fx, v, silbido(.4, 700, 4000), .1); pon(fx, v + .5, pum(.5), .2, .1); pon(fx, v + .5, chap(.12), .05)
for i in range(3): pon(fx, sa + 1.25 + i*.28, mordisco(), .08, .4)
pon(fx, w(5, 'tierra') + .15, pum(.5), .16, -.2); pon(fx, er, ruido(1.2, 300, 5000, lambda t: np.sin(np.pi*np.minimum(1, t/1.2))**2), .1)
# excusas: nube, pergamino que se desenrolla y almuerzo de papel
pon(fx, va + .05, plop(300, 760, .16), .15, .3); [pon(fx, w(6, 'liberar') + i*.29, pum(.6), .13, .3) for i in range(3)]; pon(fx, wf(6, 'pueblo') + .2, plop(700, 300, .12), .12, .3)
ls = w(6, 'lista'); pon(fx, w(6, 'sacó') + .08, papel(.25), .12); pon(fx, ls, papel(.4), .2); pon(fx, ls + .28, papel(1.), .22, .2); [pon(fx, ls + .3 + i*.12, cencerro(1200), .04, .5) for i in range(3)]
t = yo + .15; k = 0
while t < E[6]['fin'] - .3: pon(fx, t, mordisco(), .075 if k % 4 != 3 else .03, .4); t += .2 if k % 4 != 3 else .36; k += 1
pon(fx, w(6, 'hablo') - .2, plop(420, 900, .13), .1, .2)  # antes de la palabra, para no taparla
# promesa y abrazo
re = w(7, 'respondió')
for i in range(12): pon(fx, re + .1 + i*.09, tin(rng.uniform(2200, 4600)), .035, rng.uniform(-.6, .4))
aa = w(7, 'aarón')
for i in range(7): pon(fx, hs + .28 + i*(aa - hs - .1)/7, pum(.5), .13, .5 - i*.06)
pon(fx, aa + .3, pum(.8), .2); [pon(fx, aa + .5 + i*.3, caja([81, 86, 90, 93][i]), .045, .2) for i in range(4)]; [pon(fx, aa + i*.51, cencerro(1250), .06, .4) for i in range(4)]
# camino, sopa y rana
for i in range(9): pon(fx, t0 + .1 + i*.55, ruido(.12, 300, 1800, lambda t: np.exp(-t*30)*np.minimum(1, t/.01)), .07, -.2 + .4*(i % 2))
pon(fx, w(8, 'fuertes') + .05, resorte(200, 520, .35), .07, -.3); pon(fx, fy - .05, silbido(.5, 400, 3000), .11)
t = fy + .4
while t < ra - .1: u = (t - fy)/(ra - fy); pon(fx, t, plop(rng.uniform(180, 300), rng.uniform(380, 620), .1), .05 + .07*u, rng.uniform(-.25, .25)); t += rng.uniform(.1, .34)*(1.25 - .7*u)
pon(fx, cu + .08, plop(260, 820, .2), .2); pon(fx, cu + 1.05, plop(700, 260, .16), .14); pon(fx, ra - .02, chap(.5), .24); pon(fx, ra, resorte(260, 900, .5), .15); pon(fx, ra + .15, silbido(.6, 500, 3200), .1)
pon(fx, so, pum(1.), .36); pon(fx, so + .02, resorte(120, 380, .6), .2); [pon(fx, so + .05 + i*.07, tin(1500 + 260*i), .05) for i in range(4)]
crc = so + 1.02
for i in range(2): pon(fx, crc + .05 + i*.375, croar(150, .22), .42)
for i, d in enumerate([.55, .8, 1.05]): pon(fx, crc + d, plop(420 + 90*i, 1000 + 120*i, .12), .18, [-.35, .35, 0][i]); pon(fx, crc + d + .14, croar(250 + 45*i, .13), .2, [-.35, .35, 0][i])
guarda()
