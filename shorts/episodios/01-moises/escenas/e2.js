// Escena 2. El faraón patalea en su ventana.
import { LINEA, suave, elipse, pinta, trazo, lerp, clamp, suaviza, rebote, azar } from '../../../lib/dibujo.js'; import { capa, cielo, sol, nubes, dunas, piramide, palmera, polvo } from '../../../lib/escenario.js';
import { conejo, papiro } from '../../../lib/utileria.js'; import { faraon } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto, habla } from '../../../lib/actuacion.js'; import { ROCA } from '../comun.js';
const PI = '#EFC98A', PS = '#D9A861';
function columna(ctx, x, y0, y1) {
  pinta(ctx, suave([[x - 42, y1, 1], [x - 36, y0 + 90, 1], [x + 36, y0 + 90, 1], [x + 42, y1, 1]]), { fill: '#F3D49A', sombra: PS, dx: -13, dy: 0, dentro: () => { for (const [k, c] of [[150, '#2DB9B4'], [176, '#D9533A'], [202, '#2F6FB0'], [y1 - y0 - 60, '#D9533A']]) { ctx.fillStyle = c; ctx.fillRect(x - 60, y0 + k, 120, 17); } } });
  pinta(ctx, suave([[x - 40, y0 + 96, 1], [x - 52, y0 + 40], [x - 70, y0, 1], [x + 70, y0, 1], [x + 52, y0 + 40], [x + 40, y0 + 96, 1]]), { fill: '#6FA557', sombra: '#4E8442', dx: -9, dy: -4, dentro: () => { for (let i = -3; i <= 3; i++) { const q = new Path2D(); q.moveTo(x + i * 10, y0 + 96); q.lineTo(x + i * 20, y0); trazo(ctx, q, i % 2 ? '#FFE28A' : '#4E8442', 6); } } });
}
function cortina(ctx, x, l, t) { const v = Math.sin(t * 1.6 + l) * 12; pinta(ctx, suave([[x, 600, 1], [x - l * 130, 600, 1], [x - l * 118 + v, 860], [x - l * 40 + v * .5, 1080], [x - l * 78 + v, 1346, 1], [x, 1346, 1]]), { fill: '#B8483A', sombra: '#8F3229', dx: -10, dy: -6, dentro: () => { for (const k of [30, 62, 94]) { const q = new Path2D(); q.moveTo(x - l * k, 600); q.quadraticCurveTo(x - l * k * .9 + v, 860, x - l * k * .35 + v * .5, 1080); trazo(ctx, q, '#8F3229', 6); } } }); pinta(ctx, elipse(x - l * 26 + v * .5, 1080, 40, 17), { fill: '#F7C042', lw: 5 }); }
export default function (ctx, t, E) {
  const a = E.w('decía'), b = E.w('hay'), con = E.w('multiplican'), fin = E.wf('conejos'), o = E.w('dio'), e = E.w('echar'), v = E.wf('varones');
  const rabia = pista(t, [[0, 0], [b - .15, 1, .2], [fin + .1, 0, .25]]);
  const gol = Math.abs(Math.sin(t * 10.5)), sac = rabia * (1 - gol) * 7;
  const cam = { x: 540 + Math.sin(t * .4) * 10 + Math.sin(t * 61) * sac * .5, y: pista(t, [[0, 826], [0, 836, 3.2], [b - .1, 812, .3], [o, 848, 1]]) + sac, z: pista(t, [[0, .98], [0, 1.1, 3.6], [b - .1, 1.2, .3], [fin, 1.08, .6], [e, 1.14, 2]]), r: 0 };
  const c = ROCA.dia; capa(ctx, cam, .08, () => { cielo(ctx, c.cielo, 900); sol(ctx, 170, 330, 66, t); }); capa(ctx, cam, .16, () => nubes(ctx, t + 40, '#fff', .85, 330)); capa(ctx, cam, .35, () => { piramide(ctx, 90, 760, 1.1, c.pir); piramide(ctx, 1010, 760, .95, c.pir); dunas(ctx, 750, c.dunas); });
  capa(ctx, cam, 1, () => {
    palmera(ctx, -10, 1500, 1.7, t, 1); palmera(ctx, 1100, 1500, 1.65, t, 3);
    // fachada
    pinta(ctx, suave([[70, 2300, 1], [112, 530, 1], [968, 530, 1], [1010, 2300, 1]]), { fill: PI, sombra: PS, dx: -20, dy: 0, dentro: () => { for (let i = 0; i < 40; i++) { const x = 80 + azar(i) * 880, y = 640 + Math.floor(azar(i + 20) * 14) * 90, q = new Path2D(); q.moveTo(x, y); q.lineTo(x + 60 + azar(i + 3) * 50, y); trazo(ctx, q, PS, 5); } } });
    pinta(ctx, suave([[92, 540, 1], [80, 500], [64, 470, 1], [1016, 470, 1], [1000, 500], [988, 540, 1]]), { fill: '#F7DDA6', sombra: PS, dx: 0, dy: -12, dentro: () => { for (let i = 0; i < 22; i++) { ctx.fillStyle = ['#2F6FB0', '#D9533A', '#2DB9B4'][i % 3]; ctx.fillRect(78 + i * 43, 484, 22, 44); } } });
    // interior
    const g = ctx.createLinearGradient(0, 590, 0, 1350); g.addColorStop(0, '#3C5C86'); g.addColorStop(1, '#6E8FAE'); pinta(ctx, suave([[196, 590, 1], [884, 590, 1], [884, 1350, 1], [196, 1350, 1]]), { fill: g, dentro: () => { ctx.fillStyle = 'rgba(255,226,150,.28)'; ctx.fill(elipse(540, 1010, 330 + Math.sin(t * 2) * 8, 390)); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(220 + i * 118, 600, 40, 760); } } });
    cortina(ctx, 232, -1, t); cortina(ctx, 848, 1, t);
    // actuación del faraón
    const salto = rabia * Math.abs(Math.sin(t * 5.25)) * 34, ti = Math.sin(t * 10.5), golpe = Math.abs(Math.sin(t * 5.2)) < .25;
    const tap = (1 - rabia) * Math.max(0, Math.sin(t * 9)) * (t < a ? 1 : .0), brazos = pista(t, [[0, 0], [b - .2, 1, .2], [fin + .05, 2, .35]]);
    const pose = (l) => { const R = [l * (150 + ti * l * 10), -400 + ti * l * 34], J = [l * 104, -178], P = [l * 104, -246]; return brazos < 1 ? [lerp(J[0], R[0], brazos), lerp(J[1], R[1], brazos)] : [lerp(R[0], P[0], brazos - 1), lerp(R[1], P[1], brazos - 1)]; };
    const enrolla = v + .12, largo = pista(t, [[0, 0], [o + .35, 330, .45], [enrolla, 0, .16]]), dice = t > b - .05 && t < fin + .1;
    let ex = gesto(t, [[0, 'grunon'], [b - .15, 'berrinche', .15], [fin + .12, 'grunon', .2], [enrolla + .05, 'asombro', .12]]); if (dice) ex = habla(ex, E.boca * 1.15);
    const px = 540, py = 1346 - salto; ctx.fillStyle = 'rgba(30,20,50,.3)'; ctx.fill(elipse(px, 1344, 190 - salto, 18));
    faraon(ctx, { x: px, y: py, esc: 1.27, t, expr: ex, infla: rabia * gol, meneo: rabia * ti, barba: rabia * ti * .2, giro: pista(t, [[0, -.5], [.9, .6, .4], [2.1, -.4, .4], [a - .2, 0, .3], [o, -.2, .3], [e, .4, .4]]) + rabia * ti * .15, ladeo: rabia * ti * .05,
      tocado: pista(t, [[0, 0], [con, 26, .12], [fin + .25, 0, .3], [enrolla + .06, 24, .1]]), mirar: pista(t, [[0, [-.8, .1]], [.9, [.8, 0]], [2.1, [-.7, .2]], [a, [0, 0]], [con + .4, [-.6, .7], .1], [con + .8, [.6, .7], .1], [o, [0, .5]], [e, [.8, .4]]]), parpadeo: rabia > .5 ? 0 : parpadeo(t, 2),
      manoI: pose(-1), manoD: pose(1), codoI: brazos > .5 && brazos < 1.5 ? -1 : 1, codoD: brazos > .5 && brazos < 1.5 ? 1 : -1, frenteI: brazos > .15, frenteD: brazos > .15, pieI: [-50, -10 - rabia * Math.max(0, ti) * 52], pieD: [50, -10 - rabia * Math.max(0, -ti) * 52 - tap * 20], cabY: (1 - rabia) * Math.sin(t * 2.4) * 2 });
    if (largo > 4) papiro(ctx, px, py - 246 * 1.27 + 16, 246, largo, t);
    // balcón
    if (rabia > .2) { polvo(ctx, 430, 1348, (t * 1.67) % 1, 6, 0, .9 * rabia); polvo(ctx, 650, 1348, (t * 1.67 + .5) % 1, 6, 0, .9 * rabia); }
    pinta(ctx, suave([[140, 1350, 1], [940, 1350, 1], [920, 1424, 1], [160, 1424, 1]]), { fill: '#F7DDA6', sombra: PS, dx: 0, dy: -22, dentro: () => { for (let i = 0; i < 18; i++) { ctx.fillStyle = ['#D9533A', '#2F6FB0', '#2DB9B4'][i % 3]; ctx.fill(elipse(174 + i * 43, 1376, 11)); } } });
    columna(ctx, 160, 560, 1350); columna(ctx, 920, 560, 1350);
    // conejos que se multiplican
    const conejos = (f0, f1) => { for (let i = f0; i < f1; i++) { const n0 = i < 1 ? 0 : i < 3 ? 1 : i < 6 ? 2 : 3, ini = con + n0 * .3 + (i % 3) * .05, k = rebote((t - ini) / .28), fuera = suaviza((t - (fin + .35 + i * .035)) / .22); if (t < ini || fuera >= 1) continue; const x = [540, 330, 750, 220, 440, 850, 160, 640, 920, 385, 700][i], fila = i < 6 ? 0 : 1; ctx.save(); const r = new Path2D(); r.rect(-200, 0, 1500, 1500 + fila * 130); ctx.clip(r); conejo(ctx, x, 1506 + fila * 130 + (1 - k + fuera) * 190 - Math.abs(Math.sin(t * 7 + i)) * 12, 1.12 + azar(i) * .25, t, i); ctx.restore(); } };
    // zócalos pintados que tapan a los conejos por abajo
    const zocalo = (y, f) => pinta(ctx, suave([[60, y, 1], [1020, y, 1], [1026, y + 130, 1], [54, y + 130, 1]]), { fill: f ? '#E5B871' : '#EFC98A', sombra: PS, dx: 0, dy: -10, dentro: () => { for (let i = 0; i < 12; i++) { const x = 110 + i * 80, q = new Path2D(), k = (i + f) % 4; if (k === 0) { q.arc(x, y + 62, 19, 0, 7); } else if (k === 1) { q.moveTo(x - 24, y + 62); q.quadraticCurveTo(x - 12, y + 46, x, y + 62); q.quadraticCurveTo(x + 12, y + 78, x + 24, y + 62); } else if (k === 2) { q.moveTo(x, y + 88); q.lineTo(x, y + 48); q.quadraticCurveTo(x + 22, y + 34, x + 6, y + 30); } else { q.moveTo(x - 18, y + 82); q.lineTo(x, y + 38); q.lineTo(x + 18, y + 82); q.closePath(); } trazo(ctx, q, ['#C2653A', '#2F7FA8', '#5E8F48', '#C2653A'][k], 8); } } });
    conejos(0, 6); zocalo(1500, 0); conejos(6, 11); zocalo(1630, 1);
    ctx.fillStyle = '#E9C27E'; ctx.fillRect(-600, 1760, 2300, 900);
  });
}
