#!/bin/sh
# probe_v115.sh - where units waste their legs and their shots (see probe_v115.js).
#   ./probe_v115.sh                 one match on each of the six maps (~2 min)
#   MAPS="attic" SEED0=90 ./probe_v115.sh
set -e
cd "$(dirname "$0")"
./build.sh > /dev/null
cat shim_head.js game.js probe_v115.js > pv115.js
i=0
for m in ${MAPS:-backyard kitchen livingroom sandbox bathroom attic}; do i=$((i + 1)); echo "MAP=$m SEED=$((${SEED0:-50} + i)) node pv115.js"; done \
 | xargs -P "${JOBS:-$(nproc 2>/dev/null || echo 4)}" -I{} sh -c '{}' | node -e '
const T={};for(const l of require("fs").readFileSync(0,"utf8").trim().split("\n")){const d=JSON.parse(l);for(const g of "LSC")for(const k in d[g])if(typeof d[g][k]==="number")T[g+k]=(T[g+k]||0)+d[g][k];}
const p=(a,b)=>(100*T[a]/Math.max(1,T[b])).toFixed(1)+"%";
console.log("legs   fighters under orders making no headway "+p("Lslow","Lmv")+" (at their own destination "+p("Ldoor","Lslow")+" of that), trucks "+p("LtrkSlow","Ltrk"));
console.log("       unit-seconds spent standing in fire "+T.LhazT);
console.log("shots  "+T.Sn+", at a building or an unarmed unit with an armed enemy in range "+(100*(T.SbldArmed+T.SsoftArmed)/T.Sn).toFixed(1)+"%");
console.log("       damage landed against the best armed target in range "+(100*T.Sdps/T.SdpsBest).toFixed(1)+"%");
console.log("chase  attack-state seconds with no shot for five "+p("Cchase","Catk"));'
rm -f pv115.js
