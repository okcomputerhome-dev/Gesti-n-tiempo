// Escena 8. Los hermanos caminan hacia Egipto con la luz que los acompaña. Al final, ¡una rana salta de la sopa del faraón!
import { W, H, LINEA, suave, elipse, pinta, trazo, lerp, clamp, suaviza, rebote, azar } from '../../../lib/dibujo.js'; import { capa, polvo } from '../../../lib/escenario.js';
import { moises, aaron, oveja, faraon2 } from '../../../lib/personajes/index.js'; import { resplandor, chispas, llama, sopa, rana } from '../../../lib/arbusto.js'; import { parpadeo, pista, gesto, zancada } from '../../../lib/actuacion.js'; import { desierto, arenaVuela, rodadora, roca, sombra, palacio, vasija } from '../comun.js';
function camino(ctx, t, E) {
  const fu = E.w('fuertes'), se = E.w('sino'), di = E.w('dios'), no = E.w('nosotros'), fin = E.w('y') - .15, V = 150, dist = V * (t + 1), e = 1.04, Y = 1600;
  const cam = { x: 540 + Math.sin(t * .7) * 7, y: pista(t, [[-.3, 975], [fin - .3, 930, .6]]), z: pista(t, [[-.3, 1.07], [-.3, 1.0, 3], [di, 1.05, 1.6]]) * (1 + .5 * suaviza((t - fin + .15) / .5)), r: Math.sin(t * .6) * .004 };
  desierto(ctx, t, cam, { hora: 'ocaso', ox: dist, solXY: [760, 760], solR: 110, monte: false, pir: [[985, 1.15], [545, 1.75], [90, 1.0]] });
  const luz = .3 + suaviza((t - di + .1) / .5) * .7;
  capa(ctx, cam, 1, () => {
    for (let i = 0; i < 3; i++) roca(ctx, (((i * 820 + 700 - dist) % 2460) + 2460) % 2460 - 500, 1240 + i * 18, .5 + azar(i) * .3, '#C98E68', '#A06C52'); rodadora(ctx, 1500 - ((t * 330) % 2100), 1310, 40, t);
    // la luz del arbusto los acompaña: resplandor y chispas, sin figura
    resplandor(ctx, 540, Y - 420, 760, luz * (.55 + .06 * Math.sin(t * 3)), '255,234,150'); for (let i = 0; i < 26; i++) { const u = (azar(i) + t * .22) % 1, a = i * 2.4 + t * 1.3; ctx.globalAlpha = luz * Math.sin(Math.PI * u) * .95; ctx.fillStyle = i % 2 ? '#FFFBE6' : '#FFE07A'; ctx.fill(elipse(540 + Math.cos(a) * (300 + azar(i + 3) * 170), Y + 40 - u * 900, 6 + azar(i + 7) * 7)); } ctx.globalAlpha = 1;
    const z = zancada(dist / e, { a: 40, h: 32 }), z2 = zancada(dist / e + 70, { a: 40, h: 32 }), biceps = suaviza((t - fu + .15) / .22) * (1 - suaviza((t - se + .1) / .3)), alza = suaviza((t - no + .1) / .3), mx = 318, ax = 728, br = z.balanceo * 38, br2 = z2.balanceo * 38;
    sombra(ctx, mx, Y + 2, 165, .3); sombra(ctx, ax, Y + 2, 165, .3);
    aaron(ctx, { x: ax, y: Y - z2.brinco, esc: e, t, pieI: z2.pieI, pieD: z2.pieD, giroPieI: z2.giroPieI, giroPieD: z2.giroPieD, andar: 1, expr: gesto(t, [[-.3, 'feliz'], [fu, 'risa', .2], [se, 'ternura', .3], [no, 'feliz', .3]]), giro: pista(t, [[-.3, .5], [fu - .1, -.7, .25], [se + .2, .4, .3], [no, -.4, .3]]), mirar: pista(t, [[-.3, [.6, 0]], [fu - .1, [-.9, 0], .2], [se + .2, [.3, -.6], .3], [no, [-.6, 0], .3]]), manoI: [-122 + br2, -300], manoD: [126 + br2, -300], parpadeo: parpadeo(t, 5), viento: -.45, ladeo: Math.sin(t * 2.2) * .025 });
    moises(ctx, { x: mx, y: Y - z.brinco, esc: e, t, pieI: z.pieI, pieD: z.pieD, giroPieI: z.giroPieI, giroPieD: z.giroPieD, andar: 1, expr: gesto(t, [[-.3, 'feliz'], [fu - .1, 'picara', .2], [se - .05, 'ternura', .3], [no, 'feliz', .3]]), giro: pista(t, [[-.3, .5], [fu - .1, -.5, .2], [se, .5, .3], [no, .6, .3]]), mirar: pista(t, [[-.3, [.6, 0]], [fu - .1, [-.8, -.1], .2], [se, [.4, -.7], .3], [no, [.8, 0], .3]]), parpadeo: parpadeo(t, 4), viento: -.6 + Math.sin(t * 2) * .12, ladeo: Math.sin(t * 2) * .025 - biceps * .06, infla: biceps,
      vara: { lado: 1, ang: .03 + z.balanceo * .06 }, manoD: [152 + br * .3, -330], poseD: 'puno', manoI: [lerp(-118 + br, -214, biceps), lerp(-306, -548 + Math.sin(t * 15) * 7, biceps)], poseI: biceps > .4 ? 'puno' : 'suave', codoI: biceps > .4 ? -1 : 0 });
    const ox = 505, oy = 1712; sombra(ctx, ox, oy + 2, 134, .3); oveja(ctx, { x: ox, y: oy - Math.abs(Math.sin(t * 6.5)) * 10, esc: .84, t, paso: dist / 22, expr: gesto(t, [[-.3, 'feliz'], [fu, 'picara', .2], [se, 'dulce', .3], [no, 'feliz', .2]]), giro: t > fu && t < se ? -.5 : .3, mirar: t > fu && t < se ? [-.7, -.8] : [.5, -.2], parpadeo: parpadeo(t, 7) }); polvo(ctx, mx - 60, Y, (dist / 83) % 1, 4, 0, .8);
  });
  ctx.fillStyle = `rgba(255,226,150,${.12 * luz})`; ctx.fillRect(0, 0, W, H); arenaVuela(ctx, t, { n: 16, vel: 380, color: '#FFE6BC', a: .5, y0: 1200, dir: -1 });
}
function mesa(ctx, t, golpe) {
  const s = golpe * Math.sin(t * 46) * 6; pinta(ctx, suave([[-240, 1392 + s, 1], [1320, 1392 + s, 1], [1420, 1520 + s, 1], [-340, 1520 + s, 1]]), { fill: '#FFF3DA', sombra: '#E4CDA2', dx: 0, dy: -30, lw: 6.5 });
  const p = [[-340, 1516 + s, 1], [1420, 1516 + s, 1]]; for (let i = 16; i >= 0; i--) p.push([-340 + i * 110, 1812 + (i % 2 ? 34 : 0) + Math.sin(t * 2 + i * .9) * 9]);
  pinta(ctx, suave(p), { fill: '#7B4FA6', sombra: '#5D3785', dx: 0, dy: -26, lw: 6.5, dentro: () => { for (let i = 0; i < 17; i++) { const x = -330 + i * 110, q = new Path2D(); q.moveTo(x, 1520); q.quadraticCurveTo(x + 12, 1660, x + Math.sin(t * 2 + i) * 10, 1840); trazo(ctx, q, '#5D3785', 7); } const q = new Path2D(); q.moveTo(-340, 1566 + s); q.lineTo(1420, 1566 + s); trazo(ctx, q, '#F7C042', 18); const r = new Path2D(); for (let i = 0; i < 34; i++) i ? r.lineTo(-340 + i * 55, 1640 + (i % 2 ? -26 : 14)) : r.moveTo(-340, 1654); trazo(ctx, r, '#F7C042', 9); } });
}
function vela(ctx, x, y, t, s) { pinta(ctx, suave([[x - 46, y, 1], [x - 16, y - 30], [x - 13, y - 120, 1], [x + 13, y - 120, 1], [x + 16, y - 30], [x + 46, y, 1]]), { fill: '#F7C042', sombra: '#D2922A', dx: -5, dy: -5, lw: 5.5 }); pinta(ctx, suave([[x - 40, y - 150, 1], [x + 40, y - 150, 1], [x + 24, y - 112], [x - 24, y - 112]]), { fill: '#F7C042', sombra: '#D2922A', dx: -4, dy: -6, lw: 5.5 }); resplandor(ctx, x, y - 190, 210, .5 + Math.sin(t * 11 + s) * .06); llama(ctx, x, y - 146, 44, 104, t, s); }
function banquete(ctx, t, E) {
  const y0 = E.w('y'), fa = E.w('faraón'), pr = E.w('próximo'), cu = E.w('cuento'), ra = E.w('ranas'), so = E.w('sopa'), sal = ra - .06, cae = sal + .72, crc = cae + 1.02;
  const golpe = t > cae ? Math.exp(-(t - cae) * 5) : 0, e = .92, FX = 540, Y = 1590, BX = 540, BY = 1470;
  const cam = { x: 540 + Math.sin(t * .7) * 6 + Math.sin(t * 53) * 6 * golpe, y: pista(t, [[y0 - .3, 950], [cu - .1, 992, 1], [sal - .1, 965, .3], [cae + .5, 930, 2]]) + Math.sin(t * 47) * 11 * golpe, z: pista(t, [[y0 - .3, 1.02], [y0, 1.07, 1.2], [cu - .1, 1.14, 1.2], [sal - .1, 1.0, .28], [cae + .5, 1.1, 2.2]]) };
  palacio(ctx, t, cam, { noche: .5, tiembla: golpe * .5 });
  capa(ctx, cam, 1, () => {
    // la rana: primero dos ojos en la sopa, luego el gran salto hasta la corona
    const u = clamp((t - sal) / .72), en = t >= cae, asoma = pista(t, [[y0, 0], [cu + .05, 1, .3], [cu + 1.02, 0, .25]]), sus = suaviza((t - sal - .1) / .15), hund = en ? rebote((t - cae) / .22) : 0;
    const removiendo = 1 - suaviza((t - pr) / .3), g = t * 4.2, mD = pista(t, [[y0 - .3, [112, -352]], [pr + .1, [150, -420], .3], [sal, [176, -600], .16], [cae + .7, [150, -470], .4]]), hD = [mD[0] + Math.cos(g) * 16 * removiendo, mD[1] + Math.sin(g) * 9 * removiendo], tm = en ? Math.sin(t * 30) * 5 : 0;
    const cr = 92 * hund, cx = FX, cy = Y + (-706 - 62 - 290 + cr + 26) * e, croa = t > crc && t < crc + .75 ? Math.abs(Math.sin((t - crc) * Math.PI / .375)) : 0;
    faraon2(ctx, { x: FX, y: Y, esc: e, t, corona: golpe * Math.sin(t * 24) * .09, coronaY: cr, cabY: golpe * 20 + (t > cu && t < sal ? 26 * suaviza((t - cu - .3) / .4) : 0), ladeo: (t > cu + .3 && t < sal ? .07 : 0) + Math.sin(t * 1.7) * .015, expr: gesto(t, [[y0 - .3, 'grunon'], [pr + .15, 'neutral', .25], [cu + .15, 'asombro', .2], [cu + 1.1, 'grunon', .25], [sal, 'asombro', .1], [cae + .12, 'berrinche', .15], [crc + .7, 'puchero', .3]]), mirar: pista(t, [[y0 - .3, [0, .2]], [pr, [0, .95], .3], [cu + 1.1, [0, 0], .25], [sal, [.3, -.9], .1]]), giro: en ? Math.sin(t * 12) * .25 * Math.exp(-(t - cae) * .8) : Math.sin(t * 1.6) * .12, parpadeo: t > cu ? 0 : parpadeo(t, 3), barba: golpe * .5 * Math.sin(t * 20), meneo: en ? Math.sin(t * 9) * .4 : 0,
      manoI: pista(t, [[y0 - .3, [-120, -300]], [sal, [-176, -600], .16], [cae + .7, [-150, -480], .4]]).map((v, i) => v + (i ? 0 : tm)), manoD: [hD[0] + tm, hD[1]], poseI: t > sal ? 'abierta' : 'puno', poseD: 'puno', frenteD: true, frenteI: t > sal });
    // cuchara
    const px = FX + hD[0] * e, py = Y + hD[1] * e, lib = suaviza((t - pr - .1) / .3); { const a = [px + 14, py - 44], b = [lerp(BX + 60 + Math.cos(g) * 40, px - 8, lib), lerp(BY - 150, py + 96, lib)], q = new Path2D(); q.moveTo(...a); q.lineTo(...b); trazo(ctx, q, LINEA, 20); trazo(ctx, q, '#F7C042', 10); if (lib > .5) pinta(ctx, elipse(b[0], b[1] + 18, 21, 28), { fill: '#F7C042', sombra: '#D2922A', dx: -4, dy: -4, lw: 5 }); }
    mesa(ctx, t, golpe); vela(ctx, 120, 1450, t, 3); vela(ctx, 960, 1450, t, 8);
    ctx.save(); ctx.translate(250, 1478); pinta(ctx, suave([[-86, 0, 1], [-92, -34], [-50, -62], [20, -66], [74, -44], [84, 0, 1]]), { fill: '#D99A52', sombra: '#B5763A', dx: -8, dy: -10, lw: 6 }); for (const x of [-42, 0, 40]) { const q = new Path2D(); q.moveTo(x - 9, -50); q.quadraticCurveTo(x + 6, -40, x + 4, -22); trazo(ctx, q, '#FFE0A3', 7); } ctx.restore();
    for (const [a, b] of [[790, 1470], [826, 1474], [862, 1470], [808, 1442], [844, 1442], [826, 1414]]) pinta(ctx, elipse(a, b - 16, 21, 21), { fill: '#8E3B6E', sombra: '#6C2A54', dx: -4, dy: -5, luz: '#C46BA0', lx: 4, ly: 5, lw: 5 });
    sopa(ctx, { x: BX, y: BY + golpe * Math.sin(t * 50) * 4, esc: 1.12, t, dentro: (c) => {
      const hier = clamp((t - y0) / 2) * (t < sal ? 1 : .5); for (let i = 0; i < 11; i++) { const k = (t * (1.1 + azar(i) * .7) + azar(i + 4)) % 1, r = (8 + azar(i + 8) * 15) * Math.sin(Math.PI * Math.min(1, k * 1.25) * .5) * hier; if (k < .8 && r > 1) pinta(c, elipse((azar(i + Math.floor(t * 1.2)) - .5) * 270, -112 + (azar(i + 2) - .5) * 34, r, r * .9), { fill: '#F9CF7A', lw: 4 }); }
      if (asoma > .02) rana(c, { x: 0, y: -112 + 172 - asoma * 72, esc: 1.0, t, mirar: pista(t, [[cu, [0, -.8]], [cu + .45, [-.9, -.2], .1], [cu + .7, [.9, -.2], .1]]), parpadeo: t > cu + .9 ? 1 : 0 });
      if (u > 0 && u < .2) rana(c, { x: 0, y: lerp(40, -260, u / .2), esc: .95, t, estira: 1, abre: .8 });
      // ranitas bonus
      for (const [i, t0, x] of [[0, crc + .55, -92], [1, crc + .8, 96], [2, crc + 1.05, 4]]) { const k = rebote((t - t0) / .28); if (t > t0) rana(c, { x, y: -112 + 128 - k * 92 - Math.abs(Math.sin(t * 6 + i)) * 7, esc: .62, t: t + i, mirar: [x < 0 ? .4 : -.4, -.8], abre: Math.abs(Math.sin(t * 5 + i * 2)) * .5, parpadeo: parpadeo(t, i + 20) }); }
    } });
    if (t < sal) for (let i = 0; i < 3; i++) { const q = new Path2D(), x = BX - 80 + i * 80; for (let j = 0; j <= 8; j++) { const Y2 = BY - 170 - j * 17, X2 = x + Math.sin(j * .8 - t * 4 + i) * 13; j ? q.lineTo(X2, Y2) : q.moveTo(X2, Y2); } ctx.globalAlpha = .42; trazo(ctx, q, '#FFF9EC', 9); } ctx.globalAlpha = 1;
    // salpicadura
    const sp = t - sal; if (sp > 0 && sp < 1.1) for (let i = 0; i < 20; i++) { const vx = (azar(i) - .5) * 900, vy = -500 - azar(i + 3) * 620, x = BX + vx * sp, y = BY - 140 + vy * sp + 1500 * sp * sp; if (y < 1560) pinta(ctx, elipse(x, y, 9 + azar(i + 6) * 12, 10 + azar(i + 9) * 13), { fill: i % 3 ? '#E9A23B' : '#F6C766', lw: 4 }); }
    if (u >= .2) { const w = (u - .2) / .8, x = BX + Math.sin(Math.PI * w) * 250, y = en ? cy : lerp(BY - 400, cy, w) - Math.sin(Math.PI * w) * 60, pl = en ? Math.exp(-(t - cae) * 7) * Math.cos((t - cae) * 22) : 0;
      rana(ctx, { x: en ? cx + golpe * Math.sin(t * 24) * -18 : x, y, esc: .82, rot: en ? Math.sin(t * 2.4) * .05 : w * Math.PI * 2, t, estira: en ? 0 : 1 - suaviza((w - .8) / .2), abre: en ? croa : .7, aplasta: pl * 1.1, mirar: pista(t, [[cae, [0, .6]], [cae + .5, [0, 0], .2], [crc + .75, [-.8, .3], .15], [crc + 1.3, [.8, .3], .15]]), parpadeo: en ? parpadeo(t, 9) : 0 }); }
    if (croa > .1) for (const l of [-1, 1]) for (let i = 0; i < 2; i++) { const q = new Path2D(); q.arc(cx + l * 20, cy - 80, 110 + i * 34 + croa * 12, l > 0 ? -.45 : Math.PI - .45, l > 0 ? .45 : Math.PI + .45); ctx.globalAlpha = croa; trazo(ctx, q, LINEA, 14); trazo(ctx, q, '#FFE28A', 7); } ctx.globalAlpha = 1;
  });
}
export default function (ctx, t, E) {
  const c = E.w('y') - .42, u = suaviza((t - c) / .42); if (u < 1) camino(ctx, t, E); if (u <= 0) return; if (u >= 1) return banquete(ctx, t, E);
  const p = new Path2D(); p.arc(585, 880, Math.max(1, u * 1500), 0, 7); ctx.save(); ctx.clip(p); banquete(ctx, t, E); ctx.restore(); trazo(ctx, p, '#F7C042', 40 * (1 - u) + 8);
}
