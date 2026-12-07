#!/usr/bin/env bash
# Renderiza cada guion de la rama 'cola' que todavía no tenga vídeo y publica los mp4 en GitHub Pages (rama gh-pages).
# Espera: ./_cola (rama cola), ./_site (rama gh-pages o carpeta vacía), ./remotion (código).
set -uo pipefail
RAIZ="$(pwd)"; mkdir -p _site/v _out remotion/public/audio
pend=()
for j in _cola/*/*.json; do
  [ -f "$j" ] || continue
  fecha="$(basename "$(dirname "$j")")"; id="$(basename "$j" .json)"
  [ -f "_site/v/$fecha/$id.mp4" ] && continue
  [ -f "_cola/$fecha/$id.mp3" ] || { echo "sin audio: $id"; continue; }
  cp "_cola/$fecha/$id.mp3" remotion/public/audio/; pend+=("$fecha/$id")
done
echo "Pendientes de render: ${#pend[@]}"
hechos=0; fallos=0
if [ "${#pend[@]}" -gt 0 ]; then
  (cd remotion && npx remotion bundle src/index.ts --out-dir "$RAIZ/_bundle" --log=error) || { echo "::error::falló el empaquetado"; exit 1; }
  for p in "${pend[@]}"; do
    fecha="${p%%/*}"; id="${p##*/}"
    if (cd remotion && npx remotion render "$RAIZ/_bundle" Reel "$RAIZ/_out/$id.raw.mp4" --color-space=bt709 --props="$RAIZ/_cola/$fecha/$id.json" --log=error) \
       && (cd remotion && npx remotion ffmpeg -y -loglevel error -i "$RAIZ/_out/$id.raw.mp4" -c copy -movflags +faststart "$RAIZ/_out/$id.mp4") \
       && [ "$(stat -c%s "_out/$id.mp4" 2>/dev/null || stat -f%z "_out/$id.mp4")" -gt 200000 ]; then
      mkdir -p "_site/v/$fecha" && mv "_out/$id.mp4" "_site/v/$fecha/$id.mp4"; hechos=$((hechos+1)); echo "✓ $fecha/$id"
    else
      fallos=$((fallos+1)); echo "::warning::no se pudo renderizar $fecha/$id"
    fi
  done
fi
# Conservar solo los 2 días más recientes (Instagram solo necesita el archivo el día que publica)
ls -1 _site/v 2>/dev/null | sort -r | tail -n +3 | while read -r d; do rm -rf "_site/v/$d"; done
touch _site/.nojekyll
( cd _site && { echo "<!doctype html><meta charset=utf-8><title>Caluru media</title><h1>Caluru · vídeos del día</h1><ul>"; find v -name '*.mp4' | sort | sed 's|.*|<li><a href="&">&</a></li>|'; echo "</ul>"; } > index.html )
echo "Renderizados: $hechos · fallidos: $fallos"
echo "HECHOS=$hechos" >> "${GITHUB_ENV:-/dev/null}"
[ "$fallos" -eq 0 ] || exit 2
