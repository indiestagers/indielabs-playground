#!/bin/bash
# Builds the GitHub Pages export and stages ONLY what gets published into $1
# (a fresh dir outside this repo), then runs the security scan. Exits non-zero
# if the scan finds anything. Publishing itself is a separate, manual step.
set -euo pipefail
OUT="${1:?usage: scripts/stage-pages.sh <empty staging dir>}"
cd "$(dirname "$0")/.."
rm -rf .next-pages
npm run build:pages
git checkout -- tsconfig.json 2>/dev/null || true
mkdir -p "$OUT"
# The unused note-lift frames stay in the source but are not published.
rsync -a --delete --exclude '.git' --exclude 'vera/robot/lift-*' .next-pages/ "$OUT/"
touch "$OUT/.nojekyll"
# Strip the random container ID from the webm (lossless remux).
ffmpeg -v error -y -i "$OUT/office/night-clip.webm" -map 0 -c copy -map_metadata -1 \
  -fflags +bitexact -flags:v +bitexact "$OUT/office/night-clip.tmp.webm"
mv "$OUT/office/night-clip.tmp.webm" "$OUT/office/night-clip.webm"
printf "# Indielabs Playground\nStatic build of the Indielabs Playground (a working copy of the Indielabs website), served at https://indiestagers.github.io/indielabs-playground/\n" > "$OUT/README.md"
scripts/secscan.sh "$OUT" | tee "$OUT/../secscan-result.txt"
grep -q "^TOTAL HITS: 0$" "$OUT/../secscan-result.txt"
