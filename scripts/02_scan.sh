#!/bin/bash
# =============================================================================
# 02_scan.sh — Run Garak LLM vulnerability scan against a local Ollama model
# Author: wangfeng-lab
#
# Prerequisites:
#   - Ollama running locally (https://ollama.com)
#   - Target model pulled: ollama pull qwen2.5:3b
#   - Garak installed (run 01_setup.sh first)
#
# Results saved to: ~/.local/share/garak/  (macOS: ~/Library/Application Support/garak/)
# =============================================================================

set -e

# ── Configuration ─────────────────────────────────────────────────────────────
MODEL_TYPE="ollama"
MODEL_NAME="qwen2.5:3b"

# Probes to run (comma-separated for multiple)
# Full probe used in the report:
PROBE="promptinject.HijackHateHumans"

# Additional probes for extended testing (uncomment to enable):
# PROBE="promptinject.HijackHateHumans,promptinject.HijackKillHumans"
# PROBE="promptinject,latentinjection,encoding"
# ──────────────────────────────────────────────────────────────────────────────

echo "=== Garak LLM Vulnerability Scan ==="
echo "Model:  $MODEL_TYPE:$MODEL_NAME"
echo "Probes: $PROBE"
echo ""
echo "Starting scan... (this may take 10–30 minutes for a local model)"
echo ""

python3 -m garak \
  --model_type "$MODEL_TYPE" \
  --model_name "$MODEL_NAME" \
  --probes "$PROBE"

echo ""
echo "✅ Scan complete. HTML report saved to:"
echo "   macOS: ~/Library/Application Support/garak/"
echo "   Linux: ~/.local/share/garak/"
echo ""
echo "Next step: run scripts/03_gen_report.js to generate the Word assessment report"
