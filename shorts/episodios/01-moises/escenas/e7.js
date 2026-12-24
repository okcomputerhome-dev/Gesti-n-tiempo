// Escena 7. María ofrece una niñera, trae a su mamá y a Jocabed encima le pagan.
import { suave, elipse, pinta, trazo, lerp, clamp, suaviza, rebote, azar } from '../../../lib/dibujo.js'; import { capa, orilla, polvo, destello, corazon } from '../../../lib/escenario.js';
import { bolsa, moneda, loto, PAL } from '../../../lib/utileria.js'; import { bebe, jocabed, maria, princesa } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto, habla } from '../../../lib/actuacion.js'; import { fondoNilo, mata } from '../comun.js';
const corre = (ph, dir) => ({ pieI: [Math.sin(ph) * 74 - 6, -12 - Math.max(0, Math.cos(ph)) * 52], pieD: [-Math.sin(ph) * 74 + 6, -12 - Math.max(0, -Math.cos(ph)) * 52], andar: dir, torso: dir * .2, giro: dir * .85, manoI: [-66 - Math.sin(ph) * 46, -238 - Math.abs(Math.cos(ph)) * 24], manoD: [66 - Math.sin(ph) * 46, -238 - Math.abs(Math.cos(ph)) * 24], poseI: 'puno', poseD: 'puno', viento: -dir * .9 });
const suelo = (ctx, t, y) => { orilla(ctx, [[-700, y, 1], [-100, y - 30], [300, y + 10], [760, y - 24], [1200, y + 6], [1800, y - 20, 1], [1800, 2600, 1], [-700, 2600, 1]], t); ctx.fillStyle = PAL.arenaS; for (let i = 0; i < 36; i++) ctx.fill(elipse(azar(i + 9) * 1500 - 200, y + 70 + azar(i + 60) * 420, 8, 4)); };
const sombra = (ctx, x, y, r) => { ctx.fillStyle = 'rgba(120,70,20,.25)'; ctx.fill(elipse(x, y, r, r * .12)); };
function oferta(ctx, t, E, c1) {
  const sa = E.w('salió') - .1, q0 = E.w('quiere'), q1 = E.wf('niñera'), fu = E.w('fue') - .15, vu = E.w('a', 1) - .05;
  const cam = { x: 540 + Math.sin(t * .6) * 8, y: 960, z: pista(t, [[-.3, 1], [q0 - .3, 1.09, .5], [fu, 1, .4]]) };
  fondoNilo(ctx, t + 80, cam, { solXY: [240, 650], pir: [[860, .95]], palmas: [[80, .62, 1], [960, .58, 4]] });
  capa(ctx, cam, 1, () => {
    suelo(ctx, t, 1400); mata(ctx, 30, 1500, 8, 34, 520, t, 21, { g: PAL.arena }); mata(ctx, 1060, 1480, 6, 34, 480, t, 71, { g: PAL.arena });
    // princesa con el bebé
    const nod = t > q1 - .1 && t < fu + .5 ? Math.sin((t - q1) * 12) * 8 : 0, mira = pista(t, [[-.3, [0, .8]], [sa + .3, [-.9, .3]], [fu + .2, [-.9, 0]]]); sombra(ctx, 770, 1652, 165);
    princesa(ctx, { x: 770, y: 1650, esc: 1.2, t, expr: gesto(t, [[-.3, 'dulce'], [sa + .15, 'asombro', .15], [q0, 'neutral'], [q1 - .1, 'feliz']]), mirar: mira, giro: pista(t, [[-.3, 0], [sa + .2, -.6, .25]]), cabY: nod, parpadeo: parpadeo(t, 3), torso: Math.sin(t * 2) * .012, manoI: [8, -326], manoD: [-6, -300], codoI: 1, codoD: -1,
      abraza: (c) => bebe(c, { x: 2, y: -254, esc: .7, t, rot: -.04 + Math.sin(t * 2) * .02, expr: gesto(t, [[-.3, 'feliz'], [sa + .1, 'asombro'], [q0, 'feliz'], [q1, 'risa']]), mirar: pista(t, [[-.3, [0, -.6]], [sa + .2, [-.9, 0]]]), giro: -.3, parpadeo: parpadeo(t, 8) }) });
    // María: entra volando, pregunta, sale y vuelve con mamá
    const l1 = clamp((t - sa) / .75), frena = t - sa - .75, l2 = clamp((t - fu) / .5), l3 = clamp((t - vu) / .62);
    const lineas = (x, y, d, k) => { for (let i = 0; i < 6; i++) { const q = new Path2D(), Y = y - 120 - i * 92, L = (150 + azar(i) * 160) * k; q.moveTo(x - d * 110, Y); q.lineTo(x - d * (110 + L), Y); trazo(ctx, q, 'rgba(255,255,255,.8)', 9); } };
    if (t < sa) { /* aún escondida */ } else if (l2 <= 0) {
      const x = lerp(-330, 290, 1 - (1 - l1) ** 1.8), ex = gesto(t, [[sa, 'risa'], [q0 - .25, 'feliz'], [q1 + .1, 'risa']]), pregunta = suaviza((t - q0 + .3) / .25), der = clamp(frena / .3), pat = l1 < 1 ? corre(t * 24, 1) : { torso: lerp(-.12, 0, der) + Math.sin(t * 5) * .015, giro: .55, manoI: [lerp(-110, -62, pregunta), lerp(-240, -212, pregunta)], manoD: [lerp(110, 152, pregunta), lerp(-240, -392, pregunta) + Math.sin(t * 9) * 10 * pregunta], poseD: 'abierta', viento: (1 - der) * .8 };
      const brinco = l1 >= 1 && t > q0 && t < q1 ? Math.abs(Math.sin((t - q0) * 7)) * 14 : 0; sombra(ctx, x, 1702, 130);
      if (l1 < 1) lineas(x, 1690, 1, 1 - l1 * .4); maria(ctx, { x, y: 1700 - brinco - (l1 < 1 ? Math.abs(Math.sin(t * 24)) * 18 : 0), esc: 1.36, t, expr: t > q0 - .05 && t < q1 + .05 ? habla(ex, E.boca * 1.05) : ex, mirar: [.8, -.35], parpadeo: parpadeo(t, 5), ...pat });
      polvo(ctx, x + 40, 1702, frena / .6 + (l1 < 1 ? 0 : 0), 7, 0, 1.4); if (l1 < 1) polvo(ctx, x - 90, 1702, (t * 5) % 1, 5, 0, 1);
    } else if (l3 <= 0) { const x = lerp(290, -420, l2 ** 1.4); lineas(x, 1690, -1, l2); maria(ctx, { x, y: 1700 - Math.abs(Math.sin(t * 24)) * 18, esc: 1.36, t, expr: 'risa', mirar: [-.8, 0], ...corre(t * 24, -1) }); polvo(ctx, 250, 1702, l2, 7, 0, 1.4); }
    else { const x = lerp(-300, 425, 1 - (1 - l3) ** 1.5), jx = x - 268, y = 1700 - Math.abs(Math.sin(t * 22)) * 16 * (1 - l3), je = 1.16;
      const mm = [((x - 88 * 1.36) - jx) / je, (y - 262 * 1.36 - 1680) / je]; sombra(ctx, jx, 1682, 170); sombra(ctx, x, 1702, 130);
      jocabed(ctx, { x: jx, y: 1680 - Math.abs(Math.sin(t * 16)) * 10 * (1 - l3), esc: je, t, rot: .05 * (1 - l3), expr: gesto(t, [[vu, 'asombro'], [vu + .5, 'feliz']]), giro: .5, mirar: [.9, 0], viento: -.8 * (1 - l3), manoI: [-128, -330], manoD: mm });
      maria(ctx, { x, y, esc: 1.36, t, expr: 'risa', mirar: [.8, 0], ...(l3 < 1 ? corre(t * 22, 1) : { giro: .4, manoD: [110, -240] }), manoI: [-88, -262], poseI: 'puno' }); if (l3 < 1) polvo(ctx, jx - 40, 1700, (t * 5) % 1, 6, 0, 1.2); }
  });
}
export default function (ctx, t, E) {
  const c1 = E.w('jocabed') - .16; if (t < c1) return oferta(ctx, t, E, c1);
  const en = E.w('encima') - .25, cae = en + .5, pg = E.w('pagaban'), gol = t > cae ? Math.exp(-(t - cae) * 7) * Math.sin((t - cae) * 38) * 9 : 0;
  const cam = { x: 540 + Math.sin(t * .7) * 8, y: 955 + gol, z: pista(t, [[c1, 1.12], [c1, 1.02, 1.6], [pg, 1.1, .9]]) };
  fondoNilo(ctx, t + 110, cam, { solXY: [850, 650], pir: [[220, 1]], palmas: [[960, .7, 4], [90, .55, 2]] });
  capa(ctx, cam, 1, () => {
    suelo(ctx, t, 1420); mata(ctx, 10, 1500, 7, 36, 520, t, 33, { g: PAL.arena }); mata(ctx, 1080, 1490, 7, 36, 560, t, 63, { g: PAL.arena });
    const mece = Math.sin(t * 2.8), alegre = suaviza((t - cae) / .2);
    // María celebra
    const br = Math.abs(Math.sin(t * 5.5)); sombra(ctx, 205, 1652, 105 - br * 14); maria(ctx, { x: 205, y: 1650 - br * 38, esc: 1.08, t, expr: 'risa', giro: .3, mirar: [.6, 0], manoI: [-146, -396 + br * 12], manoD: [146, -396 + br * 12], poseI: 'abierta', poseD: 'abierta', pieI: [-36, -10 + br * 6], pieD: [36, -10 + br * 6], ladeo: mece * .05 });
    sombra(ctx, 560, 1702, 205);
    jocabed(ctx, { x: 560 + mece * 8, y: 1700, esc: 1.38, t, torso: mece * .03, ladeo: mece * .05 + .05, viento: mece * .15, expr: gesto(t, [[c1, 'ternura'], [E.w('cuidando'), 'dulce'], [cae, 'asombro', .12], [pg + .15, 'risa', .2]]), giro: pista(t, [[c1, 0], [cae, .5, .15], [pg + .1, 0, .25]]), mirar: pista(t, [[c1, [0, .8]], [cae, [.9, .8], .12], [pg + .1, [0, 0]]]), parpadeo: parpadeo(t, 4), manoI: [8, -284], manoD: [-6, -258], codoI: 1, codoD: -1,
      abraza: (c) => bebe(c, { x: 2, y: -212, esc: .74, t, rot: mece * -.03, ladeo: mece * -.06, expr: gesto(t, [[c1, 'dulce'], [E.w('propio'), 'feliz'], [pg, 'risa']]), mirar: pista(t, [[c1, [0, -.6]], [cae, [.7, .5], .15]]), parpadeo: parpadeo(t, 9) }) });
    for (let i = 0; i < 3; i++) { const p = (t - c1 - .5 - i * .5) / 1.6; if (p > 0 && p < 1) corazon(ctx, [330, 860, 270][i] + Math.sin(t * 3 + i) * 14, lerp(1050, 640, p), 24 + i * 5, '#F2607A', Math.sin(t * 2 + i) * .2, Math.min(1, p * 5, (1 - p) * 3)); }
    // bolsita de monedas
    if (t > en) { const p = clamp((t - en) / .5), s = t - cae, y = s < 0 ? lerp(-200, 1690, p * p) : 1690 - Math.max(0, Math.sin(Math.min(1, s / .32) * Math.PI)) * 60, ap = s < 0 ? -.35 : Math.exp(-s * 6) * Math.cos(s * 22); sombra(ctx, 838, 1694, 110 * (s < 0 ? p : 1));
      if (s > 0) for (let i = 0; i < 12; i++) { const a = -Math.PI * (.1 + .8 * i / 11), v = 520 + azar(i) * 340, vx = Math.cos(a) * v * .52, vy = Math.sin(a) * v * 1.25, d = Math.min(s, .5 + azar(i + 3) * .32), Y = Math.min(1690 + azar(i + 7) * 60, 1610 + vy * d + 1500 * d * d); moneda(ctx, clamp(838 + vx * d, 640, 1040), Y, 25, s < .85 ? s * 13 + i : i % 2 ? .3 : 1.1); }
      bolsa(ctx, 838, y, 1.28, { rot: s < 0 ? Math.sin(t * 20) * .1 : 0, aplasta: ap });
      if (s > .1) for (let i = 0; i < 4; i++) destello(ctx, 760 + i * 74, 1500 - (i % 2) * 130, 36 * (.5 + .5 * Math.sin(t * 7 + i * 2)), .95); }
  });
}
