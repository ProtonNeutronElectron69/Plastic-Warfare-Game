#!/bin/sh
# three.js -> source/js/25c-three.js (v116). Needs npm once; the game itself
# never does, because the output is committed like any other source file.
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm install --no-audit --no-fund
out=../../source/js/25c-three.js
npx esbuild entry.js --bundle --minify --format=iife --global-name=T3 --target=es2020 --legal-comments=none --outfile=lib.tmp.js --log-level=error
{
  cat <<'H'
/* ---------------- THREE.JS (GENERATED - DO NOT EDIT) ----------------
   Written by tools/three/build.sh at v116. This is the third-party 3D engine
   the 3D view draws with, cut down to the parts it uses, and it is the only
   third-party code in the game. It is wrapped in a function so that nothing in
   it runs until 25d-view3d.js asks for it: the headless suite and any computer
   that stays on the classic look never execute a line of it.

   three.js 0.188.0       Copyright 2010-2026 Three.js Authors   MIT License
   meshoptimizer decoder  Copyright 2016-2026 Arseny Kapoulkine  MIT License

   Permission is hereby granted, free of charge, to any person obtaining a copy
   of this software and associated documentation files (the "Software"), to deal
   in the Software without restriction, including without limitation the rights
   to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   copies of the Software, and to permit persons to whom the Software is
   furnished to do so, subject to the following conditions:

   The above copyright notice and this permission notice shall be included in
   all copies or substantial portions of the Software.

   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   SOFTWARE. */
function threeLib(){
H
  # a literal closing script tag would end the game's one script block early
  sed 's#</script#<\\/script#g' lib.tmp.js
  echo 'return T3;'
  echo '}'
} > "$out"
rm -f lib.tmp.js
echo "wrote $out ($(wc -c < "$out") bytes)"
