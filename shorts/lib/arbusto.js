// El arbusto que arde sin quemarse, sus llamas, y la rana del final. Dios nunca se dibuja: solo hay luz.
import { LINEA, TAU, suave, elipse, pinta, trazo, azar, lerp, clamp } from './dibujo.js';

// Una lengua de fuego dorada que ondula. x,y = base.
export function llama(ctx, x, y, w, h, t, s = 0, { a = 1, colores = ['#F7941E', '#FFC233', '#FFEE9A'], borde = '#D9701A', lw = 4 } = {}) {
  const f = (k) => Math.sin(t * 6.3 + s * 2.1 - k * 3.4) * w * .2 * k + Math.sin(t * 9.7 + s * 3.7 - k * 4) * w * .09 * k, al = h * (1 + Math.sin(t * 7.3 + s * 1.9) * .1 + Math.sin(t * 12.1 + s) * .05);
  // base angosta, vientre a un tercio y punta que se dobla: así se lee como fuego y no como gota
  const c = Math.sin(t * 4.1 + s * 1.3) * w * .16, forma = (e, d) => suave([[x - w * .2 * e, y - al * .02], [x - w * .46 * e + f(.25), y - al * .2 * e], [x - w * .4 * e + f(.5), y - al * .44 * e], [x - w * .2 * e + f(.8) - c * .3, y - al * .68 * e], [x + f(1.2) + c, y - al * e, 1], [x + w * .14 * e + f(.85) + c * .1, y - al * .72 * e], [x + w * .4 * e + f(.5), y - al * .5 * e], [x + w * .44 * e + f(.25), y - al * .22 * e], [x + w * .2 * e, y - al * .02], [x, y + d]]);
  ctx.save(); ctx.globalAlpha *= a; pinta(ctx, forma(1, 0), { fill: colores[0], linea: borde, lw }); ctx.fillStyle = colores[1]; ctx.fill(forma(.74, -3)); ctx.fillStyle = colores[2]; ctx.fill(forma(.42, -5)); ctx.restore();
}
export function resplandor(ctx, x, y, r, a = 1, color = '255,214,110') { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${color},${.85 * a})`); g.addColorStop(.35, `rgba(${color},${.42 * a})`); g.addColorStop(1, `rgba(${color},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
export function hoja(ctx, x, y, L, ang, { color = '#5DAA4B', oscuro = '#3F8638', nervio = '#A6D982', lw = 5 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); pinta(ctx, suave([[0, 0, 1], [L * .3, -L * .23], [L * .7, -L * .2], [L, 0, 1], [L * .7, L * .2], [L * .3, L * .23]]), { fill: color, sombra: oscuro, dx: -L * .03, dy: -L * .09, lw });
  const q = new Path2D(); q.moveTo(L * .08, 0); q.lineTo(L * .82, 0); if (L > 60) for (const k of [.3, .48, .66]) { q.moveTo(L * k, 0); q.lineTo(L * (k + .13), -L * .11); q.moveTo(L * k, 0); q.lineTo(L * (k + .13), L * .11); } trazo(ctx, q, nervio, Math.max(2.5, L * .035)); ctx.restore();
}
// Origen: suelo, al pie del tronco. fuego 0..1, luz 0..1 (crece cuando habla la voz).
export function arbusto(ctx, { x = 0, y = 0, esc = 1, t = 0, fuego = 1, luz = .4, rayos = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(esc, esc); const vi = Math.sin(t * 9) * .03;
  if (fuego > 0) resplandor(ctx, 0, -230, 430 + luz * 420, fuego * (.5 + luz * .45 + vi));
  if (rayos > 0) { ctx.save(); ctx.translate(0, -230); ctx.rotate(t * .12); const gr = ctx.createRadialGradient(0, 0, 150, 0, 0, 860); gr.addColorStop(0, `rgba(255,240,176,${rayos * .46})`); gr.addColorStop(.55, `rgba(255,240,176,${rayos * .24})`); gr.addColorStop(1, 'rgba(255,240,176,0)'); ctx.fillStyle = gr; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); const l = 860; ctx.beginPath(); ctx.moveTo(150, -16); ctx.lineTo(l, -58); ctx.lineTo(l, 58); ctx.lineTo(150, 16); ctx.fill(); } ctx.restore(); }
  if (fuego > 0) for (const [a, b, w, h, s] of [[-188, -150, 104, 250, 1], [186, -148, 106, 262, 2], [-120, -170, 136, 370, 3], [118, -170, 138, 384, 4], [0, -180, 170, 470, 5], [-62, -160, 126, 430, 6], [60, -160, 126, 416, 7], [-150, -90, 84, 190, 8], [150, -90, 84, 184, 9]]) llama(ctx, a, b, w, h * fuego, t, s);
  for (const [a, b, c, d, g] of [[0, 0, -14, -190, 30], [-6, -60, -112, -176, 19], [4, -70, 112, -184, 19], [-10, -120, -56, -262, 15], [6, -120, 62, -270, 15]]) { const q = new Path2D(); q.moveTo(a, b); q.quadraticCurveTo(lerp(a, c, .3), lerp(b, d, .6), c, d); trazo(ctx, q, LINEA, g + 10); trazo(ctx, q, '#8A5A34', g); }
  const H = []; for (let i = 0; i < 64; i++) { const a = azar(i + 3) * TAU, d = Math.sqrt(azar(i + 71)), X = Math.cos(a) * d * 176, Y = -222 + Math.sin(a) * d * 128; H.push([X, Y, i]); } H.sort((p, q) => p[1] - q[1]);
  for (const [X, Y, i] of H) { const o = Math.sin(t * 2.1 + i * 1.7) * .09 + Math.sin(t * 5.3 + i) * .03 * fuego, an = Math.atan2(Y + 170, X * 1.3) + (azar(i + 9) - .5) * .9; hoja(ctx, X, Y, 58 + azar(i + 5) * 26, an + o, i % 3 ? {} : { color: '#7BC05C', oscuro: '#57993F', nervio: '#C4E8A0' }); }
  if (fuego > 0) for (const [a, b, w, h, s] of [[-128, -96, 50, 150, 11], [126, -94, 50, 158, 12], [-58, -92, 46, 128, 13], [60, -90, 46, 134, 14], [2, -104, 50, 150, 15], [-92, -232, 40, 122, 16], [94, -236, 40, 126, 17], [2, -262, 42, 136, 18]]) llama(ctx, a, b, w, h * fuego, t, s, { a: .82, lw: 3 });
  chispas(ctx, 0, -260, 210, 420, t, fuego);
  ctx.restore();
}
export function chispas(ctx, x, y, w, h, t, a = 1, n = 16) { for (let i = 0; i < n; i++) { const k = (t * (.35 + azar(i) * .3) + azar(i + 30)) % 1, X = x + (azar(i + 60) - .5) * 2 * w + Math.sin(t * 3 + i * 2) * 16, Y = y + 120 - k * h, r = (5 + azar(i + 9) * 6) * (1 - k * .5); ctx.globalAlpha = a * Math.sin(Math.PI * k) * .95; ctx.fillStyle = i % 2 ? '#FFE07A' : '#FFF6CE'; ctx.fill(elipse(X, Y, r)); } ctx.globalAlpha = 1; }

// Rana cómica. Origen: suelo, bajo la panza. estira 0..1 = patas estiradas de salto.
export function rana(ctx, { x = 0, y = 0, esc = 1, rot = 0, t = 0, estira = 0, abre = 0, mirar = [0, 0], parpadeo = 0, aplasta = 0 } = {}) {
  const V = '#6DBB4A', VS = '#4C9334', VL = '#D5EFA2', cr = Math.max(0, Math.sin(t * 5)) * 6; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(esc * (1 + aplasta * .18), esc * (1 - aplasta * .2));
  for (const l of [-1, 1]) { const px = l * lerp(98, 92, estira), py = lerp(-6, 86, estira), q = new Path2D(); q.moveTo(l * 46, -36); q.quadraticCurveTo(l * lerp(128, 98, estira), lerp(-74, 14, estira), px, py); trazo(ctx, q, LINEA, 37); trazo(ctx, q, V, 25);
    const d = []; for (const k of [-.5, 0, .5]) { const an = lerp(l > 0 ? .1 : Math.PI - .1, Math.PI / 2, estira * .8) + k; d.push([px, py, px + Math.cos(an) * 30, py + Math.sin(an) * 24, 7], [px + Math.cos(an) * 32, py + Math.sin(an) * 26, 9]); } racimo2(ctx, d, V); }
  pinta(ctx, suave([[0, -128], [58, -112], [88, -62], [72, -14], [0, 2], [-72, -14], [-88, -62], [-58, -112]]), { fill: V, sombra: VS, dx: -9, dy: -9, dentro: () => { ctx.fillStyle = VL; ctx.fill(elipse(0, -24, 54 + cr, 44)); for (const [a, b, r] of [[-60, -92, 8], [62, -84, 9], [70, -52, 6]]) { ctx.fillStyle = VS; ctx.fill(elipse(a, b, r)); } } });
  for (const l of [-1, 1]) { const q = new Path2D(); q.moveTo(l * 52, -40); q.quadraticCurveTo(l * lerp(66, 92, estira), lerp(-20, -96, estira), l * lerp(44, 112, estira), lerp(-2, -134, estira)); trazo(ctx, q, LINEA, 27); trazo(ctx, q, V, 16); const hx = l * lerp(44, 112, estira), hy = lerp(-2, -134, estira); racimo2(ctx, [[hx - 12, hy, 7], [hx, hy - 4 * estira + 2, 8], [hx + 12, hy, 7]], V);
    pinta(ctx, elipse(l * 42, -132, 31, 32), { fill: V, sombra: VS, dx: -5, dy: -5 }); if (parpadeo > .6) { const z = new Path2D(); z.moveTo(l * 42 - 18, -130); z.quadraticCurveTo(l * 42, -120, l * 42 + 18, -130); trazo(ctx, z, LINEA, 6); } else { pinta(ctx, elipse(l * 42, -133, 21, 22), { fill: '#FFFDF6', lw: 4 }); ctx.fillStyle = '#23160f'; ctx.fill(elipse(l * 42 + mirar[0] * 8, -133 + mirar[1] * 8, 12, 13)); ctx.fillStyle = '#fff'; ctx.fill(elipse(l * 42 - 4 + mirar[0] * 8, -138 + mirar[1] * 8, 4.5)); } ctx.globalAlpha = .6; ctx.fillStyle = '#F08A72'; ctx.fill(elipse(l * 58, -74, 13, 8)); ctx.globalAlpha = 1; }
  if (abre > .1) pinta(ctx, suave([[-48, -84, 1], [0, -76], [48, -84, 1], [28, -84 + 44 * abre], [0, -84 + 56 * abre], [-28, -84 + 44 * abre]]), { fill: '#7A2230', lw: 6, dentro: () => { ctx.fillStyle = '#E8746F'; ctx.fill(elipse(0, -84 + 54 * abre, 26, 15)); } });
  else { const q = new Path2D(); q.moveTo(-50, -86); q.quadraticCurveTo(0, -56, 50, -86); trazo(ctx, q, LINEA, 6.5); }
  ctx.restore();
}
function racimo2(ctx, ps, fill) { for (const [c, e] of [[LINEA, 6], [fill, 0]]) { ctx.fillStyle = ctx.strokeStyle = c; ctx.lineCap = 'round'; for (const q of ps) { ctx.beginPath(); if (q.length === 3) { ctx.arc(q[0], q[1], q[2] + e, 0, TAU); ctx.fill(); } else { ctx.moveTo(q[0], q[1]); ctx.lineTo(q[2], q[3]); ctx.lineWidth = (q[4] + e) * 2; ctx.stroke(); } } } }
// Plato hondo de sopa. dentro(ctx) queda entre el borde de atrás y el de adelante.
export function sopa(ctx, { x = 0, y = 0, esc = 1, t = 0, dentro } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(esc, esc); ctx.fillStyle = 'rgba(90,40,20,.25)'; ctx.fill(elipse(0, 4, 170, 20));
  pinta(ctx, elipse(0, -124, 196, 46), { fill: '#A54E2B', lw: 6.5 }); const s = elipse(0, -112, 178, 36); pinta(ctx, s, { fill: '#E9A23B', lw: 5, dentro: () => { for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#F6C766', '#D9772E', '#7FB24E'][i % 3]; ctx.fill(elipse((azar(i) - .5) * 300, -112 + (azar(i + 9) - .5) * 44 + Math.sin(t * 3 + i) * 2, 14 + azar(i + 4) * 10, 6)); } } });
  if (dentro) { ctx.save(); const r = new Path2D(); r.moveTo(-900, -2400); r.lineTo(900, -2400); r.lineTo(900, -118); r.lineTo(186, -118); r.bezierCurveTo(120, -66, -120, -66, -186, -118); r.lineTo(-900, -118); r.closePath(); ctx.clip(r); dentro(ctx); ctx.restore(); }
  pinta(ctx, suave([[-196, -124, 1], [-120, -88], [0, -78], [120, -88], [196, -124, 1], [170, -46], [96, 0, 1], [-96, 0, 1], [-170, -46]]), { fill: '#C9683F', sombra: '#A54E2B', dx: -12, dy: -12, lw: 6.5, dentro: () => { const z = new Path2D(); for (let i = -9; i <= 9; i++) i === -9 ? z.moveTo(i * 24, -46) : z.lineTo(i * 24, -46 + (i % 2 ? -18 : 6) + 10 * (1 - (i / 9) ** 2)); trazo(ctx, z, '#FFE0A3', 8); } });
  ctx.restore();
}
// Mariquita (vaquita) con cara: camina tranquila por la hoja. Mira hacia la derecha.
export function mariquita(ctx, x, y, esc, t, { camina = 1, rot = 0, mirar = [0, 0], feliz = 0, parpadeo = 0, saluda = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(esc, esc); const b = Math.abs(Math.sin(t * 9)) * 3 * camina;
  for (let i = 0; i < 3; i++) { const p = Math.sin(t * 18 + i * 2.1) * 9 * camina, q = new Path2D(); q.moveTo(-34 + i * 30, -14); q.lineTo(-38 + i * 32 + p, 2 - Math.max(0, Math.cos(t * 18 + i * 2.1)) * 7 * camina); trazo(ctx, q, '#2A1A16', 8); }
  ctx.translate(0, -b); const s = saluda * (Math.sin(t * 16) * .35 - 1.1); if (saluda) { const q = new Path2D(); q.moveTo(40, -26); q.lineTo(40 + Math.cos(s) * 40, -26 + Math.sin(s) * 40); trazo(ctx, q, '#2A1A16', 9); }
  for (const l of [-1, 1]) { const q = new Path2D(), v = Math.sin(t * 4 + l) * 5; q.moveTo(58 + l * 8, -66); q.quadraticCurveTo(62 + l * 14, -88, 62 + l * 22 + v, -98); trazo(ctx, q, '#2A1A16', 6); ctx.fillStyle = '#2A1A16'; ctx.fill(elipse(62 + l * 22 + v, -100, 7)); }
  pinta(ctx, elipse(58, -40, 33, 34), { fill: '#3B2721', lw: 6 });
  const c = suave([[-66, -6, 1], [-62, -50], [-22, -86], [22, -80], [46, -44], [48, -6, 1]]); pinta(ctx, c, { fill: '#E23B34', sombra: '#B3252A', dx: -8, dy: -9, luz: '#FF7A6B', lx: 6, ly: 8, dentro: () => { ctx.fillStyle = '#2A1A16'; for (const [a, d, r] of [[-38, -30, 11], [-10, -56, 12], [18, -30, 11], [-14, -12, 9], [30, -62, 9]]) ctx.fill(elipse(a, d, r)); } });
  for (const l of [-1, 1]) { const ex = 62 + l * 13, ey = -46; if (feliz > .5 || parpadeo > .6) { const q = new Path2D(); q.moveTo(ex - 9, ey + 2); q.quadraticCurveTo(ex, ey + (feliz > .5 ? -12 : 9), ex + 9, ey + 2); trazo(ctx, q, '#FFF6E6', 5); } else { ctx.fillStyle = '#FFFDF6'; ctx.fill(elipse(ex, ey, 11, 13)); ctx.fillStyle = '#1b0f0b'; ctx.fill(elipse(ex + mirar[0] * 5, ey + mirar[1] * 5, 6, 7)); ctx.fillStyle = '#fff'; ctx.fill(elipse(ex - 2 + mirar[0] * 5, ey - 3 + mirar[1] * 5, 2.4)); } }
  const m = new Path2D(); m.arc(63, -29, 9, .15, Math.PI - .15); trazo(ctx, m, '#FFF6E6', 4.5); ctx.restore();
}
