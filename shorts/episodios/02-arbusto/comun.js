// Decorados propios del episodio 2: desierto vivo, palacio, nube de pensamiento y objetos.
import { LINEA, TAU, W, H, suave, elipse, pinta, trazo, azar, lerp, clamp } from '../../lib/dibujo.js';
import { capa, cielo, sol, nubes, piramide, palmera } from '../../lib/escenario.js';
import { vasija } from '../../lib/utileria.js';

const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
export const mezclaColor = (a, b, k) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
export const HORA = {
  dia: { cielo: ['#7CC8E4', '#BFE6EA', '#FFEFC9'], monte: ['#DDAE80', '#C89368'], duna: ['#F2D299', '#E6BE7C'], suelo: '#F3D59B', marca: '#DDB26E', sol: '#FFE08A', nube: '#FFFFFF' },
  noche: { cielo: ['#2B2C63', '#55508F', '#A783A6'], monte: ['#5F5287', '#4C4276'], duna: ['#8C75A0', '#77628F'], suelo: '#9C83A6', marca: '#7A648F', sol: '#FFF6D8', nube: '#8D88BE' },
  tarde: { cielo: ['#4A4488', '#C9736F', '#FFC58A'], monte: ['#8F5A74', '#74486A'], duna: ['#D3956B', '#BE7E5C'], suelo: '#D9A070', marca: '#B97C55', sol: '#FFE9B0', nube: '#E8A08C' },
  ocaso: { cielo: ['#6E5C9E', '#F09A7B', '#FFD79A'], monte: ['#C67C68', '#A9605F'], duna: ['#E2A06F', '#CB865F'], suelo: '#E6AC78', marca: '#C48558', sol: '#FFF0B8', nube: '#FFC3A4' },
};
export const mezclaHora = (a, b, k) => { a = HORA[a]; b = HORA[b]; const r = {}; for (const c in a) r[c] = Array.isArray(a[c]) ? a[c].map((v, i) => mezclaColor(v, b[c][i], k)) : mezclaColor(a[c], b[c], k); return r; };
export const HZ = 960;
// Suelo de arena con ondas que corren con el viento. ox = desplazamiento del mundo.
export function desierto(ctx, t, cam, { hora = 'dia', pal, ox = 0, solXY = [820, 640], solR = 78, luna = 0, monte = true, pir = null, viento = 1, astro = true } = {}) {
  const c = pal ?? HORA[hora], m = (x, p) => (((x % p) + p) % p);
  capa(ctx, cam, .08, () => { cielo(ctx, c.cielo, HZ); if (astro) { if (luna) { const [x, y] = solXY, r = solR; ctx.fillStyle = 'rgba(255,246,214,.2)'; ctx.fill(elipse(x, y, r * 1.5)); const q = new Path2D(); q.arc(x, y, r, .55, .55 + Math.PI * 1.35); q.quadraticCurveTo(x - r * .2, y + r * .1, x + r * Math.cos(.55), y + r * Math.sin(.55)); ctx.fillStyle = '#FFF4CF'; ctx.fill(q); } else sol(ctx, solXY[0], solXY[1], solR, t, { color: c.sol, halo: 'rgba(255,232,160,.32)' }); } });
  capa(ctx, cam, .16, () => nubes(ctx, t + ox * .004, c.nube, hora === 'dia' ? .8 : .45, 580));
  if (pir) capa(ctx, cam, .3, () => { for (const [x, e] of pir) piramide(ctx, x - ox * .08, HZ + 6, e, [mezclaColor(c.monte[0], '#FFE0A0', .3), c.monte[1]]); });
  if (monte) capa(ctx, cam, .3, () => { for (const [k, col, al] of [[0, c.monte[0], 1], [1, c.monte[1], .62]]) { ctx.fillStyle = col; const p = [[-900, HZ + 260, 1]], d = m(ox * (.1 + k * .05), 300); for (let i = -3; i < 8; i++) { const n = i + Math.floor(ox * (.1 + k * .05) / 300) + k * 50; p.push([i * 300 - d, HZ - (110 + azar(n) * 210) * al], [i * 300 + 150 - d, HZ - (30 + azar(n + 9) * 70) * al]); } p.push([2700, HZ + 260, 1]); ctx.fill(suave(p, true, 1 / 9)); } });
  capa(ctx, cam, .55, () => { for (const [k, col] of c.duna.entries()) { ctx.fillStyle = col; const v = .3 + k * .15, p = [[-900, 2400, 1]], per = 420, d = m(ox * v, per); for (let i = -2; i < 7; i++) { const n = i + Math.floor(ox * v / per) + k * 31; p.push([i * per - d, HZ + 8 + k * 56 - 40 * azar(n)], [i * per + per / 2 - d, HZ + 34 + k * 56 + 16 * azar(n + 5)]); } p.push([2900, 2400, 1]); ctx.fill(suave(p)); } });
  capa(ctx, cam, 1, () => {
    const y0 = HZ + 150, per = 560, d = m(ox, per), p = [[-900, 2700, 1]]; for (let i = -2; i < 6; i++) { const n = i + Math.floor(ox / per); p.push([i * per - d, y0 - 34 * azar(n + 3)], [i * per + per / 2 - d, y0 + 22 * azar(n + 8)]); } p.push([2600, 2700, 1]); ctx.fillStyle = c.suelo; ctx.fill(suave(p));
    for (let i = 0; i < 52; i++) { const P = 2000, y = y0 + 60 + azar(i + 60) * 900, e = .6 + (y - y0) / 700, x = m(azar(i + 9) * P - ox + t * 9 * viento, P) - 460, l = (50 + azar(i) * 80) * e, o = Math.sin(t * 1.6 * viento + i) * 4, q = new Path2D(); q.moveTo(x, y); q.quadraticCurveTo(x + l * .3, y - 9 * e + o, x + l * .55, y); q.quadraticCurveTo(x + l * .78, y + 7 * e - o, x + l, y); trazo(ctx, q, c.marca, 4.5 * e); }
    ctx.fillStyle = c.marca; for (let i = 0; i < 30; i++) { const P = 1800; ctx.fill(elipse(m(azar(i + 200) * P - ox, P) - 360, y0 + 60 + azar(i + 260) * 860, 6 + azar(i) * 9, 4 + azar(i) * 4)); }
  });
}
// Granitos y hebras de arena que cruzan la pantalla.
export function arenaVuela(ctx, t, { n = 26, vel = 520, color = '#FFF0CB', a = .7, y0 = 1080, y1 = 1880, dir = 1 } = {}) {
  for (let i = 0; i < n; i++) { const v = vel * (.6 + azar(i) * .8), P = W + 500, k = (azar(i + 7) * P + t * v) % P, x = dir > 0 ? k - 250 : W + 250 - k, y = lerp(y0, y1, azar(i + 40)) + Math.sin(t * 2.4 + i * 2) * 26, l = 40 + azar(i + 3) * 110, q = new Path2D(); q.moveTo(x, y); q.quadraticCurveTo(x - dir * l * .5, y + Math.sin(t * 3 + i) * 12, x - dir * l, y + 6); ctx.globalAlpha = a * (.35 + .65 * Math.abs(Math.sin(t * 1.3 + i * 1.9))); trazo(ctx, q, color, 3 + azar(i + 2) * 4); } ctx.globalAlpha = 1;
}
// Remolino que tapa a un personaje. k: 0..1 (cubre del todo cerca de .5)
export function remolino(ctx, x, y, r, k, t, colores = ['#E6BE7C', '#F3D59B', '#FFEBC0']) {
  if (k <= 0 || k >= 1) return; const f = Math.sin(Math.PI * k) ** .6; ctx.save(); ctx.translate(x, y);
  for (let i = 0; i < 64; i++) { const h = (i + azar(i + 11)) / 64, a = t * 13 + azar(i + 70) * TAU, R = r * (.35 + .6 * h) * f, X = Math.cos(a) * R, Y = -h * r * 3.7 * f + Math.sin(a) * R * .22, s = r * (.38 + azar(i) * .2) * f; ctx.globalAlpha = .96; ctx.fillStyle = colores[i % 3]; ctx.fill(elipse(X, Y, s, s * .8)); }
  for (let i = 0; i < 12; i++) { const h = i / 12, a = t * 15 + i * 1.7, R = r * (.6 + .9 * h) * f, q = new Path2D(); q.ellipse(0, -h * r * 3.5 * f, R, R * .24, 0, a, a + 2.1); ctx.globalAlpha = .8; trazo(ctx, q, i % 2 ? '#C99A5C' : '#FFF3D6', 9); } ctx.restore(); ctx.globalAlpha = 1;
}
export function rodadora(ctx, x, y, r, t) { ctx.save(); ctx.translate(x, y - r - Math.abs(Math.sin(t * 5)) * 26); ctx.rotate(t * 5); for (let i = 0; i < 9; i++) { ctx.rotate(.7); const q = new Path2D(); q.ellipse(0, 0, r, r * (.35 + .07 * i), 0, .2, 5.6); trazo(ctx, q, i % 2 ? '#A97A45' : '#8A5F33', 6); } ctx.restore(); }
export function roca(ctx, x, y, e, c = '#C9976A', s = '#A87850') { ctx.save(); ctx.translate(x, y); ctx.scale(e, e); pinta(ctx, suave([[-110, 0, 1], [-104, -48], [-58, -92], [4, -84], [48, -112], [96, -62], [116, 0, 1]]), { fill: c, sombra: s, dx: -14, dy: -12 }); const q = new Path2D(); q.moveTo(-20, -60); q.lineTo(-6, -34); q.lineTo(-22, -18); trazo(ctx, q, s, 6); ctx.restore(); }
export const sombra = (ctx, x, y, r, a = .25) => { ctx.fillStyle = `rgba(90,45,25,${a})`; ctx.fill(elipse(x, y, r, r * .12)); };
export function sandalia(ctx, x, y, e, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(e, e); pinta(ctx, suave([[-34, -4], [-30, 8, 1], [36, 8], [42, -2], [20, -8]]), { fill: '#8A5A34', sombra: '#6E4526', dx: -2, dy: -4, lw: 5 }); const q = new Path2D(); q.moveTo(-20, -6); q.quadraticCurveTo(-8, -34, 8, -6); q.moveTo(4, -26); q.quadraticCurveTo(22, -20, 24, -6); trazo(ctx, q, LINEA, 12); trazo(ctx, q, '#7A4B28', 6); ctx.restore(); }

// Nube de pensamiento. dentro(ctx) se dibuja recortado. k: 0..1 aparece.
export function nubePensar(ctx, x, y, rx, ry, k, t, dentro, desde = [0, 0]) {
  if (k <= .01) return; for (const [u, r] of [[.1, 15], [.3, 24], [.52, 34]]) { const q = clamp((k * 1.6 - u) / .3); if (q > 0) pinta(ctx, elipse(lerp(desde[0], x - rx * .55, u / .62), lerp(desde[1], y + ry * .8, u / .62) + Math.sin(t * 3 + u * 9) * 4, r * q), { fill: '#FFFDF6', lw: 6 }); }
  const e = clamp((k - .35) / .65); if (e <= 0) return; const b = 1 + (2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2); ctx.save(); ctx.translate(x, y); ctx.scale(b, b);
  const ps = []; for (let i = 0; i < 13; i++) { const a = i / 13 * TAU, w = 1 + Math.sin(t * 1.8 + i * 1.9) * .025; ps.push([Math.cos(a) * rx * .84 * w, Math.sin(a) * ry * .82 * w, Math.min(rx, ry) * (.3 + .06 * azar(i))]); }
  for (const [c, m] of [[LINEA, 7], ['#FFFDF6', 0]]) { ctx.fillStyle = c; for (const [a, d, r] of ps) ctx.fill(elipse(a, d, r + m)); ctx.fill(elipse(0, 0, rx * .9, ry * .9)); }
  const cl = new Path2D(); for (const [a, d, r] of ps) { cl.moveTo(a * .95 + r * .86, d * .95); cl.arc(a * .95, d * .95, r * .86, 0, TAU); } cl.moveTo(rx * .86, 0); cl.ellipse(0, 0, rx * .86, ry * .86, 0, 0, TAU); ctx.save(); ctx.clip(cl); dentro(ctx); ctx.restore(); ctx.restore();
}
// Salón del palacio. tiembla 0..1 sacude todo.
export function palacio(ctx, t, cam, { tiembla = 0, noche = 0, cortina = 1 } = {}) {
  const tb = (s, a = 1) => tiembla * Math.sin(t * 44 + s * 2.1) * a, M = (a, b) => mezclaColor(a, b, noche);
  capa(ctx, cam, .2, () => { cielo(ctx, noche ? ['#3A3576', '#A7628A', '#FFB98A'] : ['#7CC8E4', '#BFE6EA', '#FFEFC9'], 1100); sol(ctx, 610, 760, 70, t, { color: noche ? '#FFE3B0' : '#FFE08A' }); nubes(ctx, t, noche ? '#D98E98' : '#fff', .7, 600); piramide(ctx, 430, 1130, 1.1, [M('#F4D79C', '#C98A78'), M('#DDB06B', '#96606E')]); piramide(ctx, 660, 1130, .7, [M('#F4D79C', '#C98A78'), M('#DDB06B', '#96606E')]); palmera(ctx, 300, 1160, .55, t, 1); palmera(ctx, 780, 1160, .6, t, 4); });
  capa(ctx, cam, .55, () => {
    const pared = new Path2D(); pared.rect(-600, -300, 2280, 1800); pared.roundRect(262, 560, 556, 640, [270, 270, 0, 0]); const g = ctx.createLinearGradient(0, 200, 0, 1450); g.addColorStop(0, M('#F2CF97', '#9C6A83')); g.addColorStop(1, M('#E3B273', '#7F5273')); ctx.fillStyle = g; ctx.fill(pared, 'evenodd');
    const marco = new Path2D(); marco.roundRect(262, 560, 556, 640, [270, 270, 0, 0]); trazo(ctx, marco, LINEA, 44); trazo(ctx, marco, M('#F7C042', '#C98A4A'), 32); for (let i = 0; i <= 14; i++) { const a = Math.PI * (1 + i / 14); ctx.fillStyle = ['#2F6FB0', '#D5473A', '#2DB9B4'][i % 3]; ctx.fill(elipse(540 + Math.cos(a) * 278, 830 + Math.sin(a) * 270, 9)); }
    for (let i = 0; i < 16; i++) { ctx.fillStyle = [M('#2F6FB0', '#3F4A8C'), M('#D5473A', '#A03E52'), M('#2DB9B4', '#3C8794'), M('#F7C042', '#C98A4A')][i % 4]; ctx.fillRect(-300 + i * 110, 236, 76, 34); } ctx.fillStyle = M('#C98D4E', '#6A4567'); ctx.fillRect(-600, 274, 2280, 14); ctx.fillRect(-600, 214, 2280, 14);
    for (const l of [-1, 1]) { const v = Math.sin(t * 1.5 + l) * 20 + tb(l, 16), x = 540 + l * 300; pinta(ctx, suave([[x - l * 40, 520, 1], [x + l * 70, 520, 1], [x + l * 78 + v * .4, 860], [x + l * 66 + v, 1230, 1], [x + l * 4 + v, 1244, 1], [x - l * 30 + v * .3, 980], [x - l * 86 * cortina + v * .5, 760]]), { fill: M('#C4473F', '#7C3558'), sombra: M('#9C3230', '#5F2849'), dx: -12, dy: 0, dentro: () => { for (const k of [.2, .5, .8]) { const q = new Path2D(); q.moveTo(x + l * (k * 90 - 30), 520); q.quadraticCurveTo(x + l * (k * 90 - 10) + v * .5, 900, x + l * k * 70 + v, 1240); trazo(ctx, q, M('#9C3230', '#5F2849'), 6); } } }); }
  });
  capa(ctx, cam, .75, () => { for (const x of [70, 1010]) { const X = x + tb(x, 4); pinta(ctx, suave([[X - 62, 1360, 1], [X - 50, 380, 1], [X + 50, 380, 1], [X + 62, 1360, 1]]), { fill: M('#F6DDAE', '#A97A8E'), sombra: M('#DDB47A', '#86607C'), dx: -20, dy: 0, lw: 6.5, dentro: () => { for (const [y, c] of [[470, '#2F6FB0'], [510, '#F7C042'], [550, '#D5473A'], [1180, '#2DB9B4'], [1220, '#F7C042'], [1260, '#2F6FB0']]) { ctx.fillStyle = M(c, '#6B4C7C'); ctx.fillRect(X - 90, y, 180, 26); } } }); pinta(ctx, suave([[X - 52, 400, 1], [X - 100, 290, 1], [X + 100, 290, 1], [X + 52, 400, 1]]), { fill: M('#6E9A5A', '#5C6E72'), sombra: M('#537A44', '#48585E'), dx: -14, dy: 0, lw: 6.5 }); pinta(ctx, suave([[X - 88, 1350, 1], [X + 88, 1350, 1], [X + 88, 1410, 1], [X - 88, 1410, 1]]), { fill: M('#E8C68C', '#93687F'), lw: 6.5 }); } });
  capa(ctx, cam, 1, () => { ctx.fillStyle = M('#D9A262', '#6D4766'); ctx.fillRect(-600, 1400, 2300, 1200); ctx.strokeStyle = M('#C08A4C', '#5B3A58'); ctx.lineWidth = 6; for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 110, 1400); ctx.lineTo(540 + i * 260, 2400); ctx.stroke(); } for (const y of [1400, 1470, 1580, 1750, 2000]) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(1700, y); ctx.stroke(); } });
}
export { vasija };
