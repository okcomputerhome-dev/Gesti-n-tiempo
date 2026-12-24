// Escena 6. La princesa abre la canasta; pucheros; ternura.
import { suave, elipse, pinta, trazo, lerp, clamp, suaviza, azar } from '../../../lib/dibujo.js'; import { capa, sumerge, corazon, destello } from '../../../lib/escenario.js';
import { canasta, loto } from '../../../lib/utileria.js'; import { bebe, princesa } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto } from '../../../lib/actuacion.js'; import { fondoNilo, mata } from '../comun.js';
function abre(ctx, t, E) {
  const cam = { x: 540 + Math.sin(t) * 6, y: 965, z: pista(t, [[-.3, 1], [-.3, 1.1, 2.4]]) }, g = fondoNilo(ctx, t + 60, cam, { solXY: [200, 640], pir: [[900, .9]], palmas: [[150, .6, 1]] }), a = E.w('abrió'), k = suaviza((t - a - .12) / .6);
  capa(ctx, cam, 1, () => {
    mata(ctx, 40, 1090, 7, 46, 400, t, 12, { g }); mata(ctx, 1050, 1090, 7, 46, 400, t, 52, { g });
    const by = 1440 + Math.sin(t * 2) * 7, px = 540, py = 1810, e = 1.5, mano = [lerp(660, 900, k), lerp(1190, 830, k) + Math.sin(t * 3) * 6], loc = ([x, y]) => [(x - px) / e, (y - py) / e];
    ctx.save(); const s = new Path2D(); s.rect(-600, -600, 2300, 2030); ctx.clip(s);
    princesa(ctx, { x: px, y: py, esc: e, t, sinPies: true, expr: gesto(t, [[-.3, 'neutral'], [a - .1, 'picara'], [a + .45, 'asombro', .18]]), mirar: [0, .9], ladeo: Math.sin(t * 2.2) * .04, cabY: 6 + k * 4, parpadeo: parpadeo(t, 3), manoI: loc([lerp(300, 262, k), 1262]), codoI: 1, manoD: loc(mano), codoD: k > .5 ? 1 : -1, viento: .1 }); ctx.restore();
    canasta(ctx, { x: 540, y: by, esc: 1.8, rot: Math.sin(t * 1.6) * .025, dentro: k > .15 ? (c) => bebe(c, { x: 0, y: 96, esc: .8, t, expr: 'asombro', mirar: [0, -.7], parpadeo: parpadeo(t, 7) }) : null });
    sumerge(ctx, g, 540, by - 6, 292, 120, t);
    // manta que cubre y se levanta
    const w = Math.sin(t * 9) * 8 * k, tapa = [[226, by - 168], [300, by - 236], [420, by - 300 + Math.sin(t * 5) * 6], [560, by - 312 + Math.sin(t * 5) * 6], [690, by - 270], [856, by - 168], [830, by - 120], [690, by - 92], [540, by - 84], [380, by - 92], [250, by - 122]], [hx, hy] = mano;
    const sube = [[hx - 88, hy + 104], [hx - 76, hy + 52], [hx - 60, hy + 8], [hx - 30, hy - 25], [hx + 4, hy - 34], [hx + 42, hy - 6], [hx + 88 + w, hy + 190], [hx + 70 + w, hy + 330], [hx + 6 + w, hy + 290], [hx - 50 + w, hy + 344], [hx - 104 + w, hy + 230]], sg = (q) => q === 4 ? 1 : q === 3 || q === 5 ? Math.min(1, k * 2.4 + .1) : q === 2 || q === 6 ? Math.min(1, k * 1.5) : k ** 1.25; // la punta agarrada sigue a la mano
    pinta(ctx, suave(tapa.map((p, i) => [lerp(p[0], sube[i][0], sg(i)), lerp(p[1], sube[i][1], sg(i))])), { fill: '#8CD0EA', sombra: '#5FAFD2', dx: -14, dy: -12, dentro: () => { for (let i = 0; i < 12; i++) { const u = azar(i), v = azar(i + 30); ctx.fillStyle = '#D9F3FB'; ctx.fill(elipse(lerp(lerp(270, 810, u), lerp(hx - 80, hx + 80, u), k), lerp(lerp(by - 280, by - 110, v), lerp(hy, hy + 320, v), k), 10)); } } });
  });
}
function puchero(ctx, t, E, c0) {
  const cam = { x: 540, y: 960, z: pista(t, [[c0, 1], [c0, 1.12, 1.7]]) }, g = fondoNilo(ctx, t + 60, cam, { solXY: [900, 640], pir: [[180, .9]] }); capa(ctx, cam, 1, () => { mata(ctx, 20, 1120, 6, 60, 620, t, 14, { g }); mata(ctx, 1060, 1120, 6, 60, 620, t, 55, { g }); const by = 1560 + Math.sin(t * 2) * 6;
    canasta(ctx, { x: 540, y: by, esc: 2.45, rot: Math.sin(t * 1.6) * .02, dentro: (c) => bebe(c, { x: 0, y: 40, esc: .95, t, expr: gesto(t, [[c0, 'asombro'], [E.w('hizo') - .1, 'puchero', .28]]), mirar: [Math.sin(t * 1.3) * .12, -.55], ladeo: -.07 + Math.sin(t * 2.4) * .025, giro: .08, parpadeo: parpadeo(t, 1.3) * (t > E.w('pucheros') ? 1 : 0) }) });
    sumerge(ctx, g, 540, by - 10, 400, 140, t); });
}
export default function (ctx, t, E) {
  const c0 = E.w('el') - .12, c1 = E.w('y') - .1; if (t < c0) return abre(ctx, t, E); if (t < c1) return puchero(ctx, t, E, c0);
  const de = E.w('derritió'), k = suaviza((t - de) / .6), ext = de - .06, km = suaviza((t - ext) / .36), codo = lerp(1, -1, clamp((t - ext + .05) / .1)) || .01, cam = { x: 540, y: 960, z: pista(t, [[c1, 1], [c1, 1.08, 2.4]]) };
  fondoNilo(ctx, t + 60, cam, { solXY: [220, 660], pir: [[880, 1]], palmas: [[980, .7, 2]] });
  const ha = ctx.createRadialGradient(540, 960, 200, 540, 960, 900); ha.addColorStop(0, `rgba(255,238,205,${.96 * k})`); ha.addColorStop(1, `rgba(255,196,170,${.82 * k})`); ctx.fillStyle = ha; ctx.fillRect(0, 0, 1080, 1920);
  capa(ctx, cam, 1, () => {
    const b = k * (Math.sin(t * 5) * .012 - .05); ctx.save(); ctx.translate(540, 1900); ctx.scale(1 - b * .8, 1 + b);
    // de la cintura a las mejillas pasando por el brazo estirado: así el codo cambia de lado sin saltar
    const h = (l) => { const [x, y] = pista(t, [[c1, [104, -330]], [ext - .26, [187, -290], .26], [ext, [215, -440], .16], [ext + .1, [99, -556], .26]]); return [l * x, y + Math.sin(t * 5 + l) * 2 * k]; };
    princesa(ctx, { x: 0, y: 630, esc: 2.35, t, sinPies: true, expr: gesto(t, [[c1, 'asombro'], [c1 + .12, 'ternura', .3], [E.w('ternura'), 'dulce', .3]]), mirar: [0, .7], ladeo: lerp(0, .12, k) + Math.sin(t * 2.6) * .035 * k, cabY: k * 8, parpadeo: parpadeo(t, 6), manoI: h(-1), manoD: h(1), codoI: codo, codoD: -codo, angI: -.2 * km, angD: .2 * km, viento: .08 }); ctx.restore();
  });
  for (let i = 0; i < 9; i++) { const p = (t - de - i * .13) / 1.7; if (p > 0 && p < 1) corazon(ctx, (i % 2 ? 70 + azar(i) * 170 : 840 + azar(i) * 170) + Math.sin(t * 3 + i) * 16, lerp(1420, 560, p), 26 + azar(i + 5) * 26, ['#F2607A', '#FF8FA3', '#F7A6C0'][i % 3], Math.sin(t * 2 + i) * .25, Math.min(1, p * 5, (1 - p) * 4)); }
}
