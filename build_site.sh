#!/bin/bash
set -euo pipefail

outdir="${1:-_site}"
rm -rf "$outdir"
mkdir -p "$outdir"
: > "$outdir/index.yml"

while IFS= read -r file; do
  dir=$(dirname "$file")
  plugin_id=$(basename "$file" .yml)
  name=$(grep '^name:' "$file" | head -n 1 | cut -d' ' -f2- | sed -e 's/\r//' -e 's/^"\(.*\)"$/\1/')
  description=$(grep '^description:' "$file" | head -n 1 | cut -d' ' -f2- | sed -e 's/\r//' -e 's/^"\(.*\)"$/\1/')
  declared_version=$(grep '^version:' "$file" | head -n 1 | cut -d' ' -f2- | sed -e 's/\r//' -e 's/^"\(.*\)"$/\1/')
  commit=$(git log -n 1 --pretty=format:%h -- "$dir" || true)
  updated=$(TZ=UTC git log -n 1 --date='format-local:%F %T' --pretty=format:%ad -- "$dir" || true)
  zipfile=$(realpath "$outdir/$plugin_id.zip")
  (cd "$dir" && zip -qr "$zipfile" .)
  cat >> "$outdir/index.yml" <<EOF
- id: $plugin_id
  name: $name
  metadata:
    description: $description
  version: $declared_version-$commit
  date: $updated
  path: $plugin_id.zip
  sha256: $(sha256sum "$zipfile" | cut -d' ' -f1)

EOF
done < <(find ./plugins -mindepth 2 -maxdepth 2 -name '*.yml' | sort)
