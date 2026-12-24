// Princesa: melena negra lisa, diadema dorada, vestido blanco, collar turquesa. Origen: suelo, entre los pies.
import { LINEA, suave, elipse, pinta, trazo } from '../dibujo.js';
import { cara } from '../cara.js';
import { brazo, pie } from '../cuerpo.js';

export const PIEL = '#BB7747', SOMBRA = '#A26135', PELO = '#1E1B26', PELO_L = '#4A4766', ORO = '#F5BE3B', ORO_S = '#D2922A', TURQ = '#2DB9B4', TURQ_S = '#1C8F92', BLANCO = '#FFFBF1', BLANCO_S = '#DFD5C8';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 45, ojoY: 6, ojoRx: 23, ojoRy: 26, irisR: 17.5, iris: '#3F2514', irisLuz: '#946034', kohl: true, parpadoColor: '#2FA9A6',
  mejilla: '#DB634A', mejX: 14, mejY: 45, mejR: 18, cejaY: -38, cejaLargo: 40, cejaArco: 11, cejaGrosor: 8, cejaColor: PELO,
  nariz: 'boton', narizY: 33, narizR: 9, lineaNariz: '#874D27', bocaY: 64, bocaAncho: 27, labio: '#C2443F', pestanas: 2, desp: 16,
};
export function cabezaPrincesa(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 8, s = Math.sin(t * 1.9) * 5 + (p.viento ?? 0) * 22;
  const melena = suave([[0, -138], [72, -120], [118, -58], [126, 20], [128 + s * .5, 100], [126 + s, 160, 1], [60 + s, 168], [0, 160], [-60 + s, 168], [-126 + s, 160, 1], [-128 + s * .5, 100], [-126, 20], [-118, -58], [-72, -120]]);
  pinta(ctx, melena, { fill: PELO, dentro: () => { for (const x of [-108, -92, 92, 108]) { const q = new Path2D(); q.moveTo(x * .96, -20); q.quadraticCurveTo(x * 1.04, 60, x + s, 150); trazo(ctx, q, PELO_L, 4.5); } } });
  pinta(ctx, suave([[-28, 60], [28, 60], [32, 140], [0, 160], [-32, 140]]), { fill: SOMBRA, lw: 0 });
  pinta(ctx, suave([[0, -106], [62, -88], [95, -30], [92, 34], [62, 84], [18, 108], [-18, 108], [-62, 84], [-92, 34], [-95, -30], [-62, -88]]), { fill: PIEL, sombra: SOMBRA, dx: -8, dy: -9 });
  // mechones laterales y cerquillo recto
  for (const l of [-1, 1]) pinta(ctx, suave([[l * 74, -96], [l * 116, -52], [l * 124, 30], [l * 125 + s * .6, 134, 1], [l * 86 + s * .5, 138, 1], [l * 88, 60], [l * 82, 0], [l * 70, -50]]), { fill: PELO, lw: 5, linea: '#120f18', dentro: () => { const q = new Path2D(); q.moveTo(l * 104, -40); q.quadraticCurveTo(l * 112, 40, l * 106 + s * .5, 124); trazo(ctx, q, PELO_L, 5); } });
  pinta(ctx, suave([[-92, -20, 1], [-104, -70], [-60, -126], [0, -136], [60, -126], [104, -70], [92, -20, 1], [46 + g * .5, -36], [0 + g * .5, -39], [-46 + g * .5, -36]]), {
    fill: PELO, lw: 5, linea: '#120f18', dentro: () => { for (const x of [-62, -34, -6, 24, 54]) { const q = new Path2D(); q.moveTo(x * .8, -96); q.lineTo(x + g * .4, -48); trazo(ctx, q, PELO_L, 4); } },
  });
  cara(ctx, C, p);
  // diadema
  pinta(ctx, suave([[-113, -58, 1], [-60, -84], [0, -92], [60, -84], [113, -58, 1], [116, -80, 1], [62, -108], [0, -117], [-62, -108], [-116, -80, 1]]), { fill: ORO, sombra: ORO_S, dx: 0, dy: -8, luz: '#FFE28A', lx: 0, ly: 6, lw: 5.5 });
  for (const x of [-78, -46, 46, 78]) pinta(ctx, elipse(x, -103 + Math.abs(x) * Math.abs(x) * .0028, 6), { fill: TURQ, lw: 3 });
  pinta(ctx, suave([[0, -152], [17, -126], [22, -104], [0, -86], [-22, -104], [-17, -126]]), { fill: ORO, sombra: ORO_S, dx: -4, dy: -5, lw: 5.5 });
  pinta(ctx, elipse(0, -110, 10, 13), { fill: TURQ, luz: '#8CEBE3', lx: 3, ly: 4, lw: 4 });
  // aretes
  for (const l of [-1, 1]) { ctx.save(); ctx.translate(l * 84, 66); ctx.rotate(Math.sin(t * 2.4 + l) * .12); pinta(ctx, elipse(0, 12, 9, 12), { fill: ORO, lw: 4 }); ctx.restore(); }
}
export function princesa(ctx, p = {}) {
  const t = p.t ?? 0, r = Math.sin(t * 1.9) * 2.4, v = Math.sin(t * 1.5) * 5 + (p.viento ?? 0) * 18;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  if (!p.sinPies) { pie(ctx, -36, -10 - Math.max(0, Math.sin(p.paso ?? 0)) * 18, p.andar ?? -1, { piel: PIEL, correa: ORO, suela: ORO_S }); pie(ctx, 36, -10 - Math.max(0, -Math.sin(p.paso ?? 0)) * 18, p.andar ?? 1, { piel: PIEL, correa: ORO, suela: ORO_S }); }
  ctx.save(); ctx.translate(0, -30); ctx.rotate(p.torso ?? 0); ctx.translate(0, 30);
  const arm = (l, soloAntebrazo = false) => brazo(ctx, { soloAntebrazo, hombro: [l * 74, -486 + r], mano: (l < 0 ? p.manoI : p.manoD) ?? [l * 124, -286], L1: 118, L2: 112, doblez: (l < 0 ? p.codoI : p.codoD) ?? 0, cuerpo: l, grosor: 29, piel: PIEL, lado: l * (p.pulgar ?? 1), pose: (l < 0 ? p.poseI : p.poseD) ?? 'suave', angMano: (l < 0 ? p.angI : p.angD) ?? 0, pulsera: [[.36, ORO], [.88, ORO], [.8, TURQ]] });
  if (p.detrasI) arm(-1); if (p.detrasD) arm(1);
  pinta(ctx, suave([[-44, -536 + r], [44, -536 + r], [88, -506 + r], [84, -440], [66, -360], [86, -230], [116 + v, -36, 1], [58 + v, -24], [v, -30], [-58 + v, -24], [-116 + v, -36, 1], [-86, -230], [-66, -360], [-84, -440], [-88, -506 + r]]), {
    fill: BLANCO, sombra: BLANCO_S, dx: -13, dy: -8, dentro: () => {
      for (const [a, c] of [[-46, -84], [-22, -44], [2, 0], [26, 44], [48, 84]]) { const q = new Path2D(); q.moveTo(a, -326); q.quadraticCurveTo(a * 1.2, -180, c + v, -60); trazo(ctx, q, '#D3C6B4', 4.5); }
      ctx.strokeStyle = ORO; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-140 + v, -54); ctx.quadraticCurveTo(v, -40, 140 + v, -54); ctx.stroke();
    },
  });
  // fajín
  pinta(ctx, suave([[-69, -374, 1], [0, -364], [69, -374, 1], [72, -340, 1], [0, -329], [-72, -340, 1]]), { fill: ORO, sombra: ORO_S, dx: -3, dy: -7, lw: 5.5 });
  pinta(ctx, suave([[-18, -340, 1], [18, -340, 1], [24 + v * .6, -196, 1], [v * .7, -182, 1], [-24 + v * .6, -196, 1]]), { fill: TURQ, sombra: TURQ_S, dx: -5, dy: -6, lw: 5, dentro: () => { for (const y of [-306, -270, -234]) { ctx.fillStyle = ORO; ctx.fillRect(-40, y, 80, 8); } } });
  pinta(ctx, elipse(0, -352, 17, 19), { fill: TURQ, luz: '#8CEBE3', lx: 4, ly: 5, lw: 5 });
  p.entre?.(ctx, r);
  if (!p.detrasI) arm(-1); if (!p.detrasD) arm(1);
  // collar ancho turquesa
  pinta(ctx, suave([[-34, -548 + r], [34, -548 + r], [98, -512 + r], [82, -462 + r], [44, -432 + r], [0, -422 + r], [-44, -432 + r], [-82, -462 + r], [-98, -512 + r]]), {
    fill: TURQ, sombra: TURQ_S, dx: -6, dy: -6, dentro: () => {
      for (const [rx, ry, col, g] of [[86, 104, ORO, 7], [64, 80, '#F3F0DC', 6], [46, 58, ORO, 7]]) { const q = new Path2D(); q.ellipse(0, -540 + r, rx, ry, 0, 0, Math.PI); trazo(ctx, q, col, g); }
      for (let i = 1; i < 10; i++) { const a = Math.PI * i / 10; ctx.fillStyle = '#E8663C'; ctx.fill(elipse(Math.cos(a) * 75, -540 + r + Math.sin(a) * 92, 4.6)); }
    },
  });
  pinta(ctx, suave([[-30, -556 + r], [30, -556 + r], [22, -524 + r], [0, -512 + r], [-22, -524 + r]]), { fill: PIEL, sombra: SOMBRA, dx: 0, dy: 18, lw: 5 });
  ctx.save(); ctx.translate(p.cabX ?? 0, -650 + r * 1.3 + (p.cabY ?? 0)); ctx.translate(0, 90); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -90); cabezaPrincesa(ctx, p); ctx.restore();
  if (!p.detrasI) arm(-1, true); if (!p.detrasD) arm(1, true);
  if (p.abraza) { p.abraza(ctx, r); arm(-1, true); arm(1, true); }
  p.encima?.(ctx, r);
  ctx.restore(); ctx.restore();
}
