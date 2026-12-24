// Cuerpo de hombre adulto que comparten Moisés y Aarón. Origen: suelo, entre los pies.
// traje: colores y largo de la túnica. cabeza(ctx, p): dibuja la cabeza con origen en su centro.
import { LINEA, lerp, suave, elipse, pinta, trazo, tubo } from '../dibujo.js';
import { brazo, pie, pierna } from '../cuerpo.js';

// Vara de pastor: pasa por (x, y) con inclinación ang; abajo queda la punta.
export function vara(ctx, x, y, ang = 0, { arriba = 330, abajo = 300 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const q = new Path2D(); q.moveTo(0, abajo); q.quadraticCurveTo(-5, 0, 0, -arriba + 50); q.bezierCurveTo(2, -arriba - 26, 62, -arriba - 30, 60, -arriba + 22); q.bezierCurveTo(58, -arriba + 50, 34, -arriba + 48, 34, -arriba + 28);
  trazo(ctx, q, LINEA, 27); trazo(ctx, q, '#9A6637', 15); ctx.translate(-3, -2); trazo(ctx, q, '#C08A55', 4);
  ctx.restore();
}
export function hombre(ctx, p, T, cabeza) {
  const t = p.t ?? 0, r = Math.sin(t * 2) * 2.6 + (p.infla ?? 0) * 9, v = Math.sin(t * 1.7) * 5 + (p.viento ?? 0) * 22, k = p.rodillas ?? 0, B = k * 172;
  const hem = lerp(T.bajo, -16, k), ancho = lerp(T.vuelo, T.vuelo + 46, k), g = T.gordura ?? 0;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  const pies = [[-1, p.pieI ?? [-44, -10], p.giroPieI ?? 0, p.descalzoI], [1, p.pieD ?? [44, -10], p.giroPieD ?? 0, p.descalzoD]];
  const pata = ([l, q, gi, sin]) => { pierna(ctx, [l * 38, Math.min(-120, hem - 40)], [q[0], q[1] - 18], { piel: T.piel, grosor: 31, rodilla: p.rodilla ?? 0 }); pie(ctx, q[0], q[1], p.andar || l, { piel: T.piel, correa: sin ? null : T.correa, suela: sin ? T.piel : T.suela, giro: gi }); };
  const Y = (y) => y + B, cadera = -210;
  ctx.save(); ctx.translate(0, Y(cadera)); ctx.rotate(p.torso ?? 0); ctx.translate(0, -Y(cadera));
  if (T.manto && !p.sinManto) capaAtras(ctx, T, p, t, r, v, B, k); // el manto cuelga por detrás de las piernas
  ctx.restore();
  if (k < .55) for (const q of pies) if (p.pieDelante !== q[0]) pata(q);
  if (k >= .55) for (const l of [-1, 1]) pie(ctx, l * (ancho - 26), -8, l, { piel: T.piel, correa: (l < 0 ? p.descalzoI : p.descalzoD) ? null : T.correa, suela: (l < 0 ? p.descalzoI : p.descalzoD) ? T.piel : T.suela });
  ctx.save(); ctx.translate(0, Y(cadera)); ctx.rotate(p.torso ?? 0); ctx.translate(0, -Y(cadera));
  const torso = suave([[-46, Y(-506) + r], [46, Y(-506) + r], [102, Y(-474) + r], [101, Y(-404)], [88 + g, Y(-324)], [lerp(98, 128, k) + g, lerp(-230, -110, k)], [ancho + v, hem, 1], [ancho * .5 + v, hem + 12], [v, hem + 5], [-ancho * .5 + v, hem + 12], [-ancho + v, hem, 1], [-lerp(98, 128, k) - g, lerp(-230, -110, k)], [-88 - g, Y(-324)], [-101, Y(-404)], [-102, Y(-474) + r]]);
  const manoDe = (l) => (l < 0 ? p.manoI : p.manoD) ?? [l * 138, -262];
  const arm = (l, soloAntebrazo = false) => {
    const m = manoDe(l), vr = p.vara && (p.vara.lado ?? 1) === l && !soloAntebrazo;
    if (vr) vara(ctx, m[0] + (p.vara.dx ?? 0), Y(m[1]) + (p.vara.dy ?? 0), p.vara.ang ?? 0, p.vara);
    brazo(ctx, { soloAntebrazo, union: T.union === false ? undefined : { forma: torso, dx: -6, dy: -4, r: 1 }, hombro: [l * 74, Y(-440) + r], mano: [m[0], Y(m[1])], L1: 118, L2: 112, doblez: (l < 0 ? p.codoI : p.codoD) ?? 0, cuerpo: l, grosor: 35, piel: T.piel, lado: l * ((l < 0 ? p.pulgarI : p.pulgarD) ?? p.pulgar ?? 1), pose: (l < 0 ? p.poseI : p.poseD) ?? 'suave', angMano: (l < 0 ? p.angI : p.angD) ?? 0, escMano: 1.06, pulsera: T.pulsera, manga: T.manga });
  };
  const cab = (capa) => { ctx.save(); ctx.translate(p.cabX ?? 0, Y(-618) + r * 1.3 + (p.cabY ?? 0)); ctx.translate(0, 90); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -90); cabeza(ctx, { ...p, capa }); ctx.restore(); };
  cab('atras');
  if (p.detrasI) arm(-1); if (p.detrasD) arm(1);
  pinta(ctx, torso, { fill: T.color, sombra: T.sombra, dx: -15, dy: -8, dentro: () => T.dentro?.(ctx, { v, hem, k, ancho, B }) });
  // cuello en V
  pinta(ctx, suave([[-38, Y(-516) + r], [38, Y(-516) + r], [29, Y(-482) + r], [0, Y(-448) + r], [-29, Y(-482) + r]]), { fill: T.piel, sombra: T.pielS, dx: 0, dy: 18, lw: 5 });
  for (const [l, q, gi, sin] of pies) if (p.pieDelante === l) { // rodilla en alto: la túnica cubre el muslo y asoma la canilla
    const R = p.rodillaEn ?? [l * 112, -238]; pierna(ctx, R, [q[0], q[1] - 16], { piel: T.piel, grosor: 31, rodilla: l * 6 }); pie(ctx, q[0], q[1], p.ladoPie ?? l, { piel: T.piel, correa: sin ? null : T.correa, suela: sin ? T.piel : T.suela, giro: gi });
    pinta(ctx, tubo([[l * 26, -224], [(l * 26 + R[0]) / 2, (-226 + R[1]) / 2 - 8], [R[0] + l * 14, R[1] + 6]], 96, 74, 0, 1, true), { fill: T.color, sombra: T.sombra, dx: -6, dy: -10 });
  }
  ctx.save(); ctx.translate(0, B); T.cinto(ctx, v, r); ctx.restore();
  ctx.save(); ctx.translate(0, B); p.entre?.(ctx, r); ctx.restore();
  if (!p.detrasI && !p.frenteI) arm(-1); if (!p.detrasD && !p.frenteD) arm(1);
  ctx.save(); ctx.translate(0, B); if (T.manto && !p.sinManto) mantoFrente(ctx, T, r, v); T.collar?.(ctx, r); ctx.restore();
  cab('frente');
  if (!p.detrasI && !p.frenteI) arm(-1, true); if (!p.detrasD && !p.frenteD) arm(1, true); // antebrazos por delante del manto y la barba
  if (p.frenteI) arm(-1); if (p.frenteD) arm(1); // manos a la cabeza o a la cara
  ctx.save(); ctx.translate(0, B); p.encima?.(ctx, r); ctx.restore();
  ctx.restore(); ctx.restore();
}
// Manto: la punta derecha se puede jalar (p.tiron = [x, y], en coordenadas del personaje).
function capaAtras(ctx, T, p, t, r, v, B, k) {
  const o = Math.sin(t * 2.2) * 7 + (p.viento ?? 0) * 34, b = lerp(-96, -12, k), pd = p.tiron ?? [172 + o * 1.2, b + 8], pi = p.tironI ?? [-172 + o, b + 4];
  const f = suave([[-60, -500 + B + r], [60, -500 + B + r], [128, -452 + B + r], [lerp(150, pd[0], .3), lerp(-452 + B, pd[1], .5)], [pd[0], pd[1], 1], [lerp(pd[0], 40, .4), lerp(pd[1], b + 26, .75)], [o * .6, b + 22], [lerp(pi[0], -40, .4), lerp(pi[1], b + 26, .75)], [pi[0], pi[1], 1], [lerp(-150, pi[0], .3), lerp(-452 + B, pi[1], .5)], [-128, -452 + B + r]]);
  pinta(ctx, f, { fill: T.manto[1], sombra: T.manto[2], dx: -10, dy: -8, dentro: () => { for (const [a, q] of [[-104, pi[0] * .82], [106, pd[0] * .84]]) { const z = new Path2D(); z.moveTo(a, -400 + B); z.quadraticCurveTo(a * 1.1, lerp(-400 + B, b, .5), q, (a < 0 ? pi[1] : pd[1]) - 12); trazo(ctx, z, T.manto[2], 6); } } });
}
function mantoFrente(ctx, T, r, v) {
  for (const l of [-1, 1]) pinta(ctx, suave([[l * 26, -520 + r], [l * 78, -512 + r], [l * 126, -476 + r], [l * 146, -414 + r], [l * 150 + v * .4, -348 + r, 1], [l * 104 + v * .4, -330 + r], [l * 62, -372 + r], [l * 4, -440 + r, 1]]), { fill: T.manto[0], sombra: T.manto[1], dx: -7, dy: -8, dentro: () => { const q = new Path2D(); q.moveTo(l * 40, -494 + r); q.quadraticCurveTo(l * 92, -456 + r, l * 118, -362 + r); q.moveTo(l * 26, -470 + r); q.quadraticCurveTo(l * 66, -430 + r, l * 90, -360 + r); trazo(ctx, q, T.manto[2], 5); } });
  pinta(ctx, elipse(0, -446 + r, 17, 16), { fill: '#C99A5C', sombra: '#A2743A', dx: -3, dy: -4, luz: '#EFCB92', lx: 3, ly: 4, lw: 5 }); // broche de madera
}
