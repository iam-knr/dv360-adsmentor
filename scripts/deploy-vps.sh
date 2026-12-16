#!/usr/bin/env bash
# Runs ON the VPS (called by .github/workflows/deploy-vps.yml). Swaps in a prebuilt .next, restarts only dv360, checks
# health, and puts the previous build back if the check fails. Does not touch any other service.
set -euo pipefail
APP=/opt/dv360
TGZ="$1"
SHA="${2:-unknown}"
NEW="$APP/.next.incoming"
rm -rf "$NEW" && mkdir "$NEW"
tar -xzf "$TGZ" -C "$NEW" --strip-components=1
test -f "$NEW/BUILD_ID" || { echo "incoming build has no BUILD_ID"; exit 1; }
rm -rf "$APP/.next.prev"
mv "$APP/.next" "$APP/.next.prev"
mv "$NEW" "$APP/.next"
systemctl restart dv360
ok=0
for i in $(seq 1 20); do
  sleep 3
  if curl -fsS http://127.0.0.1:3000/api/health | grep -q '"ok":true'; then ok=1; break; fi
done
if [ "$ok" = 1 ]; then
  echo "deployed $SHA"
else
  echo "health check failed, rolling back"
  rm -rf "$APP/.next" && mv "$APP/.next.prev" "$APP/.next"
  systemctl restart dv360
  exit 1
fi
rm -f "$TGZ"
