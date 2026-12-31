#!/bin/sh
# Builds the site, then prints /cv/ to public/dare-badejo-cv.pdf with Google Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
npx astro build
python3 -m http.server 4329 --bind 127.0.0.1 --directory dist >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null; rm -rf "$PROFILE"' EXIT
sleep 1
"$CHROME" --headless=new --disable-gpu --user-data-dir="$PROFILE" --no-pdf-header-footer \
  --print-to-pdf=public/dare-badejo-cv.pdf http://127.0.0.1:4329/cv/ 2>/dev/null &
PRINT=$!
( sleep 40; kill $PRINT 2>/dev/null ) &
wait $PRINT || true
test -s public/dare-badejo-cv.pdf && echo "Saved public/dare-badejo-cv.pdf"
