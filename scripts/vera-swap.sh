#!/usr/bin/env bash
# Encode new Vera clips for the web and cut the LCP poster from the first frame.
#
#   scripts/vera-swap.sh <pickup.mp4> <loop.mp4> [out-name] [lift.mp4]
#
# Writes public/vera/<out-name>/{pickup.mp4,loop.mp4,poster.webp} (default
# out-name: robot) at the same spec as the current hero clips: H.264 1080p,
# 24 fps, no audio, faststart, ~700 kb/s. With lift.mp4 (clip C: its first
# frame = the loop's last frame) it also writes lift/f001.jpg… at 1280x720,
# 24 fps, the spec NoteToCards scrubs. Then point src/lib/veraMedia.ts at them
# (turnLoops: true; sequence: {dir, count} with the printed count, else null).
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "usage: $0 <pickup.mp4> <loop.mp4> [out-name] [lift.mp4]" >&2
  exit 64
fi
pickup=$1 loop=$2 name=${3:-robot} lift=${4:-}
for f in "$pickup" "$loop" ${lift:+"$lift"}; do
  [[ -f $f ]] || { echo "not a file: $f" >&2; exit 66; }
done
[[ $name =~ ^[a-z0-9-]+$ ]] || { echo "out-name must be lowercase letters, digits, dashes" >&2; exit 64; }

FFMPEG=${FFMPEG:-$(command -v ffmpeg || echo "$HOME/.local/bin/ffmpeg")}
[[ -x $FFMPEG ]] || { echo "ffmpeg not found" >&2; exit 69; }

root=$(cd "$(dirname "$0")/.." && pwd)
out="$root/public/vera/$name"
mkdir -p "$out"

enc() {   # src dst
  "$FFMPEG" -hide_banner -loglevel error -y -i "$1" -an \
    -vf "scale='min(1920,iw)':-2:flags=lanczos,fps=24,format=yuv420p" \
    -c:v libx264 -preset slow -crf 24 -maxrate 1200k -bufsize 2400k \
    -profile:v high -movflags +faststart "$2"
}
enc "$pickup" "$out/pickup.mp4"
enc "$loop" "$out/loop.mp4"

# Poster = frame 0 of the encoded pickup, so the still-to-video cut is invisible.
"$FFMPEG" -hide_banner -loglevel error -y -i "$out/pickup.mp4" -frames:v 1 \
  -c:v libwebp -quality 72 -compression_level 6 "$out/poster.webp"

if [[ -n $lift ]]; then
  rm -rf "$out/lift.tmp" && mkdir -p "$out/lift.tmp"
  "$FFMPEG" -hide_banner -loglevel error -y -i "$lift" -an \
    -vf "fps=24,scale=1280:720:force_original_aspect_ratio=increase:flags=lanczos,crop=1280:720" \
    -q:v 5 "$out/lift.tmp/f%03d.jpg"
  rm -rf "$out/lift" && mv "$out/lift.tmp" "$out/lift"
  n=$(ls "$out/lift" | wc -l | tr -d ' ')
  echo "lift         $n frames, $(du -sk "$out/lift" | cut -f1) KB  -> sequence: { dir: \"/vera/$name/lift\", count: $n }"
fi

for f in pickup.mp4 loop.mp4 poster.webp; do
  printf '%-12s %6d KB\n' "$f" $(( $(stat -f%z "$out/$f") / 1024 ))
done
poster_kb=$(( $(stat -f%z "$out/poster.webp") / 1024 ))
(( poster_kb <= 120 )) || echo "warning: poster is ${poster_kb} KB (LCP budget ~120 KB); lower -quality" >&2
echo "done: /vera/$name/{pickup.mp4,loop.mp4,poster.webp}"
