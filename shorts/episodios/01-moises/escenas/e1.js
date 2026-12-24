// Escena 1. La canasta flota y el bebé se asoma.
import { suave, elipse, lerp, clamp, suaviza, rebote } from '../../../lib/dibujo.js'; import { capa, sumerge, pez, salpica } from '../../../lib/escenario.js';
import { canasta, loto } from '../../../lib/utileria.js'; import { bebe } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto } from '../../../lib/actuacion.js'; import { fondoNilo, mata } from '../comun.js';
export default function (ctx, t, E) {
  const cam = { x: 540 + Math.sin(t * .5) * 14, y: 960 + pista(t, [[0, 0], [.4, 34, 4]]), z: pista(t, [[0, 1.02], [0, 1.15, 5]]), r: Math.sin(t * .8) * .006 };
  const g = fondoNilo(ctx, t, cam, { palmas: [[70, .62, 1], [1010, .5, 2]] });
  const bx = 540 + Math.sin(t * .9) * 22, by = 1290 + Math.sin(t * 1.9) * 13, rot = Math.sin(t * 1.5 + .6) * .05;
  capa(ctx, cam, 1, () => {
    mata(ctx, 40, 1130, 7, 44, 430, t, 3, { g }); mata(ctx, 1040, 1120, 7, 44, 470, t, 31, { g }); loto(ctx, 905, 1250, .95, t, 1); loto(ctx, 140, 1360, 1.05, t, 2, '#FFE9F0');
    // pez curioso
    const p = (t - E.w('navegó') + .1) / 1.05; if (p > 0 && p < 1) { const x = lerp(300, 620, p), y = 1640 - Math.sin(p * Math.PI) * 190; ctx.save(); const r = new Path2D(); r.rect(-200, 0, 1500, 1600); ctx.clip(r); pez(ctx, x, y, lerp(-1, 1, p), 1.5); ctx.restore(); }
    const m = E.w('marinero'), s = pista(t, [[0, 150], [.55, 95, .25], [m - .35, 170, .16], [m - .15, 22, .26], [m + .12, 40, .14]]);
    const mira = pista(t, [[0, [0, 0]], [.3, [-.9, 0], .15], [.75, [.9, 0], .18], [m - .1, [0, 0], .15], [E.w('navegó'), [.7, .2]], [E.w('canasta'), [0, .1]]]);
    const saludo = Math.sin(t * 11) * 13, arriba = suaviza((t - m) / .25);
    canasta(ctx, { x: bx, y: by, esc: 1.8, rot, dentro: (c) => bebe(c, { x: 0, y: s, esc: .9, t, rot: -rot * .5, ladeo: Math.sin(t * 2.1) * .06, giro: mira[0] * .5, mirar: mira, parpadeo: parpadeo(t, 3),
      expr: gesto(t, [[0, 'asombro'], [.35, 'picara'], [m - .1, 'feliz'], [E.w('navegó'), 'risa'], [E.w('canasta'), 'feliz']]), manos: arriba > .05 ? [[-146 - saludo * .6, lerp(-90, -196, arriba)], [146 + saludo, lerp(-90, -212, arriba)]] : null }) });
    sumerge(ctx, g, bx, by - 8, 292, 130, t);
    for (const [t0, x0] of [[0, 318], [.97, 612]]) salpica(ctx, x0, 1600, (t - E.w('navegó') + .1 - t0 * 1.05) / .62, 1.15);
  });
  capa(ctx, { ...cam, z: cam.z * 1.04 }, 1.15, () => { mata(ctx, -10, 1960, 6, 52, 620, t, 60, { lw: 6 }); mata(ctx, 1110, 1970, 6, 52, 600, t, 80, { lw: 6 }); });
}
