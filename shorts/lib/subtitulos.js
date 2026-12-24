// Subtítulos de 3 a 5 palabras con la palabra actual resaltada.
// Zona segura de Shorts (1080x1920): arriba 288 px, abajo 672, izquierda 48, derecha 192 libres.
import { LINEA, clamp, rebote } from './dibujo.js';
const CX = 540, MAX = 690, Y = 400;
export function gruposDe(guion, tiempos) {
  const r = []; guion.escenas.forEach((e, i) => { const ws = tiempos.escenas[i].palabras; let k = 0; for (const n of e.subtitulos) { r.push({ ws: ws.slice(k, k + n), i: ws[k].i, f: ws[k + n - 1].f }); k += n; } });
  r.forEach((g, i) => { g.ini = g.i - .06; const s = r[i + 1]; g.fin = Math.min(g.f + .4, s ? s.i - .06 : 1e9); }); return r;
}
export function subtitulos(ctx, grupos, T) {
  const g = grupos.find((q) => T >= q.ini && T < q.fin); if (!g) return;
  const esc = .86 + .14 * rebote((T - g.ini) / .16); let tam = 84; const ancho = (a) => ctx.measureText(a.map((w) => w.p).join(' ')).width;
  ctx.save(); ctx.font = `${tam}px FredokaB`;
  let lin = [g.ws];
  if (ancho(g.ws) > MAX) { // parte en dos líneas equilibradas
    let mejor = 1e9; for (let k = 1; k < g.ws.length; k++) { const m = Math.max(ancho(g.ws.slice(0, k)), ancho(g.ws.slice(k))); if (m < mejor) { mejor = m; lin = [g.ws.slice(0, k), g.ws.slice(k)]; } }
    if (mejor > MAX) { tam = Math.floor(tam * MAX / mejor); ctx.font = `${tam}px FredokaB`; }
  }
  ctx.translate(CX, Y); ctx.scale(esc, esc); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; const alto = tam * 1.12, esp = ctx.measureText(' ').width;
  for (const capa of [0, 1]) lin.forEach((l, j) => { let x = -ancho(l) / 2; const y = (j - (lin.length - 1) / 2) * alto;
    for (const w of l) { if (!capa) { ctx.strokeStyle = LINEA; ctx.lineWidth = 24; ctx.strokeText(w.p, x, y + 5); } else { const on = T >= w.i - .04 && T < w.f + .06; ctx.fillStyle = on ? '#FFD84D' : '#FFFFFF'; ctx.fillText(w.p, x, y); } x += ctx.measureText(w.p).width + esp; } });
  ctx.restore(); return { lin, tam };
}
