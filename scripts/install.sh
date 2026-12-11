#!/usr/bin/env sh
# Atalho para o instalador. Uso: ./scripts/install.sh --vault /caminho
set -eu
root="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
exec node "$root/scripts/install.mjs" "$@"
