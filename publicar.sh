#!/usr/bin/env bash
# Publica docs/ y fuentes/ en GitHub Pages (rama main, carpeta /docs). Solo toca este repo.
set -euo pipefail
cd "$(dirname "$0")"
[ -f config.local ] && . ./config.local   # define REPO_NOTAS (ruta local del repo de notas, solo lectura)
export REPO_NOTAS
python3 actualizar.py "$@"
git add -A
if git diff --cached --quiet; then echo "Sin cambios que publicar."; exit 0; fi
git commit -q -m "Actualizar redacción en vivo ($(TZ=America/Argentina/Buenos_Aires date '+%d/%m %H:%M'))"
git pull -q --rebase origin main || true
git push -q origin main
echo "Publicado: $(git rev-parse --short HEAD)"
