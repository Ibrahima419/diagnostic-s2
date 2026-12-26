#!/usr/bin/env bash
# Lance le site en local : http://localhost:8000
cd "$(dirname "$0")"
PORT="${1:-8000}"
echo "Site lancé sur http://localhost:$PORT  (Ctrl+C pour arrêter)"
( sleep 1; xdg-open "http://localhost:$PORT" >/dev/null 2>&1 ) &
python3 -m http.server "$PORT" --bind 127.0.0.1
