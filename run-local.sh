#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
PORT="${PORT:-8000}"
echo "Robotics Engineering Learning Hub: http://localhost:${PORT}"
python3 -m http.server "$PORT"
