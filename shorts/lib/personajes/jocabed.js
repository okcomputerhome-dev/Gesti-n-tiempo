// Jocabed, la mamá: pañuelo celeste, vestido beige, cinturón marrón. Origen: suelo, entre los pies.
import { LINEA, suave, elipse, pinta, trazo } from '../dibujo.js';
import { cara } from '../cara.js';
import { brazo, pie } from '../cuerpo.js';

export const PIEL = '#C98755', SOMBRA = '#B16E40', PELO = '#40241B', PANO = '#8CD0EA', PANO_S = '#5FAFD2', VESTIDO = '#EBD7B0', VESTIDO_S = '#D2B684', CINTO = '#80502D';
const C = {
  piel: PIEL, sombra: SOMBRA, ojoSep: 44, ojoY: 6, ojoRx: 22, ojoRy: 27, irisR: 17.5, iris: '#5A351C', irisLuz: '#A56C3C',
  mejilla: '#E2714E', mejX: 17, mejY: 44, mejR: 19, cejaY: -38, cejaLargo: 38, cejaArco: 11, cejaGrosor: 8.5, cejaColor: PELO,
  nariz: 'boton', narizY: 32, narizR: 10, lineaNariz: '#96562F', bocaY: 64, bocaAncho: 29, labio: '#B9503F', pestanas: 2, desp: 17,
};
export function cabezaJocabed(ctx, p = {}) {
  const t = p.t ?? 0, g = (p.giro ?? 0) * 8, s = Math.sin(t * 1.7) * 5 + (p.viento ?? 0) * 26;
  if (p.capa !== 'frente') { // caída posterior del pañuelo
  pinta(ctx, suave([[-60, -120], [60, -120], [124, -30], [126, 60], [112 + s * .5, 150], [40 + s, 192], [-40 + s, 192], [-112 + s * .5, 150], [-126, 60], [-124, -30]]), { fill: PANO_S, lw: 6 });
  if (p.capa === 'atras') return; }
  pinta(ctx, suave([[-32, 60], [32, 60], [36, 132], [0, 150], [-36, 132]]), { fill: SOMBRA, lw: 0 });
  pinta(ctx, suave([[0, -108], [64, -88], [98, -30], [96, 34], [66, 86], [22, 110], [-22, 110], [-66, 86], [-96, 34], [-98, -30], [-64, -88]]), { fill: PIEL, sombra: SOMBRA, dx: -8, dy: -9 });
  // pelo partido al medio
  pinta(ctx, suave([[0, -112], [70, -92], [104, -22], [92, 6], [80, -28], [46, -62], [2 + g * .5, -80, 1], [-42, -62], [-80, -28], [-92, 6], [-104, -22], [-70, -92]]), { fill: PELO, lw: 0 });
  for (const l of [-1, 1]) { const q = new Path2D(); q.moveTo(l * 14, -88); q.quadraticCurveTo(l * 66, -72, l * 86, -26); trazo(ctx, q, '#6E4230', 4); }
  cara(ctx, C, p);
  // banda del pañuelo sobre la frente
  const banda = suave([[-112, 78], [-131, 10], [-112, -76], [-58, -132], [0, -148], [58, -132], [112, -76], [131, 10], [112, 78], [99, 16], [80, -46], [44, -82], [0, -94], [-44, -82], [-80, -46], [-99, 16]]);
  pinta(ctx, banda, { fill: PANO, sombra: PANO_S, dx: -7, dy: -11, dentro: () => { for (const [a, b, c, d, e, f] of [[-106, -30, -76, -86, -24, -116], [24, -128, 82, -104, 110, -44]]) { const q = new Path2D(); q.moveTo(a, b); q.quadraticCurveTo(c, d, e, f); trazo(ctx, q, '#C9EDF9', 6); } } });
  // punta que cae sobre el hombro
  const punta = suave([[92, 58], [122, 50], [128 + s * .3, 108], [112 + s, 178], [82 + s * 1.3, 212, 1], [66 + s, 172], [84 + s * .3, 112]]);
  pinta(ctx, punta, { fill: PANO, sombra: PANO_S, dx: -8, dy: -4, dentro: () => { const q = new Path2D(); q.moveTo(104, 80); q.quadraticCurveTo(108 + s * .4, 130, 86 + s, 186); trazo(ctx, q, PANO_S, 5); } });
}
export function jocabed(ctx, p = {}) {
  const t = p.t ?? 0, r = Math.sin(t * 2) * 2.5, v = Math.sin(t * 1.6) * 5 + (p.viento ?? 0) * 20;
  ctx.save(); ctx.translate(p.x ?? 0, p.y ?? 0); ctx.rotate(p.rot ?? 0); ctx.scale((p.esc ?? 1) * (p.flip ? -1 : 1), p.esc ?? 1);
  if (!p.sinPies) { pie(ctx, -46, -10, -1, { piel: PIEL, correa: CINTO }); pie(ctx, 46, -10, 1, { piel: PIEL, correa: CINTO }); }
  ctx.save(); ctx.translate(0, -30); ctx.rotate(p.torso ?? 0); ctx.translate(0, 30);
  const torso = suave([[-46, -500 + r], [46, -500 + r], [96, -468 + r], [92, -400], [74, -330], [104, -200], [142 + v, -36, 1], [72 + v, -22], [0 + v, -30], [-72 + v, -22], [-142 + v, -36, 1], [-104, -200], [-74, -330], [-92, -400], [-96, -468 + r]]);
  const arm = (l, soloAntebrazo = false) => brazo(ctx, { soloAntebrazo, union: { forma: torso, dx: -3, dy: -5, r: -1 }, hombro: [l * 70, -440 + r], mano: (l < 0 ? p.manoI : p.manoD) ?? [l * 122, -246], L1: 118, L2: 112, doblez: (l < 0 ? p.codoI : p.codoD) ?? 0, cuerpo: l, piel: PIEL, lado: l * (p.pulgar ?? 1), pose: (l < 0 ? p.poseI : p.poseD) ?? 'suave', angMano: (l < 0 ? p.angI : p.angD) ?? 0, manga: { w0: 62, w1: 74, largo: .66, color: VESTIDO, sombra: VESTIDO_S, ribete: '#C99A5C' } });
  const cab = (capa) => { ctx.save(); ctx.translate(p.cabX ?? 0, -612 + r * 1.3 + (p.cabY ?? 0)); ctx.translate(0, 90); ctx.rotate(p.ladeo ?? 0); ctx.translate(0, -90); cabezaJocabed(ctx, { ...p, capa }); ctx.restore(); };
  cab('atras');
  if (p.detrasI) arm(-1); if (p.detrasD) arm(1);
  pinta(ctx, torso, {
    fill: VESTIDO, sombra: VESTIDO_S, dx: -15, dy: -8, dentro: () => {
      ctx.strokeStyle = '#C99A5C'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-160 + v, -58); ctx.quadraticCurveTo(v, -40, 160 + v, -58); ctx.stroke();
      for (const [a, b, c] of [[-34, -290, -64], [22, -280, 34], [62, -250, 100], [-70, -240, -110]]) { const q = new Path2D(); q.moveTo(a, b); q.quadraticCurveTo(a + (c - a) * .3, -170, c + v, -78); trazo(ctx, q, '#C4A671', 5); }
    },
  });
  // cinturón
  pinta(ctx, suave([[-79, -346, 1], [0, -336], [79, -346, 1], [81, -310, 1], [0, -299], [-81, -310, 1]]), { fill: CINTO, sombra: '#643B1F', dx: -4, dy: -8, lw: 5.5 });
  pinta(ctx, suave([[-34, -318], [-14, -314], [-16 + v * .7, -232], [-26 + v, -214, 1], [-42 + v * .8, -234]]), { fill: CINTO, lw: 5 });
  pinta(ctx, suave([[-46, -342], [-10, -338], [-10, -300], [-46, -304]]), { fill: '#9B6538', lw: 5 });
  // cuello del vestido
  pinta(ctx, suave([[-38, -512 + r], [38, -512 + r], [30, -478 + r], [0, -446 + r], [-30, -478 + r]]), { fill: PIEL, sombra: SOMBRA, dx: 0, dy: 18, lw: 5 });
  cab('frente');
  p.entre?.(ctx, r);
  if (!p.detrasI) arm(-1); if (!p.detrasD) arm(1);
  if (p.abraza) { p.abraza(ctx, r); arm(-1, true); arm(1, true); }
  p.encima?.(ctx, r);
  ctx.restore(); ctx.restore();
}
