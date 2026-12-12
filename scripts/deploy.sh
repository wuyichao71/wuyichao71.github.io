#!/usr/bin/env bash
# Build the site and publish dist/ to the gh-pages branch (what GitHub Pages serves).
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
touch dist/.nojekyll   # keep _astro/ from being dropped by Jekyll

remote=$(git remote get-url origin)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

git clone --quiet --depth 1 --branch gh-pages "$remote" "$tmp"
find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a dist/. "$tmp/"

cd "$tmp"
git add -A
if git diff --cached --quiet; then
  echo "Nothing to deploy."
  exit 0
fi
git commit --quiet -m "deploy: $(date '+%Y-%m-%d %H:%M:%S')"
git push --quiet origin gh-pages
echo "Deployed to gh-pages."
