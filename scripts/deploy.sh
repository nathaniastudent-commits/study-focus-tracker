#!/bin/sh
# Upload versi terbaru aplikasi ke GitHub Pages (branch gh-pages).
# Jalankan dengan: npm run deploy
set -e

REMOTE_URL="$(git config --get remote.origin.url)"
NAME="$(git config user.name)"
EMAIL="$(git config user.email)"

npm run build
touch dist/.nojekyll

cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $(date '+%Y-%m-%d %H:%M')"
git push -f -q "$REMOTE_URL" gh-pages
rm -rf .git

echo "Selesai! Aplikasi akan aktif dalam 1-2 menit di GitHub Pages."
