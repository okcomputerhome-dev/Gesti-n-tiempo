// Escena 4. Un arbusto en llamas que no se quema. Moisés y la oveja inclinan la cabeza a la vez y se acercan.
import { lerp, clamp, suaviza, azar, elipse, texto, LINEA, rebote } from '../../../lib/dibujo.js'; import { capa, polvo } from '../../../lib/escenario.js';
import { moises, oveja } from '../../../lib/personajes/index.js'; import { arbusto, resplandor } from '../../../lib/arbusto.js'; import { parpadeo, pista, gesto, zancada } from '../../../lib/actuacion.js'; import { desierto, arenaVuela, roca, sombra } from '../comun.js';
export default function (ctx, t, E) {
  const vi = E.w('vio'), ra = E.w('rarísimo'), un = E.w('un', 1) - .42, no = E.w('no'), es = E.w('y') - .32, pe = E.w('pensó'), ac = E.w('y', 1) - .1, BX = 1400, BY = 1500;
  const V = 250, dist = V * Math.min(t + 1, vi + .1 + 1) + (t > vi + .1 ? V * .15 * (1 - Math.exp(-(t - vi - .1) / .15)) : 0), anda = 1 - clamp((t - vi - .1) / .25), pun = clamp((t - ac) / (E.d + .25 - ac)), av = 300 * pun;
  const cam = { x: pista(t, [[-.3, 560], [un, 1310, .75], [es, 570, .55], [ac - .1, 960, 1.15]]) + Math.sin(t * .7) * 8, y: pista(t, [[-.3, 960], [un, 1080, .75], [es, 1010, .55], [ac, 985, 1]]), z: pista(t, [[-.3, 1], [un, 1.12, .75], [un + .75, 1.3, 1.9], [es, 1.24, .55], [ac, .93, 1]]), r: Math.sin(t * .6) * .004 };
  desierto(ctx, t, cam, { hora: 'tarde', ox: 0, solXY: [330, 760], solR: 92 });
  capa(ctx, cam, 1, () => {
    roca(ctx, 1075, 1330, .55, '#B77E66', '#96604F'); roca(ctx, 1790, 1400, 1.05, '#B77E66', '#96604F'); roca(ctx, -120, 1330, .7, '#B77E66', '#96604F');
    sombra(ctx, BX, BY + 4, 210, .3); arbusto(ctx, { x: BX, y: BY, esc: 1.12, t, luz: .3 + .12 * Math.sin(t * 3), fuego: 1 });
    const e1 = 1.22, X = 350 + av - 190 * clamp((vi + .1 - t) / 1.2) , Y = 1610, z = zancada(anda > 0 ? (X - 350) / e1 : av / e1, { a: 38, h: 36 }), mov = anda > .04 || (pun > 0 && pun < 1);
    // luz del fuego sobre la arena
    resplandor(ctx, BX, BY + 40, 620, .5 + .08 * Math.sin(t * 9), '255,190,90');
    const incl = suaviza((t - es - .02) / .22) * (1 - suaviza((t - ac + .05) / .25)), otra = t > pe && t < ac ? suaviza((t - pe) / .2) : 0, lad = incl * lerp(.27, -.27, otra), so = clamp((t - vi - .15) / .1) * (t < vi + .6 ? 1 : 0), salto = Math.sin(Math.PI * clamp((t - vi - .2) / .36)) * 34;
    const ox = X + 335 + (pun > 0 ? Math.sin(pun * 9) * 10 : 0), oy = 1630;
    sombra(ctx, X, Y + 2, 170, .3); sombra(ctx, ox, oy + 2, 165, .3);
    const mira = pista(t, [[-.3, [.4, .2]], [vi, [.95, -.1], .15]]);
    moises(ctx, { x: X, y: Y - (mov ? z.brinco : 0) - salto * .6, esc: e1, t, expr: gesto(t, [[-.3, 'feliz'], [vi + .1, 'asombro', .12], [es - .1, 'neutral', .25], [pe, 'asombro', .25], [ac, 'picara', .3]]), giro: pista(t, [[-.3, .4], [vi, .7, .2]]), mirar: mira, ladeo: lad + Math.sin(t * 2) * .015, parpadeo: parpadeo(t, 2) * (1 - so), viento: -.3 + Math.sin(t * 1.3) * .15,
      ...(mov ? { pieI: z.pieI, pieD: z.pieD, giroPieI: z.giroPieI, giroPieD: z.giroPieD, andar: 1 } : {}), vara: { lado: -1, ang: -.05 + (pun > 0 ? Math.sin(pun * 12) * .03 : 0) }, manoI: [-150, -330 - (mov ? z.brinco : 0)], poseI: 'puno', manoD: pista(t, [[-.3, [118, -300]], [vi + .15, [138, -470], .15], [ra + .5, [96, -330], .3], [es, [34, -452], .3], [ac, [128, -430], .3]]), poseD: t > vi + .1 && t < ra + .5 || t > ac ? 'abierta' : 'suave', torso: pun > 0 ? .06 : 0 });
    oveja(ctx, { x: ox, y: oy, esc: 1.06, t, paso: mov ? (anda > 0 ? dist / 27 : av / 22) : undefined, salto, expr: gesto(t, [[-.3, 'dulce'], [vi + .1, 'asombro', .12], [es - .1, 'neutral', .25], [pe, 'asombro', .25], [ac, 'feliz', .3]]), mastica: t < vi ? 1 : 0, giro: pista(t, [[-.3, 0], [vi, .6, .2]]), mirar: mira, ladeo: lad * 1.1, orejas: Math.max(so, .55 * suaviza((t - vi) / .2) - otra * .3), parpadeo: parpadeo(t, 8) * (1 - so), cab: [0, pun > 0 ? 16 : 0] });
    // signos de pregunta que saltan de las dos cabezas a la vez
    for (const [k0, k1, x, y] of [[es + .16, pe, X - 128, 760], [es + .16, pe, ox + 236, 1190], [pe + .12, ac, X + 178, 790], [pe + .12, ac, ox + 60, 1200]]) { const k = clamp((t - k0) / .22), f = 1 - clamp((t - k1 + .1) / .15); if (k > 0 && f > 0) { ctx.save(); ctx.globalAlpha = f; ctx.translate(x, y + Math.sin(t * 4 + x) * 8); ctx.rotate(Math.sin(t * 3 + y) * .1 + lad * .5); const s = rebote(k); ctx.scale(s, s); texto(ctx, '?', 0, 34, { tam: 118, color: '#FFD84D', borde: LINEA, lw: 20 }); ctx.restore(); } }
    if (salto > 0) polvo(ctx, X, Y, clamp((t - vi - .5) / .4), 6);
  });
  arenaVuela(ctx, t, { n: 20, vel: 380, color: '#F5CDA0', a: .55, y0: 1180 });
}
