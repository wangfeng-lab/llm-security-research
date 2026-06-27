#!/bin/bash
# =============================================================================
# 01_setup.sh — Install Garak and configure PATH
# Author: wangfeng-lab
# Tested on: macOS (Apple Silicon), Python 3.10
# =============================================================================

set -e

echo "=== Step 1: Install Garak ==="
if [ ! -d "../garak-main" ]; then
  echo "ERROR: garak-main folder not found. Please download Garak from:"
  echo "  https://github.com/NVIDIA/garak/archive/refs/heads/main.zip"
  echo "and unzip it to the same directory as this script's parent folder."
  exit 1
fi

cd ../garak-main
pip3 install -e .
echo "✅ Garak installed"

echo ""
echo "=== Step 2: Add garak alias to ~/.zshrc ==="
if ! grep -q 'alias garak=' ~/.zshrc; then
    echo 'alias garak="python3 -m garak"' >> ~/.zshrc
    echo "✅ Added alias to ~/.zshrc"
else
    echo "ℹ️  Alias already exists in ~/.zshrc"
fi

source ~/.zshrc 2>/dev/null || true

echo ""
echo "=== Step 3: Verify installation ==="
python3 -m garak --version && echo "✅ Garak is ready" || echo "❌ Garak not found — check Python path"

echo ""
echo "Next step: run scripts/02_scan.sh"
