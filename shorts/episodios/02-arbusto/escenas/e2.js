// Escena 2. El príncipe: crece en el palacio, se enoja, da un pisotón y todo sale fatal.
import { suave, elipse, pinta, trazo, lerp, clamp, suaviza, rebote, azar } from '../../../lib/dibujo.js'; import { capa, polvo, destello } from '../../../lib/escenario.js';
import { moises } from '../../../lib/personajes/index.js'; import { parpadeo, pista, gesto } from '../../../lib/actuacion.js'; import { palacio, sombra, vasija } from '../comun.js';
const X = 520, Y = 1650;
function trozos(ctx, x, y, t, k, color, s) { for (let i = 0; i < 9; i++) { const vx = (azar(i + s) - .5) * 520, vy = -340 - azar(i + s + 9) * 320, u = Math.min(k, .62), px = x + vx * u, py = Math.min(y, y + vy * u + 1100 * u * u), r = azar(i + s + 4) * 6 + (k < .62 ? k * 9 : 5.6); ctx.save(); ctx.translate(px, py); ctx.rotate(r); const e = 18 + azar(i + s + 2) * 20; pinta(ctx, suave([[-e, e * .5, 1], [-e * .3, -e * .8, 1], [e, -e * .2, 1], [e * .4, e * .7, 1]]), { fill: color, lw: 5 }); ctx.restore(); } }
export default function (ctx, t, E) {
  const cr = E.w('creció'), en = E.w('enojó'), qu = E.w('quiso'), ma = E.w('manera'), gol = ma + .3, sa = E.w('salió'), fa = E.w('fatal');
  const golpe = t > gol ? Math.exp(-(t - gol) * 4.5) : 0, tiembla = golpe * .9 + (t > en && t < gol ? .06 : 0);
  const cam = { x: 540 + Math.sin(t * .7) * 8 + Math.sin(t * 57) * 7 * golpe, y: pista(t, [[-.3, 980], [en - .1, 935, .4], [gol, 975, .25]]) + Math.sin(t * 49) * 16 * golpe, z: pista(t, [[-.3, 1.0], [0, 1.05, 2.4], [en - .1, 1.24, .4], [ma - .3, 1.04, .35], [fa - .2, 1.12, 1]]) };
  palacio(ctx, t, cam, { tiembla });
  capa(ctx, cam, 1, () => {
    // torre de vasijas: el pisotón la hace tambalear y se viene abajo
    const px = 900, py = 1500, cae = [gol + .52, gol + .78, gol + 1.02], V = [['#5E9FB0', '#437D8E', '#FFE0A3', 1], ['#C9683F', '#A54E2B', '#FFE0A3', 0], ['#D9A33F', '#B47F28', '#8A4A22', 1]]; sombra(ctx, px, py + 78, 120);
    pinta(ctx, suave([[px - 86, py - 60, 1], [px + 86, py - 60, 1], [px + 70, py - 20, 1], [px + 70, py + 40, 1], [px + 92, py + 76, 1], [px - 92, py + 76, 1], [px - 70, py + 40, 1], [px - 70, py - 20, 1]]), { fill: '#F0D3A0', sombra: '#CFA467', dx: -14, dy: -6, lw: 6 });
    const bal = t > gol ? Math.sin((t - gol) * 13) * Math.min(1, (t - gol) * 2.2) : Math.sin(t * 2) * .02;
    V.forEach(([c, o, b, tipo], i) => { const n = 2 - i, e = 1.35 - i * .14, y0 = py - 60 - [0, 122, 292][i], t0 = cae[n], h = clamp((t - t0) / .42), rot = bal * (.05 + i * .055); if (h >= 1) return; const dx = bal * i * 16 - h * (110 + i * 46), dy = h * h * (Y + 30 - y0); vasija(ctx, px + dx, y0 + dy, e, { color: c, oscuro: o, banda: b, tipo, rot: rot - h * 2.6 }); });
    // Moisés: de niño a joven en tres saltos
    const k1 = rebote((t - cr) / .28), k2 = rebote((t - cr - .42) / .28), k3 = rebote((t - cr - .84) / .3), esc = .62 + (t > cr ? .18 * k1 : 0) + (t > cr + .42 ? .22 * k2 : 0) + (t > cr + .84 ? .26 * k3 : 0);
    const furia = suaviza((t - en + .05) / .25) * (1 - suaviza((t - gol - .25) / .25)), alza = suaviza((t - ma + .22) / .26) * (1 - clamp((t - gol + .09) / .09)), pena = suaviza((t - gol - .42) / .3), temb = furia * Math.sin(t * 40) * 2.5;
    sombra(ctx, X, Y + 2, 165 * esc / 1.28);
    if (t > gol) { const a = clamp((t - gol) / .5); if (a < 1) { ctx.globalAlpha = 1 - a; const q = new Path2D(); q.ellipse(X + 60, Y, 90 + a * 520, 16 + a * 80, 0, 0, 7); trazo(ctx, q, '#FFF3D6', 16 * (1 - a) + 3); ctx.globalAlpha = 1; } }
    const saludo = suaviza((t - .1) / .25) * (1 - suaviza((t - cr + .1) / .2)), ola = Math.sin(t * 13) * 16;
    const mI = pista(t, [[-.3, [-84, -318]], [en - .05, [-128, -300], .2], [qu, [-112, -430], .25], [ma - .25, [-150, -330], .2], [gol + .4, [-94, -652], .28]]), mD = pista(t, [[-.3, [84, -318]], [en - .05, [128, -300], .2], [qu, [150, -470], .25], [ma - .25, [150, -330], .2], [gol + .4, [94, -652], .28]]);
    const arreg = t > qu && t < ma - .25 ? Math.sin((t - qu) * 15) * 14 : 0;
    moises(ctx, { x: X + temb, y: Y, esc, t, etapa: 'principe', infla: furia * (.6 + .4 * Math.sin(t * 9)), expr: gesto(t, [[-.3, 'feliz'], [cr + 1.15, 'picara', .25], [en - .1, 'berrinche', .18], [qu, 'firme', .25], [ma - .2, 'berrinche', .15], [gol + .3, 'asombro', .15], [fa + .05, 'pena', .3]]),
      mirar: pista(t, [[-.3, [0, 0]], [gol + .35, [.95, -.2], .12], [fa + .05, [.7, .6], .3], [fa + .7, [0, .1], .2]]), giro: pista(t, [[-.3, 0], [cr + 1.2, .3, .3], [en - .1, 0, .2], [gol + .35, .6, .15], [fa + .7, 0, .3]]), parpadeo: parpadeo(t, 4) * (1 - furia), ladeo: Math.sin(t * 2) * .025 + pena * Math.sin(t * 9) * .035,
      manoI: saludo > .02 ? [lerp(-84, -168, saludo), lerp(-318, -500, saludo) + ola * saludo] : [mI[0], mI[1] + arreg], manoD: [mD[0], mD[1] - arreg], poseI: saludo > .4 || pena > .5 ? 'abierta' : 'puno', poseD: pena > .5 ? 'abierta' : 'puno', frenteI: pena > .3, frenteD: pena > .3,
      ...(alza > .02 ? { pieDelante: 1, pieD: [lerp(44, 92, alza), lerp(-10, -150, alza)], rodillaEn: [lerp(40, 118, alza), lerp(-120, -262, alza)], giroPieD: -.2 * alza } : {}), torso: alza * -.06, viento: golpe * .4 });
    // humito por las orejas
    if (furia > .1) for (const l of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (t * 1.9 + i / 3) % 1; ctx.globalAlpha = furia * (1 - u) * .9; ctx.fillStyle = '#FFF8EC'; ctx.fill(elipse(X + l * (150 + u * 120), Y - 800 - u * 90 + Math.sin(u * 7) * 10, 16 + u * 34, 14 + u * 28)); } ctx.globalAlpha = 1;
    polvo(ctx, X + 60, Y + 4, (t - gol) / .7, 9, 0, 2);
    [1, 2, 0].forEach((_, n) => { const k = (t - cae[n] - .42) / 1; if (k > 0) { const [c] = V[2 - n]; trozos(ctx, 790 - (2 - n) * 46, Y + 26 + n * 14, t, k, c, n * 20); polvo(ctx, 790 - (2 - n) * 46, Y + 30, k * 1.6, 7, 0, 1.3); } });
    if (t > cr && t < cr + 1.4) for (let i = 0; i < 6; i++) { const u = clamp((t - cr - Math.floor(i / 2) * .42) / .5); if (u > 0 && u < 1) destello(ctx, X + (i % 2 ? 1 : -1) * (150 + u * 90), Y - 260 - Math.floor(i / 2) * 170 - u * 60, 40 * Math.sin(Math.PI * u), 1, '#FFF4C2'); }
  });
}
