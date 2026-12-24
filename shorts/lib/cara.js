// Cara articulada. Todas las expresiones son números, así que se pueden mezclar cuadro a cuadro.
import { LINEA, TAU, lerp, clamp, suave, elipse, pinta, trazo } from './dibujo.js';

const base = { sonrisa: .5, abre: 0, ancho: 1, puchero: 0, dientes: 1, parpado: 0, inclina: 0, cejaAlto: 0, cejaGiro: 0, ojo: 1, rubor: .55, brillo: 0, feliz: 0, onda: 0 };
// inclina / cejaGiro: positivo = enojo, negativo = pena.
export const EXPR = {
  neutral: { ...base },
  feliz: { ...base, sonrisa: 1, abre: .55, ancho: 1.15, cejaAlto: 8, rubor: .8 },
  risa: { ...base, sonrisa: 1, abre: .85, ancho: 1.25, cejaAlto: 12, rubor: .9, feliz: 1 },
  ternura: { ...base, sonrisa: 1, ancho: .95, cejaAlto: 10, cejaGiro: -.45, inclina: -.2, parpado: .1, rubor: 1, brillo: 1 },
  dulce: { ...base, sonrisa: .9, ancho: .9, cejaAlto: 6, cejaGiro: -.2, rubor: .9, feliz: 1 },
  asombro: { ...base, sonrisa: .1, abre: .7, ancho: .6, dientes: 0, cejaAlto: 20, ojo: 1.14, rubor: .6 },
  picara: { ...base, sonrisa: .9, ancho: .85, parpado: .28, inclina: .25, cejaAlto: 2, cejaGiro: .35, rubor: .7 },
  firme: { ...base, sonrisa: .1, ancho: .7, parpado: .16, inclina: .5, cejaAlto: -4, cejaGiro: .7, rubor: .5 },
  pena: { ...base, sonrisa: -.6, ancho: .75, cejaAlto: 8, cejaGiro: -.8, inclina: -.5, parpado: .12, brillo: 1 },
  grunon: { ...base, sonrisa: -.9, ancho: .95, parpado: .24, inclina: .42, cejaAlto: 0, cejaGiro: .62, rubor: .9, ojo: 1.08 },
  berrinche: { ...base, sonrisa: -.75, abre: .8, ancho: 1.2, parpado: .12, inclina: .75, cejaAlto: -4, cejaGiro: 1, rubor: 1 },
  puchero: { ...base, sonrisa: -.8, ancho: 1.05, puchero: 1, cejaAlto: 12, cejaGiro: -1, inclina: -.4, ojo: 1.08, rubor: 1, brillo: 1 },
  llanto: { ...base, sonrisa: -.45, abre: 1.3, ancho: 1.45, dientes: 0, cejaAlto: 4, cejaGiro: -1, rubor: 1, feliz: -1 },
};
export const expr = (e) => typeof e === 'string' ? EXPR[e] : (e ?? EXPR.neutral);
export function mezcla(a, b, t) { a = expr(a); b = expr(b); const r = {}; for (const k in base) r[k] = lerp(a[k], b[k], clamp(t)); return r; }

function ojo(ctx, c, e, x, lado, p) {
  const estrecho = 1 - .12 * Math.max(0, p.giro * lado);
  const rx = c.ojoRx * e.ojo * estrecho, ry0 = c.ojoRy * e.ojo;
  const abierto = 1 - clamp(p.parpadeo ?? 0), y = c.ojoY;
  const cerrado = Math.abs(e.feliz) > .5 || abierto < .14;
  if (cerrado && e.feliz < -.8) {                         // ojos apretados de llanto: > <
    const q = new Path2D(), n = x - lado * rx * .75, f = x + lado * rx * .95, k = Math.sin((p.t ?? 0) * 19) * 1.5;
    q.moveTo(f, y - 15 + k); q.lineTo(n, y + 3); q.lineTo(f, y + 17 - k); trazo(ctx, q, LINEA, 8);
    const a = new Path2D(); a.moveTo(n - lado * 8, y - 13); a.lineTo(n - lado * 3, y - 21); trazo(ctx, a, c.sombra, 4.5);
    return;
  }
  if (cerrado) {
    const f = Math.abs(e.feliz) > .5 ? e.feliz : -.6;      // 1 = ojitos felices, -1 = apretados
    const s = f > 0 ? -1 : 1, h = ry0 * (f > 0 ? .62 : .34);
    const q = new Path2D(); q.moveTo(x - rx, y + 4 - s * h * .4); q.quadraticCurveTo(x, y + 4 + s * h * 1.5, x + rx, y + 4 - s * h * .4);
    trazo(ctx, q, c.kohl ? '#1d1a22' : LINEA, c.kohl ? 8 : 7);
    if (f < -.8) { const a = new Path2D(); a.moveTo(x + lado * rx, y + 4 - h * .4); a.lineTo(x + lado * (rx + 9), y - 8); a.moveTo(x + lado * (rx + 1), y + 2); a.lineTo(x + lado * (rx + 13), y + 3); trazo(ctx, a, LINEA, 4); }
    if (c.pestanas && f > -.8) { const a = new Path2D(); a.moveTo(x + lado * rx, y + 4 - s * h * .4); a.lineTo(x + lado * (rx + 11), y + (s < 0 ? -1 : -10) + 4); trazo(ctx, a, c.kohl ? '#1d1a22' : LINEA, 5); }
    return;
  }
  const ry = ry0 * lerp(.25, 1, abierto), forma = elipse(x, y, rx, ry);
  if (c.kohl) {
    const k = suave([[x - lado * rx * 1.12, y + 4], [x - lado * 2, y - ry * 1.2], [x + lado * rx * 1.1, y - ry * .4], [x + lado * (rx + 25), y - 8, 1], [x + lado * rx * .9, y + ry * .75], [x, y + ry * 1.13]]);
    ctx.fillStyle = '#1d1a22'; ctx.fill(k);
  }
  ctx.fillStyle = '#FFFDF6'; ctx.fill(forma);
  ctx.save(); ctx.clip(forma);
  ctx.fillStyle = 'rgba(120,80,70,.16)'; ctx.fillRect(x - rx, y - ry, rx * 2, ry * .42);
  const [mx, my] = p.mirar, ix = x + mx * rx * .38, iy = y + my * ry0 * .32, r = c.irisR * e.ojo;
  ctx.fillStyle = c.iris; ctx.fill(elipse(ix, iy, r, r * 1.08));
  ctx.fillStyle = c.irisLuz; ctx.fill(elipse(ix, iy + r * .45, r * .66, r * .42));
  ctx.fillStyle = '#1b0f0b'; ctx.fill(elipse(ix, iy, r * .56, r * .62));
  ctx.fillStyle = '#fff'; ctx.fill(elipse(ix - r * .36, iy - r * .42, r * .32, r * .36)); ctx.fill(elipse(ix + r * .42, iy + r * .36, r * .15));
  if (e.brillo > .3) { ctx.globalAlpha = e.brillo; ctx.fill(elipse(ix + r * .1, iy + r * .68, r * .28, r * .14)); ctx.globalAlpha = 1; }
  if (e.parpado > .01 || Math.abs(e.inclina) > .02) {       // párpado superior inclinado
    const yb = y - ry + e.parpado * ry * 2, d = e.inclina * ry * .55;
    const q = new Path2D(); q.moveTo(x - rx - 9, y - ry - 20); q.lineTo(x + rx + 9, y - ry - 20);
    const yi = yb + d, yo = yb - d, izq = lado < 0 ? yo : yi, der = lado < 0 ? yi : yo;
    q.lineTo(x + rx + 4, der); q.lineTo(x - rx - 4, izq); q.closePath();
    ctx.fillStyle = c.parpadoColor ?? c.sombra; ctx.fill(q);
    const l = new Path2D(); l.moveTo(x - rx - 4, izq); l.lineTo(x + rx + 4, der); trazo(ctx, l, c.kohl ? '#1d1a22' : LINEA, 6);
  }
  ctx.restore();
  trazo(ctx, forma, LINEA, 4);
  const sup = new Path2D(); sup.ellipse(x, y, rx, ry, 0, Math.PI * 1.04, Math.PI * 1.96); trazo(ctx, sup, c.kohl ? '#1d1a22' : LINEA, 8);
  if (c.pestanas) for (let i = 0; i < c.pestanas; i++) {
    const a = -(.24 + i * .32), px = x + lado * Math.cos(a) * rx, py = y + Math.sin(a) * ry, q = new Path2D();
    q.moveTo(px, py); q.lineTo(px + lado * (11 - i * 2), py - 7 - i * 3); trazo(ctx, q, c.kohl ? '#1d1a22' : LINEA, 5);
  }
}

function boca(ctx, c, e, x, y, p) {
  const w = c.bocaAncho * e.ancho, s = e.sonrisa, a = Math.max(0, e.abre);
  const yc = y - s * c.bocaAncho * .26;
  if (a < .07) {
    const q = new Path2D(); q.moveTo(x - w, yc); q.bezierCurveTo(x - w * .5, yc + s * w * .72, x + w * .5, yc + s * w * .72, x + w, yc);
    trazo(ctx, q, c.lineaBoca ?? LINEA, 6.5);
    if (s > .4) { const d = new Path2D(); d.arc(x - w - 1, yc, 6, Math.PI * .8, Math.PI * 1.7); d.moveTo(x + w + 6, yc + 3); d.arc(x + w + 1, yc, 6, Math.PI * .2, -Math.PI * .7, true); trazo(ctx, d, LINEA, 3.5); }
    if (e.puchero > .05) {
      const t = e.puchero, tb = Math.sin((p.t ?? 0) * 21) * 1.6 * t, ym = yc + s * w * .54, b = suave([[x - 19 * t, ym + 6], [x, ym + 1], [x + 19 * t, ym + 6], [x + 15 * t, ym + 18 * t + tb], [x, ym + 22 * t + tb], [x - 15 * t, ym + 18 * t + tb]]);
      pinta(ctx, b, { fill: c.labio ?? '#D9705F', lw: 5 });
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(elipse(x - 4, ym + 10, 7 * t, 3));
      const m = new Path2D(); m.arc(x, ym + 33, 10, Math.PI * 1.2, Math.PI * 1.8); trazo(ctx, m, c.sombra, 4);
      trazo(ctx, q, LINEA, 6.5);
    } else if (c.labio && s > -.2) { const l = new Path2D(); l.moveTo(x - w * .34, yc + s * w * .54 + 11); l.quadraticCurveTo(x, yc + s * w * .54 + 17, x + w * .34, yc + s * w * .54 + 11); trazo(ctx, l, c.labio, 6); }
    return;
  }
  if (e.dientes < .5 && s > -.2 && e.ancho < .8) {
    const ry = c.bocaAncho * a * .95, rx = w * .92, o = elipse(x, y + 3, rx, ry);
    pinta(ctx, o, { fill: '#7A2230', lw: 6, dentro: () => { ctx.fillStyle = '#E8746F'; ctx.fill(elipse(x, y + 3 + ry * .85, rx * .8, ry * .5)); } });
    return;
  }
  const H = c.bocaAncho * 1.75 * a, sup = yc + (s > 0 ? s * w * .32 : s * w * .75), inf = sup + H * 1.25 + Math.max(0, s) * 8;
  const o = e.onda * 3, q = new Path2D();
  q.moveTo(x - w, yc); q.bezierCurveTo(x - w * .5, sup + o, x + w * .5, sup - o, x + w, yc);
  q.bezierCurveTo(x + w * (s > 0 ? .92 : 1.12), inf, x - w * (s > 0 ? .92 : 1.12), inf, x - w, yc); q.closePath();
  pinta(ctx, q, {
    fill: '#7A2230', lw: 6, dentro: () => {
      ctx.fillStyle = '#E8746F'; ctx.fill(elipse(x, yc + H * .92 + Math.max(0, s) * 6, w * .62, H * .36));
      if (e.dientes > .5) { ctx.fillStyle = '#FFFBF0'; const d = new Path2D(); d.moveTo(x - w * 1.1, yc - 20); d.lineTo(x + w * 1.1, yc - 20); d.lineTo(x + w * 1.1, yc + 2); d.bezierCurveTo(x + w * .5, sup + 13, x - w * .5, sup + 13, x - w * 1.1, yc + 2); ctx.fill(d); }
      if (c.encia) { ctx.fillStyle = '#E8746F'; ctx.fill(elipse(x, sup + 6, w * .5, 7)); }
    },
  });
}

export function cara(ctx, c, p) {
  const e = expr(p.expr), g = p.giro ?? 0, v = p.cabeceo ?? 0;
  ctx.save(); ctx.translate(g * c.desp, v * c.desp * .7);
  const q = { ...p, giro: g, mirar: p.mirar ?? [0, 0] };
  const sep = c.ojoSep, xi = -sep * (1 - .08 * Math.max(0, -g)), xd = sep * (1 - .08 * Math.max(0, g));
  // mejillas
  if (e.rubor > 0) for (const [x, l] of [[xi, -1], [xd, 1]]) { ctx.globalAlpha = e.rubor * .55; ctx.fillStyle = c.mejilla; ctx.fill(elipse(x + l * c.mejX, c.mejY, c.mejR, c.mejR * .72)); ctx.globalAlpha = 1; }
  c.previo?.(ctx, q); // barba: va sobre la piel y las mejillas, debajo de ojos y boca
  ojo(ctx, c, e, xi, -1, q); ojo(ctx, c, e, xd, 1, q);
  // cejas
  for (const [x, l] of [[xi, -1], [xd, 1]]) {
    ctx.save(); ctx.translate(x + l * 2, c.cejaY - e.cejaAlto); ctx.rotate(l * -e.cejaGiro * .38);
    const L = c.cejaLargo / 2, b = new Path2D(); b.moveTo(-L, 4); b.quadraticCurveTo(0, -c.cejaArco, L, 4); trazo(ctx, b, c.cejaColor, c.cejaGrosor); ctx.restore();
  }
  // nariz
  const nx = g * c.desp * .35;
  if (c.nariz === 'boton') { const n = new Path2D(); n.arc(nx, c.narizY, c.narizR, Math.PI * .12, Math.PI * .88); trazo(ctx, n, c.lineaNariz, 5.5); }
  boca(ctx, c, e, g * 3, c.bocaY, p);
  c.sobreBoca?.(ctx, q); // bigote
  if (c.nariz === 'grande') c.dibujaNariz(ctx, nx, c.narizY);
  // lágrimas
  if (p.lagrimas) for (const [x, l] of [[xi, -1], [xd, 1]]) for (let i = 0; i < 2; i++) {
    const t = ((p.t ?? 0) * 1.5 + i * .5 + (l > 0 ? .23 : 0)) % 1, X = x + l * (c.ojoRx * .7 + t * 34 + 6), Y = c.ojoY + 12 + t * t * 95 - Math.sin(t * Math.PI) * 14, r = 9 * (1 - t * .35) * p.lagrimas;
    const d = suave([[X, Y - r * 1.8, 1], [X + r, Y + r * .2], [X, Y + r], [X - r, Y + r * .2]]); pinta(ctx, d, { fill: '#8FDDF2', linea: '#3E93B8', lw: 3 });
  }
  ctx.restore();
}
