// Utilidades de dibujo 2D compartidas por todos los personajes y escenarios.
import { Path2D as P2, GlobalFonts } from '@napi-rs/canvas';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
globalThis.Path2D ??= P2;

const aqui = path.dirname(fileURLToPath(import.meta.url));
GlobalFonts.registerFromPath(path.join(aqui, '../fuentes/Fredoka-Bold.ttf'), 'FredokaB');
GlobalFonts.registerFromPath(path.join(aqui, '../fuentes/Fredoka-SemiBold.ttf'), 'FredokaS');

export const W = 1080, H = 1920;
export const TAU = Math.PI * 2;
export const LINEA = '#4A2718';
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suaviza = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const rampa = (t, a, b) => suaviza((t - a) / (b - a));
export const rebote = (t) => { t = clamp(t); const c = 1.70158; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
// Ruido determinista: el mismo fotograma siempre sale igual.
export const azar = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Curva suave que pasa por los puntos. Un punto [x,y,1] es esquina viva.
export function suave(pts, cerrado = true, k = 1 / 6) {
  const p = new Path2D(), n = pts.length;
  const g = (i) => cerrado ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)];
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (cerrado ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
    const kb = b[2] ? 0 : k, kc = c[2] ? 0 : k;
    p.bezierCurveTo(b[0] + (c[0] - a[0]) * kb, b[1] + (c[1] - a[1]) * kb,
      c[0] - (d[0] - b[0]) * kc, c[1] - (d[1] - b[1]) * kc, c[0], c[1]);
  }
  if (cerrado) p.closePath();
  return p;
}
export const elipse = (x, y, rx, ry = rx, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, TAU); return p; };

// Rellena, sombrea por dentro (estilo celuloide) y perfila.
export function pinta(ctx, p, { fill, linea = LINEA, lw = 6, sombra, dx = -14, dy = -12, luz, lx = 10, ly = 12, dentro } = {}) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
  if (sombra || luz || dentro) {
    ctx.save(); ctx.clip(p);
    const borde = (color, x, y) => {
      ctx.save(); ctx.translate(x, y);
      const inv = new Path2D(); inv.rect(-4000, -4000, 8000, 8000); inv.addPath(p);
      ctx.fillStyle = color; ctx.fill(inv, 'evenodd'); ctx.restore();
    };
    if (sombra) borde(sombra, dx, dy);
    if (luz) borde(luz, lx, ly);
    if (dentro) dentro(ctx);
    ctx.restore();
  }
  if (lw) { ctx.strokeStyle = linea; ctx.lineWidth = lw; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(p); }
}
export function trazo(ctx, p, color = LINEA, lw = 5) {
  ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(p);
}
// Varias piezas con un solo contorno común (rizos, manos, racimos).
export function racimo(ctx, piezas, { fill, linea = LINEA, lw = 6 }) {
  for (const [c, extra] of [[linea, lw], [fill, 0]]) {
    ctx.fillStyle = c; ctx.strokeStyle = c; ctx.lineCap = ctx.lineJoin = 'round';
    for (const q of piezas) {
      if (q.length === 3) { ctx.beginPath(); ctx.arc(q[0], q[1], q[2] + extra, 0, TAU); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[2], q[3]); ctx.lineWidth = (q[4] + extra) * 2; ctx.stroke(); }
    }
  }
}
// Tubo de grosor variable a lo largo de una polilínea.
export function tubo(pts, w0, w1, t0 = 0, t1 = 1, redondo = false) {
  const n = pts.length - 1, izq = [], der = [], tapa = [], N = 14;
  const en = (t) => { const f = t * n, i = Math.min(n - 1, Math.floor(f)), u = f - i; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; };
  for (let i = 0; i <= N; i++) {
    const t = lerp(t0, t1, i / N), a = en(Math.max(0, t - .03)), b = en(Math.min(1, t + .03)), c = en(t);
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = lerp(w0, w1, i / N) / 2;
    const e = (i === 0 && !redondo) || i === N ? 1 : 0;
    if (redondo && i === 0) { const ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; for (const k of [0, .33, .66]) { const an = k * Math.PI / 2; izq.push([c[0] - ux * w * Math.cos(an) + nx * w * Math.sin(an), c[1] - uy * w * Math.cos(an) + ny * w * Math.sin(an)]); if (k) tapa.unshift([c[0] - ux * w * Math.cos(an) - nx * w * Math.sin(an), c[1] - uy * w * Math.cos(an) - ny * w * Math.sin(an)]); } }
    izq.push([c[0] + nx * w, c[1] + ny * w, e]); der.unshift([c[0] - nx * w, c[1] - ny * w, e]);
  }
  return suave([...izq, ...der, ...tapa]);
}
export function texto(ctx, s, x, y, { tam = 40, fuente = 'FredokaB', color = '#fff', borde, lw = 10, alin = 'center' } = {}) {
  ctx.font = `${tam}px ${fuente}`; ctx.textAlign = alin; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = lw; ctx.strokeText(s, x, y); }
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
