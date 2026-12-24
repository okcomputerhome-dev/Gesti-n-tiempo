// Moisés adulto. etapa 'principe' (joven) o 'pastor'. barba y canas van de 0 a 1, así puede envejecer en escena.
// El rizo rebelde de la frente y los ojos son los mismos del bebé del episodio 1.
import { LINEA, lerp, clamp, suave, elipse, pinta, trazo, racimo } from '../dibujo.js';
import { cara } from '../cara.js';
import { hombre } from './hombre.js';

export const PIEL = '#D0905D', SOMBRA = '#B87744', PELO = [58, 32, 25], CANA = [128, 117, 110], BARBA = [176, 167, 158];
const mix = (a, b, k) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], clamp(k)))).join()})`;
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 45, ojoY: 4, ojoRx: 23, ojoRy: 27, irisR: 18, iris: '#5B3018', irisLuz: '#A8683A',
  mejilla: '#E5764F', mejX: 18, mejY: 40, mejR: 18, cejaY: -39, cejaLargo: 42, cejaArco: 9, cejaGrosor: 13,
  nariz: 'grande', narizY: 26, bocaY: 68, bocaAncho: 29, pestanas: 0, desp: 16,
  dibujaNariz(ctx, x, y) { pinta(ctx, suave([[x - 9, y - 22], [x + 9, y - 22], [x + 17, y + 2], [x + 20, y + 14], [x, y + 22], [x - 20, y + 14], [x - 17, y + 2]]), { fill: '#DB9D69', sombra: SOMBRA, dx: -4, dy: -5, lw: 5 }); },
};
// Barba con mechones: k = largo (0 a 1).
export function barba(ctx, p, k, color, claro, oscuro, { largo = 178, ancho = 1, redonda = false } = {}) {
  if (k <= .01) return; const t = p.t ?? 0, s = Math.sin(t * 1.9) * 5 * k + (p.viento ?? 0) * 26 * k, m = Math.max(0, (typeof p.expr === 'object' ? p.expr?.abre : 0) ?? 0) * 10, w = lerp(.97, 1, k) * ancho;
  const Y = (y) => lerp(Math.min(y, 100), y, k), b = 110 + (largo - 40) * k + m;
  const f = redonda ? suave([[-101, -14], [-86, 22], [-54, 47], [-20, 47], [0, 50], [20, 47], [54, 47], [86, 22], [101, -14], [112 * w, 42], [106 * w + s * .3, 98], [78 * w + s * .6, 142], [40 * w + s * .8, b + 2], [s, b + 14], [-40 * w + s * .8, b + 2], [-78 * w + s * .6, 142], [-106 * w + s * .3, 98], [-112 * w, 42]]) : suave([[-101, -14], [-86, 22], [-54, 47], [-20, 47], [0, 50], [20, 47], [54, 47], [86, 22], [101, -14], [108 * w, 42], [94 * w, lerp(86, 118, k)], [66 * w + s * .5, lerp(104, 172, k)], [36 * w + s * .8, lerp(b, b - 20, k)], [s, b + 14 * k, k > .5 ? 1 : 0], [-34 * w + s * .8, lerp(b, b - 24, k)], [-66 * w + s * .5, lerp(104, 168, k)], [-94 * w, lerp(86, 118, k)], [-108 * w, 42]]);
  pinta(ctx, f, { fill: color, sombra: oscuro, dx: -9, dy: -8, dentro: () => {
    for (const [x, c, g] of [[-78, claro, 6], [-46, claro, 7], [-18, oscuro, 5], [14, claro, 7], [44, oscuro, 5], [74, claro, 6]]) { const q = new Path2D(); q.moveTo(x, 84 + Math.abs(x) * -.3); q.bezierCurveTo(x * 1.06, Y(120), x * .7 + s * .4, Y(150), x * .5 + s, b - 14 - Math.abs(x) * .34); trazo(ctx, q, c, g); }
  } });
}
export function bigote(ctx, k, color, oscuro) { if (k < .12) return; const e = clamp(k * 1.4); for (const l of [-1, 1]) pinta(ctx, suave([[0, 43], [l * 22 * e, 40], [l * 47 * e, 51], [l * 58 * e, 68 * lerp(.85, 1, e), 1], [l * 34 * e, 62], [l * 12, 57], [0, 55]]), { fill: color, sombra: oscuro, dx: -3, dy: -5, lw: 4.5 }); }

export function cabezaMoises(ctx, p = {}) {
  const t = p.t ?? 0, pastor = (p.etapa ?? 'pastor') === 'pastor', kb = p.barba ?? (pastor ? 1 : 0), kc = p.canas ?? kb, g = (p.giro ?? 0) * 7, vi = (p.viento ?? 0) * 12, j = (i, a = 2) => Math.sin(t * 2.9 + i * 1.7) * a + vi * (i % 3) * .4;
  const pelo = mix(PELO, CANA, kc), rizo = mix([107, 64, 48], [196, 187, 178], kc), bar = mix(PELO, BARBA, kc), barL = mix([107, 64, 48], [226, 220, 211], kc), barS = mix([38, 20, 16], [134, 124, 117], kc);
  if (p.capa !== 'frente') {
    const largo = kc, at = [[-90, -52, 31], [-70, -88, 34], [-32, -110, 35], [14, -116, 35], [56, -100, 35], [86, -62, 32], [103, -20, 26], [-104, -14, 25], [-108, 26, 22 + 5 * largo], [107, 24, 22 + 5 * largo], [-106, 58, 24 * largo], [106, 58, 24 * largo], [-92, 86, 22 * largo], [92, 86, 22 * largo]].filter((q) => q[2] > 3);
    racimo(ctx, at.map(([x, y, r], i) => [x - g + j(i), y + j(i + 3), r]), { fill: pelo }); if (p.capa === 'atras') return;
  }
  pinta(ctx, suave([[-34, 60], [34, 60], [38, 132], [0, 150], [-38, 132]]), { fill: SOMBRA, lw: 0 });
  for (const l of [-1, 1]) { pinta(ctx, elipse(l * 105 - g, 16, 18, 23), { fill: PIEL, lw: 5.5 }); const o = new Path2D(); o.arc(l * 106 - g, 17, 9, l > 0 ? -1.4 : 1.7, l > 0 ? 1.4 : 4.6); trazo(ctx, o, SOMBRA, 4); }
  pinta(ctx, suave([[0, -106], [66, -88], [101, -28], [102, 34], [78, 86], [30, 112], [-30, 112], [-78, 86], [-102, 34], [-101, -28], [-66, -88]]), { fill: PIEL, sombra: SOMBRA, dx: -9, dy: -10 });
  const f = [[-64, -80, 26], [-30, -94, 28], [10, -96, 28], [46, -86, 27], [76, -64, 22], [-86, -52, 20]];
  racimo(ctx, f.map(([x, y, r], i) => [x + g * .5 + j(i + 7), y + j(i, 1.5), r]), { fill: pelo, lw: 0 });
  const r = new Path2D(), rx = 4 + g + j(2, 3), ry = -61 + j(5, 2);
  r.moveTo(rx - 14, ry - 24); r.bezierCurveTo(rx + 28, ry - 24, rx + 30, ry + 20, rx + 4, ry + 19); r.bezierCurveTo(rx - 15, ry + 17, rx - 12, ry - 7, rx + 5, ry - 3); trazo(ctx, r, pelo, 12);
  for (const [x, y, a] of [[-68, -88, 0], [-26, -110, 1], [24, -114, 2], [68, -88, 3], [-90, -48, 4], [90, -52, 5]]) { const q = new Path2D(); q.arc(x - g * .5 + j(a), y + j(a + 3), 13, 2.6 + a * .3, 5.9 + a * .3); trazo(ctx, q, rizo, 4.5); }
  cara(ctx, { ...C, cejaColor: mix(PELO, [104, 94, 88], kc), previo: (c) => barba(c, p, kb, bar, barL, barS), sobreBoca: (c) => bigote(c, kb, barL, bar) }, p);
}
const ORO = '#F7C042', ORO_S = '#D2922A';
const PRINCIPE = {
  piel: PIEL, pielS: SOMBRA, color: '#FFFBF1', sombra: '#DFD5C8', bajo: -176, vuelo: 118, correa: ORO, suela: '#B9802F', pulsera: [[.88, ORO]],
  manga: { w0: 60, w1: 66, largo: .42, color: '#FFFBF1', sombra: '#DFD5C8', ribete: ORO, sinPuno: true },
  dentro(ctx, { v, hem, ancho }) { ctx.strokeStyle = ORO; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-ancho - 20 + v, hem - 14); ctx.quadraticCurveTo(v, hem - 2, ancho + 20 + v, hem - 14); ctx.stroke(); for (const [a, c] of [[-50, -72], [-26, -36], [28, 40], [52, 76]]) { const q = new Path2D(); q.moveTo(a, -280); q.quadraticCurveTo(a * 1.1, -236, c + v, hem - 26); trazo(ctx, q, '#D3C6B4', 4.5); } },
  cinto(ctx, v) {
    pinta(ctx, suave([[-93, -340, 1], [0, -328], [93, -340, 1], [95, -302, 1], [0, -290], [-95, -302, 1]]), { fill: ORO, sombra: ORO_S, dx: -3, dy: -8, luz: '#FFE28A', lx: 0, ly: 6, lw: 5.5 });
    pinta(ctx, suave([[-20, -302, 1], [20, -302, 1], [27 + v * .6, -200, 1], [v * .7, -186, 1], [-27 + v * .6, -200, 1]]), { fill: ORO, sombra: ORO_S, dx: -5, dy: -5, lw: 5.5, dentro: () => { ctx.strokeStyle = '#2DB9B4'; ctx.lineWidth = 8; for (const y of [-268, -240]) { ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(50, y); ctx.stroke(); } } });
    pinta(ctx, elipse(0, -314, 21, 20), { fill: '#2DB9B4', luz: '#8CEBE3', lx: 4, ly: 5, lw: 5.5 });
  },
  collar(ctx, r) { pinta(ctx, suave([[-46, -520 + r], [46, -520 + r], [84, -496 + r], [68, -458 + r], [36, -436 + r], [0, -428 + r], [-36, -436 + r], [-68, -458 + r], [-84, -496 + r]]), { fill: ORO, sombra: ORO_S, dx: -5, dy: -6, dentro: () => { for (const [rx, ry, c] of [[62, 74, '#2DB9B4'], [42, 50, '#2F6FB0']]) { const q = new Path2D(); q.ellipse(0, -520 + r, rx, ry, 0, 0, Math.PI); trazo(ctx, q, c, 8); } } }); },
};
const PASTOR = {
  piel: PIEL, pielS: SOMBRA, color: '#9C6B42', sombra: '#7F5330', bajo: -78, vuelo: 132, correa: '#6E4526', suela: '#7A4B28', union: false, manto: ['#A33A32', '#852A28', '#661E20'],
  manga: { w0: 66, w1: 78, largo: .62, color: '#9C6B42', sombra: '#7F5330', ribete: '#C99A5C', sinPuno: true },
  dentro(ctx, { v, hem, ancho, B }) { ctx.strokeStyle = '#C99A5C'; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-ancho - 20 + v, hem - 18); ctx.quadraticCurveTo(v, hem - 4, ancho + 20 + v, hem - 18); ctx.stroke(); for (const [a, c] of [[-46, -84], [-14, -26], [24, 36], [58, 92]]) { const q = new Path2D(); q.moveTo(a, -282 + B); q.quadraticCurveTo(a * 1.1, lerp(-282 + B, hem, .5), c + v, hem - 34); trazo(ctx, q, '#74492A', 5); } },
  cinto(ctx, v) {
    const q = new Path2D(); q.moveTo(-90, -318); q.quadraticCurveTo(0, -300, 90, -318); trazo(ctx, q, LINEA, 27); trazo(ctx, q, '#E3C48C', 16);
    for (let i = -4; i <= 4; i++) { const z = new Path2D(), y = -309 - i * i * .55; z.moveTo(i * 19 - 5, y + 6); z.lineTo(i * 19 + 5, y - 6); trazo(ctx, z, '#B08A4E', 4); }
    for (const [x, l] of [[-34, 78], [-20, 60]]) { const c = new Path2D(); c.moveTo(-26, -304); c.quadraticCurveTo(x, -270, x + v * .8, -304 + l); trazo(ctx, c, LINEA, 18); trazo(ctx, c, '#E3C48C', 9); }
    pinta(ctx, elipse(-26, -306, 15, 16), { fill: '#E3C48C', lw: 5 });
  },
};
export function moises(ctx, p = {}) { hombre(ctx, p, (p.etapa ?? 'pastor') === 'pastor' ? PASTOR : PRINCIPE, cabezaMoises); }
