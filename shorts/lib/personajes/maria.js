// María, la hermana (10 años): túnica naranja, pelo rizado oscuro, cinta roja. Origen: suelo, entre los pies.
import { LINEA, suave, elipse, pinta, trazo, racimo } from '../dibujo.js';
import { cara } from '../cara.js';
import { brazo, pie, pierna } from '../cuerpo.js';

export const PIEL = '#CF8F5C', SOMBRA = '#B87645', PELO = '#3D221A', TUNICA = '#F28C38', TUNICA_S = '#D66E22', CINTA = '#D8352F', CINTA_S = '#A92322';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 45, ojoY: 8, ojoRx: 24, ojoRy: 29, irisR: 19, iris: '#4F2E1A', irisLuz: '#9C6236',
  mejilla: '#E9714C', mejX: 16, mejY: 46, mejR: 18, cejaY: -35, cejaLargo: 36, cejaArco: 12, cejaGrosor: 8.5, cejaColor: PELO,
  nariz: 'boton', narizY: 34, narizR: 8.5, lineaNariz: '#9C5B32', bocaY: 63, bocaAncho: 29, pestanas: 1, desp: 18,
};
export function cabezaMaria(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 9, vi = (p.viento ?? 0) * 20, j = (i, a = 3) => Math.sin(t * 2.7 + i * 1.3) * a + vi * (i % 3) * .4;
  const atras = [[-92, -56, 36], [-62, -96, 38], [-16, -116, 40], [34, -112, 40], [76, -84, 38], [106, -40, 37], [120, 8, 36], [118, 56, 35], [98, 96, 31], [-112, -8, 36], [-122, 40, 36], [-110, 84, 33], [-82, 108, 25], [70, 114, 23]];
  racimo(ctx, atras.map(([x, y, r], i) => [x - g + j(i), y + j(i + 4, 2.4), r]), { fill: PELO });
  ctx.fillStyle = PELO; ctx.fill(elipse(-g, 0, 104, 104));
  for (const [i, x, y, a] of [[0, -100, -46, .2], [1, -118, 22, -.5], [2, -112, 82, -1], [3, 110, -34, 2.6], [4, 124, 26, 3.1], [5, 108, 82, 3.6], [6, 88, -78, 2], [7, -66, -100, .7]]) {
    const q = new Path2D(); q.arc(x - g + j(i), y + j(i + 4), 16, a + 1.6, a + 5.2); trazo(ctx, q, '#6C4030', 5);
  }
  pinta(ctx, suave([[0, -102], [60, -84], [93, -30], [92, 32], [64, 84], [20, 106], [-20, 106], [-64, 84], [-92, 32], [-93, -30], [-60, -84]]), { fill: PIEL, sombra: SOMBRA, dx: -8, dy: -9 });
  const f = [[-78, -48, 22], [-52, -72, 25], [-16, -80, 24], [20, -80, 25], [54, -70, 25], [80, -44, 21], [-93, -24, 14], [94, -20, 14]];
  racimo(ctx, f.map(([x, y, r], i) => [x + g * .4 + j(i, 1.4), y + j(i + 2, 1.2), r]), { fill: PELO, lw: 0 });
  for (const [x, y, a] of [[-52, -70, .4], [-12, -76, .8], [26, -76, 1.2], [60, -64, 1.6]]) { const q = new Path2D(); q.arc(x + g * .4, y, 12, a + 1.4, a + 4.4); trazo(ctx, q, '#6C4030', 4.5); }
  cara(ctx, C, p);
  // pecas
  for (const l of [-1, 1]) for (const [x, y] of [[40, 40], [52, 36], [47, 48]]) { ctx.fillStyle = 'rgba(150,80,40,.55)'; ctx.fill(elipse(l * x + g * 2, y, 2.8)); }
  // cinta roja y moño
  pinta(ctx, suave([[-104, -62], [-60, -112], [0, -130], [60, -114], [106, -66], [96, -46], [54, -90], [0, -104], [-54, -88], [-94, -42]]), { fill: CINTA, sombra: CINTA_S, dx: -3, dy: -7, lw: 5.5 });
  ctx.save(); ctx.translate(66, -112); ctx.rotate(.45 + j(1, .05));
  const cola = (a, l) => pinta(ctx, suave([[-7, 0], [7, 0], [l * 24 + 10 + a, 52, 1], [l * 24 - 2 + a, 44, 1], [l * 24 - 14 + a, 56, 1]]), { fill: CINTA_S, lw: 5 });
  cola(j(3, 5), -1); cola(j(5, 5), 1);
  for (const l of [-1, 1]) pinta(ctx, suave([[0, -6], [l * 28, -30], [l * 54, -20 + j(l + 3, 2)], [l * 54, 16 + j(l + 3, 2)], [l * 28, 20], [0, 8]]), { fill: CINTA, sombra: CINTA_S, dx: -4, dy: -7, lw: 5.5 });
  pinta(ctx, elipse(0, 0, 13, 15), { fill: CINTA, lw: 5 }); ctx.restore();
}
export function maria(ctx, p = {}) {
  const t = p.t ?? 0, r = Math.sin(t * 2.3) * 2.2, v = Math.sin(t * 2.1) * 5 + (p.viento ?? 0) * 18;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  const pi = p.pieI ?? [-34, -10], pd = p.pieD ?? [34, -10];
  if (!p.sinPies) for (const [l, q, g] of [[-1, pi, p.giroPieI ?? 0], [1, pd, p.giroPieD ?? 0]]) { pierna(ctx, [l * 30, -140], [q[0], q[1] - 18], { piel: PIEL, grosor: 27, rodilla: (p.rodilla ?? 0) }); pie(ctx, q[0], q[1], p.andar ? p.andar : l, { piel: PIEL, correa: '#8B5229', esc: .82, giro: g }); }
  ctx.save(); ctx.translate(0, -140); ctx.rotate(p.torso ?? 0); ctx.translate(0, 140);
  const torso = suave([[-34, -342 + r], [34, -342 + r], [74, -318 + r], [68, -262], [64, -222], [86, -160], [106 + v, -104, 1], [50 + v, -94], [v, -99], [-50 + v, -94], [-106 + v, -104, 1], [-86, -160], [-64, -222], [-68, -262], [-74, -318 + r]]);
  const arm = (l) => brazo(ctx, { union: { forma: torso, dx: -8, dy: -6, r: 5 }, hombro: [l * 54, -296 + r], mano: (l < 0 ? p.manoI : p.manoD) ?? [l * 104, -168], L1: 80, L2: 76, doblez: (l < 0 ? p.codoI : p.codoD) ?? 0, cuerpo: l, grosor: 26, piel: PIEL, lado: l * (p.pulgar ?? 1), escMano: .86, pose: (l < 0 ? p.poseI : p.poseD) ?? 'suave', angMano: (l < 0 ? p.angI : p.angD) ?? 0, manga: { w0: 46, w1: 56, largo: .4, color: TUNICA, sombra: TUNICA_S, ribete: '#FFD07A' } });
  if (p.detrasI) arm(-1); if (p.detrasD) arm(1);
  pinta(ctx, torso, {
    fill: TUNICA, sombra: TUNICA_S, dx: -12, dy: -7, dentro: () => {
      const z = new Path2D(); for (let i = -7; i <= 7; i++) { const x = i * 17 + v, y = (i % 2 ? -126 : -114); i === -7 ? z.moveTo(x, y) : z.lineTo(x, y); } trazo(ctx, z, '#FFD07A', 7);
      for (const [a, c] of [[-28, -44], [30, 46]]) { const q = new Path2D(); q.moveTo(a, -208); q.quadraticCurveTo(a, -170, c + v, -140); trazo(ctx, q, '#C65F18', 4.5); }
    },
  });
  pinta(ctx, suave([[-67, -236, 1], [0, -228], [67, -236, 1], [67, -216, 1], [0, -207], [-67, -216, 1]]), { fill: '#FFD07A', lw: 5 });
  pinta(ctx, suave([[18, -222], [30, -222], [36 + v, -176], [22 + v, -174]]), { fill: '#FFD07A', lw: 4.5 });
  pinta(ctx, suave([[-30, -348 + r], [30, -348 + r], [20, -324 + r], [0, -312 + r], [-20, -324 + r]]), { fill: PIEL, sombra: SOMBRA, dx: 0, dy: 14, lw: 5 });
  ctx.save(); ctx.translate(p.cabX ?? 0, -432 + r * 1.4 + (p.cabY ?? 0)); ctx.translate(0, 84); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -84); cabezaMaria(ctx, p); ctx.restore();
  p.entre?.(ctx, r);
  if (!p.detrasI) arm(-1); if (!p.detrasD) arm(1);
  ctx.restore(); ctx.restore();
}
