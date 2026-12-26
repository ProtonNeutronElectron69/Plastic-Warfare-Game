#!/bin/sh
# tools/models/*.py -> assets/mdl/*.glb -> source/js/02g-mdl-data.js (v116)
#   ./build.sh                 all nine groups, a few minutes
#   ./build.sh units           just one
# PYTHON must have Blender's module (pip install bpy; made with 5.3.1), and the
# squeeze step wants tools/three's npm packages (npm install in that folder).
set -e
cd "$(dirname "$0")"
PY=${PYTHON:-python3}
[ -d ../three/node_modules ] || (cd ../three && npm install --no-audit --no-fund)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
mkdir -p ../../assets/mdl
for g in ${@:-units buildings yard kitchen sandbox living desk bath attic}; do
  "$PY" build_models.py "$g" "$tmp/$g.glb"
  (cd ../three && npx gltf-transform meshopt "$tmp/$g.glb" "$tmp/$g.min.glb" \
    --level medium --quantize-position 12 --quantize-normal 8 --quantize-color 8)
  mv "$tmp/$g.min.glb" "../../assets/mdl/$g.glb"
done
python3 ../embed_mdl.py
echo "now run ./build.sh at the repo root"
