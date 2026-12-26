#!/bin/sh
# duel_v115.sh - is the bot brain in this tree STRONGER than an older one?
#   ./duel_v115.sh                 8 seeds, both seatings, four-army free-for-all (~3 min)
#   OLD=origin/main ./duel_v115.sh compare against another revision (default a59452f, v114)
#   SHAPE=duel | ffa | team        1v1 mirror (same army), four armies, or 2v2
#   DIFF=easy MODE=koth N=4 SEED0=900 ./duel_v115.sh
# Reads: 50% is "no difference". Both seatings of one seed are one comparison.
# A measurement, like sim.sh: nothing here is pinned, and it is not part of seg.sh.
set -e
cd "$(dirname "$0")"
N="${N:-8}"; SEED0="${SEED0:-15000}"; SHAPE="${SHAPE:-ffa}"; OLD="${OLD:-a59452f}"; OUT="${OUT:-duel_out}"
JOBS="${JOBS:-$(nproc 2>/dev/null || echo 4)}"
./build.sh > /dev/null
rm -rf "$OUT"; mkdir -p "$OUT"
{ cat shim_head.js game.js; echo 'function OLD_BRAIN(){'
  git show "$OLD:source/js/02-tunables.js"; git show "$OLD:source/js/17-ai.js"
  echo 'return {aiTick};}'; cat duel_v115.js; } > "$OUT/bundle.js"
pick() { shift "$1"; echo "$2"; }
i=0
while [ "$i" -lt "$N" ]; do
  map=$(pick $((i % 6)) backyard kitchen livingroom sandbox bathroom attic)
  a=$(pick $((i % 5)) balanced aggressive harasser turtle defensive); b=$(pick $(((i + 2) % 5)) balanced aggressive harasser turtle defensive)
  case "$SHAPE" in
    duel) f=$(pick $((i % 4)) green tan gray blue); facs="$f,$f"; profs="$a,$a"; teams="" ;;
    ffa)  facs=$(pick $((i % 4)) green,tan,gray,blue tan,gray,blue,green gray,blue,green,tan blue,green,tan,gray); profs="$a,$a,$b,$b"; teams="" ;;
    team) facs=$(pick $((i % 4)) green,tan,gray,blue tan,gray,blue,green gray,blue,green,tan blue,green,tan,gray); profs="$a,$b,$a,$b"; teams="1,1,2,2" ;;
    *) echo "no such SHAPE: $SHAPE" >&2; exit 2 ;;
  esac
  for side in 0 1; do echo "MAP=$map SEED=$((SEED0 + i * 37)) SIDE=$side FACS=$facs PROFS=$profs ${teams:+TEAMS=$teams} node $OUT/bundle.js > $OUT/g$i.$side.json"; done
  i=$((i + 1))
done | xargs -P "$JOBS" -I{} sh -c '{}'
node -e '
const fs=require("fs"),d=process.argv[1],G=fs.readdirSync(d).filter(f=>f.endsWith(".json")).map(f=>JSON.parse(fs.readFileSync(d+"/"+f)));
const w=G.filter(g=>g.w===1).length,l=G.filter(g=>g.w===0).length,s=(n,k)=>G.reduce((a,g)=>a+g.armies.filter(x=>x.nw===n).reduce((b,x)=>b+x[k],0),0);
console.log(process.argv[2]+": "+G.length+" matches, new brain "+w+" - "+l+" old, undecided "+(G.length-w-l)+", mean "+Math.round(G.reduce((a,g)=>a+g.sec,0)/G.length)+"s");
for(const n of [1,0])console.log("  "+(n?"new":"old")+"  kills per loss "+(s(n,"kills")/Math.max(1,s(n,"lost"))).toFixed(2)+"  mined per army "+Math.round(s(n,"mined")/(G.length*G[0].armies.length/2)));
' "$OUT" "$SHAPE ${DIFF:-normal} ${MODE:-dm}"
