// La oveja comilona: no habla, mastica y reacciona a todo. Mira hacia la derecha (flip para el otro lado).
// Origen: suelo, bajo el centro del cuerpo.
import { LINEA, lerp, suave, elipse, pinta, trazo, racimo } from '../dibujo.js';
import { cara } from '../cara.js';

export const LANA = '#FFF7E8', LANA_S = '#E4D2BB', PIEL = '#D9B08C', SOMBRA = '#BF9370', HOCICO = '#F2D6BF', PATA = '#8D6550';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 33, ojoY: -8, ojoRx: 22, ojoRy: 25, irisR: 15, iris: '#3B2418', irisLuz: '#8A5B3C',
  mejilla: '#EE8A76', mejX: 13, mejY: 27, mejR: 14, cejaY: -46, cejaLargo: 30, cejaArco: 9, cejaGrosor: 8, cejaColor: '#8D6550',
  nariz: 'grande', narizY: 30, bocaY: 60, bocaAncho: 20, pestanas: 2, desp: 13,
  dibujaNariz(ctx, x, y) { pinta(ctx, suave([[x - 15, y - 7], [x, y - 10], [x + 15, y - 7], [x + 8, y + 7], [x, y + 11], [x - 8, y + 7]]), { fill: '#E2807B', luz: '#F7B4AC', lx: 2, ly: 5, lw: 4.5 }); },
};
export function cabezaOveja(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 7, m = p.mastica ?? 0, ch = Math.sin(t * 13) * m, o = p.orejas ?? 0, j = (i, a = 1.6) => Math.sin(t * 3 + i * 1.7) * a;
  for (const l of [-1, 1]) { ctx.save(); ctx.translate(l * 58 - g, -26); ctx.rotate(l * (lerp(.52, -.38, o) + Math.sin(t * 2.3 + l) * .05 + ch * .04)); pinta(ctx, suave([[0, -14], [l * 40, -20], [l * 74, 0], [l * 44, 20], [0, 14]]), { fill: PIEL, sombra: SOMBRA, dx: -3, dy: -6, lw: 5.5 }); ctx.fillStyle = '#EBA79A'; ctx.fill(elipse(l * 40, 1, 21, 8)); ctx.restore(); }
  pinta(ctx, suave([[0, -84], [48, -70], [68, -20], [64, 28], [48 + ch * 3, 68], [0 + ch * 5, 88 + Math.abs(ch) * 3], [-48 + ch * 3, 68], [-64, 28], [-68, -20], [-48, -70]]), { fill: PIEL, sombra: SOMBRA, dx: -8, dy: -8 });
  const x = p.expr && typeof p.expr === 'object' ? p.expr : null, q = m > .2 ? { ...p, expr: { ...(x ?? {}), ...base(p.expr), abre: 0, sonrisa: .7 + ch * .3, ancho: .85 } } : p;
  cara(ctx, { ...C, previo: (c) => { c.save(); c.translate(ch * 6, Math.abs(ch) * -2); c.fillStyle = HOCICO; c.fill(elipse(0, 50, 46 + m * 6, 32)); c.restore(); }, bocaY: 60 + Math.abs(ch) * 2 }, q);
  if (m > .2) for (const l of [-1, 1]) { ctx.globalAlpha = .8 * m; const a = new Path2D(); a.arc(l * 42 + ch * 6 + g, 52, 9 + ch * l * 2, l > 0 ? -1.1 : 2, l > 0 ? 1.1 : 4.2); trazo(ctx, a, SOMBRA, 4.5); ctx.globalAlpha = 1; }
  // copete de lana
  const cop = [[-42, -72, 21], [-18, -88, 25], [14, -91, 25], [42, -74, 21], [0, -70, 24]].map(([a, b, r], i) => [a + g * .5 + j(i), b + j(i + 3) - (p.susto ?? 0) * 10, r]);
  racimo(ctx, cop, { fill: LANA }); for (const [a, b, k] of [[-20, -86, 0], [18, -88, 1]]) { const z = new Path2D(); z.arc(a + g * .5 + j(k), b, 11, 2.4, 5.6); trazo(ctx, z, LANA_S, 5); }
  p.enBoca?.(ctx, ch);
}
import { expr as aExpr } from '../cara.js';
const base = (e) => { const { cejaAlto, cejaGiro, parpado, inclina, ojo, rubor, brillo, feliz, dientes, puchero, onda } = aExpr(e); return { cejaAlto, cejaGiro, parpado, inclina, ojo, rubor, brillo, feliz, dientes, puchero, onda }; };
export function oveja(ctx, p = {}) {
  const t = p.t ?? 0, r = Math.sin(t * 2.6) * 2.4 + (p.infla ?? 0) * 6, w = p.paso, j = (i, a = 2.2) => Math.sin(t * 2.4 + i * 1.3) * a + Math.sin((w ?? 0) * 2 + i) * (w === undefined ? 0 : 3);
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  const salto = p.salto ?? 0, pt = (x, f, atras) => { const an = w === undefined ? 0 : Math.sin(w + f) * .42, al = w === undefined ? 0 : Math.max(0, Math.cos(w + f)) * 13, L = 74; ctx.save(); ctx.translate(x, -80 - salto); ctx.rotate(an + (salto ? (x > 0 ? -.5 : .5) * Math.min(1, salto / 40) : 0));
    const q = new Path2D(); q.moveTo(0, 0); q.lineTo(0, L - al - 10); trazo(ctx, q, LINEA, 31); trazo(ctx, q, atras ? '#7A5442' : PATA, 20); pinta(ctx, suave([[-14, L - al - 14, 1], [14, L - al - 14, 1], [17, L - al + 4, 1], [-15, L - al + 4, 1]]), { fill: '#4E342B', lw: 5 }); ctx.restore(); };
  pt(-62, Math.PI, true); pt(74, 0, true);
  // colita
  ctx.save(); ctx.translate(-146, -176 - salto); ctx.rotate(Math.sin(t * (p.cola ?? 5)) * .25); racimo(ctx, [[-8, 0, 19], [-26, 8, 17]], { fill: LANA }); ctx.restore();
  pt(-92, 0); pt(48, Math.PI);
  ctx.save(); ctx.translate(0, -salto);
  const c = [[-110, -118, 44], [-122, -166, 44], [-92, -208, 45], [-44, -230, 47], [10, -234, 48], [62, -222, 46], [102, -188, 45], [112, -140, 43], [84, -100, 42], [36, -84, 42], [-20, -82, 42], [-72, -90, 42], [0, -160, 92], [-50, -160, 80], [56, -160, 78]].map(([x, y, q], i) => [x + j(i), y + j(i + 4, 1.8) - r * .5, q + r * .4]);
  racimo(ctx, c, { fill: LANA });
  // sombra y rizos de la lana
  ctx.save(); const cl = new Path2D(); for (const [x, y, q] of c) { cl.moveTo(x + q, y); cl.arc(x, y, q, 0, 7); } ctx.clip(cl); ctx.fillStyle = LANA_S; ctx.beginPath(); ctx.moveTo(-190, -96); ctx.bezierCurveTo(-90, -40, -60, -112, 0, -84); ctx.bezierCurveTo(60, -58, 90, -120, 180, -118); ctx.lineTo(180, 0); ctx.lineTo(-190, 0); ctx.fill(); ctx.restore();
  for (const [x, y, a, i] of [[-96, -188, .2, 0], [-44, -204, .6, 1], [14, -206, .9, 2], [-108, -138, -.3, 3], [-58, -152, .3, 4], [-6, -150, .7, 5], [44, -168, 1, 6], [-28, -112, .1, 7], [34, -118, .8, 8]]) { const q = new Path2D(); q.arc(x + j(i), y + j(i + 4, 1.8), 15, a + 2.2, a + 5.4); trazo(ctx, q, '#CDB69B', 5); }
  const [hx, hy] = p.cab ?? [0, 0];
  // cencerro
  const cx = 112 + hx * .45, cy = -150 + hy * .4; ctx.save(); ctx.translate(cx, cy);
  const cu = new Path2D(); cu.moveTo(-30, 2); cu.quadraticCurveTo(6, 30, 50, -4); trazo(ctx, cu, LINEA, 21); trazo(ctx, cu, '#D8352F', 11);
  ctx.translate(4, 16); ctx.rotate(Math.sin(t * 6 + (w ?? 0)) * (w === undefined ? .1 : .3)); pinta(ctx, elipse(0, 42, 7, 7), { fill: '#8F5E30', lw: 4 }); pinta(ctx, suave([[-10, 2], [10, 2], [18, 34, 1], [-18, 34, 1]]), { fill: '#F7C042', sombra: '#D2922A', dx: -4, dy: -3, luz: '#FFE28A', lx: 4, ly: 3, lw: 5 }); ctx.restore();
  ctx.save(); ctx.translate(134 + hx, -214 + hy + r * .6); ctx.translate(0, 70); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -70); if (p.flip && p.flipCara) ctx.scale(-1, 1); cabezaOveja(ctx, p); ctx.restore();
  ctx.restore(); ctx.restore();
}
