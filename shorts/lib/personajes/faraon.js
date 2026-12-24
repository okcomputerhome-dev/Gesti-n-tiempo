// Faraón: gruñón y cómico. Bajito, panzón, con un tocado que le queda grande. Origen: suelo, entre los pies.
import { LINEA, suave, elipse, pinta, trazo } from '../dibujo.js';
import { cara } from '../cara.js';
import { brazo, pie, pierna } from '../cuerpo.js';

export const PIEL = '#C07A48', SOMBRA = '#A66236', ORO = '#F7C042', ORO_S = '#D99A2B', AZUL = '#2F6FB0', AZUL_S = '#22568C', BLANCO = '#FFF8E8', BLANCO_S = '#E2D3BA', ROJO = '#D9533A';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 43, ojoY: -6, ojoRx: 23, ojoRy: 25, irisR: 14, iris: '#3D2314', irisLuz: '#8A5630', kohl: true, parpadoColor: '#A96A9A',
  mejilla: '#DC5B3E', mejX: 32, mejY: 40, mejR: 25, cejaY: -42, cejaLargo: 58, cejaArco: 9, cejaGrosor: 17, cejaColor: '#231a1c',
  nariz: 'grande', narizY: 26, narizR: 10, lineaNariz: '#8A4B26', bocaY: 74, bocaAncho: 34, pestanas: 0, desp: 15,
  dibujaNariz(ctx, x, y) {
    pinta(ctx, suave([[x - 13, y - 34], [x + 13, y - 34], [x + 22, y - 4], [x + 37, y + 10], [x + 26, y + 27], [x, y + 31], [x - 26, y + 27], [x - 37, y + 10], [x - 22, y - 4]]), { fill: '#CC8753', sombra: SOMBRA, dx: -5, dy: -7, lw: 5.5 });
    for (const l of [-1, 1]) { const q = new Path2D(); q.arc(x + l * 14, y + 24, 5, Math.PI * 1.05, Math.PI * 1.95); trazo(ctx, q, LINEA, 4); }
  },
};
function rayas(ctx, y0, y1, paso, curva) { ctx.strokeStyle = AZUL; ctx.lineWidth = paso * .46; for (let y = y0; y < y1; y += paso) { ctx.beginPath(); ctx.moveTo(-220, y + curva); ctx.quadraticCurveTo(0, y - curva, 220, y + curva); ctx.stroke(); } }
export function cabezaFaraon(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 8, s = Math.sin(t * 2.1) * 3 + (p.meneo ?? 0) * 14, nem = p.tocado ?? 0; // tocado: cuánto se le resbala
  // tocado, parte de atrás
  pinta(ctx, suave([[0, -150 + nem], [84, -132 + nem], [134, -64], [164 + s, 34], [178 + s, 104], [120, 128], [-120, 128], [-178 + s, 104], [-164 + s, 34], [-134, -64], [-84, -132 + nem]]), { fill: ORO_S, dentro: () => rayas(ctx, -160, 140, 30, 12) });
  for (const l of [-1, 1]) { pinta(ctx, elipse(l * 110 - g, 12, 21, 27), { fill: PIEL, lw: 5.5 }); const o = new Path2D(); o.arc(l * 112 - g, 13, 10, l > 0 ? -1.4 : 1.7, l > 0 ? 1.4 : 4.6); trazo(ctx, o, SOMBRA, 4.5); }
  // cara ancha con papada
  pinta(ctx, suave([[0, -96], [68, -84], [100, -30], [116, 34], [102, 88], [58, 122], [0, 132], [-58, 122], [-102, 88], [-116, 34], [-100, -30], [-68, -84]]), { fill: PIEL, sombra: SOMBRA, dx: -9, dy: -10 });
  const pa = new Path2D(); pa.arc(0, 78, 44, Math.PI * .28, Math.PI * .72); trazo(ctx, pa, SOMBRA, 5);
  // barba postiza que se bambolea
  ctx.save(); ctx.translate(g * 1.5, 120); ctx.rotate(-s * .03 + (p.barba ?? 0));
  pinta(ctx, suave([[-12, -8], [12, -8], [15, 26], [19, 54], [28, 66], [22, 80], [0, 82], [-17, 70], [-18, 50], [-15, 26]]), { fill: AZUL, sombra: AZUL_S, dx: -5, dy: -4, lw: 5.5, dentro: () => { ctx.strokeStyle = ORO; ctx.lineWidth = 7; for (const y of [10, 28, 46, 64]) { ctx.beginPath(); ctx.moveTo(-40, y); ctx.lineTo(50, y + 6); ctx.stroke(); } } });
  ctx.restore();
  cara(ctx, C, p);
  // tocado, parte de adelante
  ctx.save(); ctx.translate(0, nem);
  pinta(ctx, suave([[-114, -40, 1], [-126, -76], [-86, -140], [0, -162], [86, -140], [126, -76], [114, -40, 1], [66, -64], [0, -72], [-66, -64]]), { fill: ORO, sombra: ORO_S, dx: -9, dy: -10, dentro: () => rayas(ctx, -160, -88, 27, -14) });
  pinta(ctx, suave([[-121, -36, 1], [-64, -62], [0, -70], [64, -62], [121, -36, 1], [122, -64, 1], [66, -90], [0, -98], [-66, -90], [-122, -64, 1]]), { fill: ORO, luz: '#FFE28A', lx: 0, ly: 7, lw: 5.5 });
  // cobrita dorada, tan gruñona como él
  const c = Math.sin(t * 3.2) * 3;
  pinta(ctx, suave([[-11, -84], [-14, -112], [-28 + c, -138], [-20 + c, -166], [0 + c, -174], [20 + c, -166], [28 + c, -138], [14, -112], [11, -84]]), { fill: ORO, sombra: ORO_S, dx: -5, dy: -5, lw: 5.5 });
  for (const l of [-1, 1]) { ctx.fillStyle = '#241a1a'; ctx.fill(elipse(l * 9 + c, -150, 3.8, 4.6)); const q = new Path2D(); q.moveTo(l * 15 + c, -160); q.lineTo(l * 4 + c, -156); trazo(ctx, q, '#241a1a', 4); }
  const bo = new Path2D(); bo.arc(c, -133, 6, Math.PI * 1.15, Math.PI * 1.85); trazo(ctx, bo, '#241a1a', 3.5);
  ctx.restore();
}
export function faraon(ctx, p = {}) {
  const t = p.t ?? 0, r = Math.sin(t * 2.6) * 3 + (p.infla ?? 0) * 10, v = Math.sin(t * 2) * 4;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  const pi = p.pieI ?? [-50, -10], pd = p.pieD ?? [50, -10];
  for (const [l, q] of [[-1, pi], [1, pd]]) { pierna(ctx, [l * 46, -110], [q[0], q[1] - 16], { piel: PIEL, grosor: 38, rodilla: l * 4 }); pie(ctx, q[0], q[1], l, { piel: PIEL, correa: ORO, suela: ORO_S, esc: 1.02 }); }
  ctx.save(); ctx.translate(0, -110); ctx.rotate(p.torso ?? 0); ctx.translate(0, 110 + (p.baja ?? 0));
  const arm = (l, soloAntebrazo = false) => brazo(ctx, { soloAntebrazo, hombro: [l * 98, -300 + r], mano: (l < 0 ? p.manoI : p.manoD) ?? [l * 158, -160], L1: 84, L2: 80, doblez: (l < 0 ? p.codoI : p.codoD) ?? 0, cuerpo: l, grosor: 36, piel: PIEL, lado: l * (p.pulgar ?? 1), pose: (l < 0 ? p.poseI : p.poseD) ?? 'puno', angMano: (l < 0 ? p.angI : p.angD) ?? 0, pulsera: [[.86, AZUL]], manga: { w0: 60, w1: 66, largo: .38, color: BLANCO, sombra: BLANCO_S, ribete: ORO } });
  // túnica sobre la panza
  const b = r * 1.4;
  pinta(ctx, suave([[-60, -344], [60, -344], [112, -310], [134 + b, -230], [140 + b, -166], [128, -112], [118 + v, -72, 1], [0 + v, -58], [-118 + v, -72, 1], [-128, -112], [-140 - b, -166], [-134 - b, -230], [-112, -310]]), {
    fill: BLANCO, sombra: BLANCO_S, dx: -15, dy: -10, dentro: () => {
      for (const x of [-92, -66, 66, 92]) { const q = new Path2D(); q.moveTo(x, -128); q.lineTo(x * 1.06 + v, -70); trazo(ctx, q, '#D0BE9F', 4.5); }
      const o = new Path2D(); o.arc(0, -196, 8, .3, 2.8); trazo(ctx, o, '#C9B593', 5);
    },
  });
  // cinturón bajo la panza y faldón
  pinta(ctx, suave([[-140 - b * .8, -158, 1], [-70, -134], [0, -126], [70, -134], [140 + b * .8, -158, 1], [134, -126, 1], [70, -102], [0, -94], [-70, -102], [-134, -126, 1]]), { fill: AZUL, sombra: AZUL_S, dx: -3, dy: -7, lw: 5.5 });
  pinta(ctx, suave([[-30, -108, 1], [30, -108, 1], [40 + v, -48, 1], [v, -34, 1], [-40 + v, -48, 1]]), { fill: ORO, sombra: ORO_S, dx: -5, dy: -5, lw: 5.5, dentro: () => { ctx.strokeStyle = ROJO; ctx.lineWidth = 7; for (const y of [-86, -66]) { ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(60, y); ctx.stroke(); } } });
  pinta(ctx, elipse(0, -112, 22, 20), { fill: ORO, sombra: ORO_S, dx: -4, dy: -4, luz: '#FFE28A', lx: 4, ly: 5, lw: 5.5 });
  arm(-1); arm(1);
  // collar
  pinta(ctx, suave([[-70, -356], [70, -356], [128, -326], [108, -274], [50, -248], [0, -240], [-50, -248], [-108, -274], [-128, -326]]), {
    fill: ORO, sombra: ORO_S, dx: -6, dy: -7, dentro: () => { for (const [rx, ry, col] of [[100, 86, AZUL], [78, 64, ROJO], [58, 44, AZUL]]) { const q = new Path2D(); q.ellipse(0, -348, rx, ry, 0, 0, Math.PI); trazo(ctx, q, col, 9); } },
  });
  ctx.save(); ctx.translate(p.cabX ?? 0, -432 + r * .8 + (p.cabY ?? 0)); ctx.translate(0, 90); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -90); cabezaFaraon(ctx, p); ctx.restore();
  arm(-1, !p.frenteI); arm(1, !p.frenteD); // frenteI/frenteD: brazo completo por delante del tocado (puños en alto)
  ctx.restore(); ctx.restore();
}
