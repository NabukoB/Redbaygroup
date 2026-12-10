#!/usr/bin/env bash
# Rebuilds public/downloads/construction-loan-checklist.pdf from lib/loan-checklist.ts
set -euo pipefail
cd "$(dirname "$0")/.."
npx esbuild scripts/loan-checklist-data.ts --bundle --platform=node --format=esm --outfile=/tmp/loan-checklist-data.mjs --log-level=error
node /tmp/loan-checklist-data.mjs | python3 scripts/make-loan-checklist-pdf.py
