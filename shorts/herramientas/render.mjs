// Render determinista. Usos:
//   node herramientas/render.mjs EP video salida.mp4           (reparte el trabajo entre los núcleos)
//   node herramientas/render.mjs EP hoja salida.png t1,t2,...  (fotogramas en una sola hoja para revisar)
import { createCanvas } from '@napi-rs/canvas'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { W, H, suaviza } from '../lib/dibujo.js'; import { gruposDe, subtitulos } from '../lib/subtitulos.js';
const [, , ep, modo, sal, a, b] = process.argv, FPS = 30, EP = path.resolve(ep);
const lee = (f) => JSON.parse(fs.readFileSync(path.join(EP, f)));
const guion = lee('guion.json'), tiempos = lee('tiempos.json'), boca = lee('boca.json'), grupos = gruposDe(guion, tiempos), N = Math.round(tiempos.duracion * FPS);
const norm = (s) => s.toLowerCase().replace(/[^\p{L}]/gu, '');
const { escenas, transiciones } = await import(path.join(EP, 'escenas.js'));
const info = tiempos.escenas.map((e) => { const cual = (p, n) => { const r = e.palabras.filter((w) => norm(w.p) === norm(p))[n]; if (!r) throw Error(`Sin palabra ${p} en escena ${e.id}`); return r; }; return { ...e, d: e.fin - e.inicio, w: (p, n = 0) => cual(p, n).i - e.inicio, wf: (p, n = 0) => cual(p, n).f - e.inicio }; });
const TR = .5;
function cuadro(ctx, T) {
  let k = info.findIndex((e) => T < e.fin); if (k < 0) k = info.length - 1; const f = Math.round(T * FPS), bo = boca[Math.min(f, boca.length - 1)] ?? 0;
  const pinta = (i) => { ctx.save(); escenas[i](ctx, T - info[i].inicio, { ...info[i], T, boca: bo }); ctx.restore(); };
  const cer = info.findIndex((e, i) => i > 0 && Math.abs(T - e.inicio) < TR / 2);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (cer > 0) { const u = suaviza((T - info[cer].inicio + TR / 2) / TR); pinta(cer - 1); ctx.save(); const borde = transiciones[cer](ctx, u, T); ctx.clip(borde.clip); pinta(cer); ctx.restore(); borde.encima?.(ctx); } else pinta(k);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; subtitulos(ctx, grupos, T);
}
if (modo === 'hoja') {
  const ts = a.split(',').map(Number), col = Math.min(ts.length, Number(b ?? 4)), e = .5, c = createCanvas(W, H), x = c.getContext('2d'), o = createCanvas(col * (W * e + 8), Math.ceil(ts.length / col) * (H * e + 8)), y = o.getContext('2d');
  ts.forEach((t, i) => { const t0 = Date.now(); cuadro(x, t); y.drawImage(c, (i % col) * (W * e + 8), Math.floor(i / col) * (H * e + 8), W * e, H * e); y.font = '26px FredokaS'; y.fillStyle = '#000'; y.fillText(`${t.toFixed(2)}`, (i % col) * (W * e + 8) + 8, Math.floor(i / col) * (H * e + 8) + 28); if (process.env.TIEMPO) console.log(t, Date.now() - t0, 'ms'); });
  fs.writeFileSync(sal, o.toBuffer('image/png'));
} else if (modo === 'tramo') {
  const c = createCanvas(W, H), x = c.getContext('2d'), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', `${FPS}`, '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-profile:v', 'high', '-g', '60', '-threads', '1', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', sal], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = Number(a); f < Number(b); f++) { cuadro(x, f / FPS); const d = Buffer.from(x.getImageData(0, 0, W, H).data.buffer); if (!ff.stdin.write(d)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
} else {
  const n = os.cpus().length, dir = path.resolve('tmp'); fs.mkdirSync(dir, { recursive: true }); const trozo = Math.ceil(N / (n * 3)), cola = []; for (let f = 0, i = 0; f < N; f += trozo, i++) cola.push([i, f, Math.min(N, f + trozo)]);
  const partes = cola.map(([i]) => path.join(dir, `p${String(i).padStart(3, '0')}.mp4`)), t0 = Date.now();
  await Promise.all(Array.from({ length: n }, async () => { while (cola.length) { const [i, f0, f1] = cola.shift(); await new Promise((ok, no) => spawn(process.execPath, [process.argv[1], ep, 'tramo', partes[i], f0, f1], { stdio: 'inherit' }).on('close', (c) => c ? no(Error('tramo ' + i)) : ok())); } }));
  fs.writeFileSync(path.join(dir, 'lista.txt'), partes.map((p) => `file '${p}'`).join('\n'));
  await new Promise((ok, no) => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'lista.txt'), '-c', 'copy', sal], { stdio: 'inherit' }).on('close', (c) => c ? no(Error('concat')) : ok()));
  console.log(`${N} cuadros en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
