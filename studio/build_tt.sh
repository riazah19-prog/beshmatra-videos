#!/bin/sh
# build_tt.sh NAME : tt_NAME.js = kit_cine.js + tt_NAME.src.js (render.py loads one scene file)
cat kit_cine.js tt_$1.src.js > tt_$1.js
