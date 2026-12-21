#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 22.12+ belum terpasang." >&2
  exit 1
fi
if [[ ! -d node_modules ]]; then npm install; fi
npm start
