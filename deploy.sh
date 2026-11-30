#!/bin/bash
# gar-hub deploy — serves garittenhouse.com + gar-usa.com HTML content
# on port 3022. nginx still handles URL aliases, 301s, /shared/ assets,
# and the valuation-form API proxy upstream of this app.
set -e
set -o pipefail

cd /var/www/gar-hub

echo "▶ Pulling latest..."
git pull --ff-only origin main
echo "   ✅ $(git rev-parse --short HEAD)"

echo "▶ Installing deps..."
npm install --no-audit --no-fund

echo "▶ Building..."
rm -rf .next
npm run build

echo "▶ Smoke-checking build artifacts..."
test -f .next/standalone/server.js || { echo "❌ standalone/server.js missing"; exit 1; }
test -d .next/standalone/content || { echo "❌ standalone content/ missing"; exit 1; }
echo "   ✅ build ready"

echo "▶ Restarting pm2 gar-hub on :3022..."
if pm2 describe gar-hub > /dev/null 2>&1; then
  pm2 delete gar-hub || true
fi
pm2 start npm --name gar-hub -- start
pm2 save

echo "✅ DEPLOY COMPLETE"
