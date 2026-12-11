#!/bin/sh
# usage: sh scripts/lh-run.sh N  — N mesures Lighthouse mobile sur le build local, une à la fois
export CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"
node node_modules/vite/bin/vite.js preview --port 4175 --strictPort >/dev/null 2>&1 &
PID=$!
sleep 3
i=1
while [ $i -le ${1:-3} ]; do
  npx --yes lighthouse http://localhost:4175/ --output=json --output-path="$TMPDIR_LH/lh$i.json" --chrome-flags="--headless=new --no-sandbox" --quiet >/dev/null 2>&1
  node -e "const r=require('$TMPDIR_LH/lh$i.json');const a=r.audits;console.log(Math.round(r.categories.performance.score*100),a['first-contentful-paint'].displayValue,a['total-blocking-time'].displayValue)"
  i=$((i+1))
done
kill $PID 2>/dev/null
