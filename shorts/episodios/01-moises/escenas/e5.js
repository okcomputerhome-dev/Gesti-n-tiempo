// Escena 5. María espía entre los juncos y llega la princesa a la orilla.
import { LINEA, suave, elipse, pinta, trazo, lerp, clamp, suaviza, azar } from '../../../lib/dibujo.js'; import { capa, orilla, destello, sumerge } from '../../../lib/escenario.js';
import { canasta, junco, loto, PAL } from '../../../lib/utileria.js'; import { bebe, maria, princesa } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto } from '../../../lib/actuacion.js'; import { fondoNilo, mata } from '../comun.js';
export function toalla(c, x, y, t) { const v = Math.sin(t * 2.2) * 6; pinta(c, suave([[x - 34, y - 12, 1], [x + 30, y - 16, 1], [x + 34 + v * .4, y + 70], [x + 30 + v, y + 150, 1], [x - 34 + v, y + 154, 1], [x - 38 + v * .4, y + 70]]), { fill: '#FFF6E2', sombra: '#E3D6C3', dx: -8, dy: -5, lw: 5.5, dentro: () => { c.strokeStyle = '#2DB9B4'; c.lineWidth = 11; c.beginPath(); c.moveTo(x - 60 + v, y + 124); c.lineTo(x + 60 + v, y + 120); c.stroke(); } }); }
export default function (ctx, t, E) {
  const vi = E.w('vigilaba'), es = E.w('escondida'), co = E.w('como') - .1, pa = E.w('quién') - .35, na = E.w('nada'), hi = E.w('hija');
  const px = pista(t, [[0, 440], [pa, 1500, 1.15]]), cam = { x: px + Math.sin(t * .6) * 8, y: pista(t, [[0, 985], [pa, 955, 1]]), z: pista(t, [[0, 1.02], [0, 1.1, 2.6], [pa, 1.0, .8], [na, 1.07, 1.6]]), r: Math.sin(t * .7) * .004 };
  const g = fondoNilo(ctx, t + 40, cam, { solXY: [820, 650], pir: [[300, .8], [1240, 1.05]], palmas: [[60, .6, 1], [860, .55, 3], [1330, .62, 5]], ox: cam.x - 540 });
  capa(ctx, cam, 1, () => {
    // canasta a lo lejos
    const cx = lerp(690, 830, clamp(t / 5)), cy = 1090 + Math.sin(t * 2) * 5; canasta(ctx, { x: cx, y: cy, esc: .52, rot: Math.sin(t * 1.7) * .05, dentro: (c) => bebe(c, { x: 0, y: 40, esc: .86, t, expr: 'feliz', mirar: [-.4, 0], parpadeo: parpadeo(t, 9) }) }); sumerge(ctx, g, cx, cy - 4, 88, 44, t);
    loto(ctx, 1700, 1180, .8, t, 2); loto(ctx, 1240, 1270, .9, t, 5, '#FFE9F0');
    orilla(ctx, [[-700, 1560, 1], [-100, 1500], [400, 1530], [900, 1490], [1300, 1440], [1700, 1410], [2100, 1440], [2700, 1400, 1], [2700, 2600, 1], [-700, 2600, 1]], t);
    ctx.fillStyle = PAL.arenaS; for (let i = 0; i < 44; i++) ctx.fill(elipse(azar(i + 9) * 2600 - 300, 1590 + azar(i + 60) * 320, 8, 4));
    for (let i = 0; i < 25; i++) junco(ctx, 110 + i * 48, 1640 + azar(i) * 20, 620 + azar(i + 4) * 210, { s: i * 2.3 + 200, t, tipo: ['hoja', 'papiro', 'hoja', 'totora'][i % 4], color: '#5F9A4C', oscuro: '#437538' });
    ctx.fillStyle = PAL.arena; ctx.fill(suave([[-300, 1640, 1], [60, 1626], [300, 1634], [560, 1622], [820, 1632], [1080, 1620], [1290, 1630], [1420, 1700, 1], [1300, 1760, 1], [-300, 1760, 1]]));
    ctx.fillStyle = 'rgba(120,70,20,.22)'; ctx.fill(elipse(lerp(430, 1175, suaviza(clamp((t - pa) / 1.1))), 1722, 120, 16));
    // María
    const corre = clamp((t - pa) / 1.1), enMarcha = corre > 0 && corre < 1, ce = suaviza(corre), me = lerp(1.62, 1.26, ce), abreJ = pista(t, [[-.3, .3], [0, 1, .45], [es - .05, .12, .2], [co, .3, .3], [co + .75, 1, .3], [pa - .15, .1, .2], [pa + 1.1, .42, .3]]), mx = lerp(430, 1175, ce), baja = pista(t, [[-.3, 320], [0, 0, .45], [es - .05, 285, .22], [co, 118, .3], [co + .75, 0, .3], [pa - .15, 250, .2], [pa + 1.05, 30, .3]]);
    const my = 1720 + baja - (enMarcha ? Math.abs(Math.sin(t * 18)) * 26 : 0);
    const mirar = pista(t, [[0, [.8, -.1]], [vi, [-.9, 0], .18], [vi + .3, [.9, 0], .18], [co, [-.9, 0], .15], [co + .5, [.9, 0], .15], [pa + 1, [.9, -.2]]]);
    maria(ctx, { x: mx, y: my, esc: me, t, pieI: [-34 + (enMarcha ? Math.sin(t * 18) * 22 : 0), -10 - (enMarcha ? Math.max(0, Math.cos(t * 18)) * 26 : 0)], pieD: [34 - (enMarcha ? Math.sin(t * 18) * 22 : 0), -10 - (enMarcha ? Math.max(0, -Math.cos(t * 18)) * 26 : 0)], andar: enMarcha ? 1 : undefined, expr: gesto(t, [[-.3, 'picara'], [pa + 1.15, 'asombro', .15], [hi + .3, 'picara', .3]]), giro: mirar[0] * .7, mirar, parpadeo: parpadeo(t, 5), ladeo: mirar[0] * .06, manoI: [-92, -322], manoD: [92, -322], viento: enMarcha ? -.6 : 0, torso: enMarcha ? .08 : 0 });
    // disfraz: juncos en la cabeza
    const dz = suaviza((t - es - .1) / .15); if (dz > 0) for (let i = 0; i < 3; i++) junco(ctx, mx + (-37 + i * 21) * me + mirar[0] * 10, my - (522 - Math.abs(i - 1) * 9) * me, (105 + i % 2 * 31) * me * dz, { s: 7 + i * 3, t: t * 2, tipo: i === 1 ? 'papiro' : 'hoja' });
    // juncos de adelante: se abren cuando ella se asoma
    for (let i = 0; i < 29; i++) { const X = 100 + i * 43, d = X - mx, cerca = Math.exp(-(d * d) / 26000) * abreJ, alto = (650 + azar(i + 30) * 170) * (1 - cerca * .3); ctx.save(); ctx.translate(X, 1850); ctx.rotate(Math.sign(d || 1) * cerca * .17); junco(ctx, 0, azar(i) * 24, alto, { s: i * 1.7 + 300, t: t * (1 + cerca * (enMarcha ? 2 : 0)), tipo: ['hoja', 'papiro', 'hoja', 'hoja', 'totora'][i % 5], lw: 5 }); ctx.restore(); }
    ctx.fillStyle = PAL.arena; ctx.fill(suave([[-700, 1862, 1], [0, 1838], [200, 1852], [420, 1834], [640, 1852], [860, 1836], [1080, 1850], [1330, 1846], [1420, 1900, 1], [1420, 2600, 1], [-700, 2600, 1]]));
    // princesa
    const w = clamp((t - pa - .15) / (na - pa - .25)), qx = lerp(2320, 1610, 1 - (1 - w) ** 1.6), anda = w < 1, paso = t * 9, sal = suaviza((t - hi + .05) / .35);
    ctx.fillStyle = 'rgba(120,70,20,.25)'; ctx.fill(elipse(qx, 1702, 190, 24));
    princesa(ctx, { x: qx, y: 1700 - (anda ? Math.abs(Math.sin(paso)) * 9 : 0), esc: 1.3, t, paso: anda ? paso : 0, andar: anda ? -1 : undefined, rot: anda ? Math.sin(paso) * .018 : 0, viento: anda ? .7 * (1 - w) + .2 : .12, expr: gesto(t, [[0, 'dulce'], [na - .1, 'feliz'], [hi, 'dulce'], [hi + .75, 'feliz']]), giro: pista(t, [[0, -.8], [na - .1, 0, .35], [hi + .8, -.35]]), mirar: pista(t, [[0, [-.7, .2]], [na, [0, 0]], [hi + .8, [-.6, .3]]]), ladeo: Math.sin(t * 2) * .03 + sal * .07, parpadeo: parpadeo(t, 11),
      manoI: [lerp(-122, -158, sal), lerp(-288 + (anda ? Math.sin(paso) * 22 : 0), -520, sal)], poseI: sal > .5 ? 'abierta' : 'suave', manoD: [92, -352], codoD: -1, angD: -.9, encima: (c, r) => toalla(c, 118, -366 + r, t) });
    if (sal > 0) for (const [i, x, y] of [[0, -230, -900], [1, 215, -980], [2, 250, -640], [3, -260, -560]]) { const k = clamp((t - hi - i * .12) / .3), p = .7 + .3 * Math.sin(t * 6 + i * 2); destello(ctx, qx + x, 1700 + y, 44 * k * p, k, '#FFF4C2'); }
  });
  capa(ctx, cam, 1.2, () => { mata(ctx, 0, 2010, 7, 60, 560, t, 400, { lw: 6 }); mata(ctx, 2330, 2010, 6, 54, 520, t, 440, { lw: 6 }); });
}
