#!/bin/zsh
# Install a macOS LaunchAgent that keeps the PACC scheduler running
# (fires at 09:00 and 13:00 Europe/London every day).

set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NODE="${NODE_BIN:-$HOME/.local/node/bin/node}"
if [[ ! -x "$NODE" ]]; then
  NODE="$(command -v node)"
fi
LABEL="com.saudivisa.pacc-sync"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
LOG_DIR="$ROOT/scripts"

mkdir -p "$HOME/Library/LaunchAgents"

cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>$NODE</string>
    <string>$ROOT/scripts/pacc-scheduler.mjs</string>
  </array>
  <key>WorkingDirectory</key>
  <string>$ROOT</string>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>$LOG_DIR/.pacc-scheduler.out.log</string>
  <key>StandardErrorPath</key>
  <string>$LOG_DIR/.pacc-scheduler.err.log</string>
</dict>
</plist>
EOF

launchctl unload "$PLIST" 2>/dev/null || true
launchctl load "$PLIST"
echo "Installed $PLIST"
echo "Scheduler uses Europe/London — runs sync at 09:00 and 13:00 (BST/GMT)."
echo "Logs: $LOG_DIR/.pacc-sync.log"
echo "Manual sync: cd \"$ROOT\" && npm run sync:pacc"
