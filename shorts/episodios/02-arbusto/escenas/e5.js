// Escena 5. La voz sale de la luz del arbusto, que crece con cada palabra. Moisés se descalza y se arrodilla. Dios no se dibuja.
import { lerp, clamp, suaviza, W, H, TAU } from '../../../lib/dibujo.js'; import { capa, polvo } from '../../../lib/escenario.js';
import { moises, oveja } from '../../../lib/personajes/index.js'; import { vara } from '../../../lib/personajes/hombre.js'; import { arbusto, resplandor, chispas } from '../../../lib/arbusto.js'; import { parpadeo, pista, gesto, zancada } from '../../../lib/actuacion.js'; import { desierto, arenaVuela, roca, sombra, sandalia } from '../comun.js';
export default function (ctx, t, E) {
  const ha = E.w('habló'), m1 = E.w('moisés'), m2 = E.w('moisés', 1), qu = E.w('quítate'), sa = E.w('sandalias'), ti = E.w('tierra') - .28, st = E.w('santa'), er = E.w('era'), di = E.w('dios');
  // cada palabra que dice la voz sube la luz un escalón
  const dichas = E.palabras.slice(4).map((w) => w.i - E.inicio), habla = E.palabras.slice(4, 14).some((w) => E.T > w.i - .05 && E.T < w.f + .1), luz = .22 + dichas.reduce((s, i) => s + suaviza((t - i + .06) / .22), 0) / dichas.length * .78 + (habla ? E.boca * .16 : Math.sin(t * 3) * .02), ray = suaviza((t - m1) / .6) * .45 + suaviza((t - er) / .7) * .55;
  const BX = 765, BY = 1440, e = 1.13, X = 292, Y = 1610;
  const cam = { x: 540 + Math.sin(t * .7) * 8, y: pista(t, [[-.3, 965], [er - .1, 985, 1.2]]), z: pista(t, [[-.3, 1.03], [-.3, 1.07, 1.6], [m1 - .1, 1.12, .3], [qu, 1.04, .5], [er - .1, 1.13, 1.4]]), r: Math.sin(t * .6) * .004 };
  desierto(ctx, t, cam, { hora: 'tarde', solXY: [130, 800], solR: 84 });
  ctx.fillStyle = `rgba(255,196,92,${.05 + .2 * luz})`; ctx.fillRect(0, 0, W, H);
  capa(ctx, cam, 1, () => {
    roca(ctx, 1080, 1330, .8, '#C78B68', '#9F6850'); roca(ctx, 60, 1310, .55, '#C78B68', '#9F6850');
    sombra(ctx, BX, BY + 4, 200, .3); arbusto(ctx, { x: BX, y: BY, esc: 1.06 + luz * .05, t, luz, rayos: ray }); resplandor(ctx, BX - 60, BY + 90, 760, .3 + luz * .5, '255,205,110');
    const lle = clamp((t + .3) / 1.1), av = (1 - lle) * 150, z = zancada(-av / e, { a: 36, h: 34 }), cami = lle < 1;
    // sustos, sandalias y rodillas
    const br = Math.sin(Math.PI * clamp((t - m1) / .34)) * 46 + Math.sin(Math.PI * clamp((t - m2) / .3)) * 22, d1 = suaviza((t - qu - .1) / .22) * (1 - suaviza((t - sa - .2) / .16)), d2 = suaviza((t - sa - .3) / .18) * (1 - suaviza((t - sa - .74) / .14)), v1 = sa + .1, v2 = sa + .62, k = suaviza((t - ti) / .5), saltito = (d1 + d2) * Math.abs(Math.sin(t * 11)) * 11;
    const enMano = t < qu + .05; if (!enMano) vara(ctx, X - 150 * e, Y - 330 * e, -.04 + Math.exp(-(t - qu) * 4) * Math.sin(t * 24) * .05, {});
    const x = X - av + d2 * 62, junta = suaviza((t - ti - .3) / .35), yo = suaviza((t - m2 + .12) / .18) * (1 - suaviza((t - qu + .05) / .2)), alto = Math.max(clamp((t - m1 + .05) / .1) * (1 - suaviza((t - m2 + .1) / .2)), 0);
    sombra(ctx, x, Y + 2, 165 + 30 * k, .3);
    let mD = [lerp(126, -20, yo), lerp(-300, -396, yo)], mI = enMano ? [-150, -330] : [-126, -290]; mD = [lerp(mD[0], 140, alto), lerp(mD[1], -480, alto)];
    if (d1 > .02) mD = [lerp(mD[0], 156, d1), lerp(mD[1], -216, d1)]; if (d2 > .02) mI = [lerp(mI[0], -146, d2), lerp(mI[1], -212, d2)];
    mD = [lerp(mD[0], 22, junta), lerp(mD[1], -388, junta)]; mI = [lerp(mI[0], -24, junta), lerp(mI[1], -384, junta)];
    const pata = d1 > .02 ? { pieD: [lerp(44, 146, d1), lerp(-10, -112, d1)], pieI: [lerp(-44, -14, d1), -10], giroPieD: -.55 * d1 } : d2 > .02 ? { pieI: [lerp(-44, -138, d2), lerp(-10, -122, d2)], pieD: [lerp(44, 14, d2), -10], giroPieI: .55 * d2 } : cami ? { pieI: z.pieI, pieD: z.pieD, giroPieI: z.giroPieI, giroPieD: z.giroPieD, andar: 1 } : {};
    moises(ctx, { x, y: Y - br - saltito - (cami ? z.brinco : 0), esc: e, t, rot: (d1 + d2) * Math.sin(t * 11) * .03, torso: d1 * .4 - d2 * .27, ...pata, descalzoD: t > v1, descalzoI: t > v2, rodillas: k,
      expr: gesto(t, [[-.3, 'picara'], [ha - .2, 'neutral', .2], [m1 - .03, 'asombro', .1], [qu, 'neutral', .2], [ti + .2, 'asombro', .3], [st + .3, 'ternura', .4], [er, 'asombro', .15], [di + .45, 'ternura', .4]]), giro: pista(t, [[-.3, .6], [m2, -.5, .15], [m2 + .4, .6, .2], [qu + .1, .1, .2], [ti, .6, .3]]), mirar: pista(t, [[-.3, [.9, -.1]], [m2, [-.8, 0], .15], [m2 + .4, [.9, -.1], .15], [qu + .1, [.5, 1], .2], [ti, [.9, -.3], .3]]), parpadeo: parpadeo(t, 4) * (t > m1 && t < m1 + .5 ? 0 : 1), ladeo: Math.sin(t * 1.8) * .015 + (t > di + .3 ? suaviza((t - di - .3) / .5) * .06 : 0), cabY: suaviza((t - di - .3) / .5) * 10,
      vara: enMano ? { lado: -1, ang: -.04 } : undefined, manoI: mI, manoD: mD, codoI: junta > .5 ? 1 : 0, codoD: junta > .5 ? -1 : 0, poseI: enMano ? 'puno' : 'suave', poseD: alto > .3 ? 'abierta' : 'suave', viento: -.35 - .35 * luz + Math.sin(t * 5) * .08 });
    if (k > 0 && k < 1) polvo(ctx, X, Y + 4, k, 8, 0, 1.3);
    // luz cálida que baña a Moisés desde el arbusto
    resplandor(ctx, X + 90, Y - 430, 420, luz * .22, '255,226,150');
    // sandalias al vuelo y la oveja que las cata
    const S = [[v1, X + 146 * e, Y - 130 * e, 560, 1672], [v2, X + 62 - 138 * e, Y - 136 * e, 470, 1716]], es = .84, ox = lerp(1240, 760, suaviza((t - .2) / 1.3)), oy = 1700, an = t < 1.5, muerde = clamp((t - sa - 1.05) / .12) * (1 - clamp((t - er + .02) / .06)), baja = pista(t, [[-.3, 0], [sa + .55, 128, .35], [sa + 1.2, 26, .25], [er, 0, .12], [di + .35, 92, .4]]), hx = pista(t, [[-.3, 0], [sa + .55, 26, .35], [sa + 1.2, 0, .25]]), boca = [ox - (134 + hx + 4) * es, oy + (-214 + baja + 62) * es], cae = clamp((t - er) / .3);
    S.forEach(([t0, a, b, c, d], i) => { const u = clamp((t - t0) / .5); if (u <= 0) return; if (i === 0 && muerde > 0) return; let px = lerp(a, c, u), py = lerp(b, d, u) - Math.sin(Math.PI * u) * 210, r = u * TAU * (i ? -1 : 1); if (i === 0 && t >= er) { px = boca[0] - 20; py = lerp(1560, d, cae * cae); r = 0; } sandalia(ctx, px, py, 1.45, r); });
    sombra(ctx, ox, oy + 2, 138, .3);
    oveja(ctx, { x: ox, y: oy, esc: es, flip: true, t, paso: an ? t * 9 : undefined, cab: [hx, baja], expr: gesto(t, [[-.3, 'feliz'], [m1, 'asombro', .1], [sa + .3, 'picara', .2], [sa + 1.15, 'dulce', .15], [er, 'asombro', .1], [di + .4, 'ternura', .35]]), mastica: muerde, orejas: pista(t, [[-.3, 0], [m1, 1, .1], [m1 + .9, 0, .3], [er, 1, .1], [di + .5, 0, .3]]), giro: .3, mirar: pista(t, [[-.3, [.6, -.3]], [m1, [-.6, -.9], .12], [sa + .15, [.9, -.4], .15], [sa + .6, [.7, .8], .2], [er, [-.5, -.9], .12]]), parpadeo: parpadeo(t, 7), salto: Math.sin(Math.PI * clamp((t - m1 - .04) / .32)) * 30,
      enBoca: muerde > .5 ? (c, ch) => sandalia(c, 6 + ch * 5, 66, 1.2, .15 + ch * .12) : undefined });
    chispas(ctx, 520, 1250, 520, 900, t, .35 + luz * .5, 26);
  });
  ctx.fillStyle = `rgba(255,236,170,${.16 * suaviza((t - er) / .5)})`; ctx.fillRect(0, 0, W, H);
  arenaVuela(ctx, t, { n: 14, vel: 300, color: '#FFD9A0', a: .45, y0: 1220, dir: -1 });
}
