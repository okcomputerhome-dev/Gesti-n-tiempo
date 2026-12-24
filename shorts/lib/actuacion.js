// Pequeñas ayudas de actuación: parpadeo, habla, líneas de tiempo.
import { azar, clamp, lerp, suaviza } from './dibujo.js';
import { expr, mezcla } from './cara.js';
export function parpadeo(t, s = 0) { const c = 2.3 + azar(s + 5) * 1.4, p = (((t + s * 1.71) % c) + c) % c; return p < .17 ? Math.sin(Math.PI * p / .17) : 0; }
// Pista de valores: [[tiempo, valor], ...] con transición suave (dur) hacia cada valor.
export function pista(t, claves, dur = .3) {
  let v = claves[0][1]; for (let i = 1; i < claves.length; i++) { const [k, val, d = dur] = claves[i]; if (t < k) break; const u = suaviza((t - k) / d); v = Array.isArray(val) ? val.map((q, j) => lerp(v[j], q, u)) : typeof val === 'number' ? lerp(v, val, u) : v; } return v;
}
export function gesto(t, claves, dur = .22) { let v = expr(claves[0][1]); for (let i = 1; i < claves.length; i++) { const [k, e, d = dur] = claves[i]; if (t < k) break; v = mezcla(v, e, suaviza((t - k) / d)); } return v; }
export const habla = (e, b) => ({ ...e, abre: Math.max(.06, b * .85), dientes: 1 });
