#!/bin/bash
# 使い方: ./study.sh zod
# typescript/<引数>/main.ts (または main.js) を実行する（ファイル変更を検知して自動再実行）

topic="$1"

if [ -z "$topic" ]; then
  echo "使い方: ./study.sh <トピック名>  (例: ./study.sh zod)"
  exit 1
fi

ts_target="typescript/$topic/main.ts"
js_target="typescript/$topic/main.js"

if [ -f "$ts_target" ]; then
  npx tsx watch "$ts_target"
elif [ -f "$js_target" ]; then
  node --watch "$js_target"
else
  echo "ファイルが見つかりません: $ts_target / $js_target"
  exit 1
fi
