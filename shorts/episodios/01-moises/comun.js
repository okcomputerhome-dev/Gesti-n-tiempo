// Decorados propios del episodio: Nilo de día o de tarde, casa de Jocabed.
import { LINEA, W, H, suave, elipse, pinta, trazo, azar, lerp } from '../../lib/dibujo.js';
import { capa, cielo, sol, nubes, dunas, piramide, palmera, rio, AGUA } from '../../lib/escenario.js';
import { junco, loto, vasija, PAL } from '../../lib/utileria.js';

export const ROCA = { dia: { cielo: ['#8FD3EA', '#C9EBEE', '#FFF1CF'], dunas: ['#F0D29A', '#E8BF7C'], pir: ['#F4D79C', '#DDB06B'], sol: '#FFE08A', nube: '#FFFFFF', agua: AGUA.dia }, tarde: { cielo: ['#6E5C9E', '#F09A7B', '#FFD79A'], dunas: ['#D9896A', '#B96C62'], pir: ['#E39A6E', '#A9605F'], sol: '#FFF0B8', nube: '#FFC3A4', agua: AGUA.tarde } };
export const HZ = 830;
export function fondoNilo(ctx, t, cam, { hora = 'dia', solXY = [230, 640], pir = [[760, 1], [930, .62]], y1 = H, palmas = [], ox = 0, reflejo = false } = {}) {
  const c = ROCA[hora]; let g;
  capa(ctx, cam, .08, () => { cielo(ctx, c.cielo, HZ); sol(ctx, solXY[0], solXY[1], hora === 'tarde' ? 110 : 74, t, { color: c.sol, halo: hora === 'tarde' ? 'rgba(255,226,150,.28)' : 'rgba(255,236,160,.4)' }); });
  capa(ctx, cam, .16, () => nubes(ctx, t, c.nube, hora === 'tarde' ? .5 : .85));
  capa(ctx, cam, .3, () => { for (const [x, e] of pir) piramide(ctx, x, HZ - 20, e, c.pir); });
  capa(ctx, cam, .45, () => { dunas(ctx, HZ, c.dunas); for (const [x, e, s] of palmas) palmera(ctx, x, HZ + 8, e, t, s); });
  capa(ctx, cam, 1, () => { g = rio(ctx, HZ + 4, y1, t, c.agua, 1, ox); });
  if (reflejo) capa(ctx, cam, .08, () => { for (let i = 0; i < 26; i++) { const k = i / 26, y = HZ + 26 + k * 520, w = (95 + 70 * k) * (.55 + .45 * Math.sin(t * 1.9 + i * 1.7)); ctx.globalAlpha = .62 * (1 - k * .8); ctx.fillStyle = '#FFE9B0'; ctx.fill(elipse(solXY[0] + Math.sin(t * 1.2 + i * 2.3) * 14, y, w, 5 + k * 5)); } ctx.globalAlpha = 1; });
  return g;
}
export function mata(ctx, x, y, n, sep, alto, t, s0 = 0, { g, ...opts } = {}) { for (let i = 0; i < n; i++) { const s = s0 + i * 1.9; junco(ctx, x + (i - (n - 1) / 2) * sep + (azar(s) - .5) * sep * .6, y + azar(s + 3) * 18, alto * (.72 + azar(s + 1) * .5), { s, t, tipo: ['papiro', 'hoja', 'hoja', 'totora', 'hoja'][Math.floor(azar(s + 8) * 5)], ...opts }); }
  if (g) { const w = (n * sep) / 2 + 46, p = []; for (let i = 0; i <= 8; i++) p.push([x - w + i * w / 4, y - 4 + Math.sin(t * 2.4 + i * 1.4 + s0) * 4]); ctx.fillStyle = g; ctx.fill(suave([...p, [x + w, y + 60], [x - w, y + 60]])); if (typeof g !== 'string') trazo(ctx, suave(p, false), 'rgba(216,244,250,.75)', 5); } }

function ventana(ctx, t, luna) {
    const vx = 215, vy = 700, v = suave([[vx - 120, vy + 150, 1], [vx - 120, vy - 80], [vx, vy - 160], [vx + 120, vy - 80], [vx + 120, vy + 150, 1]]);
    const noche = luna === null ? 0 : luna.noche; const cg = ctx.createLinearGradient(0, vy - 160, 0, vy + 150); const mix = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], noche))).join()})`; cg.addColorStop(0, mix([143, 211, 234], [38, 42, 92])); cg.addColorStop(1, mix([255, 241, 207], [96, 92, 152]));
    pinta(ctx, v, { fill: cg, lw: 0, dentro: () => { if (luna) { ctx.globalAlpha = luna.noche; for (let i = 0; i < 9; i++) { ctx.fillStyle = '#FFF6D0'; ctx.fill(elipse(vx - 110 + azar(i) * 220, vy - 140 + azar(i + 4) * 200, 4 + Math.sin(t * 5 + i) * 1.5)); } ctx.globalAlpha = 1; const a = Math.PI * (1.1 - luna.k * 1.2) , mx = vx + Math.cos(a) * 130, my = vy + 70 - Math.sin(a) * 150; ctx.fillStyle = '#FFF3C4'; ctx.fill(elipse(mx, my, 38)); ctx.fillStyle = `rgba(60,58,120,${.85 * luna.noche})`; ctx.fill(elipse(mx + 16, my - 8, 32)); } ctx.fillStyle = noche > .5 ? '#5C5488' : '#E8BF7C'; ctx.fill(suave([[vx - 140, vy + 120, 1], [vx - 40, vy + 86], [vx + 140, vy + 112, 1], [vx + 140, vy + 200, 1], [vx - 140, vy + 200, 1]])); } });
    trazo(ctx, v, '#8F5E30', 30); trazo(ctx, v, LINEA, 6);
    pinta(ctx, suave([[vx - 160, vy + 150, 1], [vx + 160, vy + 150, 1], [vx + 160, vy + 184, 1], [vx - 160, vy + 184, 1]]), { fill: '#B57E45', lw: 6 });
}
export function casa(ctx, t, cam, { luz = 1, luna = null, tiembla = 0 } = {}) {
  capa(ctx, cam, .55, () => {
    const g = ctx.createLinearGradient(0, 300, 0, 1450); g.addColorStop(0, '#E9B877'); g.addColorStop(1, '#D59A5C'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2100, 2000);
    for (let i = 0; i < 46; i++) { const f = Math.floor(azar(i) * 14), x = azar(i + 50) * 1500 - 220, y = 60 + f * 100, q = new Path2D(); q.moveTo(x, y); q.lineTo(x + 70 + azar(i + 9) * 60, y); if (i % 2) { q.moveTo(x + 40, y); q.lineTo(x + 40, y + 46); } trazo(ctx, q, '#C48A4D', 6); }
    ctx.fillStyle = '#A8703C'; ctx.fillRect(-500, 200, 2100, 46); for (let i = -2; i < 8; i++) pinta(ctx, elipse(i * 190 + 60, 224, 26), { fill: '#C08A50', lw: 6 });
    // ventana con cielo
    ventana(ctx, t, luna);
    // repisa con vasijas que tiemblan
    const sx = 872, sy = 800, tb = (s) => tiembla * Math.sin(t * 46 + s * 2.1), jy = (s) => -Math.abs(Math.sin(t * 23 + s)) * 13 * tiembla;
    vasija(ctx, sx - 92 + tb(1) * 4, sy + jy(1), .92, { rot: tb(1) * .09, tipo: 1, color: '#5E9FB0', oscuro: '#437D8E' }); vasija(ctx, sx + 14 + tb(2) * 4, sy + jy(2), .98, { rot: tb(2) * .1, tipo: 0 }); vasija(ctx, sx + 118 + tb(3) * 4, sy + jy(3), .9, { rot: tb(3) * .12, tipo: 2, color: '#D9A33F', oscuro: '#B47F28', banda: '#8A4A22' });
    pinta(ctx, suave([[sx - 180, sy, 1], [sx + 230, sy, 1], [sx + 230, sy + 30, 1], [sx - 180, sy + 30, 1]]), { fill: '#A8703C', lw: 6 }); for (const d of [-130, 170]) pinta(ctx, suave([[sx + d - 12, sy + 30, 1], [sx + d + 12, sy + 30, 1], [sx + d, sy + 84, 1]]), { fill: '#8F5E30', lw: 5 });
  });
  capa(ctx, cam, .8, () => {
    ctx.fillStyle = '#B97B45'; ctx.fillRect(-500, 1420, 2100, 900); ctx.fillStyle = '#A66B39'; ctx.fillRect(-500, 1420, 2100, 14);
    for (let i = 0; i < 26; i++) { ctx.fillStyle = '#A66B39'; ctx.fill(elipse(azar(i) * 1300 - 100, 1470 + azar(i + 9) * 430, 8 + azar(i) * 14, 4)); }
    const tb = (s) => tiembla * Math.sin(t * 42 + s * 1.7); ctx.fillStyle = 'rgba(90,45,15,.25)'; ctx.fill(elipse(130, 1534, 130, 20)); ctx.fill(elipse(960, 1564, 140, 20));
    vasija(ctx, 130 + tb(5) * 5, 1530 - Math.abs(tb(4)) * 14, 1.9, { rot: tb(5) * .07, tipo: 0, color: '#B8603A' }); vasija(ctx, 965 + tb(6) * 5, 1560 - Math.abs(tb(7)) * 14, 2, { rot: tb(6) * .07, tipo: 1, color: '#4F93A6', oscuro: '#3A7587' });
  });
  if (luz < 1) { ctx.fillStyle = `rgba(28,24,80,${(1 - luz) * .5})`; ctx.fillRect(0, 0, W, H); capa(ctx, cam, .55, () => ventana(ctx, t, luna)); }
}
