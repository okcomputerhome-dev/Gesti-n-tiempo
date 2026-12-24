// Objetos y naturaleza reutilizables: canasta, juncos, agua, palmeras.
import { LINEA, TAU, suave, elipse, pinta, trazo, azar, lerp } from './dibujo.js';

export const PAL = { arena: '#F3D59B', arenaS: '#E2B974', ocre: '#D99A3E', junco: '#6FA557', juncoS: '#4E8442', juncoC: '#96C46F', nilo: '#3E9FC4', niloC: '#7CCBE0', niloS: '#2B7FA8', cielo: '#BFE6EE', cieloB: '#FCEFD0' };
const PAJA = '#D9A252', PAJA_S = '#B97F37', PAJA_L = '#F0C57C';

// Canasta tejida. `dentro(ctx)` dibuja lo que va entre el borde de atrás y el de adelante.
export function canasta(ctx, { x = 0, y = 0, esc = 1, rot = 0, dentro, manta = true, avance = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(esc, esc);
  if (avance < 1) { // varillas sueltas que todavía sobresalen
    for (let i = -6; i <= 6; i++) { const q = new Path2D(), a = i / 6; q.moveTo(a * 110, 0); q.quadraticCurveTo(a * 165, -70, a * 190, -150 - (1 - a * a) * 26 + azar(i + 9) * 24); trazo(ctx, q, LINEA, 13); trazo(ctx, q, i % 2 ? PAJA_L : PAJA, 6.5); }
    const r = new Path2D(); r.rect(-300, 20 - 100 * avance, 600, 200); ctx.clip(r);
  } else pinta(ctx, elipse(0, -96, 176, 42), { fill: '#7A4E24', lw: 6.5 });
  if (manta && avance >= 1) pinta(ctx, suave([[-150, -96], [-96, -122], [0, -130], [96, -122], [150, -96], [90, -70], [-90, -70]]), { fill: '#FFF6E2', lw: 5 });
  if (dentro) { // lo de adentro nunca asoma por debajo del borde delantero
    ctx.save(); const r = new Path2D(); r.moveTo(-900, -2400); r.lineTo(900, -2400); r.lineTo(900, -98); r.lineTo(176, -98); r.bezierCurveTo(120, -58, -120, -58, -176, -98); r.lineTo(-900, -98); r.closePath();
    ctx.clip(r); dentro(ctx); ctx.restore();
  }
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
  if (avance < 1) { ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(esc, esc); const yb = 20 - 100 * avance, wb = lerp(112, 178, Math.min(1, avance * 1.5)), h = new Path2D(); h.moveTo(-wb, yb - 5); h.quadraticCurveTo(0, yb + 10, wb, yb - 5); trazo(ctx, h, LINEA, 21); trazo(ctx, h, '#E4B266', 11); ctx.restore(); return; }
  const b = new Path2D(); b.moveTo(-176, -98); b.bezierCurveTo(-120, -58, 120, -58, 176, -98);
  trazo(ctx, b, LINEA, 27); trazo(ctx, b, '#E4B266', 16);
  for (let i = 1; i < 18; i++) { const t = i / 18, u = 1 - t, X = u ** 3 * -176 + 3 * u * u * t * -120 + 3 * u * t * t * 120 + t ** 3 * 176, Y = u ** 3 * -98 + 3 * u * u * t * -58 + 3 * u * t * t * -58 + t ** 3 * -98, q = new Path2D(); q.moveTo(X - 5, Y + 7); q.lineTo(X + 5, Y - 7); trazo(ctx, q, '#9A652A', 4); }
  if (manta && avance >= 1) pinta(ctx, suave([[52, -84], [92, -88], [124, -76], [122, -36], [104, -16, 1], [86, -34], [66, -22, 1], [56, -48]]), { fill: '#FFF6E2', sombra: '#E3D6C3', dx: -6, dy: -5, lw: 5 });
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

export function loto(ctx, x, y, e, t, s = 0, color = '#F7A6C0') {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.8 + s) * 5); ctx.rotate(Math.sin(t * 1.3 + s) * .05); ctx.scale(e, e);
  pinta(ctx, suave([[-78, 4], [-40, -16], [30, -16], [82, 0], [50, 20], [-30, 24]]), { fill: PAL.junco, sombra: PAL.juncoS, dx: -3, dy: -7, lw: 4.5 });
  for (const [a, k] of [[-1.05, .86], [1.05, .86], [-.55, 1], [.55, 1], [0, 1.08]]) { ctx.save(); ctx.translate(0, -4); ctx.rotate(a); pinta(ctx, suave([[0, 4, 1], [-15 * k, -24], [0, -58 * k, 1], [15 * k, -24]]), { fill: color, sombra: '#E0779C', dx: -3, dy: -2, lw: 4.5 }); ctx.restore(); } ctx.restore();
}
export function vasija(ctx, x, y, e, { color = '#C9683F', oscuro = '#A54E2B', banda = '#FFE0A3', rot = 0, tipo = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(e, e);
  if (tipo === 0) for (const l of [-1, 1]) { const q = new Path2D(); q.moveTo(l * 26, -148); q.bezierCurveTo(l * 78, -150, l * 74, -92, l * 50, -86); trazo(ctx, q, LINEA, 19); trazo(ctx, q, color, 9); }
  const f = tipo === 0 ? [[-34, -168, 1], [34, -168, 1], [24, -142], [58, -88], [52, -34], [28, 0, 1], [-28, 0, 1], [-52, -34], [-58, -88], [-24, -142]] : tipo === 1 ? [[-44, -96, 1], [44, -96, 1], [40, -80], [58, -44], [30, 0, 1], [-30, 0, 1], [-58, -44], [-40, -80]] : [[-20, -150, 1], [20, -150, 1], [15, -100], [48, -50], [30, 0, 1], [-30, 0, 1], [-48, -50], [-15, -100]];
  pinta(ctx, suave(f), { fill: color, sombra: oscuro, dx: -9, dy: -4, lw: 5.5, dentro: () => { const z = new Path2D(), y0 = tipo === 1 ? -46 : -66; for (let i = -5; i <= 5; i++) i === -5 ? z.moveTo(i * 13, y0) : z.lineTo(i * 13, y0 + (i % 2 ? -13 : 5)); trazo(ctx, z, banda, 6); ctx.fillStyle = banda; ctx.fillRect(-80, y0 + 18, 160, 6); } });
  pinta(ctx, elipse(0, f[0][1], Math.abs(f[0][0]) + 5, 9), { fill: oscuro, lw: 5 }); ctx.restore();
}
export function moneda(ctx, x, y, r, giro = 0) { const k = Math.abs(Math.cos(giro)); ctx.save(); ctx.translate(x, y); pinta(ctx, elipse(0, 0, Math.max(5, r * k), r), { fill: '#F7C042', sombra: '#D2922A', dx: -4, dy: -4, luz: '#FFE28A', lx: 4, ly: 5, lw: 4.5 }); if (k > .5) trazo(ctx, elipse(0, 0, r * k * .55, r * .55), '#C98A25', 3.5); ctx.restore(); }
export function bolsa(ctx, x, y, e, { rot = 0, aplasta = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(e * (1 + aplasta * .22), e * (1 - aplasta * .22));
  pinta(ctx, suave([[-30, -150], [-46, -186], [-14, -172], [0, -192], [16, -172], [48, -184], [30, -150]]), { fill: '#A8562F', lw: 5.5 });
  pinta(ctx, suave([[-26, -142], [26, -142], [78, -84], [84, -30], [52, 0], [-52, 0], [-84, -30], [-78, -84]]), { fill: '#C46A3B', sombra: '#A0502A', dx: -11, dy: -9, lw: 6 });
  pinta(ctx, suave([[-34, -152], [34, -152], [36, -134], [-36, -134]]), { fill: '#F7C042', lw: 5 }); moneda(ctx, 0, -64, 29); ctx.restore();
}
export function conejo(ctx, x, y, e, t, s = 0) {
  const o = Math.sin(t * 5 + s) * .12, c = ['#F6E7D2', '#D9B48A', '#FFFFFF', '#C8A07A'][Math.floor(azar(s) * 4)]; ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  for (const l of [-1, 1]) { ctx.save(); ctx.translate(l * 17, -92); ctx.rotate(l * .16 + o); pinta(ctx, elipse(0, -38, 14, 42), { fill: c, lw: 5 }); ctx.fillStyle = '#F2A9A4'; ctx.fill(elipse(0, -34, 6, 27)); ctx.restore(); }
  pinta(ctx, suave([[-46, 0, 1], [-50, -30], [-46, -76], [0, -106], [46, -76], [50, -30], [46, 0, 1]]), { fill: c, sombra: 'rgba(140,90,50,.22)', dx: -7, dy: -5, lw: 5 });
  for (const l of [-1, 1]) { ctx.fillStyle = '#2a1a14'; ctx.fill(elipse(l * 19, -66, 6.5, 8.5)); ctx.fillStyle = '#fff'; ctx.fill(elipse(l * 19 - 2, -69, 2.4)); ctx.fillStyle = 'rgba(240,120,110,.5)'; ctx.fill(elipse(l * 31, -50, 8, 5)); }
  ctx.fillStyle = '#E37E7A'; ctx.fill(elipse(0, -54, 6, 4.5)); const q = new Path2D(); q.moveTo(-8, -43); q.quadraticCurveTo(-4, -37, 0, -45); q.quadraticCurveTo(4, -37, 8, -43); trazo(ctx, q, LINEA, 3.5); pinta(ctx, suave([[-6, -39], [6, -39], [5, -29], [-5, -29]]), { fill: '#fff', lw: 2.5 }); ctx.restore();
}
// Papiro que se desenrolla: largo en px.
export function papiro(ctx, x, y, w, largo, t) {
  if (largo < 4) return; ctx.save(); ctx.translate(x, y); const v = Math.sin(t * 3) * 6, h = largo;
  pinta(ctx, suave([[-w / 2, 0, 1], [w / 2, 0, 1], [w / 2 + v * .4, h * .5], [w / 2 + v, h, 1], [-w / 2 + v, h, 1], [-w / 2 + v * .4, h * .5]]), { fill: '#F9E6B8', sombra: '#E2C27F', dx: -9, dy: -4, lw: 5.5, dentro: () => {
    for (let i = 0; i < 4; i++) { const yy = 46 + i * 34; const q = new Path2D(); q.moveTo(-w * .34, yy); for (let k = 0; k < 6; k++) q.quadraticCurveTo(-w * .34 + (k + .5) * w * .113, yy + (k % 2 ? 9 : -9), -w * .34 + (k + 1) * w * .113, yy); trazo(ctx, q, i === 0 ? '#C2492F' : '#9C7440', 6); }
    pinta(ctx, elipse(v * .7, 232, 40), { fill: '#D9533A', sombra: '#B23C27', dx: -5, dy: -5, lw: 5 }); for (const l of [-1, 1]) { ctx.fillStyle = '#5E1D12'; ctx.fill(elipse(l * 12 + v * .7, 226, 4.5, 5.5)); const q = new Path2D(); q.moveTo(l * 21 + v * .7, 213); q.lineTo(l * 6 + v * .7, 219); trazo(ctx, q, '#5E1D12', 5); } const b = new Path2D(); b.arc(v * .7, 252, 11, Math.PI * 1.15, Math.PI * 1.85); trazo(ctx, b, '#5E1D12', 5);
  } });
  for (const [yy, vv] of [[0, 0], [h, v]]) { pinta(ctx, suave([[-w / 2 - 12 + vv, yy - 15], [w / 2 + 12 + vv, yy - 15], [w / 2 + 12 + vv, yy + 15], [-w / 2 - 12 + vv, yy + 15]]), { fill: '#EBCB8A', sombra: '#CFA45C', dx: 0, dy: -8, lw: 5.5 }); for (const l of [-1, 1]) pinta(ctx, elipse(l * (w / 2 + 20) + vv, yy, 11), { fill: '#B5762F', lw: 5 }); } ctx.restore();
}
