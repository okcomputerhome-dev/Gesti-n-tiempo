// Escena 4. Jocabed teje la canastita y la suelta entre los juncos.
import { suave, elipse, pinta, trazo, lerp, clamp, suaviza, rebote } from '../../../lib/dibujo.js'; import { capa, sumerge, corazon } from '../../../lib/escenario.js';
import { canasta, loto } from '../../../lib/utileria.js'; import { bebe, jocabed } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto } from '../../../lib/actuacion.js'; import { casa, fondoNilo, mata } from '../comun.js';
function teje(ctx, t, E, fin) {
  const cam = { x: 540 + Math.sin(t) * 6, y: 960, z: pista(t, [[-.3, 1.04], [-.3, 1.14, 2.6]]) }, av = clamp((t + .15) / (fin - .45)), listo = av >= 1, h = Math.sin(t * 13);
  casa(ctx, t, cam); capa(ctx, cam, 1, () => {
    const s = listo ? rebote((t - fin + .5) / .25) : 1, y = 1392;
    jocabed(ctx, { x: 540, y: 1720, esc: 1.36, t, sinPies: true, expr: gesto(t, [[-.3, 'dulce'], [0, 'ternura'], [fin - .5, 'feliz']]), mirar: listo ? [0, 0] : [h * .3, .9], ladeo: Math.sin(t * 3) * .04, parpadeo: parpadeo(t, 4), manoI: metaMano(t, -1, listo ? 1246 : 1380 - av * 150, listo, h), manoD: metaMano(t, 1, listo ? 1246 : 1380 - av * 150, listo, h), codoI: 1, codoD: -1, angI: -.5, angD: .5, pulgar: -1 });
    pinta(ctx, suave([[60, 1382, 1], [1020, 1382, 1], [1060, 1440, 1], [20, 1440, 1]]), { fill: '#C98F54', sombra: '#A8703C', dx: 0, dy: -14 }); ctx.fillStyle = '#A8703C'; ctx.fillRect(60, 1440, 960, 600); for (let i = 0; i < 6; i++) { const q = new Path2D(); q.moveTo(90, 1500 + i * 72); q.lineTo(990, 1500 + i * 72); trazo(ctx, q, '#8F5E30', 5); }
    canasta(ctx, { x: 540, y: y + 6, esc: 1.7 * (listo ? .94 + .06 * s : 1), avance: av < 1 ? .1 + av * .82 : 1 });
    const my = listo ? 1246 : 1380 - av * 150;
    manos(ctx, t, my, listo, h);
  });
}
import { brazo } from '../../../lib/cuerpo.js'; import { PIEL, VESTIDO, VESTIDO_S } from '../../../lib/personajes/jocabed.js';
// Mismas manos que el cuerpo, repetidas por delante de la canasta.
const metaMano = (t, l, y, listo, h) => [((l * (listo ? 292 : 215 + h * l * 34))) / 1.36, (y + (listo ? 0 : Math.cos(t * 13 + l) * 20) - 1720) / 1.36];
function manos(ctx, t, y, listo, h) { for (const l of [-1, 1]) { const m = metaMano(t, l, y, listo, h), x = 540 + m[0] * 1.36, yy = 1720 + m[1] * 1.36; ctx.save(); ctx.translate(540, 1720); ctx.scale(1.36, 1.36); brazo(ctx, { soloAntebrazo: true, hombro: [l * 70, -440 + Math.sin(t * 2) * 2.5], mano: m, L1: 118, L2: 112, cuerpo: l, lado: -l, piel: PIEL, doblez: -l, angMano: l * .5, manga: { w0: 62, w1: 74, largo: .66 } }); ctx.restore(); if (!listo) { const q = new Path2D(); q.moveTo(x, yy); q.quadraticCurveTo(540 + l * 60, yy + 40, 540 - l * 30 * h, y + 12); trazo(ctx, q, '#4A2718', 14); trazo(ctx, q, '#F0C57C', 7); } } }
export default function (ctx, t, E) {
  const c = E.w('y') - .12; if (t < c) return teje(ctx, t, E, c);
  const u = t - c, suelta = E.w('flotar') - .1, k = suaviza((t - suelta) / 2.4);
  const cam = { x: 540 + k * 30, y: 975 + k * 25, z: pista(t, [[c, 1.12], [c, 1.03, 3.4]]), r: Math.sin(t * .8) * .005 }, g = fondoNilo(ctx, t + 20, cam, { solXY: [860, 640], pir: [[190, .9]], palmas: [[930, .6, 2]] });
  capa(ctx, cam, 1, () => {
    mata(ctx, 90, 1080, 8, 46, 480, t, 11, { g }); mata(ctx, 1000, 1080, 8, 46, 500, t, 51, { g });
    const bx = lerp(540, 640, k), by = lerp(1300, 1440, k) + Math.sin(t * 2) * 9, be = lerp(1.32, 1.52, k), jx = 520, jy = 1535, je = 1.24, adios = suaviza((t - suelta - .35) / .4);
    const enCan = (l) => [((bx + l * 172 * be) - jx) / je, ((by - 96 * be) - jy) / je], ola = Math.sin(t * 8) * 16;
    const mI = enCan(-1), mD = enCan(1), a = suaviza((t - suelta) / .45);
    ctx.save(); const sobre = new Path2D(); sobre.rect(-600, -600, 2300, 1868); ctx.clip(sobre);
    jocabed(ctx, { x: jx, y: jy, esc: je, t, sinPies: true, torso: lerp(.03, -.01, a), expr: gesto(t, [[c, 'ternura'], [suelta + .3, 'pena', .5], [E.w('juncos'), 'ternura', .4]]), mirar: [lerp(0, .5, k), .9], ladeo: .06, giro: .15, parpadeo: parpadeo(t, 8), viento: .15 + Math.sin(t) * .1,
      manoI: [lerp(mI[0], -20, a), lerp(mI[1], -388, a)], manoD: [lerp(mD[0], 168 + ola, adios), lerp(mD[1], -470, adios)], poseD: adios > .5 ? 'abierta' : 'suave', codoI: -1 * -1, codoD: adios > .3 ? 1 : -1 });
    ctx.restore(); sumerge(ctx, g, jx, 1258, 172, 90, t);
    canasta(ctx, { x: bx, y: by, esc: be, rot: Math.sin(t * 1.6) * .045, dentro: (q) => bebe(q, { x: 0, y: 40, esc: .86, t, expr: gesto(t, [[c, 'feliz'], [suelta + .5, 'dulce', .4]]), mirar: [-.2, -.9], ladeo: Math.sin(t * 1.4) * .07, giro: -.15, parpadeo: parpadeo(t, 2) }) });
    sumerge(ctx, g, bx, by - 6, 166 * be, 110, t);
    if (adios > .2) for (let i = 0; i < 2; i++) { const p = (t - suelta - .5 - i * .55) / 1.5; if (p > 0 && p < 1) corazon(ctx, lerp(760, 830 + i * 40, p), lerp(960, 640, p) + Math.sin(p * 9) * 12, 30, '#F2607A', Math.sin(p * 8) * .2, Math.min(1, (1 - p) * 3)); }
    loto(ctx, 230, 1500, 1.1, t, 4); loto(ctx, 900, 1330, .9, t, 7, '#FFE9F0');
  });
  capa(ctx, { ...cam, z: cam.z * 1.05 }, 1.15, () => { mata(ctx, 20, 1990, 8, 50, 700, t, 90, { lw: 6 }); mata(ctx, 1080, 1990, 8, 50, 680, t, 120, { lw: 6 }); });
}
