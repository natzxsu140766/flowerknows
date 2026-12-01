#!/bin/bash
# Download authentic Flower Knows product images from the official CDN.
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"
DIR="/home/project/public/images"
mkdir -p "$DIR"

dl() {
  local out="$1" url="$2"
  for i in 1 2 3; do
    code=$(curl -s -o "$DIR/$out" -w "%{http_code}" --max-time 30 -H "User-Agent: $UA" "$url")
    if [ "$code" = "200" ]; then echo "OK $out"; return 0; fi
    sleep 10
  done
  echo "FAIL($code) $out"
}

# Strawberry Rococo
dl sr-lip-cream.jpg     "https://flowerknows.co/cdn/shop/files/01_0a642720-86cc-4b20-82f3-9c76902c8b64.jpg?width=800" ; sleep 4
dl sr-blush.jpg         "https://flowerknows.co/cdn/shop/files/01_0c94deab-1445-402a-b3c5-f666c470e964.jpg?width=800" ; sleep 4
dl sr-palette.jpg       "https://flowerknows.co/cdn/shop/files/G01StarmoonStrawberry_b3b67a43-0472-4235-8850-32360930f8ac.jpg?width=800" ; sleep 4
dl sr-gloss.jpg         "https://flowerknows.co/cdn/shop/files/g01_b8b1ccd7-aaac-40e2-b800-135e9352ea9f.jpg?width=800" ; sleep 4
dl sr-blush-violet.jpg  "https://flowerknows.co/cdn/shop/files/G01RomanticBlossom_c700c6a2-0458-45d8-9726-362271072f69.jpg?width=800" ; sleep 4
dl sr-gift-set.jpg      "https://flowerknows.co/cdn/shop/files/20240329-133657.jpg?width=800" ; sleep 4
dl sr-mirror.jpg        "https://flowerknows.co/cdn/shop/files/fb7fec5e6fc9a885f40cff7d79a95d32.jpg?width=800" ; sleep 4
dl sr-lip-trio.jpg      "https://flowerknows.co/cdn/shop/files/20260211-134717.jpg?width=800" ; sleep 4

# Swan Ballet
dl sw-palette.jpg       "https://flowerknows.co/cdn/shop/files/b21429ffee0cfc658d96ab50fcaeff8e_539383f7-9cd4-4dca-8248-9fe815b5191a.jpg?width=800" ; sleep 4
dl sw-lipstick.jpg      "https://flowerknows.co/cdn/shop/files/01_ab68d9e1-689e-4112-879c-9398702cb51d.jpg?width=800" ; sleep 4
dl sw-frosted-set.jpg   "https://flowerknows.co/cdn/shop/files/1_742e7b64-3605-4cbc-9d08-0adf1d6533de.jpg?width=800" ; sleep 4
dl sw-midnight-set.jpg  "https://flowerknows.co/cdn/shop/files/9.10_3.jpg?width=800" ; sleep 4

# Little Angel
dl la-palette.jpg       "https://flowerknows.co/cdn/shop/files/ec25942077e080c392d7cb4696caea57.jpg?width=800" ; sleep 4
dl la-highlighter.jpg   "https://flowerknows.co/cdn/shop/files/19bac577d535519ba342418872ac2270_7d64ed06-38c2-4afe-9455-43320c123b7a.jpg?width=800" ; sleep 4
dl la-lipstick.jpg      "https://flowerknows.co/cdn/shop/files/01_2db59608-095a-442a-afec-9c7aafeb7fab.jpg?width=800" ; sleep 4
dl la-angel-light-set.jpg "https://flowerknows.co/cdn/shop/files/20260820-142752.jpg?width=800" ; sleep 4

# Moonlight Mermaid (from official product/brand pages)
dl mm-blush.jpg         "https://images.squarespace-cdn.com/content/v1/57d8284315d5db47a2eb413e/b7b401ea-cc04-4830-8182-6ac036290288/Flower+Knows+Moonlight+Mermaid+Blush+PATTERN+%281%29.jpg" ; sleep 4
dl mm-palette.jpg       "https://images.squarespace-cdn.com/content/v1/57d8284315d5db47a2eb413e/2f5d6bd2-865b-4416-b608-023c5701e318/Flower+Knows+Moonlight+Mermaid+Eyeshadow+%281%29.jpg" ; sleep 4
dl mm-blush-2.jpg       "https://images.squarespace-cdn.com/content/v1/57d8284315d5db47a2eb413e/2d1b5823-1a4d-4b9f-866d-6d09d6da56ef/Flower+Knows+Blush+Moonlight+Mermaid+%281%29.jpg" ; sleep 4
dl mm-amazon-palette.jpg "https://m.media-amazon.com/images/I/71TXpDyzNnL._AC_UF1000,1000_QL80_.jpg" ; sleep 4

# Collection banners (official CDN)
dl banner-strawberry.jpg "https://flowerknows.co/cdn/shop/files/banner_1fb1ae27-14db-461d-8ed5-2d627cdba91c.jpg?width=1600" ; sleep 4
dl banner-swan.jpg       "https://flowerknows.co/cdn/shop/files/banner_24b326a6-baf7-4e48-9cec-36235273d19b.jpg?width=1600" ; sleep 4
dl banner-angel.jpg      "https://flowerknows.co/cdn/shop/files/e4bd370d175f66ec01604f5da3f934fc_24b2bfec-7e59-487e-8b0b-78fa55e459f6.jpg?width=1600" ; sleep 4
dl banner-angel-2.jpg    "https://flowerknows.co/cdn/shop/files/c9214c5fff8fae3a5586ba2cc56a706b_c4d62e6e-95a4-4c54-b10e-ff2f5164a3d0.jpg?width=1600"
echo "ALLDONE"
