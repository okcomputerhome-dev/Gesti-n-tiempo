#!/usr/bin/env bash
# Arma el episodio completo desde los datos ya generados (voz.wav, tiempos.json, boca.json).
# Uso: herramientas/hacer.sh episodios/01-moises Moises-Short-01.mp4 "Título del video"
set -euo pipefail
cd "$(dirname "$0")/.."; EP=$1; SAL=$2; TIT=$3; mkdir -p tmp
node herramientas/render.mjs "$EP" video tmp/video.mp4 & V=$!
PYTHONPATH=herramientas .venv/bin/python "$EP/musica.py" "$EP"; .venv/bin/python herramientas/mezcla.py "$EP"; wait $V
ffmpeg -v error -y -i tmp/video.mp4 -i "$EP/mezcla.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart -metadata title="$TIT" -metadata:s:a:0 language=spa "$EP/$SAL"
