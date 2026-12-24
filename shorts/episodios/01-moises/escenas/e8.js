// Escena 8. Atardecer: la canasta pasa frente al faraón y llega a salvo a la orilla.
import { LINEA, W, H, suave, elipse, pinta, trazo, lerp, clamp, suaviza, azar } from '../../../lib/dibujo.js'; import { capa, orilla, sumerge } from '../../../lib/escenario.js';
import { canasta, loto } from '../../../lib/utileria.js'; import { bebe, jocabed, maria, faraon } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto } from '../../../lib/actuacion.js'; import { fondoNilo, mata } from '../comun.js';
const ESP = '#FFE3C2';
export default function (ctx, t, E) {
  const fa = E.w('faraón'), rio = E.w('río'), d2 = E.w('dios', 1) - .75, fin = E.wf('mal');
  const px = pista(t, [[-.3, 500], [-.3, 560, 4], [d2, 1515, 2.1]]), cam = { x: px, y: pista(t, [[-.3, 915], [d2, 960, 1.5]]), z: pista(t, [[-.3, 1.04], [-.3, 1.1, 3], [d2, 1, 1], [E.w('aunque'), 1.1, 5]]), r: Math.sin(t * .6) * .004 };
  const g = fondoNilo(ctx, t + 140, cam, { hora: 'tarde', solXY: [470, 800], pir: [[900, .9], [1080, .6]], palmas: [[620, .6, 1], [1240, .66, 3]], ox: px - 540, reflejo: true });
  capa(ctx, cam, 1, () => {
    // palacio en la otra orilla
    ctx.fillStyle = '#C98A62'; ctx.fill(suave([[-700, 1000, 1], [-100, 985], [420, 990], [640, 1040], [560, 1090], [100, 1100], [-700, 1110, 1]]));
    pinta(ctx, suave([[-60, 1040, 1], [-40, 548, 1], [488, 548, 1], [508, 1040, 1]]), { fill: '#E2A877', sombra: '#B9785A', dx: -16, dy: 0 }); pinta(ctx, suave([[-70, 548, 1], [-84, 512, 1], [532, 512, 1], [518, 548, 1]]), { fill: '#EFC08C', sombra: '#C98A62', dx: 0, dy: -10 }); for (let i = 0; i < 14; i++) { ctx.fillStyle = ['#4A6FA8', '#C9553F', '#3BA39E'][i % 3]; ctx.fillRect(-62 + i * 42, 520, 20, 22); }
    pinta(ctx, suave([[92, 590, 1], [400, 590, 1], [400, 980, 1], [92, 980, 1]]), { fill: '#5B4A7E', dentro: () => { ctx.fillStyle = 'rgba(255,190,120,.35)'; ctx.fill(elipse(246, 800, 150, 200)); } });
    const buf = t > fa ? Math.sin(t * 7) : 0; faraon(ctx, { x: 246, y: 972 + (t > fa + .3 ? Math.abs(Math.sin(t * 6)) * -5 : 0), esc: .62, t, expr: gesto(t, [[-.3, 'grunon'], [E.w('ganado'), 'asombro', .15], [fa + .1, 'pena', .3]]), mirar: pista(t, [[-.3, [.3, .6]], [2, [.9, .7], 1.5]]), giro: .4, tocado: pista(t, [[0, 0], [E.w('ganado'), 22, .15]]), manoI: [-128, -160], manoD: pista(t, [[0, [150, -170]], [fa, [90, -262], .3]]), codoD: -1, parpadeo: parpadeo(t, 2), ladeo: pista(t, [[0, 0], [fa, -.1, .4]]), cabY: pista(t, [[0, 0], [fa, 9, .4]]), barba: buf * .1 });
    for (const x of [76, 416]) { pinta(ctx, suave([[x - 21, 980, 1], [x - 18, 600, 1], [x + 18, 600, 1], [x + 21, 980, 1]]), { fill: '#EFC08C', sombra: '#C98A62', dx: -7, dy: 0, lw: 5 }); pinta(ctx, suave([[x - 20, 640, 1], [x - 36, 584, 1], [x + 36, 584, 1], [x + 20, 640, 1]]), { fill: '#6E8E55', sombra: '#54713F', dx: -6, dy: 0, lw: 5 }); }
    pinta(ctx, suave([[44, 976, 1], [450, 976, 1], [440, 1012, 1], [54, 1012, 1]]), { fill: '#EFC08C', sombra: '#C98A62', dx: 0, dy: -10, lw: 5 });
    mata(ctx, 590, 1090, 5, 34, 300, t, 7, { g }); mata(ctx, -20, 1110, 5, 36, 330, t, 17, { g }); loto(ctx, 860, 1210, .9, t, 3); loto(ctx, 1080, 1690, 1.1, t, 6, '#FFE0C0');
    // orilla de la familia
    orilla(ctx, [[1470, 1380, 1], [1560, 1290], [1760, 1240], [2060, 1230], [2700, 1220, 1], [2700, 2600, 1], [1960, 2600, 1], [1860, 1760], [1700, 1560], [1540, 1470]], t, { fill: '#E9B07C', borde: '#C98A62', espuma: ESP }); mata(ctx, 2010, 1330, 7, 34, 520, t, 47, { g: '#E9B07C' });
    const abr = suaviza((t - d2 - 1.2) / .6), ola = Math.sin(t * 7) * 14;
    for (const [x, y, r] of [[1655, 1412, 150], [1838, 1462, 105]]) { ctx.fillStyle = 'rgba(90,40,50,.28)'; ctx.fill(elipse(x, y, r, 17)); }
    jocabed(ctx, { x: 1655, y: 1410, esc: 1.02, t, expr: gesto(t, [[d2, 'ternura'], [E.w('hijos'), 'dulce', .3], [fin, 'ternura']]), giro: -.35, mirar: [-.7, .7], ladeo: -.05 + Math.sin(t * 1.6) * .02, viento: .25 + Math.sin(t * 1.1) * .15, manoI: [36, -368], codoI: 1, manoD: [118, -300], parpadeo: parpadeo(t, 4) });
    maria(ctx, { x: 1838, y: 1460, esc: 1.08, t, expr: 'risa', giro: -.4, mirar: [-.8, .3], manoI: [-146 + ola * abr, lerp(-240, -388, abr)], poseI: 'abierta', manoD: [88, -190], viento: .2, ladeo: -.05 + Math.sin(t * 3) * .03 });
    // canasta
    const v = suaviza((t + .3) / (d2 + 2.4)), bx = pista(t, [[-.3, 560], [-.3, 690, 4.4], [d2, 1385, 2.3]]), by = pista(t, [[-.3, 1400], [d2, 1540, 2.2]]) + Math.sin(t * 1.8) * 9, be = pista(t, [[-.3, 1.25], [d2, 1.5, 2.2]]), sal = t < d2 + .2;
    canasta(ctx, { x: bx, y: by, esc: be, rot: Math.sin(t * 1.4) * .035, dentro: (c) => bebe(c, { x: 0, y: 40, esc: .88, t, expr: gesto(t, [[-.3, 'feliz'], [E.w('ganado'), 'risa'], [d2 + .6, 'feliz'], [E.w('todo'), 'dulce', .5]]), mirar: pista(t, [[-.3, [-.7, -.5]], [d2, [.8, -.4]]]), giro: pista(t, [[-.3, -.4], [d2, .4, .6], [E.w('todo'), 0, .8]]), ladeo: Math.sin(t * 1.5) * .06, parpadeo: parpadeo(t, 7), manos: sal ? [[-150 + ola, -200], null] : null }) });
    sumerge(ctx, g, bx, by - 6, 164 * be, 110, t, ESP);
  });
  capa(ctx, cam, 1.18, () => { mata(ctx, 60, 1990, 6, 54, 560, t, 500, { lw: 6 }); mata(ctx, 1000, 2040, 5, 46, 420, t, 530, { lw: 6 }); mata(ctx, 2330, 2040, 6, 50, 560, t, 560, { lw: 6 }); });
  // luz cálida y luciérnagas
  ctx.fillStyle = 'rgba(255,120,70,.10)'; ctx.fillRect(0, 0, W, H);
  const lu = suaviza((t - d2 - 1) / 1.5); for (let i = 0; i < 16; i++) { const x = azar(i) * W + Math.sin(t * .8 + i) * 40, y = 620 + azar(i + 20) * 950 + Math.cos(t * .6 + i * 2) * 36, a = lu * (.35 + .65 * Math.max(0, Math.sin(t * 2.2 + i * 1.9))); ctx.globalAlpha = a * .35; ctx.fillStyle = '#FFE98A'; ctx.fill(elipse(x, y, 20)); ctx.globalAlpha = a; ctx.fill(elipse(x, y, 6.5)); } ctx.globalAlpha = 1;
}
