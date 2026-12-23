#!/usr/bin/env bash
# Renders each slide deck in files/ to JPG images in slides/<name>/ for the
# on-page slide viewers. Requires poppler (pdftoppm) and Pillow.
# Usage: scripts/build-slides.sh
set -euo pipefail
cd "$(dirname "$0")/.."

# name | pdf | pages to skip (space separated)
DECKS=(
  "sci|files/sci-willow-rowan-pitch.pdf|8"
  "synapto|files/synapto-final-deck.pdf|"
  "real-estate|files/real-estate-forecasting.pdf|"
  "mangimi|files/mangimi-leone-deck.pdf|"
  "pop-specs|files/pop-specs-pitch-deck.pdf|"
)

for entry in "${DECKS[@]}"; do
  IFS='|' read -r name pdf skip <<<"$entry"
  out="slides/$name"; tmp="$(mktemp -d)"
  rm -rf "$out"; mkdir -p "$out"
  pdftoppm -jpeg -jpegopt quality=80 -scale-to-x 1280 -scale-to-y -1 "$pdf" "$tmp/p"
  n=0
  for f in $(ls "$tmp"/p-*.jpg | sort -V); do
    page=$(basename "$f" .jpg | sed 's/^p-0*//')
    if [[ " $skip " == *" $page "* ]]; then continue; fi
    n=$((n+1)); mv "$f" "$out/$n.jpg"
  done
  rm -rf "$tmp"
  echo "$name: $n slides"
done
