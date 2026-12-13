#!/usr/bin/env bash
# Re-download docs.datalab.to into reference/.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
ref="$root/reference"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

curl -fsSL https://docs.datalab.to/llms.txt -o "$tmp/llms.txt"
curl -fsSL https://www.datalab.to/openapi.json -o "$ref/openapi.json"

grep -oE 'https://docs\.datalab\.to/[^) ]+\.md' "$tmp/llms.txt" | sort -u >"$tmp/urls"

mkdir -p "$ref/pages"
rm -rf "$ref/pages"

fetch() {
  url=$1
  path=${url#https://docs.datalab.to/}
  out="$ref/pages/$path"
  mkdir -p "$(dirname "$out")"
  # Drop the mintlify frontmatter and the "Documentation Index" banner.
  curl -fsSLg "$url" |
    awk 'NR==1 && /^---$/ {fm=1; next} fm && /^---$/ {fm=0; next} fm {next} {print}' |
    awk 'BEGIN{skip=0} /^> ## Documentation Index$/ {skip=3; next} skip>0 {skip--; next} {print}' \
      >"$out"
}
export -f fetch
export ref
xargs -P 6 -I{} bash -c 'fetch "$@"' _ {} <"$tmp/urls"

{
  echo "# datalab docs, all pages"
  echo
  for f in $(cd "$ref/pages" && find . -name '*.md' | sort); do
    echo
    echo "<!-- page: pages/${f#./} -->"
    echo
    cat "$ref/pages/${f#./}"
  done
} >"$ref/all.md"

{
  echo "# Datalab documentation tree"
  echo
  echo "Local copy of https://docs.datalab.to/llms.txt, fetched $(date -u '+%Y-%m-%d %H:%M UTC')."
  echo
  echo 'Each entry is a local file at `reference/pages/<path>.md`.'
  echo
  sed -n '2,$p' "$tmp/llms.txt" | grep -v '^> ' | grep -v '^$'
} >"$ref/TREE.md"

printf 'pages: %s\nsize: %s\n' \
  "$(find "$ref/pages" -name '*.md' | wc -l | tr -d ' ')" \
  "$(du -sh "$ref" | cut -f1)"
