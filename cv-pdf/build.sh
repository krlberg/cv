#!/bin/bash
# Prints each CV to public/cv-<name>.pdf and copies the finance one to /cv.pdf.
# Fails if a CV runs over one page. Needs Google Chrome and poppler (pdfinfo).
set -euo pipefail
cd "$(dirname "$0")"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
out="$(cd ../public && pwd)"
profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT
for name in finance engineering academic; do
  "$chrome" --headless=new --disable-gpu --no-first-run --user-data-dir="$profile" \
    --no-pdf-header-footer --print-to-pdf="$out/cv-$name.pdf" "file://$PWD/$name.html" 2>/dev/null
  pages="$(pdfinfo "$out/cv-$name.pdf" | awk '/^Pages/{print $2}')"
  echo "$name: $pages page(s)"
  [ "$pages" = 1 ]
done
cp "$out/cv-finance.pdf" "$out/cv.pdf"
