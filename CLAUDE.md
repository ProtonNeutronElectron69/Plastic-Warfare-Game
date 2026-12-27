# Working on Plastic Warfare

Read this first. It is the orientation, and it is short on purpose: it loads into
every session, so anything here is paid for every time.

**Where everything else is:**

- **[`HISTORY.md`](HISTORY.md)** holds the finished record: the release ledger, one
  chapter per release (v118 down to v89, newest first), roadmaps 2 and 3, and the
  older balance tables. Do not read it front to back. Use the table in "Before you
  touch a subsystem" below to find the chapter you need, and read that one.
- **[`harness/README.md`](harness/README.md)** is the full evidence behind each
  release: measurements, dead ends, what each test file covers.
- **[`README.md`](README.md)** is the page a player reads.

The only forward-looking section is `## Roadmap 4`. If the owner asks "what should
I build", that is the section.

## The shape of the project

The game is **assembled from `source/`** into one file, `plastic-warfare.html`
(~15.1MB), by `./build.sh` at the repo root. Everything — simulation, rendering,
audio, UI, netcode — is still one `<script>` block in the shipped file; it is
written as 42 files listed in `source/order.txt`. Nothing is downloaded at play
time; the one piece of third-party code, three.js, is bundled in (v116).
The recorded sound set (25 voices in 35 mp3 takes, `assets/snd/`, since v92 —
the voices that repeat fastest carry alternates, which is why takes outnumber
voices), the full sprite texture set (218 WebP files, `assets/img/`, since v95)
and their normal maps (218 more, `assets/nrm/`, since v96) all ride inside the
script as base64 — the
double-clicked file stays self-contained. **The 3D models (`assets/mdl/`,
nine GLB files, since v116)** and **four music tracks (`assets/mus/`,
since v104)** ride the same way. `tools/embed_snd.py`, `tools/embed_mus.py`,
`tools/embed_img.py` and `tools/embed_mdl.py` pack them; the suite asserts the committed files and the
embedded copies stay byte-identical.

**That order is load-bearing.** Read the header of `source/order.txt` before
touching it: hundreds of top-level `const`s, some derived from others, plus a
mutation that runs after the table it edits. Reorder and you can change the
simulation while the diff looks like a file move. `triage.sh` is the check.

**Assets OVERRIDE, they never REPLACE.** Every procedural painter and
synthesised voice stays as the fallback: a missing or undecodable file degrades
to the drawn/synthesised version, and the headless suite (whose shim has no
image decoder and no real WebGL) permanently tests exactly that path. Deleting
a painter deletes its safety net.

**The pre-overhaul game is preserved.** The `classic` branch holds the last
hand-drawn, synthesised version (its game file is byte-identical to v90.2, the
last single-file release, commit `b292773`) — one file, no build, opens
straight in a browser.

The owner has **no coding experience**. Explain things in plain language. Do not
lead with implementation detail unless asked.

## Where the game stands (v118)

The game is at **v118**. Roadmaps 1 to 3 are complete, every release has shipped as
its own PR and merged, and **nothing is in flight**, so a fresh session starts from
`origin/main` with no handover state to reconstruct. The one-line-per-release ledger
is at the top of `HISTORY.md`.

**Known open fronts:**

- **Tweaks to the 3D models arrive as numbers from the owner's comparison gallery.** The
  first two (2 Grenadier, 33 Supply Depot) shipped at v118; more may follow.
- **The two Roadmap 4 items** below: the infantry barks and a fifth army.
- `T26.C`'s air-value question is still open, and is untouched by any of it.

**What a fresh session does before changing the game:**

```sh
cd harness && ./build.sh && ./triage.sh     # ~30s: proves the tree is sound
QUIET=1 ./seg.sh all                        # ~400s: 7,337 checks, expect 0 failures
```

**One known flake, and it is not yours.** `T43.M` fails roughly one run in four,
colliding two gun voices. It fingerprints the SYNTHESISED weapons and those are
jittered with `Math.random` (rule 2 — audio never touches the sim stream), so a
coincidence is possible by construction. Re-run before investigating; the fix,
if anyone wants it, is in the v104 section of `harness/README.md`.

If those are green the repository is exactly as the last release left it, and
whatever the owner asks for next is a fresh vNN starting from `origin/main`. If
they are NOT green, stop and read the failure before touching anything: every
check in this suite was put there by a release that paid for it.

## Before you change anything

```sh
cd harness
./build.sh          # ALWAYS run first. Since v91 this runs ../build.sh too, so
                    # it picks up source/ edits, then regenerates game.js and pw.html.
```

The instruction has not changed and does not need to: `harness/build.sh` chains
to the root build, so editing `source/js/foo.js` and running it is enough for the
tests to see the edit. `plastic-warfare.html`, `game.js` and `pw.html` are all
GENERATED — edit `source/`, never them.

`game.js` and `pw.html` are git-ignored; `plastic-warfare.html` is committed,
because it is what a player opens. `./build.sh --check` at the root asserts the
committed file matches a rebuild of the sources, and `T66.A` runs the same
comparison inside the suite, so the two can never silently drift apart.

**A stale `pw.html` once made nine source-text tests check the previous release
for three versions running** — that is why `build.sh` writes both, and why you
run it before every test pass. And run the FINAL full suite on the final bytes:
a doc comment edited after the last build is enough to fail `--check`.

## Testing

```sh
./triage.sh              # ~25s: "did the simulation move, and which tails care?"
QUIET=1 ./seg.sh all     # full suite in parallel, ~400s. 7,337 checks at v118.
QUIET=1 ./seg.sh 1       # or a single segment: 1, 2a, 2b, 2c, 3
python3 verify_v58.py    # 32 extra source-text checks, not part of seg.sh
```

**Start with `triage.sh`.** It re-runs the pinned hash trails and tells you
whether the simulation actually moved, then ranks the test files by how rare the
identifiers you touched are. Reading the diff is not a substitute: v83's
placement bounds-check looked like a UI guard and moved every trail, while v82
rewrote hundreds of lines of help markup and moved nothing.

If the trails moved, the release needs a **recut and repin** — regenerate the
five baseline tables behind the 42-pin layout gate. Copy the current
`recut_vNN.js` / `repin_vNN.py` pair forward to the new version and delete the
old one; only the current release's one-shots ship.

**The pair in the tree is `recut_v117` / `repin_v117`, and it is the UNUSUAL shape:
do not copy it by habit.** v117 changed map generation on purpose (every decoration
is solid now), so its pair recuts the layout pins too and runs the 42-pin gate as its
own inverse, as v103's did. **Any other release wants the ordinary shape:** the five
trail tables only, and the gate as a REFUSAL. That is v115's pair, retired but one
command away: `git show 3b5eba1:harness/recut_v115.js` (and `repin_v115.py`). The pair
is carried forward by the release that MOVES the trails, not by every release, so its
version is "the last release that had to repin", not the version of the game.

**Recut ONCE, on the final bytes.** If you repin, then keep editing the sim, the
tables you wrote are already stale. v99 hit this: a later pacing change moved one
AI trail after the repin, and the clean fix was to restore the five pinned tails
to their previous state (`git checkout origin/main -- tail_v43.js tail_v44.js
tail_v45.js tail_v49.js tail_v62.js`) and cut once against the finished
release.

**The layout gate is not optional.** If any of the 42 map-layout pins move, stop
— that means map generation changed, and repinning trails on top of that hides
the real problem instead of recording it. The one exception is a release whose
SUBJECT is map generation, and there the gate is inverted rather than skipped:
see `recut_v117.js`, which demands that every pin moved. Six more boards (the
Bathroom's and the Attic's) are pinned by hand in `tail_v107.js`, `tail_v107_2.js` and
`tail_v107_3.js`, outside both gates: such a release repins those too.

**Two pin counts, both correct, and they will look like a contradiction.**
`triage.sh` prints "all 30 pins hold"; the recut gate in `recut_vNN.js` asserts
42 and refuses to cut a trail otherwise. 30 is the FAST SUBSET (`tail_v43`'s and
`tail_v62`'s tables, five maps × three seeds each); 42 is every pin, adding
`tail_v28`'s third table of 12, whose config differs (always deathmatch, always
three opponents, no desk). Both gates COUNT their own walk and hard-fail on a
short one — a map quietly dropped from either loop used to print "all pins hold"
having walked fewer, and clean is the answer that stops an investigation.

## Watching the bots play

```sh
cd harness
./sim.sh                 # 12 all-AI deathmatches, 2 per map (six maps since v107), ~3min. Writes a report page.
./sim.sh 24              # a bigger batch; SEED0=900 ./sim.sh for a different run
```

`sim.sh` runs whole matches with a CPU in every seat and builds
`sim_out/battle-report.html` — winners, kills, and what every army produced. It is a
MEASUREMENT tool, not a test: nothing it prints is pinned, and it is not part of
`seg.sh`. Use it to answer "how does this actually play", not "did I break anything".

**Its numbers move a lot between batches, and that is the honest signal.** Eight
matches on the same seeds gave one army 6 wins under one map pairing and 4 under
another. Read a batch as a hint about a direction, and re-run with a different
`SEED0` before believing anything.

**The probes answer WHY, where `sim.sh` only reports WHAT.**

```sh
./probe_v89.sh           # why a bot bought what it bought: every production decision
./probe_v89.sh 16        # bucketed by the first clause that refused it. 8 matches by
SEED0=2000 ./probe_v89.sh 16      # default, on sim.sh's own seed/map/faction deal
./probe_v99.sh           # order churn: wave cadence, divert-and-return flips, the worst
SEEDS="7 8" MAP=kitchen ./probe_v99.sh   # same-tick mass diversion, and the endgame
                         # duel readout. 3 matches, ~4min
./probe_v106.sh          # per-ability usage: for each row of UNIT_TOGGLES, the share of
SEEDS="7 8" ./probe_v106.sh              # carrier-ticks a CPU unit has it switched ON. A row
                         # with carriers and no on-ticks is an ability the bots own and
                         # never use - which is what v106 was written to find
./probe_v113.sh          # BALANCE: the bots' doctrine held still, so only the army varies
./probe_v115.sh          # how units WALK (stuck, standing in fire) and what they shoot at
./duel_v115.sh           # is this brain STRONGER? It and an older one share each match, so
OLD=origin/main SHAPE=duel ./duel_v115.sh   # 50% means no difference. The only tool here
                         # that can answer that; a batch where every bot changes cannot
```

All of them stand on `sim.sh`'s footing — nothing they print is pinned, and none is
part of `seg.sh`. Reach for `probe_v89.sh` before re-pricing anything on a bot's
behalf and `probe_v99.sh` before touching how bots give orders. Each exists
because the release that added it could NOT answer its question from `sim.sh`'s
outcomes: a class share is an outcome, and an outcome is consistent with a dozen
causes. That is the single most reusable lesson in the AI passes — measure the
mechanism, not the outcome.

## Looking at the game (rule 7's tools)

```sh
cd harness
./hud_shot.sh out/f.png                       # ONE IN-MATCH FRAME, then READ it
SELECT=hq FAC=gray ./hud_shot.sh out/hq.png   # ...with a building's panel open
DAY=night JS='spawnExplosion(hq.x+3,hq.y-3,2.4)' ./hud_shot.sh out/n.png
./map_shot.sh out 500000 0.42     # one whole-board PNG per map, then READ them
cat shim_head.js game.js audit_maps.js > .audit.js && node .audit.js 40
MODE=hostgone NODE_PATH=... CHROMIUM=... node net_rig.js 0 70   # TWO REAL BROWSERS through the real invite codes (v112)
```

**`net_rig.js` is the netcode's rule-8 tool** (v112). The suite fakes
`RTCPeerConnection`, so only two real Chromium windows can say what a handshake
does: it mints, pastes, HOLDS the reply for N seconds, pastes it, and prints both
sides' states and status lines. `MODE=hostgone` / `joinergone` kill one side
first so the other's failure words can be read. It needs `playwright-core` on
`NODE_PATH` and the `chrome-headless-shell` binary (its header says why). It
measures; nothing it prints is pinned, and it cannot prove a network type.

**`hud_shot.sh` was added at v110 because four releases in a row rebuilt it.**
The npm-free Chromium recipe has been in `harness/README.md` since v100, but it
only reaches the MENU; every release from v107 to v110 then hand-rolled the same
boot-and-inject script and re-paid the same traps. Its header records four: the
shipped file ends with `</html>` and NO trailing newline (so `head -c -1` eats
the `>` and the injection silently never runs); do not wait on `load` (poll
`ASSETS_STATE`); **a fixture that does not tick has `fog===0` everywhere**, so
anything vision-gated reads as absent for the wrong reason, which is why the JS
hook runs AFTER the ticks; and testing mode is pinned to permanent noon inside
`dayPhase`, so `DAY=` switches it off for you.

`map_shot.sh` boots a real match per map in headless Chromium, paints the baked
terrain canvas plus every prop into one canvas sized to the WHOLE board, outlines
the board's own rim in magenta so anything drawn outside it is obvious, and leaves
that canvas as the page. `audit_maps.js` is its numeric half: it generates every
map over N seeds and counts each defect class. Neither is pinned and neither is
part of `seg.sh` — like `sim.sh` and the probes, they answer "what does this
actually look like", not "did I break anything". **A layout defect cannot fail the
suite**, which is rule 7 with a whole subsystem behind it.

**If `hud_shot.sh` hangs and writes no picture, point it at the headless shell.**
In the cloud container of 2026-12-25 the full Chromium build never exited under the
script's flags (two tries out of two), and the smaller build finished in 39 seconds:

```sh
CHROME=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell) ./hud_shot.sh out/f.png
```

`map_shot.sh` sets the same browser path on its own line 17 with no override, and
`net_rig.js` defaults to an older build number, so pass it `CHROMIUM=`.

## Rules that are load-bearing

1. **New simulation state must be hashed AND serialized.** Add it to
   `hashState()` and give it a default in `loadState()`. Miss either and the
   save/load test (T3) fails, or worse, two players desync in a live match.
2. **Never call `srand()` from a rendering or audio path.** `srand()` is the
   shared seeded RNG; audio deliberately uses `Math.random` so it cannot touch
   the simulation stream. Drawing code that consumes `srand()` desyncs the game.
3. **Every number stated in the Field Manual must read off a constant.** Add a
   `HELP_TUNE` slot and a `data-tune` span; the counts are asserted equal.
4. **A derived constant that takes a min or max over a whole table is a trap for
   the next row you add to it.** Before adding a unit, grep for what reads `U` in
   aggregate. At v85 that was `MEDIC_HEAL_RATE` (min DPS across the roster) and
   `SUP_U` (cost quartiles) — the first would have silently cut every Medic in
   the game by 37%. At v86 the same two were checked BEFORE the rows went in, and
   `SUP_U` is why Green's two units are priced where they are: the two costs were
   chosen inside the only bands that leave all 21 existing units on the supply
   ranks they had.
5. **A test that needs a conscious edit is doing its job.** Several pins exist
   precisely so an addition has to be declared: the `.bb` button count, the unit
   and building counts, the transcribed cost tables, the derived texture roster
   (T71.A — a new unit fails the suite until the texture pipeline is re-run).
   Update them deliberately and say why in the comment; never loosen one to get
   green.
6. **Record what you measured, including when it contradicts the plan.** The
   harness README is full of findings that went the other way from the scope
   estimate. That is the point of it.
7. **A drawing bug cannot fail the suite, so a frame nobody looked at is a frame
   nobody checked.** `renderGuard` wraps `renderCore` precisely so a render
   throw cannot crash a live match — which also means it cannot go red in
   `seg.sh`. If you touched anything that draws, open the shipped file in a real
   Chromium and READ the screenshot: **`cd harness && ./hud_shot.sh out/f.png`**
   is one in-match frame with no npm and no server (`SELECT=`, `DAY=`, `JS=` and
   `MAP=` pose it — and the tick you set in `JS=` is NOT the tick that renders,
   the v111 trap: the loop runs ~30s of virtual time past it), `./map_shot.sh` is the whole board, and the bare recipe is in
   the Running section of `harness/README.md`. v100 paid for this rule twice in
   one release; v107 paid four times in one release.
8. **Measure the mechanism, not the outcome.** Every AI pass that got this wrong
   drew the wrong conclusion: a class share, a win rate and a mean unit cost are
   all outcomes, and each is consistent with a dozen causes. The probes exist
   because `sim.sh`'s outcomes could not distinguish "never chose air" from
   "chose air and could not pay for it".

## How a release ships

**How a release ships.** One version per PR. Start a fresh branch from
`origin/main`, work it as vNN (or vNN.N for a feedback/repair pass), **bump
`GAME_VER` and `GAME_DATE` in `source/js/01-constants.js`** (since v98 the menu
prints them and the save tag derives from them — one place, both numbers), add a
`tail_vNN.js` with the release's pins (register it in `harness/seg.sh` line ~49
AND `harness/tails.txt`), record the release in the documents below, then push and
open a **draft** PR into `main`.

**Five files move with a release and the last is the one that gets
forgotten**: `source/js/01-constants.js` (the two numbers), `harness/README.md`
(the evidence — **two places in it: your own chapter AND the `## Contents`
index at the foot**, which went six releases stale before the v110 pass caught
it), `HISTORY.md` (a ledger row and a chapter at the top of the release
chapters), this file (**only** what a future session must know before touching
anything: the version, the check count, a changed rule or open front, and a row
in the subsystem table; the story of the release goes in `HISTORY.md`), and **`README.md` at the repo root
— the page a PLAYER reads**. It carries the version number, the suite's check
count and a plain-language paragraph per release, and it sat three releases
behind (still saying "version 97") until the post-v100 documentation pass. It is
written for someone with no coding experience: say what changed in the game, not
what changed in the code. The owner reviews —
usually by playing — and says "merge" explicitly. Owner feedback after a
release becomes a vNN.N pass where every finding lands as a change AND a check
(v92.1, v96.1 and v97 are the pattern).

## Roadmap 4 — what is left (two items, by the owner's cut of 2026-09-12)

**Nothing here is agreed and nothing here is in flight.** The v103 whole-game
review proposed twelve items; the owner reviewed that list on 2026-09-12, after
v114, and struck everything from it except the two below. Of the ten struck,
five had been delivered in whole or in part and carry their own chapters in
`HISTORY.md` (the bots' unit abilities at v106; two of the five battlefields, the
Bathroom Floor and The Attic, at v107; the ground and the props at v108–v109;
the balance pass and the two defensive doctrines at v113), and what was left of
those (a small two-player board, a second survival board, Blue's trade rate)
went with them; the other five (a way for a stalemate to end, per-map weather,
an idle-worker key, a campaign, and terrain height) were dropped without being
started. **Do not reintroduce any of them on your own**; if the owner wants one
back, it comes back as their ask. The chapters in `HISTORY.md` still cite the old
item numbers in their headings, because those were the names at the time they
shipped.

The two that remain, in the order the notes have always suggested:

1. **The infantry barks.** The second half of the v104 soundtrack item. Infantry
   selection speaks through `speechSynthesis` — the browser's own text-to-speech
   voice, and the one sound in the game outside its art direction. Ten recorded
   barks retire it, the v92 pipeline (render offline, embed as base64) takes them
   unchanged, and `sfxBus` already exists to hang them off. It is the smallest
   unstarted job in the project and small enough to ride with anything else.
   *Impact medium · effort low · balance risk none.*
2. **A fifth army.** The machinery takes one without inventing anything: an army
   is a `FAC` row, three exclusive units, two exclusive buildings and one
   `RADIO_ABILITIES` row carrying `fac`, and roadmap 2 (v85–v88.1) already
   debugged the process one army at a time. Two cautions from the record before
   starting. First, the v103 review ranked this last because two of the four
   existing armies did not win; v113 moved most of that, but Blue's trade rate is
   still measured below even (its hull stays at −10% by the owner's decision), so
   **re-measure with `probe_v113.sh` first** and know what a fifth row is being
   added beside. Second, a new unit or building trips every derived pin on
   purpose — rule 4's aggregate constants (`MEDIC_HEAL_RATE`, `SUP_U`), the
   texture roster (T71.A), the parade lanes (T86.A), the declared hotkey (T95.A,
   and the build menu has exactly one spare letter, `k`) — and each is a
   conscious edit, never a loosened one. *Impact medium · effort high · balance
   risk high.*

## Where the balance stands (v115, the last time anyone measured)

Bot-against-bot matches with every bot on the same doctrine, 32 matches over two
seed sets. An even game is 25% wins each:

| army | wins | trade rate (kills per loss), per batch | wins at v113 |
|---|---|---|---|
| Tan | 15/32 (47%) | 1.41 / 1.40 | 14/32 |
| Gray | 8/32 (25%) | 1.11 / 1.10 | 5/32 |
| Green | 7/32 (22%) | 0.95 / 1.02 | 11/32 |
| Blue | 2/32 (6%) | 0.58 / 0.57 | 2/32 |

- **Blue is the known weak army, and it is not on the to-do list.** The measurement
  points at its −10% hull; the owner declined to change that at v113 and struck
  Blue's trade rate from the roadmap on 2026-09-12, so work on it only if asked.
- **Sixteen matches resolve about two wins either way**, and bots are not people.
  Use two seed sets before believing any number.
- **Reproduce with `cd harness && ./probe_v113.sh`**, not `sim.sh`: a default batch
  mixes army with doctrine, which is how nine releases of tables misled us.

The full tables are in the v115 and v113 sections of `harness/README.md`; the older
baselines and their reasoning are in the balance chapter of `HISTORY.md`.

## Before you touch a subsystem

Every row is a place where a past release paid for a lesson. Read the named
`HISTORY.md` chapter first; its fuller evidence is under the same version in
`harness/README.md`.

| About to touch | Read in `HISTORY.md` |
|---|---|
| Map generation (`makeMap`), props, hazards, what blocks a unit | v117, v103, then v107 and v107.1 for the Bathroom and the Attic |
| Floors and ground painting | v108, v107.2, v107.3 |
| Lighting, glow, anything drawn at night | v114, v109, v101, Roadmap 3 (v96) |
| Sprites, textures, the renderer | Roadmap 3, plus the traps just below |
| The 3D look, models, anything drawn in 3D | v118, v117, v116 |
| Portraits, build buttons, the menu background, the Field Manual's pictures | v118 |
| The 3D floors, spills, rugs and room edges | v117 |
| Building animations, smoke, flags | v116, v114, v111 |
| Music | v104 (all four passes) |
| Sound effects, unit voices | Roadmap 3 (v92, v92.1), v98 |
| How bots give orders | v115, v99 |
| How any unit walks (`findPath`, `moveAlong`, `separation`) | v115 |
| What bots buy and build | v115, v89, v90, v113 |
| Bots using unit abilities | v106 |
| Prices, unit stats, faction modifiers | v113, the balance chapter, Roadmap 2 |
| Hotkeys, build menu, research panel | v110, v105.1, v98, v90.1 |
| Unit cards, selection panel | v102, v100 |
| Top bar, toasts, screen-edge scrolling | v90.2 |
| Setup screen, Field Manual | v105, v105.1 |
| Online play | v112 |
| Vision, day and night | v101, v114 |

**The map generator was audited at v103**, on the five boards that existed then;
v107 and v107.1 added the Bathroom and the Attic without moving those five, and v117
moved all seven when it made decorations solid. If you touch `makeMap`, run `harness/audit_maps.js` before and
after — it counts every defect class the audit found, and the residual it should
report over 40 seeds a map is: up to 4 decor-sized art grazes, 1 or 2 props lying in a
spill, and one Bathroom sharing four tiles between two hazards. Anything larger
than that is a regression.

**A decoration is a solid thing (owner, 2026-12-27).** `propTiles` in `06-state.js` is the
one answer to "which tiles does this prop close", read off the model's real footprint
(`PROP_FOOT`); `M.solid` remembers them, and no later pass may hand one back. A new
prop needs a `PROP_BLK` and a `PROP_FOOT` row, and is placed only where `fits()` says.
T102.G to T102.J hold all of it. `M.deco` (grass, crumbs, crayons) stays walk-over.

**Every picture of a unit or building outside the battlefield is the 3D model too
(v118).** Portraits, buttons, the Field Manual, the menu's parade, placement outlines and
parachute drops ask `25f-view3d-stage.js` first and keep their flat drawing as the
fallback. The stage borrows the match's one graphics view: **a new field that a 3D file
writes on `V3` belongs in `V3_OWN`, or it leaks the menu's scene into a live match**
(T103.D), and nothing outside `v3Stage(fn)` may draw on it.

**Standing traps for the renderer and the art:**

- **There are two looks (v116), and a drawing change usually has to be made in
  both.** `25d-view3d.js` draws the match in 3D, `25e-view3d-rooms.js` the ground of
  every map but the Backyard; any computer without a graphics card uses the classic painters. `V3P` tells a
  painter which half is wanted: 0 everything, 1 what lies on the ground under the
  model, 2 what floats over it. Put a new ring in the first half and a new badge in
  the second. A headless or cloud browser gets the CLASSIC look unless the
  address ends in `#force3d`, so a screenshot without it proves nothing about the 3D look.
- **The original drawing IS the design (owner, 2026-12-26).** The first draft of the
  3D models was sent back as "too cartoonish and 'bubbly'" and too far from the
  drawings. A model keeps its drawing's pose, props and colours (black guns, tracks
  and rotors, light blue glass, red and orange rocket tips, the floating badges) at
  about 1.3 times its size, with crisp edges and dry plastic. T100.G holds it.
- **The 3D view reads `G` and must never write it** (`u.tvis` is the one cosmetic
  exception). A new unit, building or creature needs a model: T100.A fails until
  `tools/models/` has one (its README is the how-to) and `V3_U` / `V3_B` a row.
- **A canvas is a replaced element.** `inset:0` positions it but never
  stretches it — a device-pixel canvas needs an explicit CSS size (`glSize`
  owns the GL canvas's), and assigning `style.cssText` after setting it wipes
  the width.
- **The texture pipeline is four scripts, in order:** `dump_base_v95.js`
  (Chromium, renders the painters; clears `ASSETS.img` first because
  `drawBarricade` prefers a texture cell and would re-dump the previous
  release's walls) → `material_v95.py` → `normal_v96.py` (the two MUST share
  the RS/SS grid) → `embed_img.py`. Detail in the painters must be
  deterministic (`dth` hash, no RNG) or it shears against its own normal map.
- **The one supersample constant is `SS`** in `20-render-library.js`; the
  offline RS is 2×SS. T74.C reads real WebP header dimensions and fails if the
  committed set is at the wrong grid.

**Facts a roster change must respect:**

- **One faction per version** was the roadmap's rule, and it is why trail
  divergence stayed attributable to a single release each time.
- **`u.abCool` has two users** — v87's Napalm Blast and v88's Paint. The
  duration lives on the table row as `t.abCd`; `makeUnit` writes the clock only
  onto rows that declare one, `updateUnit` ticks it, and it is hashed, serialized
  and zeroed by testing mode. A third ability needs a row and nothing else.
- **The build menu has one key spare, and it is `k`** (v110). `MENU_KEYS` holds
  fifteen letters; the widest menu in the game is the HQ's fourteen tiles.
  A sixteenth tile has no letter left — the blast preview's `b` was the last one
  that could be freed, and v110 spent it. Since v110 the letter is DECLARED on
  the row (`hk` on `B`/`U`/`UPGRADES`, derived for `RESEARCH`), so a new row must
  declare one and T95.A fails until it does.
- **A new unit or building now also fails T100.A (no 3D model) and T71.A** until the texture pipeline is
  re-run — the conscious step a textured game demands (see the traps
  above).

## The patterns worth copying

When adding a faction exclusive, the v85 work is the closest model:

- **An aura is read off the source entity, never written onto the entities it
  affects.** Scan for the source in range at the point of use, the way
  `sprintOn()` / `rnetOn()` and the older `dmgBonus()` loops do. A squad of
  twenty under one aura is still one boolean of state.
- **A "cannot fire" mode drops the target rather than gating the weapon.** A unit
  that keeps its target and merely declines to shoot stands in range doing
  nothing, because the attack state pins its path. See the Full Throttle and
  Sprint blocks in `updateUnit`.
- **Reuse existing state before inventing new state.** Rapid Redeploy borrows
  `u.garrisoned` for its off-map window because that flag already means "not on
  the field" at every door in the file.
- **When the same eight lines appear a seventh time, they are a table.** The
  multi-select panel had six hand-written group-toggle blocks and four abilities
  with no group button at all, purely by shipping order. `UNIT_TOGGLES` (v87.1)
  replaced them, and the completeness check is DERIVED: it scrapes
  `refreshSelPanel`'s own source for the single-unit `submitCmd(...,{ids:[e.id],
  on:!e.<field>})` shape and demands a row for each, both directions. A check that
  reads the code cannot drift from it the way a transcribed list does.
- **An effect added to a SIM function must use `Math.random`, never `srand()`.**
  Rule 2 says never call `srand()` from a rendering path; v87.1 is the mirror.
  `sellBuilding` gained the destruction teardown, and one seeded offset among the
  cook-offs would have desynced a live match while looking correct on one machine.
  The test that catches it drives `G.rngS` across a sell, not the source text.
- **A faction-only call-in is a `fac` field on the shared `RADIO_ABILITIES`
  table**, refused at the `execCmd` door — not a second table, and never relying
  on the panel simply not offering it. All four armies carry one each now, and at
  v87 the Napalm Strike moved INTO that state rather than being added beside it,
  which is the strongest form of the claim. **The bot is the surface that hides:**
  `aiTick` calls `radioNapalm` directly and never through `execCmd`, so it had to
  be taught the same gate separately. Grep for the ability's own function name,
  not just for the mode string.
- **An aura is read off its source; a MARK is written onto its victim.** Every
  aura before v88 asks "is the affected unit in reach of a source", so it ends
  when the source dies. v88's Paint does not: the aircraft can be shot down and
  the tank stays lit. That makes the mark sim state — hashed, serialized, and
  defaulted for EVERY unit rather than for the rows that declare an ability,
  because it is worn by units whose own row says nothing about it.
- **When a table flag would answer, never key a test on a KEY.** The Heavy
  Barricade is the second `barr` row, and fourteen tests that said
  `key==='barricade'` meant "is a wall". Three of them were load-bearing: the
  RESCALE skip (a miss would have cubed the wall's HP), `kill()`'s lightweight
  teardown, and `checkElim` — an army left holding only heavy walls would never
  have been eliminated. Before adding a second row of an existing kind, grep for
  the first one's key.
- **When a function starts reading a new field, grep for its CALLERS.** v88's
  fifteenth wall site was missed by exactly the grep that found the other
  fourteen, because it is a hand-built stub rather than a real entity: it never
  had a `t` to be wrong about, so searching for `key==='barricade'` found it and
  searching for what reads `t` did not. Both wall thumbnails in the Field Manual
  were blank for a whole release, and only became visible when v88.1 reordered
  the gallery and put them first.
- **"Cannot be targeted" needs an acquisition gate AND a damage rule.** v86's
  balloon has both, because a zero multiplier is not a refusal to aim: without
  `ballOk` every rifleman on the map would stand under one forever dealing
  nothing. Splash needed a third line of its own, and the direction is
  counter-intuitive — every rocket in the file lands its damage AS splash, so
  the rule is "skip it unless this burst is an AA missile's".
- **An action that fires "once" must be gated on what it PRODUCES, not on the
  condition that motivated it.** v99's wave trigger was `readyArmy >= pushSize`,
  and launching a wave never made `readyArmy` smaller — so it was a standing
  condition re-firing every tick, 174 times in a ten-minute match. The fix is
  always the same shape: gate on the product's liveness (is the wave still
  alive), and give the product a definition of alive that SCALES, because an
  absolute floor on a group whose size spans two orders of magnitude is a stall
  waiting to happen.
- **A delayed arrival is a strike, not a spawn — and reuse the machinery that
  already delays one.** v100's balloon bail-out made four men on the tick the
  button was pressed; it now rides the Paradrop's strike-and-delay path, so one
  canopy routine draws all four kinds of thing that falls. The catch worth
  carrying: a strike whose owner DIES before it lands cannot resolve its army
  through `owner`, so `drawStrikes`' fog gate falls back to `pi` — without it a
  bail-out would have been the one call-down visible through fog.
- **An additive effect adds against whatever layer it is drawn into.** A glow
  inside the depth-sorted sprite band brightens band content, not the terrain
  under it. Pick the layer deliberately, and remember rule 7: it looks wrong in
  a screenshot and passes every assertion.
- **When a global condition scales an existing figure, multiply at the figure's
  own door — and if a read has no door, give it one first.** v101's night
  halves vision inside `viOf`, so fog, acquisition, auras and AI targeting all
  followed from one edit; building vision was read raw off `b.t.vi` at three
  sites, so the release's first move was to name that read (`bviOf`) and route
  the sites through it. Scaling at the call sites instead would have been three
  edits that drift apart the day a fourth reader appears.

## Git

Work on the branch you are told to use, commit with a real explanation of *why*,
push, and open a **draft** pull request. Do not push to `main` directly. If the
branch's previous PR has merged, restart the branch from `origin/main` before
new work — never stack on already-merged history.
