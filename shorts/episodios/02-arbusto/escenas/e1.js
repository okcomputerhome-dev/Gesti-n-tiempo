// Escena 1. Gancho: hojas verdes intactas entre llamas doradas. Una mariquita pasea como si nada.
import { W, H, trazo, LINEA, lerp, clamp, suaviza, rebote, azar } from '../../../lib/dibujo.js'; import { capa, destello } from '../../../lib/escenario.js';
import { llama, hoja, chispas, resplandor, mariquita } from '../../../lib/arbusto.js'; import { pista, parpadeo } from '../../../lib/actuacion.js';
const CL = { color: '#7BC05C', oscuro: '#57993F', nervio: '#C4E8A0' };
export default function (ctx, t, E) {
  const fu = E.w('fuego'), no = E.w('no'), ni = E.w('ni'), ho = E.w('hojita'), viva = pista(t, [[-.3, .82], [0, 1, .5], [fu, 1.18, .3], [no, 1, .5]]);
  const cam = { x: 540 + Math.sin(t * .8) * 14, y: pista(t, [[-.3, 980], [0, 950, 4]]), z: pista(t, [[-.3, 1.02], [0, 1.1, 2.6], [ni, 1.24, 1.1]]), r: Math.sin(t * .7) * .008 };
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3A2A63'); g.addColorStop(.42, '#A6483B'); g.addColorStop(1, '#FFB23E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  resplandor(ctx, 540, 1150, 1150, .8 + Math.sin(t * 9) * .05);
  capa(ctx, cam, .5, () => { for (let i = 0; i < 9; i++) llama(ctx, -60 + i * 150, 2080, 330, (1080 + azar(i) * 420) * viva, t * .8, i * 1.7, { a: .8, colores: ['#E8742A', '#F79A2B', '#FFC24A'], lw: 0 }); });
  capa(ctx, cam, .75, () => {
    // ramas con sus hojas: cada hoja nace de la rama y se mece con ella
    for (const [n, a, b, c, d, e, f, w, m] of [[0, -80, 1760, 250, 1320, 330, 640, 40, 10], [1, 1180, 1820, 830, 1380, 760, 690, 38, 10], [2, 140, 1430, 60, 1000, 90, 600, 22, 6], [3, 920, 1420, 1060, 1060, 1000, 640, 24, 7]]) {
      const s = Math.sin(t * 1.4 + n) * 12, en = (u) => [(1 - u) ** 2 * a + 2 * u * (1 - u) * c + u * u * (e + s), (1 - u) ** 2 * b + 2 * u * (1 - u) * d + u * u * f], q = new Path2D(); q.moveTo(a, b); q.quadraticCurveTo(c, d, e + s, f); trazo(ctx, q, LINEA, w + 12); trazo(ctx, q, '#8A5A34', w);
      for (let i = 0; i <= m; i++) { const u = lerp(.2, 1, i / m), [x, y] = en(u), [x2, y2] = en(Math.min(1.02, u + .02)), dir = Math.atan2(y2 - y, x2 - x), l = i === m ? 0 : i % 2 ? 1 : -1; hoja(ctx, x, y, 165 + azar(i + n * 20) * 75, dir + l * (.85 + azar(i + n * 9) * .35) + Math.sin(t * 2.1 + i * 1.3 + n) * .09 + Math.sin(t * 6 + i) * .025, { ...((i + n) % 3 ? {} : CL), lw: 6 }); }
    }
  });
  capa(ctx, cam, 1, () => {
    for (const [i, x, h] of [[0, 60, 620], [1, 250, 760], [2, 830, 760], [3, 1020, 640]]) llama(ctx, x, 1900, 250, h * viva, t, i * 2.3 + 20, { a: .93 });
    const q = new Path2D(), s = Math.sin(t * 1.5) * 8; q.moveTo(-40, 1560); q.bezierCurveTo(160, 1420, 260, 1260, 330 + s, 1130); trazo(ctx, q, LINEA, 46); trazo(ctx, q, '#8A5A34', 34);
    for (const [x, y, L, a, i] of [[120, 1440, 260, -2.3, 1], [210, 1330, 250, .55, 2], [270, 1235, 240, -1.9, 3]]) hoja(ctx, x, y, L, a + Math.sin(t * 2 + i) * .07, { ...(i % 2 ? CL : {}), lw: 7 });
    // la hoja protagonista: el fuego la rodea y ella ni se entera
    const lame = suaviza((t - no + .1) / .5) * (1 - suaviza((t - ho - .25) / .5)), tiemb = Math.exp(-Math.max(0, t - ho) * 3) * (t > ho ? Math.sin((t - ho) * 26) * .06 : 0), rot = -.24 + Math.sin(t * 1.8) * .035 + tiemb, hx = 316 + s, hy = 1140;
    for (const [i, dx, dy, h] of [[0, 110, -40, 300], [1, 235, -70, 360], [2, 360, -110, 320]]) llama(ctx, hx + dx, hy + dy + 40, 150, h * lerp(.35, 1.05, lame), t, i * 3 + 40);
    hoja(ctx, hx, hy, 520, rot, { lw: 8 });
    const paso = pista(t, [[-.3, .2], [-.3, .62, 3.3], [ni, .66, .3]]), alto = .19 * Math.sin(Math.PI * Math.min(1, paso * 1.02)), mx = hx + Math.cos(rot) * 520 * paso + Math.sin(rot) * 520 * alto, my = hy + Math.sin(rot) * 520 * paso - Math.cos(rot) * 520 * alto + 12, para = t > ni;
    mariquita(ctx, mx, my, 1.15, t, { camina: para ? 0 : 1, rot: rot + lerp(-.22, .12, paso), mirar: pista(t, [[0, [.6, 0]], [no, [.2, .9], .2], [ni - .1, [-.7, -.1], .2]]), feliz: t > ho + .1 ? 1 : 0, saluda: suaviza((t - ho + .2) / .2), parpadeo: parpadeo(t, 3) });
    for (const [i, dx, dy, h] of [[0, 30, 800, 760], [1, 175, 820, 930], [2, 330, 800, 890], [3, 480, 780, 830]]) llama(ctx, hx + dx, hy + dy, 170, h * lerp(.62, 1.02, lame), t, i * 2.7 + 60, { a: .8, lw: 3 });
    const k = clamp((t - ho) / .25); if (k > 0) for (const [i, a, b] of [[0, 150, -130], [1, 470, -190], [2, 300, 40], [3, 40, -30]]) { const kk = clamp((t - ho - i * .09) / .22); destello(ctx, hx + a, hy + b, 56 * rebote(kk) * (.75 + .25 * Math.sin(t * 7 + i * 2)), kk, '#FFFBE0'); }
    chispas(ctx, 540, 1200, 520, 1050, t, 1, 34);
  });
  capa(ctx, cam, 1.3, () => { for (const [i, x, h] of [[0, -30, 520], [1, 1110, 560], [2, 200, 330], [3, 900, 350]]) llama(ctx, x, 2010, 260, h * viva, t * 1.1, i * 1.9 + 80, { a: .9 }); });
}
