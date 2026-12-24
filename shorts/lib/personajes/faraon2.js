// El faraón nuevo: larguirucho, uniceja, narizón y con una corona altísima. Origen: suelo, entre los pies.
import { LINEA, lerp, suave, elipse, pinta, trazo } from '../dibujo.js';
import { cara } from '../cara.js';
import { brazo, pie, pierna } from '../cuerpo.js';

export const PIEL = '#B9804E', SOMBRA = '#9D6637', ORO = '#F7C042', ORO_S = '#D2922A', VIOLA = '#7B4FA6', VIOLA_S = '#5D3785', ROJO = '#D5473A', ROJO_S = '#A93129', BLANCO = '#FFF8E8', BLANCO_S = '#DCCFBB';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 37, ojoY: -10, ojoRx: 22, ojoRy: 22, irisR: 11.5, iris: '#3A2415', irisLuz: '#80512F', kohl: true, parpadoColor: '#4FA79B',
  mejilla: '#D8603F', mejX: 24, mejY: 42, mejR: 17, cejaY: -43, cejaLargo: 74, cejaArco: 5, cejaGrosor: 16, cejaColor: '#231a1c',
  nariz: 'grande', narizY: 24, lineaNariz: '#8A4B26', bocaY: 101, bocaAncho: 24, pestanas: 0, desp: 12,
  dibujaNariz(ctx, x, y) { pinta(ctx, suave([[x - 10, y - 38], [x + 10, y - 38], [x + 17, y - 4], [x + 25, y + 18], [x + 17, y + 40], [x, y + 57], [x - 17, y + 40], [x - 25, y + 18], [x - 17, y - 4]]), { fill: '#C78D59', sombra: SOMBRA, dx: -5, dy: -6, lw: 5.5 }); for (const l of [-1, 1]) { const q = new Path2D(); q.arc(x + l * 14, y + 34, 5, Math.PI * 1.05, Math.PI * 1.9); trazo(ctx, q, LINEA, 4); } },
};
export function cabezaFaraon2(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 7, s = Math.sin(t * 2.1) * 3 + (p.meneo ?? 0) * 12, co = Math.sin(t * 1.7) * .02 + (p.corona ?? 0), cy = p.coronaY ?? 0;
  for (const l of [-1, 1]) { ctx.save(); ctx.translate(l * 74 - g, 0); ctx.rotate(l * (.12 + Math.sin(t * 2.6 + l) * .03)); pinta(ctx, suave([[0, -26], [l * 30, -38], [l * 43, -8], [l * 30, 26], [l * 6, 34]]), { fill: PIEL, sombra: SOMBRA, dx: -4, dy: -5, lw: 5.5 }); const o = new Path2D(); o.moveTo(l * 12, -14); o.quadraticCurveTo(l * 34, -22, l * 28, 8); trazo(ctx, o, SOMBRA, 5); pinta(ctx, elipse(l * 20, 42, 9, 11), { fill: ORO, lw: 4.5 }); ctx.restore(); }
  pinta(ctx, suave([[0, -104], [54, -92], [80, -38], [80, 26], [66, 84], [44, 130], [0, 146], [-44, 130], [-66, 84], [-80, 26], [-80, -38], [-54, -92]]), { fill: PIEL, sombra: SOMBRA, dx: -8, dy: -9 });
  // barba postiza larguísima, enroscada en la punta
  ctx.save(); ctx.translate(g * 1.3, 134); ctx.rotate(-s * .035 + (p.barba ?? 0));
  pinta(ctx, suave([[-10, -8], [10, -8], [13, 40], [17, 84], [32, 100], [44, 92], [50, 104], [36, 124], [12, 122], [-6, 100], [-13, 44]]), { fill: VIOLA, sombra: VIOLA_S, dx: -5, dy: -4, lw: 5.5, dentro: () => { ctx.strokeStyle = ORO; ctx.lineWidth = 7; for (const y of [8, 28, 48, 68, 88]) { ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(50, y + 5); ctx.stroke(); } } }); ctx.restore();
  cara(ctx, C, p);
  // corona doble: blanca adentro, roja afuera
  ctx.save(); ctx.translate(g * .3, -62 + cy); ctx.rotate(co);
  pinta(ctx, suave([[-54, -40], [-60, -130], [-34, -214], [-15, -244], [-19, -268], [0, -290], [19, -268], [15, -244], [34, -214], [60, -130], [54, -40]]), { fill: BLANCO, sombra: BLANCO_S, dx: -10, dy: -6 });
  pinta(ctx, suave([[-84, 14, 1], [-92, -40], [-106, -124, 1], [-60, -98], [0, -86], [60, -98], [106, -124, 1], [92, -40], [84, 14, 1], [44, -8], [0, -14], [-44, -8]]), { fill: ROJO, sombra: ROJO_S, dx: -8, dy: -8, luz: '#EE7A64', lx: 0, ly: 7 });
  pinta(ctx, suave([[-86, 18, 1], [-44, -4], [0, -10], [44, -4], [86, 18, 1], [89, -10, 1], [46, -32], [0, -38], [-46, -32], [-89, -10, 1]]), { fill: ORO, sombra: ORO_S, dx: 0, dy: -8, luz: '#FFE28A', lx: 0, ly: 6, lw: 5.5 });
  // cobrita aburrida, con la lengua afuera
  const c = Math.sin(t * 2.4) * 4; const le = new Path2D(); le.moveTo(c, -84); le.lineTo(c + 2, -70 + Math.sin(t * 5) * 3); trazo(ctx, le, LINEA, 9); trazo(ctx, le, '#E8566B', 5);
  pinta(ctx, suave([[-10, -24], [-13, -52], [-26 + c, -76], [-19 + c, -104], [c, -112], [19 + c, -104], [26 + c, -76], [13, -52], [10, -24]]), { fill: ORO, sombra: ORO_S, dx: -5, dy: -5, lw: 5.5 });
  for (const l of [-1, 1]) { ctx.fillStyle = '#241a1a'; ctx.beginPath(); ctx.arc(l * 9 + c, -90, 5, 0, Math.PI); ctx.fill(); const q = new Path2D(); q.moveTo(l * 9 - 7 + c, -90); q.lineTo(l * 9 + 7 + c, -90); trazo(ctx, q, '#241a1a', 3.5); }
  trazo(ctx, le, '#E8566B', 5); ctx.restore();
}
export function faraon2(ctx, p = {}) {
  const t = p.t ?? 0, r = Math.sin(t * 2.4) * 2.6 + (p.infla ?? 0) * 8, v = Math.sin(t * 1.9) * 4;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  for (const [l, q] of [[-1, p.pieI ?? [-36, -10]], [1, p.pieD ?? [36, -10]]]) { pierna(ctx, [l * 28, -240], [q[0], q[1] - 16], { piel: PIEL, grosor: 23, rodilla: l * 5 }); pie(ctx, q[0], q[1], l, { piel: PIEL, correa: ORO, suela: ORO_S }); }
  ctx.save(); ctx.translate(0, -240); ctx.rotate(p.torso ?? 0); ctx.translate(0, 240 + (p.baja ?? 0));
  const arm = (l, solo = false) => brazo(ctx, { soloAntebrazo: solo, hombro: [l * 66, -486 + r], mano: (l < 0 ? p.manoI : p.manoD) ?? [l * 74, -318], L1: 116, L2: 112, doblez: (l < 0 ? p.codoI : p.codoD) ?? 0, cuerpo: l, grosor: 25, piel: PIEL, lado: l * (p.pulgar ?? 1), pose: (l < 0 ? p.poseI : p.poseD) ?? 'puno', angMano: (l < 0 ? p.angI : p.angD) ?? 0, pulsera: [[.36, ORO], [.88, VIOLA]] });
  arm(-1); arm(1);
  // túnica angosta con faldón en pico
  pinta(ctx, suave([[-40, -534 + r], [40, -534 + r], [80, -504 + r], [70, -430], [52, -350], [66, -270], [92 + v, -166, 1], [40 + v, -156], [v, -134, 1], [-40 + v, -156], [-92 + v, -166, 1], [-66, -270], [-52, -350], [-70, -430], [-80, -504 + r]]), { fill: BLANCO, sombra: BLANCO_S, dx: -12, dy: -8, dentro: () => { for (const [a, c] of [[-34, -62], [-16, -28], [16, 28], [34, 62]]) { const q = new Path2D(); q.moveTo(a, -308); q.quadraticCurveTo(a * 1.2, -240, c + v, -172); trazo(ctx, q, '#CFC0A6', 4.5); } } });
  pinta(ctx, suave([[-56, -354, 1], [0, -342], [56, -354, 1], [60, -318, 1], [0, -306], [-60, -318, 1]]), { fill: VIOLA, sombra: VIOLA_S, dx: -3, dy: -7, lw: 5.5 });
  pinta(ctx, suave([[-17, -318, 1], [17, -318, 1], [25 + v, -186, 1], [v, -168, 1], [-25 + v, -186, 1]]), { fill: VIOLA, sombra: VIOLA_S, dx: -5, dy: -5, lw: 5.5, dentro: () => { ctx.strokeStyle = ORO; ctx.lineWidth = 7; for (const y of [-286, -258, -230]) { ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(50, y); ctx.stroke(); } } });
  pinta(ctx, elipse(0, -330, 17, 17), { fill: ORO, sombra: ORO_S, dx: -4, dy: -4, luz: '#FFE28A', lx: 3, ly: 4, lw: 5.5 });
  arm(-1, true); arm(1, true);
  // cuello flaco y collar
  pinta(ctx, suave([[-20, -600 + r], [20, -600 + r], [24, -520 + r], [-24, -520 + r]]), { fill: PIEL, sombra: SOMBRA, dx: 0, dy: 26, lw: 5.5 });
  pinta(ctx, suave([[-34, -548 + r], [34, -548 + r], [96, -516 + r], [78, -466 + r], [40, -440 + r], [0, -432 + r], [-40, -440 + r], [-78, -466 + r], [-96, -516 + r]]), { fill: ORO, sombra: ORO_S, dx: -6, dy: -6, dentro: () => { for (const [rx, ry, c] of [[80, 92, VIOLA], [58, 68, ROJO], [38, 44, VIOLA]]) { const q = new Path2D(); q.ellipse(0, -542 + r, rx, ry, 0, 0, Math.PI); trazo(ctx, q, c, 9); } } });
  ctx.save(); ctx.translate(p.cabX ?? 0, -706 + r * 1.2 + (p.cabY ?? 0)); ctx.translate(0, 120); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -120); cabezaFaraon2(ctx, p); ctx.restore();
  if (p.frenteI) arm(-1); if (p.frenteD) arm(1);
  ctx.restore(); ctx.restore();
}
