// Escena 3. Jocabed protege y esconde al bebé; el llanto hace temblar las vasijas.
import { LINEA, W, H, suave, elipse, pinta, trazo, lerp, clamp, suaviza } from '../../../lib/dibujo.js'; import { capa } from '../../../lib/escenario.js';
import { bebe, jocabed } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto, habla } from '../../../lib/actuacion.js'; import { casa } from '../comun.js';
export default function (ctx, t, E) {
  const lis = E.w('lista'), di = E.w('dijo'), q0 = E.w('a'), q1 = E.wf('no'), es = E.w('escondió') - .1, tr = E.w('tres'), ha = E.w('hasta'), ll = E.w('lloraba'), si = E.w('sirena');
  const grito = pista(t, [[0, 0], [ll - .05, .6, .25], [si - .1, 1, .3]]), sh = grito * 7;
  const k3 = (t - tr) / .42, luna = k3 > -.4 && k3 < 3.5 ? { k: k3 < 0 ? 0 : k3 > 3 ? 1 : k3 % 1, noche: k3 < 0 ? .7 * suaviza((k3 + .4) / .4) : k3 > 3 ? .7 * (1 - suaviza((k3 - 3) / .5)) : .7 + .3 * Math.sin(Math.PI * (k3 % 1)) } : { k: 0, noche: 0 };
  const cam = { x: 540 + Math.sin(t * .6) * 9 + Math.sin(t * 71) * sh * .6, y: 925 + Math.sin(t * 57) * sh * .5 + pista(t, [[0, 0], [ll, -28, .6]]), z: pista(t, [[0, 1], [0, 1.07, 3], [q0 - .1, 1.16, .35], [es, 1.05, .5], [ll - .1, 1.2, .5]]), r: Math.sin(t * 43) * .004 * grito };
  casa(ctx, t, cam, { luz: 1 - luna.noche * .75, luna, tiembla: grito });
  capa(ctx, cam, 1, () => {
    const mece = Math.sin(t * 2.1) * (1 - grito * .6), niega = t > q0 - .1 && t < q1 + .1 ? Math.sin((t - q0) * 13) * .75 : 0, tapa = pista(t, [[0, 0], [es, 1, .35], [ha - .05, 0, .3]]);
    ctx.fillStyle = 'rgba(80,40,10,.28)'; ctx.fill(elipse(540, 1568, 215, 26));
    let ex = gesto(t, [[0, 'ternura'], [lis - .1, 'picara'], [di, 'firme'], [es + .1, 'asombro', .15], [es + .7, 'picara'], [ha, 'dulce'], [ll, 'asombro', .15], [si, 'pena', .25]]); if (t > q0 - .06 && t < q1 + .06) ex = habla(ex, E.boca * .9);
    const mira = pista(t, [[0, [0, .7]], [lis - .1, [0, 0]], [es, [-1, 0], .15], [es + .55, [1, 0], .2], [tr + .5, [-.8, -.3], .2], [ha, [0, .8]], [si, [.1, .7]]]);
    const bx = 4 + mece * 5, by = -250 - Math.abs(mece) * 3, ap = pista(t, [[0, 0], [q0 - .1, 1, .2], [es, .4]]);
    jocabed(ctx, { x: 540 + mece * 9, y: 1568, esc: 1.36, t, expr: ex, torso: mece * .018, giro: pista(t, [[0, -.1], [es, -.8, .15], [es + .55, .8, .2], [tr + .5, -.4, .2], [ha, 0]]) + niega, ladeo: mece * .04 + pista(t, [[0, .07], [di, 0], [ha, .06], [ll, 0]]), mirar: mira, parpadeo: grito > .8 ? .55 + .45 * Math.sin(t * 9) : parpadeo(t, 1), viento: grito * .35 * Math.sin(t * 9),
      manoI: [8 + ap * 8, -278 + mece * 3], manoD: [-6 - ap * 8, -254 + mece * 3], codoI: 1, codoD: -1,
      abraza: (c) => { bebe(c, { x: bx, y: by + 44, esc: .72, t, rot: mece * .03 - .05, ladeo: -.06 + Math.sin(t * 17) * .05 * grito, parpadeo: parpadeo(t, 6), mirar: pista(t, [[0, [0, -.6]], [ha, [0, 0]]]), expr: gesto(t, [[0, 'feliz'], [q0, 'dulce'], [es, 'asombro'], [ha, 'puchero'], [ll - .05, 'llanto', .15]]), lagrimas: grito, onda: 1, giro: niega * .1 });
        if (tapa > .02) { c.save(); c.translate(bx, by - 130 + (1 - tapa) * 190); const w = Math.sin(t * 3) * 3, m = suave([[-74, 176, 1], [-82, 70], [-84, -20], [-36, -66 + w], [30, -68 - w], [84, -20], [82, 70], [76, 176, 1]]); c.globalAlpha = clamp(tapa * 3); pinta(c, m, { fill: '#8CD0EA', sombra: '#5FAFD2', dx: -9, dy: -8, dentro: () => { for (const [x, y] of [[-50, 10], [6, -20], [56, 16], [-20, 60], [36, 76]]) { c.fillStyle = '#D9F3FB'; c.fill(elipse(x, y, 8)); } } }); c.restore(); } } });
    // ondas de la "sirena"
    if (grito > .3) for (let i = 0; i < 4; i++) { const k = (t * 1.1 + i / 4) % 1; for (const l of [-1, 1]) { ctx.globalAlpha = (1 - k) * grito * .85; const r = 170 + k * 330, q = new Path2D(); q.arc(540, 990, r, l > 0 ? -.55 : Math.PI - .55, l > 0 ? .55 : Math.PI + .55); trazo(ctx, q, i % 2 ? '#F2604A' : '#FFD84D', 15 - k * 6); } } ctx.globalAlpha = 1;
  });
  // resplandor suave que gira despacio, sin destellos bruscos
  const l = pista(t, [[0, 0], [si - .05, 1, .35]]); if (l > 0) for (const s of [0, 1]) { const a = (.5 + .5 * Math.sin(t * 5 + s * Math.PI)) * .3 * l, g = ctx.createRadialGradient(s * W, 620, 0, s * W, 620, 760); g.addColorStop(0, `rgba(240,70,50,${a})`); g.addColorStop(1, 'rgba(240,70,50,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
}
