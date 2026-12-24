// Fondos vivos: cielo, sol, nubes, dunas, pirámides, río, palmeras y efectos.
import { LINEA, TAU, W, H, suave, elipse, pinta, trazo, azar, lerp, clamp, suaviza } from './dibujo.js';
import { PAL } from './utileria.js';

// Cámara: acerca (z) y encuadra el punto (x,y) en el centro. f = profundidad (0 lejos, 1 plano principal).
export function capa(ctx, cam, f, fn) {
  const z = 1 + (cam.z - 1) * lerp(.35, 1, f);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate((cam.r ?? 0) * f); ctx.scale(z, z); ctx.translate(-W / 2 - (cam.x - W / 2) * f, -H / 2 - (cam.y - H / 2) * f); fn(ctx); ctx.restore();
}
export function cielo(ctx, [a, b, c], y = 900) {
  const g = ctx.createLinearGradient(0, -200, 0, y); g.addColorStop(0, a); g.addColorStop(.55, b); g.addColorStop(1, c); ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, H + 1800);
}
export function sol(ctx, x, y, r, t, { color = '#FFE08A', halo = 'rgba(255,224,138,.35)' } = {}) {
  ctx.fillStyle = halo; ctx.fill(elipse(x, y, r * (1.5 + Math.sin(t * 1.1) * .06))); ctx.fill(elipse(x, y, r * (1.24 + Math.sin(t * 1.5 + 1) * .04)));
  ctx.fillStyle = color; ctx.fill(elipse(x, y, r));
}
export function nube(ctx, x, y, e, color = '#fff', a = .9) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(e, e); ctx.fillStyle = color;
  for (const [u, v, r] of [[-70, 0, 38], [-28, -22, 52], [30, -14, 46], [74, 4, 34], [0, 10, 44]]) ctx.fill(elipse(u, v, r, r * .82)); ctx.restore();
}
export function nubes(ctx, t, color, a, y = 560) { for (let i = 0; i < 5; i++) nube(ctx, ((azar(i + 3) * 1500 + t * (9 + i * 3)) % 1600) - 260, y + azar(i + 40) * 210 - 60, .8 + azar(i) * .8, color, a); }
export function dunas(ctx, y, [a, b]) {
  ctx.fillStyle = a; ctx.fill(suave([[-600, y + 20, 1], [-200, y - 40], [180, y - 95], [560, y - 25], [900, y - 85], [1300, y - 20], [1700, y - 60, 1], [1700, y + 700, 1], [-600, y + 700, 1]]));
  ctx.fillStyle = b; ctx.fill(suave([[-600, y + 30, 1], [-100, y - 5], [300, y - 28], [760, y + 6], [1160, y - 32], [1700, y + 12, 1], [1700, y + 700, 1], [-600, y + 700, 1]]));
}
export function piramide(ctx, x, y, e, [luz, som]) {
  ctx.fillStyle = luz; ctx.beginPath(); ctx.moveTo(x - 170 * e, y); ctx.lineTo(x, y - 210 * e); ctx.lineTo(x + 60 * e, y); ctx.fill();
  ctx.fillStyle = som; ctx.beginPath(); ctx.moveTo(x + 58 * e, y); ctx.lineTo(x, y - 210 * e); ctx.lineTo(x + 180 * e, y); ctx.fill();
}
export function palmera(ctx, x, y, e, t, s = 0, lw = 5) {
  ctx.save(); ctx.translate(x, y); ctx.scale(e, e); const v = Math.sin(t * .9 + s) * 14, cx = 30 + v, cy = -380;
  const tr = suave([[-24, 0, 1], [-10, -190], [cx - 14, cy, 1], [cx + 14, cy, 1], [26, -190], [28, 0, 1]]); pinta(ctx, tr, { fill: '#B07A45', sombra: '#8F5E30', dx: -9, dy: 0, lw });
  for (let i = 1; i < 9; i++) { const q = new Path2D(), k = i / 9, X = lerp(2, cx, k * k); q.moveTo(X - 17 + k * 4, -k * 380); q.quadraticCurveTo(X, -k * 380 + 12, X + 17 - k * 4, -k * 380); trazo(ctx, q, '#8F5E30', 5); }
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI + i * Math.PI / 7, L = 210 + (i % 2) * 24, m = Math.sin(t * 1.4 + s + i) * 12, ex = cx + Math.cos(a) * L + v, ey = cy + Math.sin(a) * L * .55 + 90 + m, mx = cx + Math.cos(a) * L * .55, my = cy + Math.sin(a) * L * .8 - 34 + m * .4;
    const q = new Path2D(); q.moveTo(cx, cy); q.quadraticCurveTo(mx, my - 24, ex, ey); q.quadraticCurveTo(mx - Math.cos(a) * 8, my + 40, cx, cy + 12); q.closePath(); pinta(ctx, q, { fill: i % 2 ? PAL.junco : PAL.juncoS, lw });
  }
  for (const d of [-14, 14]) pinta(ctx, elipse(cx + d, cy + 18, 15), { fill: '#8A5327', lw }); ctx.restore();
}
export const AGUA = { dia: ['#6CC3DB', '#3E9FC4', '#2A7BA6', '#9ADDEB', '#2B7FA8'], tarde: ['#F2A66E', '#B9788F', '#4A6390', '#FFD7A0', '#7A5C88'] };
// Río animado. Devuelve el degradado para tapar con la misma agua la parte sumergida de los objetos.
export function rio(ctx, y0, y1, t, c = AGUA.dia, vel = 1, ox = 0) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c[0]); g.addColorStop(.35, c[1]); g.addColorStop(1, c[2]);
  ctx.fillStyle = g; const b = [[ox - 600, y0, 1]]; for (let x = ox - 600; x <= ox + 1700; x += 100) b.push([x, y0 + Math.sin(x * .02 + t * 1.6) * 2.5]); ctx.fill(suave([...b, [ox + 1700, y0, 1], [ox + 1700, y1 + 500, 1], [ox - 600, y1 + 500, 1]]));
  for (let i = 0; i < 74; i++) {
    const d = azar(i + 11), y = y0 + 12 + (y1 - y0) * d ** 1.5, e = .28 + 1.25 * d ** 1.2, l = (46 + azar(i + 5) * 74) * e, x = ((((azar(i + 77) * 2100 + t * 34 * e * vel * (i % 5 === 0 ? 1.6 : 1) - ox) % 2100) + 2100) % 2100) - 500 + ox, m = Math.sin(t * 2 + i) * 5 * e;
    const q = new Path2D(); q.moveTo(x, y); q.bezierCurveTo(x + l * .25, y - 11 * e + m, x + l * .4, y - 11 * e + m, x + l * .5, y); q.bezierCurveTo(x + l * .62, y + 8 * e - m, x + l * .8, y + 8 * e - m, x + l, y - 2 * e);
    ctx.globalAlpha = .55 + .35 * Math.sin(t * 1.7 + i * 2.1); trazo(ctx, q, i % 3 ? c[3] : c[4], 3 + 4.5 * e); ctx.globalAlpha = 1;
  }
  return g;
}
// Tapa la parte sumergida y dibuja espuma y ondas alrededor.
export function sumerge(ctx, g, x, y, w, h, t, espuma = '#D8F4FA') {
  const p = [[x - w, y + 6]]; for (let i = -4; i <= 4; i++) p.push([x + w * i / 4.6, y + Math.sin(t * 3 + i * 1.3) * 5 + 10 * Math.cos(i / 4 * 1.4)]); p.push([x + w, y + 6]);
  ctx.fillStyle = g; ctx.fill(suave([...p, [x + w * .8, y + h * .7], [x, y + h], [x - w * .8, y + h * .7]]));
  trazo(ctx, suave(p, false), espuma, 8);
  for (let i = 0; i < 3; i++) { const k = (t * .45 + i / 3) % 1; ctx.globalAlpha = (1 - k) * .6; const q = new Path2D(); q.ellipse(x, y + 16, w * (1 + k * .55), 24 + 46 * k, 0, .12, Math.PI - .12); trazo(ctx, q, espuma, 7 * (1 - k) + 2); } ctx.globalAlpha = 1;
}
export function orilla(ctx, pts, t, { fill = PAL.arena, borde = '#E9C27E', espuma = '#D8F4FA' } = {}) {
  const p = pts.map(([x, y, c], i) => c ? [x, y, c] : [x, y + Math.sin(t * 1.5 + i * 1.2) * 4]); ctx.save(); ctx.translate(0, -12 + Math.sin(t * 1.3) * 4); ctx.fillStyle = espuma; ctx.globalAlpha = .7; ctx.fill(suave(p)); ctx.restore();
  ctx.fillStyle = borde; ctx.fill(suave(pts)); ctx.save(); ctx.translate(0, 16); ctx.fillStyle = fill; ctx.fill(suave(pts)); ctx.restore();
}
export function corazon(ctx, x, y, r, color = '#F2607A', rot = 0, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(r / 20, r / 20); const q = new Path2D(); q.moveTo(0, 18); q.bezierCurveTo(-30, -4, -20, -24, -7, -20); q.bezierCurveTo(-2, -18, 0, -13, 0, -10); q.bezierCurveTo(0, -13, 2, -18, 7, -20); q.bezierCurveTo(20, -24, 30, -4, 0, 18); q.closePath(); pinta(ctx, q, { fill: color, sombra: '#CF3F60', dx: -3, dy: -3, lw: 3.5 }); ctx.restore();
}
export function polvo(ctx, x, y, k, n = 6, dir = 0, esc = 1) { // k: 0..1
  if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = -Math.PI * (.12 + .76 * i / (n - 1)) + dir, d = (40 + 90 * azar(i)) * suaviza(k) * esc; ctx.globalAlpha = (1 - k) * .8; ctx.fillStyle = '#E8CD98'; ctx.fill(elipse(x + Math.cos(a) * d, y + Math.sin(a) * d * .5, (12 + 22 * k) * esc)); } ctx.globalAlpha = 1;
}
export function destello(ctx, x, y, r, a = 1, color = '#FFF4C2') { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = color; ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4, R = i % 2 ? r * .22 : r; ctx.lineTo(Math.cos(q) * R, Math.sin(q) * R); } ctx.fill(); ctx.restore(); }
export function pez(ctx, x, y, rot, e = 1, color = '#F59A4A') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(e, e); pinta(ctx, suave([[-34, 0], [-62, -22], [-56, 0], [-62, 22]]), { fill: '#E0752B', lw: 4.5 });
  pinta(ctx, suave([[-40, 0], [0, -24], [38, -8], [44, 4], [30, 16], [0, 22]]), { fill: color, sombra: '#E0752B', dx: -3, dy: -8, lw: 4.5 }); ctx.fillStyle = '#fff'; ctx.fill(elipse(24, -4, 8)); ctx.fillStyle = '#2a1a14'; ctx.fill(elipse(26, -4, 4.5)); ctx.restore();
}

// Salpicadura: k de 0 a 1. Corona de gotas que suben y caen, y dos ondas en el agua.
export function salpica(ctx, x, y, k, e = 1) {
  if (k <= 0 || k >= 1) return; ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  for (const d of [0, .22]) { const q = clamp((k - d) / (1 - d)); if (q > 0) { ctx.globalAlpha = (1 - q) * .9; ctx.strokeStyle = '#E4F8FC'; ctx.lineWidth = 7 * (1 - q) + 2; ctx.stroke(elipse(0, 0, 30 + 120 * q, 9 + 30 * q)); } }
  for (let i = 0; i < 6; i++) {
    const l = i - 2.5, vx = l * 34, vy = -230 + Math.abs(l) * 34 + (i % 2) * 26, X = l * 12 + vx * k * 1.5, Y = vy * k + 300 * k * k; if (Y > 0) continue;
    const vel = Math.atan2(vy + 600 * k, vx * 1.5), r = 13 - (i % 3) * 2.5; ctx.save(); ctx.globalAlpha = Math.min(1, (1 - k) * 3); ctx.translate(X, Y); ctx.rotate(vel);
    pinta(ctx, suave([[r, 0], [r * .5, r * .8], [-r * .5, r * .6], [-r * 2.1, 0, 1], [-r * .5, -r * .6], [r * .5, -r * .8]]), { fill: '#DDF5FB', lw: 4 }); ctx.restore();
  }
  ctx.restore();
}
