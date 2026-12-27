#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Install LTS from https://nodejs.org/"
  exit 1
fi

if [ ! -d "node_modules" ]; then
  npm install
fi

npm run build
npx vite preview --host 127.0.0.1 --port 4173 --open
