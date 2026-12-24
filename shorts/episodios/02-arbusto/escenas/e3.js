// Escena 3. De príncipe a pastor: huye al desierto, pasan cuarenta años y le crece la barba. La oveja le mordisquea el manto.
import { lerp, clamp, suaviza, rebote, azar, elipse } from '../../../lib/dibujo.js'; import { capa, polvo } from '../../../lib/escenario.js';
import { moises, oveja } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto, zancada } from '../../../lib/actuacion.js'; import { desierto, arenaVuela, remolino, rodadora, roca, sombra, mezclaHora } from '../comun.js';
export default function (ctx, t, E) {
  const ya = E.w('y'), cu = E.w('cuarenta'), ov = E.w('cuidando'), de = E.w('de'), pa = E.w('pastor'), alto = de - .35, V = 300;
  const dist = V * Math.min(t + 1, alto + 1) + (t > alto ? V * .18 * (1 - Math.exp(-(t - alto) / .18)) : 0), anda = 1 - clamp((t - alto) / .3), remo = clamp((t - ya + .32) / .95) % 1, pastor = t > ya + .15;
  // los años pasan volando: el sol y la luna dan tres vueltas suaves
  const an = clamp((t - cu + .15) / 2.1), vuelta = an > 0 && an < 1 ? an * 3 : 0, luz = vuelta ? .5 - .5 * Math.cos(vuelta * 2 * Math.PI) : 0, a = vuelta ? (vuelta * 2) % 1 : .3, arco = vuelta ? [lerp(-80, 1160, a), 860 - Math.sin(Math.PI * a) * 260] : [820, 640];
  const cam = { x: 540 + Math.sin(t * .8) * 8, y: 960, z: pista(t, [[-.3, 1], [0, 1.04, 2], [alto, 1.12, 1.4]]), r: Math.sin(t * .7) * .004 };
  desierto(ctx, t, cam, { pal: mezclaHora('dia', 'noche', luz * .62), ox: dist, solXY: arco, luna: luz > .5 ? 1 : 0, solR: 74 });
  capa(ctx, cam, 1, () => {
    for (let i = 0; i < 4; i++) { const x = (((i * 760 + 500 - dist * .8) % 3040) + 3040) % 3040 - 500; roca(ctx, x, 1230 + (i % 2) * 26, .5 + azar(i) * .35); }
    rodadora(ctx, 1500 - ((t * 420 + 300) % 2300), 1330, 46, t);
    // rebaño al fondo
    const reb = suaviza((t - ov + .4) / .8); if (reb > 0) for (const [i, x, y, e, f] of [[0, 905, 1330, .5, true], [1, 730, 1300, .42, false], [2, 150, 1310, .45, false]]) { const sx = lerp(x + (i < 2 ? 500 : -500), x, reb), m = anda > 0; sombra(ctx, sx, y, 74 * e * 1.8, .2); oveja(ctx, { x: sx, y: y - (m ? Math.abs(Math.sin(t * 9 + i)) * 7 : 0), esc: e, t: t + i * 3, flip: f && !m, paso: m ? dist / 26 + i : undefined, expr: i ? 'feliz' : 'dulce', mastica: i === 1 || !m ? 1 : 0, cab: !m ? [0, 60 + Math.sin(t * 2 + i) * 8] : [0, 0], parpadeo: parpadeo(t, i + 11) }); }
    const esc = 1.22, X = pista(t, [[-.3, 470], [ya, 590, 1]]), Y = 1610, z = zancada(dist / esc, { a: 46, h: 34 });
    // la oveja llega trotando y se prende del manto
    const lleg = suaviza((t - ov + .5) / .95), muerde = suaviza((t - ov - .4) / .15), tira = t > alto ? suaviza((t - alto) / .3) : 0, jalon = muerde * (Math.sin(t * 7) * 8 + tira * (Math.sin(t * 11) * 13 - 16)), es = 1.04, ox = lerp(-420, 168, lleg) + jalon * .6, oy = Y + 34, hx = 18 + jalon * .5, hy = 34, susto = t > pa + .15 && t < pa + .75 ? 1 : 0;
    const bocaO = [ox + (134 + hx + 6) * es, oy + (-214 + hy + 60) * es];
    if (lleg > 0) { sombra(ctx, ox, oy + 2, 170); oveja(ctx, { x: ox, y: oy, esc: es, t, paso: anda > .05 ? dist / 27 : undefined, cab: [hx, hy], ladeo: -.1 + jalon * .006, expr: gesto(t, [[0, 'feliz'], [ov + .4, 'dulce', .2], [pa + .15, 'asombro', .12], [pa + .75, 'picara', .2]]), mirar: pista(t, [[0, [.8, -.3]], [pa + .1, [.7, -.8], .15], [pa + .8, [0, 0], .2]]), giro: .35, mastica: susto ? 0 : muerde, orejas: susto, parpadeo: parpadeo(t, 6), salto: lleg < 1 ? Math.abs(Math.sin(t * 10)) * 16 : 0 }); }
    const barba = pista(t, [[0, 0], [cu, .32, .22], [cu + .5, .62, .22], [cu + 1, .84, .22], [cu + 1.45, 1, .25]]), pop = [0, .5, 1, 1.45].reduce((s, q) => s + (t > cu + q ? Math.exp(-(t - cu - q) * 9) * Math.sin((t - cu - q) * 30) * .035 : 0), 0);
    const yo = suaviza((t - de + .1) / .25), tiron = muerde > .02 ? [(bocaO[0] - X) / esc, (bocaO[1] - Y) / esc] : undefined;
    sombra(ctx, X, Y + 2, 175);
    const com = { x: X, y: Y - z.brinco * anda, esc: esc * (1 + pop), t, parpadeo: parpadeo(t, 4), viento: -.7 * anda - .12, torso: .05 * anda + (tira ? -.03 + jalon * .0016 : 0), ...(anda > .05 ? { pieI: z.pieI, pieD: z.pieD, giroPieI: z.giroPieI, giroPieD: z.giroPieD, andar: 1 } : {}) };
    const br = Math.sin(Math.PI * dist / esc / 92) * 44 * anda;
    if (!pastor) moises(ctx, { ...com, etapa: 'principe', expr: gesto(t, [[-.3, 'pena'], [.95, 'asombro', .2]]), giro: pista(t, [[-.3, .6], [.5, -.65, .2], [1.15, .6, .2]]), mirar: pista(t, [[-.3, [.8, 0]], [.5, [-.9, 0], .15], [1.15, [.8, 0], .15]]), manoI: [-110 + br, -320 - Math.abs(br) * .5], manoD: [110 + br, -320 - Math.abs(br) * .5], poseI: 'puno', poseD: 'puno' });
    else moises(ctx, { ...com, barba, canas: clamp(barba * 1.15 - .15), expr: gesto(t, [[-.3, 'neutral'], [cu + .4, 'feliz', .3], [alto, 'asombro', .15], [de + .05, 'feliz', .2], [pa + .15, 'risa', .2]]), giro: pista(t, [[-.3, .55], [alto + .02, -.65, .18], [de + .25, 0, .25]]), mirar: pista(t, [[-.3, [.7, 0]], [alto + .02, [-.9, .7], .15], [de + .25, [0, 0], .2]]),
      tironI: tiron, vara: { lado: 1, ang: anda * Math.sin(Math.PI * dist / esc / 92) * .08 + .03 }, manoD: [150 + br * .35 * anda, -330 - Math.abs(br) * .2 * anda], poseD: 'puno', manoI: [lerp(-116 + br, -44, yo), lerp(-318, -396, yo)], poseI: yo > .5 ? 'suave' : 'puno', ladeo: yo * .06 + Math.sin(t * 2) * .02 });
    if (anda > .05) polvo(ctx, X - 60, Y + 4, (dist / esc / 92) % 1, 5, 0, .9);
    remolino(ctx, X - Math.max(0, remo - .56) * 2600, Y + 20, 268, remo < .5 ? remo : lerp(.5, .8, (remo - .5) * 2), t);
  });
  arenaVuela(ctx, t, { n: 30, vel: 640, dir: -1, a: .75 * (.5 + .5 * anda), color: luz > .5 ? '#D9C6DE' : '#FFF0CB', y0: 1120 });
}
