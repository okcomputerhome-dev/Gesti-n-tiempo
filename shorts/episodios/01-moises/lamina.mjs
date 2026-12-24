// Lámina de personajes para aprobación. Uso: node episodios/01-moises/lamina.mjs salida.png
import { createCanvas } from '@napi-rs/canvas'; import fs from 'node:fs';
import { LINEA, suave, elipse, pinta, trazo, texto, azar } from '../../lib/dibujo.js';
import * as P from '../../lib/personajes/index.js'; import { canasta, junco, PAL } from '../../lib/utileria.js';
const W = 2160, H = 2440, cv = createCanvas(W, H), x = cv.getContext('2d');
const g = x.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, PAL.cielo); g.addColorStop(1, PAL.cieloB); x.fillStyle = g; x.fillRect(0, 0, W, H);
// dunas, Nilo, orilla
x.fillStyle = '#F2D9A4'; x.fill(suave([[-50, 760, 1], [300, 640], [800, 730], [1300, 640], [1800, 720], [2220, 650, 1], [2220, 1400, 1], [-50, 1400, 1]]));
x.fillStyle = PAL.nilo; x.fillRect(0, 860, W, 260);
for (let i = 0; i < 60; i++) { const a = azar(i) * W, b = 885 + azar(i + 99) * 160, l = 30 + azar(i + 7) * 60, q = new Path2D(); q.moveTo(a, b); q.quadraticCurveTo(a + l / 2, b - 9, a + l, b); trazo(x, q, i % 3 ? PAL.niloC : PAL.niloS, 6); }
for (let i = 0; i < 26; i++) { const a = i < 13 ? -20 + i * 18 : W + 20 - (i - 13) * 18; junco(x, a, 1120, 330 + azar(i) * 260, { s: i * 1.9, t: 1, tipo: ['papiro', 'hoja', 'totora', 'hoja'][i % 4] }); }
for (const [a, n] of [[640, 3], [1130, 3], [1560, 4]]) for (let i = 0; i < n; i++) junco(x, a + i * 26, 1110, 190 + azar(a + i) * 120, { s: a + i, t: 1, tipo: ['hoja', 'papiro'][i % 2] });
x.fillStyle = PAL.arena; x.fill(suave([[-50, 1090, 1], [500, 1050], [1100, 1085], [1700, 1050], [2220, 1085, 1], [2220, H, 1], [-50, H, 1]]));
x.fillStyle = PAL.arenaS; for (let i = 0; i < 90; i++) x.fill(elipse(azar(i + 300) * W, 1120 + azar(i + 500) * 400, 4 + azar(i) * 5, 3));
texto(x, 'Moisés, el bebé que navegó en canasta', W / 2, 118, { tam: 92, color: '#fff', borde: LINEA, lw: 22 });
texto(x, 'Personajes del episodio 1', W / 2, 190, { tam: 48, fuente: 'FredokaS', color: LINEA });
const Y = 1330, esc = 1.24, col = [250, 640, 1010, 1440, 1868];
const som = (X, r) => { x.fillStyle = 'rgba(120,70,20,.25)'; x.fill(elipse(X, Y + 2, r, 24)); };
som(col[0], 200); som(col[1], 130); som(col[2], 150); som(col[3], 180); som(col[4], 205);
P.jocabed(x, { x: col[0], y: Y, esc, expr: 'feliz', t: .4, giro: .3, mirar: [.5, .3], manoI: [-34, -372], manoD: [128, -250] });
P.bebe(x, { x: col[1], y: Y, esc: 1.16, expr: 'feliz', t: .4 });
P.maria(x, { x: col[2], y: Y, esc, expr: 'risa', t: .4, manoD: [150, -400], poseD: 'abierta', manoI: [-58, -205], ladeo: -.05 });
P.princesa(x, { x: col[3], y: Y, esc, expr: 'ternura', t: .4, manoI: [-26, -405], manoD: [104, -272], ladeo: .05, giro: -.3, mirar: [-.4, .1] });
P.faraon(x, { x: col[4], y: Y, esc, expr: 'grunon', t: .4, manoI: [-150, -140], manoD: [196, -400], frenteD: true, giro: -.2 });
const nom = [['Jocabed', 'la mamá'], ['Bebé Moisés', 'el marinero'], ['María', 'la hermana espía'], ['La princesa', 'hija del faraón'], ['El faraón', 'gruñón y cómico']];
const fila = [[['firme', 'Decidida'], ['ternura', 'Tierna']], [['llanto', 'Sirena de bomberos'], ['puchero', 'Pucheros']], [['picara', 'Espiando'], ['asombro', '¡Oh, una idea!']], [['asombro', 'Sorprendida'], ['dulce', 'Derretida']], [['berrinche', 'Berrinche'], ['pena', 'Derrotado']]];
const cab = [P.cabezaJocabed, P.cabezaBebe, P.cabezaMaria, P.cabezaPrincesa, P.cabezaFaraon], fondo = ['#BFE3F0', '#FFE9BF', '#FFD9A8', '#BDE8E2', '#F6C9B6'];
const cc = [238, 659, 1080, 1501, 1922];
nom.forEach(([a, b], i) => { texto(x, a, cc[i], 1440, { tam: 58, color: LINEA }); texto(x, b, cc[i], 1492, { tam: 38, fuente: 'FredokaS', color: '#9A5B22' });
  fila[i].forEach(([e, r], k) => { const cy = 1710 + k * 460, R = 186, c = elipse(cc[i], cy, R);
    x.fillStyle = fondo[i]; x.fill(c); x.save(); x.clip(c); x.translate(cc[i], cy + (i === 4 ? 24 : i === 1 && k === 0 ? 34 : 14)); 
    const s = i === 4 ? 1.02 : 1.16; x.scale(s, s);
    if (i === 1 && k === 1) { x.scale(.82, .82); canasta(x, { x: 0, y: 168, dentro: () => P.bebe(x, { x: 0, y: 40, esc: .92, expr: e, t: .3, manos: [[-86, -128], [86, -128]] }) }); }
    else cab[i](x, { expr: e, t: 1.2 + k, giro: k ? .25 : -.2, mirar: i === 2 && !k ? [.8, 0] : i === 4 && k ? [-.5, .5] : [0, 0], lagrimas: e === 'llanto' ? 1.3 : 0, ladeo: 0, tocado: i === 4 && k ? 14 : 0 });
    x.restore(); trazo(x, c, LINEA, 8); texto(x, r, cc[i], cy + R + 50, { tam: 40, fuente: 'FredokaS', color: LINEA }); }); });
fs.writeFileSync(process.argv[2] ?? 'lamina.png', cv.toBuffer('image/png'));
