#!/bin/bash
# Politely fetch Flower Knows collection product feeds with retry/backoff.
mkdir -p /home/project/.tmp-fkdata
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"

fetch() {
  local name="$1" url="$2"
  for attempt in 1 2 3 4 5 6 7 8; do
    body=$(curl -s --max-time 30 -H "User-Agent: $UA" "$url")
    if [[ "$body" == "{"* ]]; then
      echo "$body" > "/home/project/.tmp-fkdata/$name.json"
      echo "OK $name (attempt $attempt)"
      return 0
    fi
    sleep 25
  done
  echo "FAIL $name"
  return 1
}

fetch "strawberry-rococo" "https://flowerknows.co/collections/strawberry-rococo/products.json?limit=50"
sleep 22
fetch "swan-ballet" "https://flowerknows.co/collections/swan-ballet/products.json?limit=50"
sleep 22
fetch "little-angel" "https://flowerknows.co/collections/little-angel/products.json?limit=50"
sleep 22
fetch "moonlight-mermaid" "https://flowerknows.co/collections/moonlight-mermaid/products.json?limit=50"
sleep 22
fetch "mermaid" "https://flowerknows.co/collections/mermaid/products.json?limit=50"
sleep 22
fetch "all" "https://flowerknows.co/products.json?limit=250"
echo "DONE"
