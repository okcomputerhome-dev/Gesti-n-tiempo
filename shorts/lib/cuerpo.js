// Brazos, manos, piernas y pies comunes a todos los personajes.
import { LINEA, clamp, lerp, suave, elipse, pinta, trazo, racimo, tubo } from './dibujo.js';

// Mano con cuatro dedos y pulgar. Apunta hacia +x desde la muñeca; el pulgar va hacia -y si lado = 1.
export function mano(ctx, x, y, ang, { pose = 'suave', piel, lado = 1, esc = 1, lw = 5.5 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(esc, esc * lado);
  const dedo = (a, bx, by, L, r) => [bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L, r];
  let ps, lineas = [];
  if (pose === 'abierta') ps = [[0, 0, 15, 0, 17], dedo(-.5, 20, -9, 25, 6.6), dedo(-.14, 25, -3, 27, 6.8), dedo(.2, 24, 5, 25, 6.6), dedo(.58, 18, 11, 20, 6), dedo(-1.3, 7, -9, 24, 7)];
  else if (pose === 'puno') { ps = [[4, 0, 17, 0, 19], [10, -13, 24, -12, 8]]; lineas = [[27, -3, 34, -3], [27, 5, 33, 6]]; }
  else if (pose === 'senala') { ps = [[3, 0, 16, 2, 17.5], [18, -8, 50, -10, 7], [6, -13, 20, -19, 7]]; lineas = [[25, 5, 32, 5]]; }
  else { ps = [[0, 0, 15, 0, 16], [20, -9, 45, -9, 6.6], [22, -2, 50, 0, 6.8], [20, 5, 47, 9, 6.6], [15, 10, 38, 17, 6], [5, -9, 22, -24, 6.8]]; lineas = [[32, -5, 46, -4.4], [32, 3.2, 48, 5], [29, 10, 42, 13.4]]; }
  racimo(ctx, ps, { fill: piel, lw: lw });
  for (const [a, b, c, d] of lineas) { const q = new Path2D(); q.moveTo(a, b); q.lineTo(c, d); trazo(ctx, q, LINEA, 3); }
  ctx.restore();
}

// Sin 'doblez' explícito, el codo busca salir hacia afuera y hacia abajo, como un codo real.
function dosHuesos(h, m, L1, L2, doblez, lado) {
  let dx = m[0] - h[0], dy = m[1] - h[1], d = Math.hypot(dx, dy) || 1; const max = (L1 + L2) * .985;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const a = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), bas = Math.atan2(dy, dx);
  const nota = (s) => lado * Math.cos(bas + a * s) + .6 * Math.sin(bas + a * s);
  const b = bas + a * (doblez || (nota(1) >= nota(-1) ? 1 : -1));
  return { codo: [h[0] + Math.cos(b) * L1, h[1] + Math.sin(b) * L1], muneca: [h[0] + dx, h[1] + dy] };
}
function curva(h, c, m, N = 20) {
  const k = [2 * c[0] - (h[0] + m[0]) / 2, 2 * c[1] - (h[1] + m[1]) / 2], q = [lerp(c[0], k[0], .62), lerp(c[1], k[1], .62)], r = [];
  for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t; r.push([u * u * h[0] + 2 * u * t * q[0] + t * t * m[0], u * u * h[1] + 2 * u * t * q[1] + t * t * m[1]]); }
  return r;
}
const enCurva = (pts, t) => { const f = clamp(t) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; };
const trozo = (pts, a, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => enCurva(pts, lerp(a, b, i / n)));
function linea(ctx, pts, color, w, tapa = 'round') { const q = new Path2D(); pts.forEach((p, i) => i ? q.lineTo(p[0], p[1]) : q.moveTo(p[0], p[1])); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = tapa; ctx.stroke(q); }

export function brazo(ctx, { hombro, mano: m, L1 = 112, L2 = 108, doblez = 0, cuerpo = 1, grosor = 32, piel, sombra, pose = 'suave', angMano = null, lado = 1, escMano = 1, manga, pulsera, lw = 6, soloAntebrazo = false, union }) {
  const { codo, muneca } = dosHuesos(hombro, m, L1, L2, doblez, cuerpo), pts = curva(hombro, codo, muneca), n = pts.length;
  const ang = Math.atan2(pts[n - 1][1] - pts[n - 4][1], pts[n - 1][0] - pts[n - 4][0]) + (angMano ?? 0);
  // Con el codo doblado la manga se recoge, así no se pliega sobre sí misma.
  if (manga) { const recto = Math.hypot(muneca[0] - hombro[0], muneca[1] - hombro[1]) / (L1 + L2); manga = { ...manga, ribete: manga.sinPuno && recto < .72 ? null : manga.ribete, largo: Math.min(manga.largo, lerp(.4, manga.largo, clamp((recto - .5) / .4))) }; }
  // Segunda pasada opcional: repite solo el antebrazo para que quede por delante (collar, bebé en brazos).
  const ini = manga ? Math.round(manga.largo * 20) : 10, tr = soloAntebrazo ? pts.slice(ini + 1) : pts, tapa = soloAntebrazo ? 'butt' : 'round';
  linea(ctx, tr, LINEA, grosor + lw * 2 - 2, tapa);
  mano(ctx, muneca[0], muneca[1], ang, { pose, piel, lado, esc: escMano });
  linea(ctx, soloAntebrazo ? pts.slice(ini) : pts, piel, grosor - 2, tapa);
  if (pulsera) for (const [t, color] of pulsera) if (!soloAntebrazo || t > .6) { linea(ctx, trozo(pts, t - .055, t + .055), LINEA, grosor + 14, 'butt'); linea(ctx, trozo(pts, t - .036, t + .036), color, grosor + 6, 'butt'); }
  // Por delante solo pasa el puño de la manga, con su contorno completo.
  if (manga?.ribete && soloAntebrazo && !manga.sinPuno) pinta(ctx, tubo(pts, lerp(manga.w0, manga.w1, .84), manga.w1, manga.largo * .8, manga.largo), { fill: manga.ribete, lw: 5 });
  if (manga && !soloAntebrazo) {
    const q = tubo(pts, manga.w0, manga.w1, 0, manga.largo, true);
    pinta(ctx, q, { fill: manga.color, sombra: manga.sombra, dx: -5, dy: -9, lw });
    if (manga.ribete) pinta(ctx, tubo(pts, lerp(manga.w0, manga.w1, .84), manga.w1, manga.largo * .84, manga.largo), { fill: manga.ribete, lw: 4 });
  }
  // Une la manga con el vestido: borra el contorno interior del hombro.
  if (union && !soloAntebrazo) { ctx.save(); ctx.clip(union.forma); ctx.fillStyle = manga.color; ctx.beginPath(); ctx.arc(hombro[0] + cuerpo * union.dx, hombro[1] + union.dy, manga.w0 / 2 + union.r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  return { codo, muneca, ang };
}

export function pie(ctx, x, y, lado, { piel, correa, suela = '#8A5A34', esc = 1, giro = 0 }) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(esc * lado, esc);
  pinta(ctx, suave([[-22, 0], [-16, 11, 1], [44, 11], [50, 2], [30, -2]]), { fill: suela, lw: 5 });
  pinta(ctx, suave([[-20, -2], [-17, -24], [4, -27], [28, -17], [45, -6], [42, 4], [0, 5], [-16, 4]]), { fill: piel, lw: 5 });
  const d = new Path2D(); d.moveTo(34, -3); d.lineTo(43, -3); trazo(ctx, d, LINEA, 2.5);
  if (correa) { const c = new Path2D(); c.moveTo(2, -26); c.quadraticCurveTo(18, -10, 14, 5); c.moveTo(-17, -16); c.quadraticCurveTo(-2, -10, 14, -12); trazo(ctx, c, LINEA, 10); trazo(ctx, c, correa, 5.5); }
  ctx.restore();
}
export function pierna(ctx, cadera, tobillo, { piel, grosor = 30, rodilla = 0 }) {
  const c = [(cadera[0] + tobillo[0]) / 2 + rodilla, (cadera[1] + tobillo[1]) / 2], pts = curva(cadera, c, tobillo);
  linea(ctx, pts, LINEA, grosor + 10); linea(ctx, pts, piel, grosor);
}
