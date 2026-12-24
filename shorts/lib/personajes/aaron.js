// Aarón, el hermano mayor: barba gris redonda, túnica verde, sonrisa amable. Origen: suelo, entre los pies.
import { LINEA, lerp, suave, elipse, pinta, trazo, racimo } from '../dibujo.js';
import { cara } from '../cara.js';
import { hombre } from './hombre.js';
import { barba, bigote } from './moises.js';

export const PIEL = '#C68652', SOMBRA = '#AC6D3C', GRIS = '#C9C4BD', GRIS_S = '#A39D96', GRIS_L = '#EFECE6', VERDE = '#5FA05A', VERDE_S = '#457F45';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 44, ojoY: 4, ojoRx: 22, ojoRy: 25, irisR: 17, iris: '#4A2B18', irisLuz: '#94603A',
  mejilla: '#E06F4A', mejX: 18, mejY: 38, mejR: 21, cejaY: -38, cejaLargo: 42, cejaArco: 13, cejaGrosor: 12, cejaColor: '#ECE8E1',
  nariz: 'grande', narizY: 27, bocaY: 69, bocaAncho: 31, pestanas: 0, desp: 16,
  dibujaNariz(ctx, x, y) { pinta(ctx, suave([[x - 9, y - 16], [x + 9, y - 16], [x + 25, y + 4], [x + 22, y + 18], [x, y + 23], [x - 22, y + 18], [x - 25, y + 4]]), { fill: '#D3935E', sombra: SOMBRA, dx: -4, dy: -5, lw: 5 }); },
};
export function cabezaAaron(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 7, j = (i, a = 1.8) => Math.sin(t * 2.7 + i * 1.7) * a;
  if (p.capa !== 'frente') { racimo(ctx, [[-100, -46, 24], [-112, -14, 25], [-114, 22, 25], [-106, 56, 24], [100, -46, 24], [112, -14, 25], [114, 22, 25], [106, 56, 24]].map(([x, y, r], i) => [x - g + j(i), y + j(i + 3), r]), { fill: GRIS }); if (p.capa === 'atras') return; }
  pinta(ctx, suave([[-34, 60], [34, 60], [38, 132], [0, 150], [-38, 132]]), { fill: SOMBRA, lw: 0 });
  for (const l of [-1, 1]) { pinta(ctx, elipse(l * 105 - g, 16, 19, 24), { fill: PIEL, lw: 5.5 }); const o = new Path2D(); o.arc(l * 106 - g, 17, 9, l > 0 ? -1.4 : 1.7, l > 0 ? 1.4 : 4.6); trazo(ctx, o, SOMBRA, 4); }
  pinta(ctx, suave([[0, -116], [66, -98], [103, -32], [102, 34], [78, 86], [30, 112], [-30, 112], [-78, 86], [-102, 34], [-103, -32], [-66, -98]]), { fill: PIEL, sombra: SOMBRA, dx: -9, dy: -10, dentro: () => { ctx.fillStyle = 'rgba(255,236,205,.5)'; ctx.fill(elipse(-34 + g, -84, 24, 11, -.4)); } });
  for (const l of [-1, 1]) racimo(ctx, [[l * 92, -52, 17], [l * 99, -28, 16]].map(([x, y, r], i) => [x + j(i + 5, 1), y, r]), { fill: GRIS, lw: 0 });
  // tres pelitos que se niegan a caerse
  for (const [x, a] of [[-12, -16], [3, 3], [18, 20]]) { const q = new Path2D(); q.moveTo(x + g * .4, -114); q.quadraticCurveTo(x + a * .4 + g * .4, -134, x + a + j(x, 4), -147); trazo(ctx, q, LINEA, 11); trazo(ctx, q, GRIS, 5.5); }
  cara(ctx, { ...C, previo: (c) => barba(c, p, 1, GRIS, GRIS_L, GRIS_S, { largo: 104, ancho: 1.04, redonda: true }), sobreBoca: (c) => bigote(c, 1, GRIS_L, GRIS) }, p);
}
const TRAJE = {
  piel: PIEL, pielS: SOMBRA, color: VERDE, sombra: VERDE_S, bajo: -74, vuelo: 140, gordura: 12, correa: '#7A4B28', suela: '#7A4B28',
  manga: { w0: 66, w1: 82, largo: .62, color: VERDE, sombra: VERDE_S, ribete: '#F2D58C' },
  dentro(ctx, { v, hem, ancho, B }) { ctx.strokeStyle = '#F2D58C'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(-ancho - 20 + v, hem - 20); ctx.quadraticCurveTo(v, hem - 6, ancho + 20 + v, hem - 20); ctx.stroke(); for (const [a, c] of [[-46, -84], [-14, -26], [24, 36], [58, 92]]) { const q = new Path2D(); q.moveTo(a, -282 + B); q.quadraticCurveTo(a * 1.1, lerp(-282 + B, hem, .5), c + v, hem - 38); trazo(ctx, q, '#3E7340', 5); } },
  cinto(ctx, v) {
    pinta(ctx, suave([[-101, -336, 1], [0, -322], [101, -336, 1], [103, -298, 1], [0, -284], [-103, -298, 1]]), { fill: '#F4E4BC', sombra: '#D9C08B', dx: -3, dy: -8, lw: 5.5, dentro: () => { const q = new Path2D(); q.moveTo(-110, -316); q.quadraticCurveTo(0, -302, 110, -316); trazo(ctx, q, '#D98A4A', 6); } });
    pinta(ctx, suave([[30, -304], [58, -306], [66 + v * .6, -232, 1], [30 + v * .6, -228, 1]]), { fill: '#F4E4BC', sombra: '#D9C08B', dx: -5, dy: -4, lw: 5 }); pinta(ctx, elipse(44, -310, 17, 18), { fill: '#F4E4BC', lw: 5 });
  },
};
export function aaron(ctx, p = {}) { hombre(ctx, p, TRAJE, cabezaAaron); }
