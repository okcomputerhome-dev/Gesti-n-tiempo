// Objetos y naturaleza reutilizables: canasta, juncos, agua, palmeras.
import { LINEA, TAU, suave, elipse, pinta, trazo, azar, lerp } from './dibujo.js';

export const PAL = { arena: '#F3D59B', arenaS: '#E2B974', ocre: '#D99A3E', junco: '#6FA557', juncoS: '#4E8442', juncoC: '#96C46F', nilo: '#3E9FC4', niloC: '#7CCBE0', niloS: '#2B7FA8', cielo: '#BFE6EE', cieloB: '#FCEFD0' };
const PAJA = '#D9A252', PAJA_S = '#B97F37', PAJA_L = '#F0C57C';

// Canasta tejida. `dentro(ctx)` dibuja lo que va entre el borde de atrás y el de adelante.
export function canasta(ctx, { x = 0, y = 0, esc = 1, rot = 0, dentro, manta = true } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(esc, esc);
  pinta(ctx, elipse(0, -96, 176, 42), { fill: '#7A4E24', lw: 6.5 });
  if (manta) pinta(ctx, suave([[-150, -96], [-96, -122], [0, -130], [96, -122], [150, -96], [90, -70], [-90, -70]]), { fill: '#FFF6E2', lw: 5 });
  dentro?.(ctx);
  const cuerpo = suave([[-176, -98, 1], [-120, -68], [0, -54], [120, -68], [176, -98, 1], [166, -44], [120, 6], [0, 20], [-120, 6], [-166, -44]]);
  pinta(ctx, cuerpo, {
    fill: PAJA, sombra: PAJA_S, dx: -10, dy: -16, lw: 6.5, dentro: () => {
      for (let f = 0; f < 5; f++) for (let c = -8; c <= 8; c++) {
        const X = c * 27 + (f % 2) * 13.5, Y = -66 + f * 20 + 22 * (1 - (X / 176) ** 2) - 6, q = new Path2D();
        q.moveTo(X - 11, Y + 3); q.quadraticCurveTo(X, Y - 7, X + 11, Y + 3); trazo(ctx, q, '#9A652A', 4.5);
        const l = new Path2D(); l.moveTo(X - 7, Y + 7); l.quadraticCurveTo(X, Y, X + 7, Y + 7); trazo(ctx, l, PAJA_L, 3);
      }
    },
  });
  const b = new Path2D(); b.moveTo(-176, -98); b.bezierCurveTo(-120, -58, 120, -58, 176, -98);
  trazo(ctx, b, LINEA, 27); trazo(ctx, b, '#E4B266', 16);
  for (let i = 1; i < 18; i++) { const t = i / 18, u = 1 - t, X = u ** 3 * -176 + 3 * u * u * t * -120 + 3 * u * t * t * 120 + t ** 3 * 176, Y = u ** 3 * -98 + 3 * u * u * t * -58 + 3 * u * t * t * -58 + t ** 3 * -98, q = new Path2D(); q.moveTo(X - 5, Y + 7); q.lineTo(X + 5, Y - 7); trazo(ctx, q, '#9A652A', 4); }
  if (manta) pinta(ctx, suave([[52, -84], [92, -88], [124, -76], [122, -36], [104, -16, 1], [86, -34], [66, -22, 1], [56, -48]]), { fill: '#FFF6E2', sombra: '#E3D6C3', dx: -6, dy: -5, lw: 5 });
  ctx.restore();
}
// Junco / papiro que se mece. x,y = raíz.
export function junco(ctx, x, y, alto, { t = 0, s = 0, tipo = 'papiro', color = PAL.junco, oscuro = PAL.juncoS, lw = 4.5, viento = 1 } = {}) {
  const v = (Math.sin(t * 1.3 + s) * .055 + Math.sin(t * 2.3 + s * 2) * .02) * viento * alto + (azar(s) - .5) * alto * .16;
  const px = x + v, py = y - alto, q = new Path2D(); q.moveTo(x, y); q.quadraticCurveTo(x + v * .15, y - alto * .55, px, py);
  const g = 9 + alto * .009; trazo(ctx, q, LINEA, g + lw * 2); trazo(ctx, q, color, g);
  if (tipo === 'papiro') {
    const n = 9, R = 46 + alto * .07;
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * .27 + v * .004 + Math.sin(t * 2 + s + i) * .03, h = new Path2D(); h.moveTo(px, py); h.quadraticCurveTo(px + Math.cos(a) * R * .6, py + Math.sin(a) * R * .7, px + Math.cos(a) * R * 1.05, py + Math.sin(a) * R * .85); trazo(ctx, h, LINEA, 12); trazo(ctx, h, i % 2 ? PAL.juncoC : color, 6); }
    pinta(ctx, suave([[px - 12, py - 10], [px + 12, py - 10], [px + 7, py + 20], [px - 7, py + 20]]), { fill: oscuro, lw: lw });
  } else if (tipo === 'totora') {
    const a = Math.atan2(alto * .45, -v * .85) - Math.PI / 2; ctx.save(); ctx.translate(px, py); ctx.rotate(-a * 0 + v * .003);
    pinta(ctx, suave([[-14, -4], [-15, -70], [0, -88], [15, -70], [14, -4], [0, 6]]), { fill: '#9A6233', sombra: '#7B4A22', dx: -5, dy: -5, lw }); ctx.restore();
  } else {
    pinta(ctx, suave([[x - 13, y, 1], [x + v * .2 - 14, y - alto * .5], [px, py, 1], [x + v * .2 + 14, y - alto * .5], [x + 13, y, 1]]), { fill: color, sombra: oscuro, dx: -6, dy: 0, lw });
  }
}
