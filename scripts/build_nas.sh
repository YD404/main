#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.local/node/bin:$PATH"

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
TARGET_DIR="/mnt/nas/Edit Datas/HTML/apps/main"

cd "$PROJECT_DIR"
ASTRO_BASE=/apps/main npm run build

mkdir -p "$TARGET_DIR"
find "$TARGET_DIR" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
cp -r "$PROJECT_DIR/dist/." "$TARGET_DIR/"

echo "Deployed to $TARGET_DIR"
