// Bebé Moisés: pelo oscuro rizado, envuelto en tela blanca. Origen: centro de la base del bulto.
import { LINEA, TAU, suave, elipse, pinta, trazo, racimo, texto } from '../dibujo.js';
import { cara } from '../cara.js';
import { brazo } from '../cuerpo.js';

export const PIEL = '#D89B68', SOMBRA = '#C4814F', PELO = '#3A2019', TELA = '#FFFAEE', TELA_S = '#E3D6C3';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 47, ojoY: 12, ojoRx: 25, ojoRy: 30, irisR: 20, iris: '#5B3018', irisLuz: '#A8683A',
  mejilla: '#EE7F62', mejX: 21, mejY: 52, mejR: 21, cejaY: -38, cejaLargo: 27, cejaArco: 10, cejaGrosor: 8, cejaColor: PELO,
  nariz: 'boton', narizY: 38, narizR: 8, lineaNariz: '#A9643A', bocaY: 66, bocaAncho: 25, encia: true, pestanas: 1, desp: 16,
};
export function cabezaBebe(ctx, p = {}) {
  const t = p.t ?? 0, j = (i, a = 2.4) => Math.sin(t * 3.1 + i * 1.7) * a, g = (p.giro ?? 0) * 7;
  ctx.save(); ctx.rotate(p.ladeo ?? 0);
  const atras = [[-88, -48, 30], [-68, -84, 33], [-30, -106, 34], [14, -112, 34], [54, -96, 34], [84, -60, 31], [98, -20, 22], [-100, -12, 21]];
  racimo(ctx, atras.map(([x, y, r], i) => [x - g + j(i), y + j(i + 3), r]), { fill: PELO });
  for (const l of [-1, 1]) { pinta(ctx, elipse(l * 107 - g, 18, 19, 23), { fill: PIEL, lw: 5.5 }); const o = new Path2D(); o.arc(l * 108 - g, 19, 9, l > 0 ? -1.4 : 1.7, l > 0 ? 1.4 : 4.6); trazo(ctx, o, SOMBRA, 4); }
  const cabeza = suave([[0, -104], [66, -84], [104, -26], [106, 34], [74, 84], [0, 102], [-74, 84], [-106, 34], [-104, -26], [-66, -84]]);
  pinta(ctx, cabeza, { fill: PIEL, sombra: SOMBRA, dx: -9, dy: -11 });
  const flequillo = [[-62, -78, 25], [-28, -90, 27], [10, -92, 27], [46, -82, 26], [74, -62, 21], [-84, -52, 19]];
  racimo(ctx, flequillo.map(([x, y, r], i) => [x + g * .5 + j(i + 7), y + j(i, 1.5), r]), { fill: PELO, lw: 0 });
  // rizo rebelde en la frente
  const r = new Path2D(), rx = 4 + g + j(2, 3), ry = -58 + j(5, 2);
  r.moveTo(rx - 14, ry - 24); r.bezierCurveTo(rx + 28, ry - 24, rx + 30, ry + 20, rx + 4, ry + 19); r.bezierCurveTo(rx - 15, ry + 17, rx - 12, ry - 7, rx + 5, ry - 3);
  trazo(ctx, r, PELO, 12);
  for (const [x, y, a] of [[-66, -86, 0], [-24, -106, 1], [24, -110, 2], [66, -84, 3], [-88, -46, 4], [88, -50, 5]]) {
    const q = new Path2D(); q.arc(x - g * .5 + j(a), y + j(a + 3), 13, 2.6 + a * .3, 5.9 + a * .3); trazo(ctx, q, '#6B4030', 4.5);
  }
  cara(ctx, C, p);
  ctx.restore();
}
// modo: 'bulto' (envuelto) o 'canasta' (solo de pecho hacia arriba, para asomarse)
export function bebe(ctx, p = {}) {
  const t = p.t ?? 0, res = Math.sin(t * 2.2) * 2.5;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  const w = 90 + res, cuerpo = suave([[-52, -192], [52, -192], [w, -138], [w + 5, -66], [62, -8], [0, 4], [-62, -8], [-w - 5, -66], [-w, -138]]);
  pinta(ctx, cuerpo, {
    fill: TELA, sombra: TELA_S, dx: -13, dy: -11, dentro: () => {
      const f = (pts, c = '#CDBCA4', g = 5) => trazo(ctx, suave(pts, false), c, g);
      ctx.fillStyle = '#F3E9D8'; ctx.fill(suave([[-110, -150], [-20, -112], [70, -38], [100, 30], [-120, 30]]));
      f([[-104, -152], [-20, -112], [64, -44], [92, 0]], LINEA, 5);
      f([[-86, -96], [-30, -68], [18, -22]]); f([[-70, -52], [-34, -34], [-10, -8]]); f([[34, -118], [62, -92], [84, -60]]); f([[4, -146], [44, -130], [84, -102]]);
    },
  });
  if (p.manos) for (const l of [-1, 1]) {
    const m = p.manos[l < 0 ? 0 : 1]; if (!m) continue;
    brazo(ctx, { hombro: [l * 66, -150], mano: m, L1: 42, L2: 40, cuerpo: l, grosor: 31, piel: PIEL, pose: p.poseMano ?? 'abierta', escMano: .8, lado: l, angMano: 0, manga: { w0: 46, w1: 44, largo: .5, color: TELA, sombra: TELA_S } });
  }
  // cuello de tela
  pinta(ctx, suave([[-78, -200], [-40, -174], [0, -166], [40, -174], [78, -200], [84, -176], [44, -148], [0, -140], [-44, -148], [-84, -176]]), { fill: TELA, sombra: TELA_S, dx: -4, dy: -7 });
  ctx.translate(0, -268 + res * .6 + (p.sube ?? 0));
  cabezaBebe(ctx, p);
  ctx.restore();
}
