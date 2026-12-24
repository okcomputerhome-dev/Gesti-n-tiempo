# Shorts bíblicos animados

Animación 2D dibujada con código (canvas) y exportada con ffmpeg. Solo herramientas gratuitas.

## Qué hay en cada carpeta

- `lib/`: lo reutilizable en todos los episodios.
  - `personajes/`: bebé, Jocabed, María, princesa y faraón. Un archivo por personaje.
  - `cara.js` (expresiones mezclables), `cuerpo.js` (brazos, manos, piernas), `actuacion.js` (parpadeo, gestos, tiempos).
  - `escenario.js` (cielo, Nilo, dunas, cámara), `utileria.js` (canasta, juncos, vasijas, monedas), `subtitulos.js`.
- `herramientas/`: voz, música, mezcla, render y verificación.
- `episodios/01-moises/`: guion, tiempos, voz y las 8 escenas (`escenas/e1.js` a `e8.js`).

## Instalar

1. `npm install`
2. `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt`
3. En `modelos/`: `kokoro-v1.0.onnx` y `voices-v1.0.bin` (GitHub, thewh1teagle/kokoro-onnx, versión model-files-v1.0).
   Para verificar la voz: `sherpa-onnx-whisper-small` en `modelos/whisper/` (GitHub, k2-fsa/sherpa-onnx, asr-models).
4. `.venv/bin/python herramientas/preparar_modelo.py` (una sola vez).

## Hacer un episodio nuevo

1. Copia `guion.json` a `episodios/02-.../` y cambia los textos. `subtitulos` indica cuántas palabras van en cada grupo.
2. Voz y tiempos: `.venv/bin/python herramientas/voz.py EP` y luego `.venv/bin/python herramientas/boca.py EP`.
   Si la escena es una pregunta, agrega `"pregunta": true` en `guion.json` para que la voz suba al final.
3. Escribe las escenas. `E.w('palabra')` da el segundo en que se dice esa palabra: así todo se sincroniza solo.
4. Revisa fotogramas: `node herramientas/render.mjs EP hoja salida.png 1.5,3,4.2`.
5. Música: `herramientas/musica.py` está compuesta para el episodio 1. Los instrumentos y efectos sirven igual; las melodías y las palabras ancla hay que cambiarlas.
6. Video completo: `herramientas/hacer.sh EP Nombre.mp4 "Título"` (minuto y medio con 4 núcleos).
7. Verifica la voz final: `.venv/bin/python herramientas/transcribir.py EP audio.wav`.

El MP4 y los WAV de música, efectos y mezcla no se guardan en git: se regeneran con el paso 6.

## Licencias

Voz Kokoro (Apache 2.0). Fuente Fredoka (OFL, incluida en `fuentes/`). Música, efectos y dibujos: originales, hechos con este código.
