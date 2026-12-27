# Plastic Warfare: the finished record

Everything here has shipped. It was moved out of `CLAUDE.md` on 2026-12-25, word for
word, because that file loads into every session and had grown to about 2,000 lines.

**How to use it:** find the chapter for the thing you are about to change and read
that one. `CLAUDE.md` has a table from subsystem to chapter. The evidence behind each
chapter is under the same version in `harness/README.md`.

**Read each chapter as of its own release.** Check counts, "the suite is N now" and
"the pair in the tree" were true when written; `CLAUDE.md` has today's.

**Order:** the ledger, then one chapter per release newest first (v118 to v89), the
older balance baselines, then roadmaps 3 and 2. A new release adds a ledger row and a
chapter at the top of the release chapters.

## The release ledger

Roadmap 1 (v79–v82, abilities), roadmap 2 (v85–v88.1, full faction-exclusive sets)
and roadmap 3 (v91–v96 plus v92.1, v96.1 and v97, real art and real sound) came
first. Since then:

| release | what it was | one line |
|---|---|---|
| v98–v103 | owner passes | a re-price + the number row (v98), AI order discipline (v99), three bug fixes (v100), the day/night cycle (v101), the unit stat card (v102), the map layout audit (v103) |
| **v104**–v104.4 | **Roadmap 4 item 1** | the soundtrack — four Old Guard tracks, and four owner feedback passes before it was right. Its BARKS are the only part still open |
| v105 | owner pass | the whole roster parades behind the setup screen, and the Field Manual is painted on the same ground |
| v105.1 | feedback | two bugs found by playing — one had let the BOTS research three structures the human could not, for nineteen releases |
| **v106** | **Roadmap 4 item 4** | the bots use the six unit abilities they owned and never switched on |
| **v107** | **item 2, in part** | two of five battlefields: the Bathroom Floor (a drained bathtub round the centre cache) and The Attic — the game's first SIDED map, a 2v2 with each pair walled into a compound of destructible level art |
| v107.1/.2/.3 | feedback ×3 | the Attic's walls pulled in seven rows; a hexagon mosaic so the Bathroom stopped wearing the Kitchen's floor; the bathtub and the towel, both reading as blank white |
| **v108** | **item 5, ground** | every board's floor repainted as the real surface it is, by a per-pixel material swatch tiled in world space — NOT the sprite pipeline's textured plastic, by instruction |
| **v109** | **item 5, finished** | the ground catches the light of explosions, fire and muzzle flashes (the renderer change v108 proved the roadmap wrong about), and all 60 decorative props got a detail pass |
| v110 | owner pass | the hotkey review: build-menu letters are declared on the table row instead of handed out by position, so a thing carries one key everywhere; left-half keys 52% → 65% |
| v111 | owner pass | every faction building moves a little: the seven that stood still got smoke, lamps, a hem, a periscope and a windsock; the ten that already moved got a second idea; one wind drives every flag |
| v112 | owner pass | the invite handshake says what went wrong instead of hanging: measured with two real browsers first (a slow reply was never the failure), a longer wait for a public address, "Wi‑Fi only" and "Couldn't reach" in plain words, no relay by instruction |
| **v113** | **item 3 in part, item 7** | the balance pass, measured with the doctrine held still: the two defensive doctrines were starving (an outpost three minutes late), Blue was fielding an army of signals men, Gray's trucks paid its speed tax. The owner reviewed the measured draft and chose the levers: Green's discount 8% → 5%, Blue's hull kept at −10%, the Runner as support at two per ten fighters, the exclusive-unit quota kept for every army |
| v114 | owner pass | four graphical upgrades to v111's building animations: the Guard Tower's beam is three times as long and a real hole in the night (the ground inside it keeps its daylight; what a unit can SEE is untouched), the Barracks, Garage and Foundry smoke in earnest and the two shops run continuously, every flag is 1.45× with a dark edge, Blue's turbine is 50% taller with 75% longer blades (one texture re-rendered) |
| **v115** | owner pass | the computer opponents: more trucks and outposts, no hoarded batteries, attacks that gather before they go in, allies no longer counted as enemies; and for every army, the player's included, units that walk round fires, settle instead of shoving, and make way. Won 15 of 16 four-army matches against v114's bots |
| **v116** | owner pass | the Backyard in 3D: every unit, building, creature and yard object as a real moulded model under one real light, with the classic look kept whole underneath as the fallback and as a switch. The other six maps wait for the owner's verdict (v115 is the computer-opponent pass, worked in parallel) |
| **v117** | owner pass | the other six maps in 3D, each floor, spill and decoration rebuilt from its own drawing, and the freshly mown stripes back on the Backyard's lawn; then every decoration made solid, the paddling pool first |
| **v118** | owner pass | the 3D models everywhere else: the menu's parade, the Field Manual, portraits, buttons, placement outlines and parachute drops; the Grenadier loses his rifle and the Supply Depot gets its roof panels back |

## v118 — the 3D models everywhere else (not part of a roadmap)

The owner, on 2026-12-27, from the numbered comparison gallery: "2 Grenadier: Get rid of
the rifle. Grenade only is fine" and "33 Supply Depot: Add the subtle strip panels back to
the roof"; and a minute later, "it looks like the menu background and also the field
manual are still using the old, flat models. Update these and anywhere else to the new 3D
models." `tail_v118.js` (T103, 33 checks; the suite is 7,337). Full evidence in the v118
section of `harness/README.md`. No trail moved, so `recut_v117` / `repin_v117` stay.

- **The Grenadier** throws with one arm and aims with the other, two spare grenades at his
  hip, in both looks. With no gun he has no muzzle flash either.
- **The Supply Depot's** roof is four sagging strips of cloth with three thin dark seams.
- **`25f-view3d-stage.js` is one small stage for every picture that is not the
  battlefield.** `v3Portrait` draws portraits, train and build buttons, the army list and
  the manual's lists; `v3Preview` the manual's big picture; `v3Parade` the menu; `v3Cell` the
  outline under the cursor while placing; `v3Drops` what comes down by parachute, under a
  new `chute` model.
- **Everything still falls back.** Each caller asks for the model first and draws the flat
  picture if it is refused, and the classic look's button changes all of them at once.

Three things worth carrying forward:

- **One graphics card view, borrowed.** A second one would load every model twice. The
  stage swaps its own scene, lamps, lawn and camera in (`V3_OWN`), draws, copies the result
  out and swaps the match's back, even when it fails. T103.D reads the source for any
  field that is on neither list.
- **A whole soldier is too small for a portrait.** On a 40-pixel button a man filling his
  tile is a smudge, so soldiers are cropped at the chest (`V3_BUST`), as the drawn ones were.
- **The models load after the menu appears.** The parade waits for them, for up to nine
  seconds, then fades in; without that the old drawings flashed up and were swapped.

## v117 — every map in 3D (not part of a roadmap)

The owner, on 2026-12-26, a few minutes after merging v116: "Go ahead and update
all of the other maps in the game to 3D", and "bring back the 'freshly mowed lawn'
stiped look to Backyard Brawl similar to the original map". `tail_v117.js` (T102, 82
checks; the suite is 7,304). Full evidence in the v117 section of
`harness/README.md`. The 3D work moved no trail. The owner pass before the merge,
below, moved every one, and every map.

- **Six floors, one shape.** A floor is one flat sheet whose pattern is worked out per
  pixel, so it is sharp at any zoom and adds no picture files. `V3_FLOOR` in
  `25e-view3d-rooms.js` has a row per theme: the pattern's height, its colour, and the
  colours of what is spilled on it. A new map theme is a row there, a `case` for its
  set pieces and a name in `V3_MAPS`.
- **A spill is drawn where it stops you.** `v3Mask` bakes the hazards' own blobs, cut to
  the tiles the simulation marked, into one small texture that the floor, the rugs and
  the carpet all read. T102.B compares it with the tiles on every map. The hazards that
  only slow or burn are drawn whole, as the flat maps always drew them.
- **77 more models** in `tools/models/rooms.py`, each checked beside its drawing. Long
  things are stretched to the length the simulation gave them (`V3_PROP`'s fourth
  column).
- **The board ends in something.** A tiled splashback, skirting, the sandbox's timber
  frame and lawn, attic joists with the wadding showing. Walls stand only on the two far
  sides, where they can hide nothing.
- **The lawn's stripes** are three tiles deep on the flat map's own lines, made by colour
  AND by laying the blades opposite ways, which is what a mower does.

Two things worth carrying forward:

- **A white surface needs to be painted mid-gray.** The 3D sun is bright: a floor tinted
  by eye from the flat map came out blown to white, and milk, soap and enamel vanished
  into it. Whites here are about .36, and explosions light the pale floors at half.
- **The classic look has two props the wrong colour, and still does.** The Attic's
  cardboard boxes and the letter blocks' sides are near-black there, because `shade()`
  reads only `#rrggbb` and those colours arrive as `hsl(...)`. The 3D models show what
  was meant.

### Before the merge: a decoration is a solid thing

The owner played it on 2026-12-27: "Looks good. Before we merge, check to make sure
that level decorations take up physical space and block ground unit movement, as well as
don't allow placement of other items like plastic piles on physical boundaries. Of
specific interest is the central swimming pool in Backyard Brawl."

They were right about all of it. Over 20 lawns, **57% of the pool was open ground** and 55
of the 100 centre piles stood in it or against it. It was filled in last, around
whatever was already there, and every tile near a pile was skipped. Ten kinds of prop
had blocked nothing since v74, on the reasoning that they were smaller than a soldier,
which stopped being true of a two-tile gnome in 3D.

- **`PROP_FOOT` is the ground a prop really stands on**, measured off its model, and
  `propTiles` turns that into tiles: a couch is long, not round. The 3D view turns a prop
  with the same function (`propTurn`), so the picture and the tiles cannot disagree.
- **Nothing is laid where something stands.** `fits()` is asked before any prop goes down,
  along the whole length of a pencil and at the mirror too; piles (`shift`) and nests
  (`nestsAside`) step back from the pool, the bathtub's wall, the castle, the coffee
  table and the toy railway.
- **The pool is first on the lawn**, shut to the outside of its ring, with a lane one tile
  wide between it and the piles.
- **King of the Hill on the Backyard is now fought on the lawn round the pool.** The old
  circle was mostly water once the pool was shut. The new one follows the pool
  (`KOTH_BANK`) and has about as much standing room (75 tiles) as other maps' (66 to 72).
- **Wave Survival takes the pool away.** It was painted under the starting bases.
- **Still walk-over:** grass, flowers, leaves, crumbs, crayons, dice, and loose ends such as
  a lamp's cord.

Every map moved, so `recut_v117` brings back v103's inverted gate: 42 of 42 pins moved,
and six more pinned by hand in the v107 tails. Bots walk as well as they did
(`probe_v115.sh`: 3.2% and 4.7% of fighters making no headway before, 3.4% and 3.3% after).

## v116 — the Backyard in 3D (not part of a roadmap)

The owner, on 2026-12-25: the maps and decorations "always looked too flat and
out of place", the units "looked to be made of too few simple shapes", none of it
felt "plastic-y" enough. A working sample came first, the owner played it (111 to
144 frames a second on their 144Hz screen) and chose full 3D, Backyard first.
`tail_v116.js` (T100, 79 checks; the suite is 7,222). Full evidence in the v116
section of `harness/README.md`. **No trail moved and no repin was due.**

- **Why it looked flat, and why another texture pass could not fix it.** Vehicles
  were drawn from straight above and spun, buildings from the corner, props from
  the front: three cameras in one picture, and no light they all shared. Five art
  releases had each made the drawings better drawings.
- **What it is now.** `25d-view3d.js` draws the match with moulded models
  (`tools/models/`, made by script in Blender), a real sun that casts real
  shadows, over a hundred thousand tufts of grass, water, and small lights for gunfire,
  fires, windows and the Guard Tower. The camera is EXACTLY the flat game's, so
  the mouse, the fog and every overlay land where they did.
- **The v91 rule, applied to a whole view.** `v3Frame` answers null and the
  classic look plays, untouched, for: no graphics card, `#no3d`, a lost context,
  any exception, the player's switch (behind the speaker button), and every map
  not in `V3_MAPS`. One unit or building without a model falls back on its own.
- **The painters were split, not copied.** `V3P` asks `drawUnit`, `drawBld` and
  the rest for only the ground half (rings) or only the floating half (bars,
  smoke, badges). `bandItems` was lifted out of `renderCore` so both looks ask one
  function what the player may see.
- **The night tint is retired there.** The 3D look has a real dusk, moon and
  dawn, so v114's beam-shaped hole in the tint is a real searchlight instead.

Three things worth carrying forward:

- **THE PROOF THAT A VIEW IS ONLY A VIEW IS TWO HASH TRAILS.** The same match was
  run twice in a real browser, once drawn in 3D and once not drawn, and hashed
  every 300 ticks, in all four modes. Identical. No source-text lint can say that.
- **A MODEL HIDES WHAT WAS PAINTED UNDER A SPRITE.** The Choktaw's paint mark and
  the mining rings were both on the wrong side of the body the first time, and
  both passed everything (rule 7). Ask of each overlay whether it lies on the
  ground or floats, and test at tank size, not rifleman size.
- **THE CAMERA SEES TWO SIDES.** Eleven buildings were modelled with their doors
  on the side nobody will ever look at. `mir()` in `tools/models/buildings.py`
  turns them round.

**The owner's verdict on the first draft, and what changed (2026-12-26, before the
merge).** "Very good overall", but "too cartoonish and 'bubbly'", too far from the
original designs, and missing "the contrasting color features". They were given a
numbered gallery of all 50 pairs and sent back a list. Every model on it was
rebuilt from its drawing, and so were the ones that shared the fault:

- **Crisp, not puffy.** Edges are cut to 42% of their old rounding, parts are
  slimmer, the plastic is drier and has a fine grain.
- **About 1.3 times the drawing**, where soldiers had been 1.7.
- **The contrast is back:** black guns, tracks, tyres and rotors (on the two tanks,
  the tracks only), light blue glass, red and orange noses, white crosses and
  aerials, brown crates, gray drums. Flags fly the army's own colour.
- **The badges float again** over six buildings (`V3_ICON`), drawn by the view.
- **Salvage heaps are the colour of the army that lost them**, and a unit's is
  always smaller than a building's. No new state: `v3Scrap` reads both facts off
  the shade `kill()` already gives the heap, .8 for a unit and .78 for a building.

The lesson: **a new look is not a licence to redesign.** The brief was the depth and
the plastic; the designs were never the complaint.

**Still the old drawings, on purpose:** the portraits, the build-menu tiles, the
Field Manual, the menu parade, the placement outline and what falls from the sky
under a parachute.

## v115 — the bots get an economy, and everybody learns to walk (not part of a roadmap)

The owner asked for a hard look at the AI, chose Easy, Normal and Hard alike, then
asked for unit navigation and combat logic beside it. `tail_v115.js` (T101, 46
checks; the suite is 7,143 now); full evidence in the v115 section of
`harness/README.md`. **Every trail moved and all five tables were recut** with
`recut_v115` / `repin_v115`; no board moved.

**Bots only:** the truck fleet follows the plastic in reach (`AI_TRUCK_*`, was a flat
nine at most) and is not rebuilt under fire; two more outposts, sooner; a truck
leaves the battery pile when the bank is lopsided; a long assault gathers
`AI_FORM_R` short of its objective and goes in together; reinforcements leave in
fives; `powAt` no longer reads an ally as an enemy; a soldier shooting something
harmless turns on what can shoot him.

**Every army, the player's included:** ground units walk round fires (`PF_FIRE`), an
unreachable order walks to the nearest reachable tile, a man whose spot is taken has
arrived, and a parked man steps aside for a marching friend unless told to hold.

Against v114's bots in the same match: 15 of 16 with four armies, 23 of 24 one on
one, 7 of 8 on Easy, 8 of 8 on Hard.

Four things worth carrying forward:

- **TO MEASURE STRENGTH, SEAT THE OLD BRAIN AND THE NEW ONE IN THE SAME MATCH.** A
  batch where every bot changes cannot show it. `duel_v115.sh` does this against any
  revision (`OLD=`).
- **A RELEASE CAN WIN 15 OF 16 WITH ONE OF ITS PARTS DEAD.** The gather was struck on
  the tick it was set in the first build, and every duel still came back a landslide.
  The check on the mechanism found it; the outcome never would have.
- **A list read at the top of `aiTick` is stale after the launch block.** `wu99` and
  `waveLive` predate a wave launched further down the same tick.
- **Eight ideas were tested and lost** (holding for odds, more home defence, raids on
  drop-offs, target ranking, kiting and others). The table is in the harness README;
  read it before proposing one again.

## v114 — four graphical upgrades to the building animations (not part of a roadmap)

The owner asked, playing v113, for four things about v111's building overlay,
and each is delivered as asked. `tail_v114.js` (T99, 53 checks; the suite is
7,097 now); full evidence in the v114 section of `harness/README.md`. **No
trail moved and no repin was due** — `bldLive`, `bldBody`, one bake box and
the tint pass of `renderCore`.

- **The Guard Tower's beam is a hole in the night.** `SPOT_L`/`SPOT_SP`
  (150px, .48 rad; was 44/.3), and instead of a glow painted ON the dark, the
  overlay records each visible tower's cone in `NIGHT_CONES` and the tint pass
  multiplies by `nightMask` — the phase's tint as an opaque sheet with every
  cone erased through a fall-off — so the ground inside the beam keeps its
  daylight. Vision-gated on `fogAt===2` like every light since v96; a frame
  with no cones is the v101 `fillRect` unchanged. **It changes no vision
  number**: the owner's "illuminate the night time restricted vision" was read
  as the picture, and a cone of real night vision is a sim change for another
  release if wanted.
- **The smoke is smoke.** Barracks 14 puffs to a top radius of 14 (was 4 to
  5.2), Garage 16 to 18 and CONTINUOUS (v111 tied it to the queue; the work
  lamp is its only tell now), Foundry 20 to 24 — the order the owner asked
  for. `bldSmoke`'s new `dense` option (a core per puff, a flatter fade) is
  off by default.
- **One flag painter.** `bldFlag` replaces three hand-copied pennants, at
  `FLAG_K` 1.45 with the sway scaled the same and a dark edge — the edge, not
  the size, is what makes a green flag show on a green roof.
- **Blue's turbine**: `TURB_HUB_Y` −63 (the mast ×1.50) and `TURB_BLADE` 33.25
  (×1.75), shared by the baked painter and the live rotor; the texture and
  normal map re-rendered on v111's footing (the pipeline reproduced three
  committed files byte-identical before the painter moved).

Three things worth carrying forward:

- **A `lighter` GLOW INSIDE THE BAND CANNOT LIGHT A FLOOR THE TINT DARKENS
  AFTERWARDS.** To light the ground at night you have to take the night away
  where the light is: erase the tint sheet, then multiply. Same shape as v109's
  ground glow (drawn UNDER what stands on it), one seam later in the frame.
- **A FADE DECIDES WHAT A COLUMN LOOKS LIKE MORE THAN A RADIUS DOES.** Doubling
  the smoke's radius left it a wisp; flattening the alpha fade made it smoke.
  Read the frame before turning the size knob again.
- **A NIGHT FRAME NEEDS `OPP=0`.** `DAY=` turns testing mode off, the virtual
  clock runs the CPU's opening, and the human's base is gone before the shot
  (the v111 trap with an army in it).

## v113 — the balance pass: Blue, Gray, and the two defensive doctrines (Roadmap 4 item 3 in part, item 7)

The owner asked for a pass on the two armies that do not win and the two bot
doctrines that never do. Measured first, and the measurement reshaped the
release twice; then the owner reviewed the measured draft and chose different
levers on two of its four findings (below). `tail_v113.js` (T98, 34 checks;
the suite is 7,044 now), `probe_v113.sh` and `balance_report.py`; full
evidence in the v113 section of `harness/README.md`. **Every trail moved and
all five tables were recut** — `recut_v113` / `repin_v113` are the pair in
the tree.

- **The default batch cannot be read.** `newGame` deals the five doctrines by a
  seeded shuffle, and over 32 matches Blue drew the 0-for-29 `defensive`
  doctrine 12 times and Tan 5. `PROFS=` on `sim_dm.js` forces the deal, and
  `probe_v113.sh` runs two CONTROLLED designs: A (every seat `balanced`, so
  only the army varies) and C (doctrines dealt evenly). Every number below is
  from those, on the same bytes, each change alone against the v112 baseline.
- **The two defensive doctrines were starving, not slow.** Their first outpost
  came 2.5–4.3 minutes in against everyone else's 0.5–1.2, so from MINUTE TWO
  they mined ~2,000 a minute against 3,000–3,800, their armies were spent by
  minute five, and they never rebuilt. `expandAt` on the profile (later than
  the others, not three minutes later): `defensive` 0/16 → 3/16, `turtle`
  1/16 → 3/16 on that change alone; with everything on, the five doctrines
  read 38 / 25 / 25 / 19 / 19. An outpost is not a doctrine; it is the economy.
- **Blue's most-built unit was the Signal Runner** (44 a match, 82 with the
  doctrine held still), the unit the table calls weaker than a Grunt, because
  the faction floor narrowed the Barracks pool to him. He is support now
  (`AI_SUPPORT.runner`, **two per ten fighters**, the medic's shape with no
  separate ceiling — the draft had one per ten, cap two, and the owner raised
  it). The draft ALSO gave Blue's bot no quota (`aiFloor:0`) and softened the
  hull to −5%, and measured Blue at 0.78 on the trade with both; **the owner
  kept the quota for every army and kept the hull at −10%**, so neither
  ships: `facFloor` is gone rather than left as a field no row declares, and
  the Blue row is v112's with the Runner rule beside it.
- **Gray traded near even once the doctrine was held still** (0.99–1.12,
  19–25%); its 12% was mostly the deal. What it owned was an economy tax: the
  speed modifier scaled its trucks. **`noSpeedTax:1` on the Dump Truck** —
  a truck sits out a speed PENALTY and keeps a speed BONUS, so Gray's and
  Tan's roll at stock and **Blue's keep their 15%** (the owner's decision; the
  draft had taken Blue's edge with Gray's tax) — lifted Gray's mining 9% and
  its trade by 0.05 over two seed sets. `dmg .95 → 1` was tried and REVERTED: four
  runs, no signal.
- **Green's discount is 5%, was 8%** (`cost .92 → .95`) — the owner's lever,
  chosen on the draft's finding that Green sat at 44–50% of doctrine-neutral
  wins on eight percent more army for the same mining, compounding. The draft
  had left Green alone by the original instruction. The v90 "scale the reserves
  by the cost modifier" hypothesis is refuted either way: the production probe
  by army shows the reserve refusing Green MORE than anyone.
- **What shipped, measured once more on the final bytes** (design A on two
  seed sets, design C on one): the tables are the last section of the v113
  chapter in `harness/README.md`. Green did not move at 5% inside the noise;
  Gray's trade is as before with its mining up; **Blue reads 0.61 and 0.56 on
  the trade, below its v112 0.63 and 0.71** — the kept hull, the kept quota
  and, in that batch, a truck rule that took Blue's +15% truck edge with
  Gray's tax. The owner then gave Blue's trucks their 15% back (`noSpeedTax`
  keeps a bonus), unmeasured by instruction. The hull is the lever the
  measurement points at; the owner declined it.

Four things worth carrying forward:

- **HOLD ONE VARIABLE STILL BEFORE READING THE OTHER.** Nine releases of
  balance tables mixed army with doctrine. The forced deal is one line; the
  controlled designs are the instrument every future balance claim should use.
- **A per-minute series finds WHEN; a per-match total only finds THAT.**
  "Mined 40% less" pointed at trucks and piles; "2,000 a minute from minute
  two, no outpost until minute five" pointed at one clock.
- **`makeAIBrain` jitters ARRAYS ±20% per element** and spends a draw on each,
  so a `[base,jitter]` pair on a profile is itself jittered — fine, it is what
  `repeat` gets, but a range check that forgot it failed, and it is part of why
  every trail moved.
- **Sixteen matches resolve ±2 wins.** Gray read 6% and 25% between variants
  it did not own. Two seed sets before believing a Gray number.
- **A FIXTURE CAN STAND ON A COINCIDENCE FOR TWENTY RELEASES.** `T42.D`'s
  over-the-floor arm (v63) set its bank at 0.75× the Mortar's price; v90 added
  the savings tilt, and this seeded brain is a turtle's, so the Grunt had to
  clear `bTilt·(topP−price)` too — which it did by **0.7 plastic** at Green's
  8%. At 5% it missed by 0.1, and the arm failed for a reason with nothing to
  do with the floor. Restated, not loosened: the tilt is disarmed in that arm
  the way the surcharge already was, so the check tests the claim in its name.

## v112 — the handshake says what went wrong (not part of a roadmap)

The owner asked what could be done about the invite code, which often failed
to connect players into the lobby; then set the rule: **peer to peer stays, no
relay, and every message a player can see is short and plain.** `tail_v112.js`
(T97, 46 checks; the suite is 7,010 now) and **`harness/net_rig.js`**, the
measurement tool; full evidence in the v112 section of `harness/README.md`.
**No trail moved and no repin was due.**

- **Measured first, with two real Chromium windows.** A reply held back 0, 20,
  45, 90 and 150 seconds connected every time in about a second: the joiner's
  half of the handshake completes against the host's live offer before the host
  has the reply, so a slow paste was NEVER the failure. What the rig did show:
  a code minted with the address lookup unreachable shipped after the 4-second
  cut-off with only a local address, and the lobby said nothing; and a link that
  could not be made hung on "Connecting…" on both sides forever.
- **The gather has two marks** (4 s if a public address is in hand, else 9 s),
  each side remembers whether it found one (`pub`), and **one watcher**
  (`rtcWatch`) turns the browser's states into four words: linked, slow,
  failed, lost. The host frees a failed seat; the joiner clears a failed reply
  and may paste the same code again.
- **`LOB_MSG` is every word a player can read about it** — seven, none over 60
  characters, none in the browser's vocabulary, and T97.F sweeps the rest of
  the lobby for the same words.
- **What is left is a relay's job**: the network types that refuse a direct
  line (mobile data, campus and office networks) and, very likely, two players
  in the same house. The owner declined a relay; the game says "Wi‑Fi only" and
  "Couldn't reach" instead of hanging.

Three things worth carrying forward:

- **THE SUITE EXITS SYNCHRONOUSLY, so an async check never counts.** T97 runs
  the timed helpers on a fake clock (replace `setTimeout`, fire by hand, count
  the clears) and pins the async lobby paths by source shape; the rig proves
  them for real.
- **The rig can prove the handshake and the words, never a network type.** Two
  windows on one machine share no router. Say which, every time.
- **The measurement deleted a fix before it was written.** The plan had
  "restart the attempt when the reply arrives late"; the rig showed there was
  nothing to restart. Rule 8, for the netcode.

## v111 — every faction building moves a little (not part of a roadmap)

The owner asked for a small, subtle animation on every faction building
(barricades exempt): a flag in the wind, a glowing light, a little smoke.
`tail_v111.js` (T96, 41 checks; the suite is 6,964 now); full evidence in the
v111 section of `harness/README.md`. **No trail moved and no repin was due** —
everything lives in `bldLive`, the live overlay painted over each baked cell.

- **Measured first: ten of the seventeen already moved, seven did not.** The
  Barracks, Garage, Supply Depot, Radio Tower, Munitions Dump, Bunker and
  Forward Pad stood still. Each has one now (stovepipe smoke; a humming work
  lamp and exhaust ONLY while a vehicle is queued; a tarp hem in the breeze; a
  red strobe; a rotating hazard lamp; a scanning periscope and slits that glow
  while garrisoned; a windsock and a ring that beats while an aircraft is being
  repaired), and the ten carry a second idea (a mast lamp on the HQ, a night
  spotlight on the tower, a status lamp on the Radar Tent, smoke off the
  Foundry's stack).
- **One wind.** `bldWind(b)` drives all three flags, the tarp and the windsock,
  so a base leans together. `bldSmoke` and `bldBlink` are the other two helpers.
- **The Forward Pad's texture was re-rendered** — the sock was baked into the
  hull and had to move out for a live one to droop. The v95 pipeline was proved
  to reproduce two untouched siblings byte-for-byte before the one file was
  trusted.

Three things worth carrying forward:

- **THE TICK YOU POSE IN `hud_shot.sh` IS NOT THE TICK THAT RENDERS.** The
  30-second virtual-time budget lets the game loop run ~900 ticks past the
  injected `G.tick`, and testing mode builds a queued unit instantly — so a
  "Garage with a jeep on the bench" was an idle Garage by the time the frame
  was taken, and the exhaust looked broken while every check passed. Trap 5 in
  the script's header now. Pose a state that survives thirty seconds.
- **A recorder that works under the shim can throw in the browser.** A `Proxy`
  over a real 2d context is an "Illegal invocation"; patch the prototype.
- **Rule 7, five times in one release**: two smokes, a hem, a cone and a lamp
  were all tuned by reading frames, and every one passed its check at the
  invisible setting first.

## v110 — the hotkey pass (not part of a roadmap)

The owner asked for a review of the hotkey assignments: keep as many keys as
possible within reach of the left hand, and make sure a thing reachable from
more than one host keeps one key. `tail_v110.js` (T95, 26 checks; the suite is
6,923 now), plus eleven restatements in `T50.D`; full evidence in the v110
section of `harness/README.md`. **No trail moved and no repin was due** — the
selection panel is client-local.

- **THE LETTER IS DECLARED ON THE ROW NOW, not handed out by position.** `hk` is
  a field on `B`, `U` and `UPGRADES`; `RESEARCH` derives its own from whatever
  the tech unlocks. `hotFor(pref)` honours it while it is free on this panel and
  falls back to the old walk otherwise, so a row that forgets a letter still
  gets one instead of shipping keyless.
- **Eight of the fifteen letters are left-half now and they go to the eight
  most-pressed tiles** — Dump Truck `r`, Barricade `c`, Supply Depot `v`,
  Generator `e`, Guard Tower `t`, Barracks `b`, Outpost `z`, Garage `g`.
  Measured across all 24 host × faction panels: **51.6% → 65.2%** left-half.
- **`b` joined the alphabet and the blast-effects preview moved to the
  backtick** — a documented toy was holding the best free left-hand letter while
  the widest menu used all fourteen with nothing spare.

Four things worth carrying forward:

- **A POSITIONAL KEY IS A KEY THAT BELONGS TO A SLOT.** The owner named two
  symptoms (the Dump Truck and the Barricade differing between the HQ and the
  Outpost); the same defect had a third the review found on its own — the
  letters MOVED BETWEEN ARMIES, because Blue has a fourth economy structure and
  everything below it in the sorted roster shifted one along. One fix answered
  all three. Same shape as v105.1's `LAB_ORDER`: **when a hand-ordered list sits
  between a correct table and the player, ask what else it decides.**
- **THE QUICK-REFERENCE HELP BOX HAD BEEN WRONG SINCE v98** — it still said
  `Ctrl+1-9` saved a control group and `1-9` recalled it, eleven releases after
  the groups moved to F1–F9, while the line two rows below it was right the
  whole time. No check reads help prose against the handler; T95.E does now.
- **A COLLISION TEST MUST COMPARE THE DECLARED SET TO THE LIVE ONE.** Counting
  the registry proves nothing — a duplicate declaration is pushed onto a
  fallback letter and the count still matches the tile count. T95.B builds the
  expected letters the way `refreshSelPanel` picks them and demands set equality
  over 48 panels.
- **A fixture that presses a key may be pressing a different tile.** `T50.D`
  asserted `c` on the Barracks queues "the first trainable in its roster", which
  passed only because `c` was the Grunt; `c` is the Machine Gunner now and he is
  locked at match start, so the v71 one-tile-does-both sends a research command
  and the queue stays empty. Both faces are driven now.

## v109 — the ground catches the light, and every prop gets its detail (Roadmap 4 item 5, finished)

The two follow-ons v108 left agreed, delivered in one pass because the owner
asked for them together. `tail_v109.js` (T94, 33 checks; the suite is 6,895
now); full evidence in the v109 section of `harness/README.md`. **No trail
moved and no repin was due**: a 2d compositing pass and sixty painters, and
`propBox`/`PROP_BLK` are untouched so every layout pin held.

- **The ground is lit by the frame's own lights.** `groundGlow(c,L)` in
  `25b-webgl.js` lays one additive radial disc per light onto the world canvas
  right after the terrain blit and before the ground-plane FX — so the glow is
  UNDER the ground effects, the sprite band, the fog and the night tint, the
  way a lit floor is. The list `L` comes from `bandLightsCollect`, the v96
  collector the sprite shader already uses, given a new optional `into`
  argument so it can fill a plain array with no GL stage: **the 2d fallback
  gets the same glow**, and the vision gate (light through fog is a wallhack)
  is inherited rather than re-implemented. Each disc walks the shader's own
  falloff (`ptLightK`, the `(1-d/r)²·cosθ` term of `GLSL_BAND` in JS) in nine
  stops, squashed to the board by `LIGHTV.ground.sq` and scaled by
  `LIGHTV.ground.k`.
- **Every decorative prop paints its detail** — all 60 kinds in `propBody`:
  the hose's brass coupling, the pot's lime bloom, the can's pull tab and
  printed bands, the pencil's hexagonal facets, the bucket's embossed star, the
  gnome's belt buckle, the toaster's dial, the keyboard's staggered rows, the
  traincar's spoked wheels — seven small deterministic helpers (`pSpeck`,
  `pGrain`, `pCyl`, `pEdge`, `pLabel`, `pStitch`, `pStuds`) and one seed per
  prop off its own position, so two rocks differ and each rock is the same
  every bake. The Attic's crates, trunk and bale got the same treatment
  (`drawLevelArt`).

Three things worth carrying forward:

- **CLAMP A HOT LIGHT BY ITS BRIGHTEST CHANNEL, NOT CHANNEL BY CHANNEL.** A
  napalm field's light is intensity 4+; clipped per channel it goes white at
  the centre, and a white disc on a lawn is a spotlight, not a fire. Scaling
  the three channels together keeps the source's own hue to full brightness
  (T94.C pins the ratio). And `k` came down from 1.15 to .85 by reading the
  frame, not the number — rule 7.
- **A FIXTURE THAT DOES NOT TICK HAS NO VISION**, again (the v104.4 trap): the
  collector is vision-gated and T94.B's first cut collected nothing because
  the fog was 0 everywhere. Twelve ticks first.
- **A colour string another tail pins as unique is a reserved word.**
  `rgba(0,0,0,.18)` is the attic mothball's (T89.F), and a prop's contact
  shadow used it; v108 hit the same string once already. The recorder in T94.D
  counts fill/stroke pairs, and a gradient collapses to one — the four
  smallest props (stick, fork, star, tubrim) sit at exactly five styles, which
  is where the floor was measured and stated.

## v108 — the floors are real surfaces (Roadmap 4 item 5, in the owner's form)

The owner asked for the map-graphics pass the roadmap had carried since v103,
with one instruction that reshaped it: the floor must NOT look like the units'
textured plastic, "just better". `tail_v108.js` (T93, 32 checks; the suite is
6,862 now); full evidence in the v108 section of `harness/README.md`. **No
trail moved and no repin was due**: `renderTerrain` is a bake.

- **The diagnosis was one function.** Every board's ground was `paintIsoTile`:
  a diamond with two lit and two shaded facets — a bevel on EVERY tile, which is
  what molded plastic looks like whatever colour it is. The sandbox drew a
  diamond grid on "sand"; the desk drew its grain through the bevels.
- **The ground is three coats and an edge now** (`07b-ground.js`, a new source
  file): a flat base coat per tile; a 512px MATERIAL SWATCH generated per pixel
  at bake time (periodic value noise, plus a stroke pass for blades and pile)
  and tiled over the board as a canvas pattern UNDER THE ISO TRANSFORM, so it
  lies down with the board; soft world-space BLOTCHES off the terrain stream so
  the repeat never grids; and a SKIRT painted as the material's own edge —
  turf over soil, tile over mortar, carpet over jute, a plank sandbox frame with
  a corner post, a desk's end grain, board ends over joists.
- **Two themes are OVERLAYS.** The kitchen's ceramic and the bathroom's
  porcelain tile a luminance-only swatch with the `overlay` blend, so the
  checker and the v107.2 mosaic keep their own colours and gain the glaze.
- **One seam, two call sites.** `groundLay`/`groundSkirt` serve `renderTerrain`
  AND the Field Manual's `infoGround`, so the manual's lawn is the board's.

Three things worth carrying forward:

- **A PHASE THAT DOES NOT COME ROUND TO A WHOLE CYCLE IS A SEAM.** Noise wraps
  by construction; a sine's argument must advance by an integer across the
  swatch. And the check that guards the wrap compares it to the swatch's
  LARGEST interior step, because a floorboard seam and a pillowed tile edge are
  hard edges by design and the first cut called them defects.
- **A test's filter must say what it means.** T91.B selected "ground tiles" as
  any four-point hex-colour fill, and the new skirt's bands are exactly that.
  Rule 5 both ways: restated to tile-shaped paths, not loosened.
- **The roadmap's "lighting for free" was wrong**, and the release says so
  rather than delivering it quietly: the lights live in the sprite band, the
  terrain is composited beneath it. v109 is that renderer change (the owner
  asked for it and the props' pass in one release).

## v107.3 — the tub and the towel (the third owner pass on v107)

The owner said the bathtub and the white bath mat were overexposed — blank
white. `tail_v107_3.js` (T92, 20 checks; the suite is 6,830 now); full
evidence in the v107.3 section of `harness/README.md`. **No trail moved and no
repin was due**: two painters, and T92.C re-cuts the Bathroom's layout hashes
and pins the towel's rectangle, since a patch is not in the layout hash.

- **A GRADIENT WIDER THAN THE SHAPE IT FILLS HAS NO SHADING IN IT.** The tub's
  floor was one radial gradient of radius `rx*1.414*HW` — **430px** on a basin
  whose own screen radius is **215–299px**. The whole shape sat in the first
  stops, so of three declared stops one was ever visible: a flat white disc,
  ~20 levels of light across it. Every radius is derived from the polygon
  `tubPath` actually walks now (193px, inside even the short axis), and the tub
  is painted as a BASIN — a wall ring in shadow, then the floor inside it —
  because a shape-following ring shades an ellipse evenly where a radial
  gradient cannot. **75 levels** now.
- **The contrast is the check, not the colour.** The "white bath mat" is the
  dropped TOWEL (the coloured mat is a different object and was fine). It stood
  **9 levels of light** off the floor after v107.2 warmed the porcelain; it
  stands **65** now, painted as cloth — body, fold, woven bands, hem, terry pile
  off `dth`, and a shadow.
- **THE FIRST CUT OF THAT FIX CONTAINED THE BUG AGAIN**: the towel's hue was
  rolled off `dth` out of {teal, sand, blue}, and sand on warm cream is the same
  washed-out slab in another hue — it came up on three seeds in four. One hue,
  chosen against the floor, and T92.B asserts the DISTANCE from the floor's own
  tone so a future palette change cannot quietly undo it.
- **One cleanup:** v107.1 and v107.2 had each added a private copy of the
  version pin. Both are deleted rather than bumped — `T75.B` is the one v98
  designed for it. One conscious edit per release is rule 5 working; three
  copies of it are cost.

## v107.2 — the Bathroom Floor's own floor (the second owner pass on v107)

The owner asked for the Bathroom's basic tile design to be changed: it looked
too much like the Kitchen Counter. `tail_v107_2.js` (T91, 22 checks; the suite is
6,810 now); full evidence in the v107.2 section of `harness/README.md`.
**No trail moved and no repin was due** — this is a painter, and T91.C re-cuts
the Bathroom's own v107 layout hashes to prove the map itself is byte-identical.

- **It WAS the kitchen's floor.** Same pattern (a square grout grid), same
  second-tone checkerboard, same gloss sweeps, same cool grey-blue family
  (`#e6ecef` against `#d6dde1`); only the grid's pitch differed, 2 tiles against
  4. **A pattern that differs only in pitch is the same pattern**, so a finer
  grid would have earned the same note a third time.
- **The floor is a HEXAGON MOSAIC now** — 3,465 small hexagons, warm porcelain
  (`#ece6dc`), dark grout, a scattered 8.9% of taupe accent tiles, each tile
  domed by a smaller offset hexagon so it reads as glaze. The ground tiles under
  it went nearly flat (±1.5% from ±9%), because a per-tile wobble under a hex
  grid shows through as a second SQUARE grid.

Three things worth carrying forward:

- **LAY A PATTERN IN WORLD SPACE, NOT ON THE SCREEN.** The iso projection is
  linear, so a regular world hexagon comes out skewed on screen and still tiles
  perfectly — and the mosaic lies DOWN with the board. A screen-space hex grid
  would have been regular and would have read as a sticker over an isometric
  board. The TEST had to learn it too: T91.A's first cut measured neighbour
  spacing in pixels, found three different distances because the projection
  halves y, and called the mosaic irregular. Inverting the projection is the
  whole fix, and it turns the check into the design claim.
- **A lattice has no idea where the mat ends.** Every other floor painter walks
  `0..N` and is bounded for free; this one overruns on all four sides and is
  clipped to the slab. T91.A attributes the clip to the board's own four corners
  rather than counting clips — the bake makes 14, so a count would have passed
  on somebody else's.
- **A recorder that carries stale state answers about the wrong path.** T91's
  canvas proxy tagged each path with the standing fill colour and only updated
  the tag for STRINGS, so the tub's gradient-filled floor inherited the last
  glaze colour and read as one extra hexagon. A non-string must clear the tag.

## v107.1 — the Attic, pulled in (the owner's feedback pass on v107)

Five asks from playing v107's Attic, each a change AND a check. `tail_v107_1.js`
(T90, 35 checks; the suite is 6,787 now); full evidence in the v107.1 section of
`harness/README.md`. **No trail moved and no repin was due** — every change is
gated on the sided map's own flags (`def.t2v2`, `G.map.sides`); the Attic's
three T89.H layout pins were recut as a conscious edit and the Bathroom's held.

- **The walls came in seven rows** (`FRONT` 24 → 17, the wall rows 17-23) **and
  every stretch gained a layer**: hedgehogs 141-170 → 230-254 per map, crates
  24-32 → 38-42. Directly in front of each base the innermost row is CRATES,
  because a hedgehog may not stand within ten tiles of a start and at row 17
  that is exactly the six tiles in front of it.
- **Each base has a second home expansion** on its flank, 17 tiles out toward
  the corner (the contested sites' 1400/1300), and **the natural moved to the
  same flank** — aimed at the centre it stood in the new wall band and would
  have been the doorway. Both sit at rows ≤ 12, so no pocket reaches the wall;
  the four contested mid expansions are outside the walls now.
- **A bot never clears its own half's neutral obstacles on a sided map** — one
  line in `nearestEnemy`, read off `p.start`, which is in the snapshot.
- **Three more mirrored pairs of mines around the middle** (`MID_MINE_PAIRS`,
  `midMines`): measured first at 0-2 within ten tiles of the centre, mean 1.8,
  on some seeds none; 6-12 now. The manual spends it through `data-tune`.

Three things worth carrying forward:

- **A WALL PULLED TOWARD A BASE MEETS THE BASE'S OWN NODES.** The forward pile
  jitters to row 16.5, a crate on row 17 refuses a node within 2.8, and the
  crate wall in front of each base lost one to three of its four pairs on half
  the seeds — read in a frame first, then measured (34-42 crates). The sided
  map's home nodes jitter 1.0 instead of 2.2 now (same draws) and the band is
  38-42. **When you move a line, list what the line's placer refuses and ask
  what now stands inside that radius.**
- **"To the side of each base" and "pull the walls in" were one geometry
  problem.** With the wall at row 17 and the base's own nodes at rows 6-16,
  the only room inside a compound is along the edge, outboard of each base —
  which is also where the natural had to go. The natural on a sided map is
  aimed by the same ladder with a different vector, not by a second placer.
- **A fixture that kills "every unit" twice kills its own subject.** T90.E's
  clearer was dead for four assertions and they all passed, because a dead
  unit object still has a position. The save/load step was the one that
  noticed. Give the sweep a `keep`.

## v107 — the Bathroom Floor and The Attic (Roadmap 4 item 2, in part)

**Two new battlefields, and the first one built for a team battle.**
`tail_v107.js` (T89, 113 checks; the suite is 6,716 now). Full evidence in
the v107 section of `harness/README.md`. **No trail moved and no repin was due**
— every existing layout is byte-identical (the 30- and 42-pin gates both held),
because every new rule is gated on the new maps' own flags.

- **Bathroom Floor** is a standard four-corner 72 on porcelain tile: the shared
  economy and lane passes, and a DRAINED BATHTUB ringing the centre cache — a
  sealed oval of rim segments with two gates at its long ends — plus soap slicks
  (a burn hazard), soapy bathwater (impassable), a bath mat, toiletries, a duck.
- **The Attic** is the game's first SIDED map. `MAPS.attic.t2v2` marks it: its
  four starts are two pairs along the north and south edges (`M.sides`), picking
  it deals the lobby a 2v2 (`menuPickMap`), and `newGame` seats allies on one
  side. Each pair sits inside a partly enclosed COMPOUND: a front line of
  destructible level art — 2x2 neutral `crate` structures, as tough as a Bunker,
  drawn as boxes, a trunk or a bale of magazines — mixed with three staggered
  layers of neutral hedgehogs, three gates a side.
- **Level art that can be shot down is a B row with `lvl:1`**, owned by
  `G.neutral` exactly as the nests and hedgehogs are, so `kill()`, targeting and
  pathing already knew what to do with one. It is painter-only (no texture, no
  baked cell, no manual card, never on a menu); `drawLevelArt` paints it live the
  way `drawBarricade` paints a wall. A bot chews through one at the hedgehog's
  low priority (`t.barr||t.lvl`, one rule); a player never auto-targets one.

Five things worth carrying forward:

- **THE TUB LEAKED THREE TIMES, AND ONLY A FLOOD FILL EVER SAW IT.** A ring of
  blocking props at the bucket fortress's spacing left a passable tile between
  segments at the oval's flat ends; an axis-aligned oval reached to within the
  prop refusal of the mid expansions and lost a segment beside its gates on one
  seed in seven; and the pocket-clearing pass at the foot of `makeMap` handed
  back a rim tile that sat inside an expansion's pocket on one seed in six. Each
  was found by the same instrument — block the gates, flood from a start, ask
  whether the inside is reachable — and each fix is recorded on the rim itself.
  The shipped tub is diagonal, laid by its own placer, and its map jitters the
  mid expansions less (`MAPS.bathroom.midJit`), with the two rnd() draws
  unchanged so nothing else moves. **A sealed ring is a claim, not a shape.**
- **A SIDED MAP BREAKS THE LANE PASSES' QUIET ASSUMPTION.** `edgeClutter` and
  `laneBarr` walk base-to-base PAIRS that on the Attic are TEAMMATES, so they
  would lay a pond and a roadblock between two allies inside one compound. The
  Attic skips them and lays its own lines; `laneClutter`'s "toward the centre"
  walk is fine and is kept. The start ORDER still keeps `[0]<->[1]` and
  `[2]<->[3]` as point mirrors, which is what every mirrored pass relies on.
- **A pair is laid BOTH OR NEITHER.** Laying each crate of a mirrored pair on its
  own merits gave one compound a crate the other did not have on one seed in six.
  That is the v103 drowning rule again: an obstacle one army has and the other
  does not is a balance change smuggled in as scenery.
- **ART-AWARE PICKS, GATED ON THE MAP.** On the Attic, `farPropArt` counts the
  crates and the compound hedgehogs as art, so the compound is laid FIRST and the
  clutter builds around it — a box is never dropped on a wall and the wall is
  never short a crate because a box got there first. Gated on `t2v2` because
  refusing more spots changes which pick a pass accepts, and the other five
  layouts are pinned. The crate placer asks the props-only version: crates stand
  shoulder to shoulder and keep their own overlap rule.
- **RULE 7, FOUR TIMES.** The rim read as a dotted ring (spacing), the bath mat
  and the towel lay across the tub floor (the tub was not a region; now its
  square is registered first), a hedgehog cluster stood IN the tub (the scatter
  annulus crosses it; `barrTile` refuses the oval), and every crate on a front
  row drew the same look (`(tx*3+ty*7)%3` — a multiple of 3 on `tx` made the hash
  blind to x). None could fail a test; all four came out of real frames.

**What sim.sh now measures.** It deals SIX deathmatch maps (12 matches by default,
2 per map), so the balance table below — cut on four maps — is not reproduced by
a default batch any more; `SEED0` and the per-map deal are what changed, not the
matches themselves. On a sided map `sim_dm.js`'s free-for-all seats one army per
spot.

## v106 — the unit abilities a bot never used (Roadmap 4 item 4)

**Six abilities a CPU army owned and never switched on are now driven.**
`tail_v106.js` (T88, 42 checks; the suite is 6,083 now), plus
`harness/probe_v106.sh` — the measurement tool the release is built on. Full
evidence in the v106 section of `harness/README.md`. **Every hash trail moved and
all five trail tables were recut**: this is the first release since v103 to need
a repin, and `recut_v106` / `repin_v106` are the carried-forward pair.

- **Smoke Rounds, Full Throttle, Flat Out and Sprint** went from **0.0% of
  carrier-ticks to 5.4–14.7%, 39.8–43.8%, 10.1–30.2% and 14.4–29.7%.**
- **Ripple Fire** is on for a bot battery — a measurement, not a guess (below).
- **Air Assault** is wired and still reads 0%, for a reason that is measured and
  is not the rule (below).

Five things worth carrying forward:

- **THE ROADMAP NOTE WAS WRONG ABOUT ITS OWN INVENTORY.** Item 4 said `aiTick`
  drives 3 of the 11 toggles and named eight it never used. Called Shot has been
  driven since **v81** and Broadcast since **v86** — both predate the note — so
  the real count was 5 driven, 6 not. Building the instrument first is what
  found that. **T88.A now derives the inventory off `UNIT_TOGGLES`**, so a
  twelfth toggle cannot ship unwired and unremarked.
- **The three that silence guns share one shape, and it is the whole design.**
  Full Throttle, Flat Out and Sprint buy speed by giving up shooting, so each is
  spent on TRAVEL and never on a fight: on only while going somewhere AND while
  the nearest thing it could shoot is further off than it can shoot. Sprint is
  gated widest by a real margin because it is the only one that silences OTHER
  units — every friendly infantryman in radius, not just its carrier.
- **Reusing `nearestEnemy` — the SIM'S OWN acquisition helper — bought a correct
  answer nobody designed.** It honours concealment, so a bot cannot charge past a
  sniper it could not see; and it hands infantry to a unit's SECONDARY, so **a
  charging Bull does not throttle down for foot soldiers.** That is right, and
  `crush80` is why: a charge kills outright any infantryman inside `THROTTLE_R`
  and any barricade, with no damage roll. It stops for what it has to SHOOT.
  A hand-written proximity scan would have got that wrong.
- **"It does not fire" and "the rule is wrong" are different claims, and only
  measurement separates them.** Air Assault still reads 0% — because a bot
  transport is LOADED on **0.0%** of samples (six matches, `maxAboard 0`,
  `carry-jobs 0`): the v48 carry job needs a free transport AND six infantry in
  one wave at one launch. That is a transport-doctrine question, not an ability
  one, and the release says so rather than widening into it. Broadcast's
  0.0–8.5% is the same shape: its truck sits with the base while the fighting is
  elsewhere.
- **AN A/B THAT SWAPS `plastic-warfare.html` IS NOT AN A/B.** `harness/build.sh`
  chains to the root build, which REGENERATES that file from `source/` — so the
  first attempt overwrote the base before a match ran, measured v106 against
  itself, and reported byte-identical win counts for both seed sets. That is
  exactly what a clean null result looks like. **Run the base out of a `git
  worktree`,** and print something from the file you actually ran so the log
  carries its own proof.

**What the outcome measurement can say, and what it cannot.** 32 matches per side
on identical seeds: matches end slightly sooner (medians 994→926s and 769→739s,
one fewer clock-out of 32) and no army moved outside the batch wobble. Every army
got the abilities, so an all-CPU batch cannot answer "are the bots stronger" — it
can only say whether the balance BETWEEN armies moved, and it did not. The
mechanism is the deliverable; rule 8, again.

## v105.1 — two owner bug fixes (the feedback pass on v105)

Both found by the owner playing v105. `tail_v105_1.js` (T87, 30 checks; the suite
is 6,039 now); full evidence in the v105.1 section of `harness/README.md`. **No
trail moved and no repin was due** — one bug is a UI catalog, the other a painter.

- **Three exclusive structures had no research button, and the BOTS could build
  them.** `researchCatalog` was `LAB_ORDER.filter(...)` — the hand-typed list was
  not the catalog's ORDER, it WAS the catalog. Green's Command Post (v86), Tan's
  Foundry (v87) and Gray's Heavy Barricade (v88) were never added to it, so
  three armies in four could not research their second exclusive structure. Blue
  is whole because v85 was the last release that remembered.
- **The menu parade drew hulls with no turrets** — and so did the Field Manual,
  which since v105 is painted on that same parade.

Four things worth carrying forward:

- **THE ASYMMETRY IS THE FINDING, not the missing button.** `aiResearch` builds
  its wishlist off `RESEARCH` and pushes `FAC[p.fac].ub` first; it never reads
  `LAB_ORDER`. So a CPU Green has been putting up Command Posts since v86
  against a human who could not build one, for nineteen releases. Nothing caught
  it because every existing check asked `RESEARCH` or `techAvailable` and both
  were right the whole time. **When a hand-typed list sits between a correct
  table and the player, ask who ELSE reads the table.**
- **A hand-typed list may ORDER a catalog and must not BE one.** `LAB_ORDER`
  still declares the reading order; `researchCatalog` is derived from `RESEARCH`
  + `TECH_BLD` + `techAvailable` and sorts by that list's positions, so a name it
  forgets rides at the end of its own kind instead of falling off the panel.
  T87.A proves that by SPLICING a key out of `LAB_ORDER` at runtime and asserting
  the catalog still offers it — a `const` array is still a mutable one, and that
  turns "is this derived" into something a test can drive rather than read.
- **A turret is not in the baked cell.** It is painted live on top, which is why
  drawing the cell and stopping loses it. `vehTurret(c,key,col,rot)` is the one
  painter now — `drawUnit`'s two branches, `vehPortraitPaint` and `menubgPaint` —
  and its MEMBERSHIP is `TURR_PORTRAIT`'s own key set, which was already the
  answer to "does this hull wear one". So the Rocket Artillery (launcher baked
  into its hull) is refused by the same table that gives the Bull its 1.34, and
  `AA_PIVOT` stopped being restated at each call site. Same shape as v105's
  `heliRotor`, and the same rule: lift it out, never copy it.
- **Two of this pass's own checks were wrong first, both by asserting a SHAPE
  instead of the claim.** One expected a flat ten-key order and failed on Blue,
  who never sees three of those ten. The other measured the Bull's turret
  placement by summing every `translate`/`scale` in the paint log — which
  measures the ARTWORK, since `plSphere` translates internally — and assumed the
  Bull's turret was the Tank's scaled up, which it is not (`tankTurret` draws it
  a longer barrel off its own `big` branch). Both are stated against a control
  now: per-army availability, and the bare painter's own log.

## v105 — the whole roster parades, and the manual joins it (not part of a roadmap)

Two owner asks about the menu. `tail_v105.js` (T86, 36 checks; the suite is
6,009 at that release); full evidence in the v105 section of `harness/README.md`. **No trail
moved and no repin was due** — both asks are presentation, and all 30 layout
pins held.

- **Every unit in the game marches, and there are four times as many of them.**
  `MENUBG_LANES` went from twelve entries over four lanes (only NINE distinct
  units — the Grunt was in all four) to **all 26 rows of `U` over six lanes,
  each unit appearing exactly once**, and from 17 marchers to 70. The private
  cache grew only 56 → 66 cells, and the reason is that one-army rule: nothing
  is baked twice. **Lane 1 is the flight** — the four helicopters and the
  balloon, lifted the same 34px `drawUnit` lifts a flyer, with the shadow left
  on the floor.
- **The Field Manual is painted on the same parade ground.** The backdrop paints
  while the manual is open (including opened from the HUD mid-match), the
  panel's v31 gradient went translucent, and the canvas **climbs to z-index 39**
  while it is serving the manual.

Five things worth carrying forward:

- **THE Z-INDEX IS THE WHOLE TRICK, and it is the half that is easy to miss.**
  `#menuBg` is z-index 1 — under `#setup` (30) and under the HUD (10), which is
  correct for a backdrop. Make the manual (40) translucent without moving the
  canvas and what reads through is the setup screen's own cards, or the live
  HUD, never the parade. `#menuBg.front` at 39 is above both and still under the
  manual. T86.F scrapes all four numbers out of the stylesheet and asserts the
  ORDER, on T65.B's precedent, rather than transcribing any of them.
- **A quantity that changed UNITS took a multiplier with it.** `off` went from an
  absolute pixel gap to a fraction of the wrap span (which is what makes the
  parade spread across a wide window instead of bunching into its first
  1,200px). The frame passed `tick+m.off*.01` for the per-man animation phase —
  correct when `off` was ~1,500, and with `off` in 0..1 it silently became every
  man in the game bobbing in lockstep. Nothing would have failed. **Grep for
  what multiplies a quantity before you change what it measures.**
- **The rotor was LIFTED OUT of `drawUnit`, not copied.** `heliRotor(c,key,rot)`
  paints at the caller's transform so the 1.25 tandem scale stays with the
  caller, and both call sites are asserted to reach it. Its spin is derived from
  the menu clock rather than accumulated on the marcher, so reduced motion
  freezes the blades with everything else.
- **"Is the whole roster on parade" is a question `U` already answers.** T86.A
  is derived, so a 27th unit fails the suite until it is given a lane — the same
  conscious-edit rule as T71.A's texture roster. And an exclusive's colours are
  not the lane's to decide: `menubgFacOf` defers to the manual's `infoFacOf`,
  so there is no second ownership list to fall out of step with `FAC`.
- **Rule 7 paid for itself three times.** 41 marchers passed every check and
  still read as a thin scatter in a real frame (70 is what the frame wanted);
  the first manual scrim at .80/.86/.90 was legible and reduced the parade to
  texture (.70/.77/.82 shipped); and headless Chromium's `--window-size` is not
  the viewport — at 1600x900 `innerHeight` is 813 and the screenshot is 900, so
  the bottom 87px of browser chrome looks exactly like a backdrop that stops
  short of the screen. It reproduces on `origin/main`, which is how it was ruled
  out.

## v104 / v104.1 / v104.2 / v104.3 / v104.4 — the soundtrack (Roadmap 4 item 1)

**The game has music**, and it is the first Roadmap 4 item delivered. Four
recorded tracks by the **United States Army Old Guard Fife and Drum Corps** —
menu march, build-up loop, combat loop, victory fanfare — chosen by the owner by
ear from a 17-track audition page. `tail_v104.js` (T81, 43 checks in the suite; 41 run standalone - two need an AudioContext, which an earlier tail in segment 3 supplies as a stub); full evidence
in the v104 section of `harness/README.md`. **No trail moved and no repin was
due**: music is presentation, and `triage.sh` said "sim unchanged" first time.

- **The licence is first-hand for once.** The Old Guard is a serving US Army
  unit, so its recordings are works of the federal government and public domain
  under 17 USC 105 — not resting on a mirror's CC0 label. That matters because
  the game is one double-clickable file with no credits screen, so an
  attribution licence would have nowhere to put the attribution.
- **`03b-music.js` is client-local presentation, top to bottom.** Nothing is in
  `hashState` or the snapshot, nothing calls `srand()`, and `musTick()` reads the
  game but never writes it — so one player's failed decode cannot desync a
  lockstep match. That is rule 2 and the `G.cam` precedent applied to a
  subsystem it is very tempting to give state to. T81.C asserts all three.
- **It reuses the two audio mechanisms that already existed** rather than
  inventing any: `armsBus` is the pattern for the music bus off `masterGain`,
  and `COMBAT_DUCK_T` — the "guns are going off" clock since v27.1 — does two
  jobs, ducking the score while true and holding the combat track for
  `MUS_COMBAT_T` after it goes quiet so a lull cannot flap the music.
- **`sndLead` already solved the MP3 padding problem at v92.** The plan was OGG
  until Safari's unreliable Vorbis support ruled it out. MP3 then needs the
  encoder padding beaten, and v92 already measures the decoder's leading silence
  off the decoded samples because browsers differ. Music reuses it plus a 0.5s
  margin of real music outside the loop. **Grep for the function that already
  derives it** — the v102 lesson, again.
- **`musTick()` is called ABOVE `frame()`'s `if(!G) return`**, because the menu
  is exactly the `!G` case and would otherwise be the one screen with no music.
  T81.F pins the ordering, not just the call.

**The owner's feedback pass (v104.1), and the first finding is the big one:**

- **The victory sting had never played once.** `decodeAudioData` is async, so
  `musBuf()` answers null on the FIRST ask. A loop hides that — asked every
  frame, the second ask wins, it starts a beat late. A ONE-SHOT does not: it is
  asked once, at the instant it must sound. `ac()` had warmed `ASSETS.snd` since
  v92 and nothing warmed `ASSETS.mus`. **A one-shot asset needs warming in a way
  a loop never reveals.** `musWarm()`, called from `ac()` beside `sndWarm()`.
- **The menu march waited for a hover.** A browser will not start an
  AudioContext before the user interacts, so it cannot play on load — policy,
  not a bug. The bug was that only `menuAudioBind`'s HOVER tick ever called
  `ac()`, so a click on the page background left `AC` null. `musUnlock` listens
  on the document for pointer/touch/key and unbinds itself.
- **The duck buried the one track written to be heard under gunfire.** .45 x
  .38 = .171 during a firefight. Now .75 x .50 = .375. The duck stops music
  MASKING a gun cue; it is not there to silence it.
- **The sting fires on the owner's mop-up rule now** (`musDecided()`): one enemy
  left, and either they hold zero supply or you lead by more than
  `MUS_MOP_DELTA`. Both triggers go through `musVictory()`, which **consumes
  its once-per-match flag only on success** — a sting whose buffer is not ready
  retries rather than being spent. It is a VICTORY sting, so the lead must be
  yours; the owner's wording was direction-free and the name settled it.

**The owner's second pass (v104.2) — an audio mixer, and one real diagnosis:**

- **"Only the build-up music in spectate" was NOT a spectate bug.** The combat
  track was armed by `COMBAT_DUCK_T`, which `sfxGun` sets only AFTER its
  `audFor()` early return — so a shot off-screen arms nothing and the score
  followed the CAMERA rather than the battle. A spectator's camera never chases
  the fighting, which made it total; it was already wrong in a normal match with
  the view away from the front. `musFighting()` reads the sim instead.
  **`COMBAT_DUCK_T` remains right for the DUCK** — that one IS a camera question.
  Two questions, two readings; T83.D pins the separation.
- **The duck, third time — and the answer was not a third number.** .171, then
  .375, and the owner still could not hear it. A firefight is a dozen gun voices
  summing against one music voice, so there is no value that is right for
  everyone. .90 x .62 = .558 is the DEFAULT now and there is a fader.
  **When two tuning passes in a row miss, suspect the listener, not the number.**
- **Music and Effects sliders on the mute button** (`setVol`, `VOL_MAX` 1.5,
  stored in `localStorage` like `pw_mmsize`). They needed `sfxBus`, a node
  meaning "everything except the music", which the game had never had — every
  sound went straight to `masterGain` where music also lives.
- **Two checks were rewritten because their claim reversed on purpose:** the
  sting fires for a spectator now (they watched the whole match). An ELIMINATED
  player still gets nothing — they have a side and it lost.

**The owner's third pass (v104.3) — the sting becomes a track:**

- **Four asks that were one change.** Continuous while the conditions hold,
  continuous over the end-of-match graphs, overriding what is playing, mixed
  like the rest — every one of those is what a TRACK does and a sting cannot.
  So victory is a fourth loop (27.96s, seam 0.43x, the best of the four), and
  `musSting`/`musVictory`/`musVicDone` were removed rather than orphaned.
- **Two independent anti-flicker layers.** A SCHMITT GAP (`MUS_MOP_HYST`):
  start above `MUS_MOP_DELTA`, release below `MUS_MOP_DELTA - MUS_MOP_HYST`.
  And a TRAILING DWELL (`MUS_VIC_HOLD`) past the moment the relaxed rule lets
  go. Supply churns on every death and every build, so one threshold chatters.
- **THE FIRST MEASUREMENT OF THAT LIED AND LOOKED LIKE A PASS.** Driven with the
  human's 4-supply opening army, every margin went negative the moment the enemy
  built anything, so the DWELL held the latch and the gap was never exercised at
  all. **A probe that confirms your expectation is exactly when to ask which
  mechanism produced the result** — test the layers with the other one
  neutralised, or you have tested neither.
- **`endGame` plays nothing.** It records a client-local flag; `musWant` does
  the playing. `musWant` answers '' on `G.over` only when the ending earned no
  victory — which is the defeat screen.

**The owner's fourth pass (v104.4) — the tracks hand over instead of piling up:**

- **A CROSSFADE IS WRONG FOR MUSIC, and it was not even a crossfade.** Measured
  on the v104.3 build through a switch: old build 0.1597 against new combat
  0.1813 at t=0.25 — two marches in different keys at a comparable level — and
  `setTargetAtTime` is ASYMPTOTIC, so the outgoing gain floored at **0.0055 and
  stayed there for the life of the node**. A change of track is SEQUENCED now:
  `MUS_FADE_OUT` (a linear ramp, which actually reaches zero), `MUS_GAP` of real
  silence, then `MUS_FADE_IN`. Same total length; 0 overlapping frames measured.
- **THE FIX CONTAINED THE BUG IT WAS FIXING.** The first cut decided whether a
  gap was needed by reading `musKey` AFTER `musStop()` — which clears it — so it
  always skipped the gap and reproduced the overlay exactly. `const had=!!musKey`
  before the stop is the whole fix. **A sequencer that reads state its own
  previous step just cleared is a shape to watch for**, and T85.B pins the
  ordering rather than the audible result.
- **"In the camera FOV" narrows what v104.2 widened, so both asks had to be
  squared.** `musFighting()` still reads the SIMULATION — that is v104.2's fix,
  and the reason the track is not chosen by whether a sound played — but it is
  gated on `audAt()` for a player, and keeps the WHOLE-MAP reading under
  `G.watch`/`G.spectate`, who have no army for the camera to follow. Collapsing
  those two back together brings back a complaint from either v104.2 or v104.4.
- **`MUS_COMBAT_IN` is the entry buffer to `MUS_COMBAT_T`'s trailing one.** 1.5s
  of sustained fighting before the score commits; measured not armed at 1.35s,
  armed at 1.67s.
- **A live match undoes a hand-set unit state within a second**, so the first
  entry-buffer probe measured `updateUnit` rather than the buffer — while a
  stale count of other attackers made it look like the fight was still on.
  Its headless mirror: a fixture that does not tick has `fog===0` everywhere
  (2 by tick ~10), so every FOV check passes for the wrong reason.

**Two things that cost time and would cost it again:**

- **A `str.replace()` with no assert is a silent no-op.** A constant was
  "changed" by a patch that missed on whitespace and reported nothing, and the
  improvement was credited to it until the value was read back. Every patch in
  this release asserts its anchor first.
- **Rule 7 has an audio form.** You cannot hear a screenshot, but you can read
  the decoded buffer: loading the shipped file in real Chromium and printing
  each track's duration, channels and measured `pwOff` proved the loop points
  land where the cutter put them — and caught that the victory sting carried
  0.56s of the recording's own silence, which `sndLead` skipped so it sounded
  right by accident while wasting a twelfth of the sting's budget. No assertion
  would ever have shown it.

## v103 — the map layout audit (not part of a roadmap)

Three owner asks. Two are one-liners; the third is the release. `tail_v103.js`
(T80, 71 checks), and **`harness/audit_maps.js` + `harness/map_shot.sh` are the
two tools it added** — the numeric half and the looking half. Full evidence in
the v103 section of `harness/README.md`.

- **The artillery barrage walks at 1.5s between shells** (`BARRAGE_GAP`, was
  2.0): the walk closes from 13.6s to 10.6s and nothing else about it moves. The
  manual followed with no edit because the sentence already spent the constant
  through `data-tune="barrGap"`.
- **Every helicopter's selection voice is twice as loud** (`ROTORV` `g` only).
  Chop rate, blade rate, filter, window and the Chinook's tandem beat are what
  tell the three apart, T43.L pins them, and none of them moved.
- **The map audit.** The owner listed six defects and invited a sweep. All six
  reproduced and all six are fixed, plus four more found by sweeping. Measured
  over 40 seeds × 5 maps, before → after: art off the board 162 → 0; blocking
  props drowned in a liquid 379 → 2 (both line props, exempt on purpose); ground
  cover on liquid or under a blocker 2,067 → 0; barricades inside a prop's art
  119 → 0; seeds with two hazard kinds sharing tiles 88 → 2; art drawn through
  art 165 → 4; flat ground regions overlapping → 0.

**Five things worth carrying forward:**

- **"Off colour tiles on one side" was ONE TYPO IN THREE PASSES.** The grass
  mowed-stripes, the carpet vacuum banding and the kitchen's tile gloss all
  anchored their band at `isoX(i,0)` and ran N tiles in +x — which in tile space
  is a strip three tiles DEEP along one edge, so every band stacked into the same
  three rows and layered into a pale wedge at the rim. `isoX(0,i)` is the fix.
  **When a pass claims to sweep the board, check which axis it actually walks.**
- **A pass that gives up takes its last roll blind.** Teaching the hazard picks
  to REJECT a spot crossing another kind cut the clipping by two thirds and then
  stopped, because the lane blob must sit on a lane and kept running out of
  tries. Scoring the ladder and keeping the LEAST BAD roll took the rest to
  nearly zero. That is why `fldGap` returns a MARGIN and `farField` is only its
  yes/no reading.
- **Measure before you "finish the job".** The drowning removal stops at
  impassable LIQUID on purpose: a liquid is a hole in the ground, but quicksand,
  thorns, glue, grease and soda are ground. The same rule over burn hazards would
  have deleted 141 of the Sandbox's 1,150 props, **104 of them the bucket
  fortress's own walls**. The answer there was `KEEP` — ground no hazard may be
  laid over — not deleting the castle.
- **`propArtR` is not a second measurement.** `PROP_BLK`'s header says every
  entry is 0.85× the sprite radius, so the art reads back OUT of the collision
  table. `propBlkR` answers "what does this take away"; `propArtR` answers "how
  much does it COVER". A bookshelf blocks .70 and is drawn over .82, which is
  exactly how a hedgehog ended up standing inside one.
- **The layout gate ran as its own INVERSE, and that is allowed exactly once per
  reason.** v103 changes map generation on purpose, so `recut_v103.js` demands
  the pins MOVED (40 of 42 did; the two that held are `desk:22`, and only the
  Desk may hold). It still refuses a walk of the wrong number of pins. One trail
  table legitimately held — `BASE43_DESK`'s board generates identically, verified
  by hash — and `UNMOVED_OK` carries that reason rather than assuming it.

**The owner's feedback pass on the same release (played before merge):** two
findings, both about how a map READS rather than about geometry, both judged from
real Chromium frames.

- **The Kitchen's whites washed out.** The milk spill's gradient started at
  `#ffffff` with a 50% WHITE sheen over it, on a `#d6dde1` tile floor — a spill
  whose brightest point is pure white has no surface left to shade, so it clipped
  to a flat shape with no rim, no ripple rings and no body. The ramp comes down to
  a cream, the rim darkens, the sheen drops to .26, and the cosmetic puddle and
  the sheet-of-paper patch came down with it. Juice and coffee are untouched.
- **The lawn's barricade arcs.** Measured first: 100.6 tiles/seed in 25.9 clumps,
  mean nearest clump 5.9, clumps as close as 2.0 — long arcs, not scattered cover.
  `BARR_SEP` (8) is how far a NEW random cluster must start from every barricade
  already down, mirror included, **with no fallback** — which is what makes it
  reduce as well as spread, and it is global. The lawn also lays three random
  clusters instead of seven and two lane roadblocks per lane instead of three,
  because it is the one map where dark hedgehogs sit on bright grass. After:
  **60.9 tiles/seed in 17.1 clumps, mean nearest clump 7.5.** `laneBarr` is exempt
  from `BARR_SEP` on purpose: it is laid ACROSS a lane and its position is its job.

**Six older checks were EDITED, not repinned** (rule 5 in both directions):
`T51.B` and `T52.A` carry the barrage cadence and had to be re-stated; `T51.F`
pinned "the collision table does not move a single prop" and v103 makes it drive
placement deliberately, so it was **rewritten to the stronger opposite claim**;
`T40.F`'s hedgehog scan accepted any tile that was not `terrain` and picked one
denied by a wildlife nest once the map moved. The owner pass added two more:
`T45.C` detects a hazard painter by watching for its RIM colour, so a palette
change has to be declared there, and `T46.E` carried ONE barricade band for every
map — the lawn has its own (36-90) now and the other three keep the v74 band.

## v102 — the unit stat card (not part of a roadmap)

The owner asked for clearer unit descriptions in two places, as an icon grid:
the **hover popup inside a production building** and the **panel when one unit
is selected**. ONE builder serves both (`unitCard` in `12-selection-panel.js`),
`tail_v102.js` (T79). Nothing simulated changed and **no trail moved**.

- **Three rows, one block.** Stats (❤️ health, 🔫 DPS, 🎯 range, 👁️ sight) in a
  2-column grid; **damage dealt** in gold, pinned to THREE columns so it always
  reads as two rows of six classes; and a **red "Weak to" row** naming the
  weapon classes that beat this unit's armour. Description under the grid, price
  under that — the owner's stated order.
- **The red row is EXACT, and that is why it is weapon classes.** It is
  `armorScan(armor,true)` verbatim: worst first, with the multiplier, and the
  units carrying that weapon in the pill's tooltip. The first mockup tried a
  per-unit-type "damage received" figure and there is no honest single number
  for it — a class like Infantry carries six weapons. Ask the owner rather than
  averaging; here the answer removed the question.
- **Two readings, on purpose.** `{p}` is the SHOP (type row through that
  faction's mods — Gray buys a 58hp Grunt against Green's 48 — and daylight
  sight, because you are buying it); `{u}` is the FIELD (live health, `rgOf`,
  `viOf`, so night halves the sight cell by itself).
- **The popup is real HTML now.** A `title` attribute cannot carry an icon or a
  colour, so a tile with a card sets no title at all and drives `cardPopShow` /
  `cardPopHide` (named functions, per the v73 rule, because the shim's
  `addEventListener` is a no-op). Structure and research tiles keep their v43
  titles — `tile()` branches on `o.card`, not on what the tile shows.

**The rule-7 payment: DPS was hand-rolled as `dm/rt` and both halves were wrong.**
A live unit carries `dm` but NO `rt` (the reload lives on the type row and
`rtOf` bends it), so every selected unit read **0.0 dps**; and a hand ratio
knows nothing about salvos, so the AA truck read 5.5 against its real 18.0. Both
were caught by looking at one Chromium frame, and neither could ever fail
`seg.sh` — a wrong number is still a number. `unitDPS` and `rtOf` already
existed. **Before deriving a figure for a panel, grep for the function that
already derives it.**

## v101 — the day/night cycle (not part of a roadmap)

The owner's ask, delivered whole: a **10-minute day/night cycle** (`DAY_CYCLE_T`)
of **discrete lighting states** — day, dusk, night, dawn, no gradient, by
explicit instruction — with **every unit's and structure's vision halved at
night** (`NIGHT_VI_MUL`) and **every match starting at a random point in the
cycle** (`G.dayOff`, one srand draw appended LAST in `newGame` on the v59 rule,
hashed and serialized). No unit, price, building or map changed. `tail_v101.js`
(T78); full evidence in the v101 section of `harness/README.md`.

- **One table, one derivation.** `DAY_PHASES` in `02-tunables.js` carries the
  sim half (`ni`) and the render half (`tint`/`tintA`) per row; `dayPhase()` is
  pure arithmetic off `(G.tick + G.dayOff)`, storing and ticking nothing.
  Testing mode is pinned to permanent noon inside `dayPhase` itself, like its
  permanent full vision.
- **Vision has exactly two doors and night multiplies at the doors.** `viOf`
  already carried every unit-vision read; buildings read `b.t.vi` raw at three
  sites, so those got a named door too (`bviOf`) and the fog stamp, `pVision`
  and the HQ placement gate all go through it. Fog reveal, acquisition sweeps,
  High Ground, Forward Observer and AI call-down vision all follow with no edit
  of their own. Weapon range (`rgOf`) and wildlife aggro (`cr.t.vi`) are
  deliberately untouched — night shortens eyes, not guns, and a bug has no fog.
- **The light is ONE multiply fill over the finished world canvas** in
  `renderCore`, after the fog and before the present — the seam both the WebGL
  compositor and the 2d fallback consume, so one site keeps both looks
  identical (the POSTV argument, reused). Day's `tintA:0` is the identity: noon
  is byte-for-byte the pre-v101 frame. HUD, minimap and overlays stay at full
  brightness. The top bar prints the phase; entering and leaving night each
  raise one toast.
- **Every hash trail moved by construction** — a new hashState field plus the
  appended draw — so the carried-forward `recut_v101`/`repin_v101` expects all
  five tables to move (`UNMOVED_OK` empty), and the 42 layout pins held. Six
  old fixtures asserting daytime facts took a one-line noon pin
  (`G.dayOff=0`), T31.E's designed eligibility gate fired and moved its seed
  (600305 → 600307, the v85 remedy), and T75.B took its conscious version bump.

**The rule-7 payment this time: the first dusk/dawn tints were invisible.** At
~0.3 multiply alpha, both transitions read as Day in a real frame, and no test
can see pixels. The shipped alphas (.55) come from READING all four phases as
Chromium screenshots — night also proved the halved fog circle visibly. Tune
`DAY_PHASES` tints only with a screenshot open.

## v100 — three owner bug fixes (not part of a roadmap)

Three things the owner found playing v99 (`tail_v100.js`, T77). No unit, price,
building or map changed. Evidence in the v100 section of `harness/README.md`.

- **Bail drops the crew under parachutes.** `balloonDown` used to create all
  four `BAIL_CREW` men on the tick the button was pressed — four soldiers
  teleporting out of an exploding balloon. It now rides the Paradrop's own
  strike-and-delay machinery (`bailSpot` picks the landing tiles at launch, a
  `kind:'bailout'` strike carries them for `BAIL_FALL_T`, `landBailed` makes
  each man as his canopy touches down) and the SAME canopy routine draws it.
  The strike carries `pi` and no `owner` — the balloon is destroyed before the
  men land — which is why `drawStrikes`' fog gate now resolves the army through
  `pi` as a fallback; without it a bail-out would have been the one call-down
  visible through fog.
- **Wildlife was selectable all along — the panel was throwing.** `pickAt` has
  always returned creatures and `setSel` stored them; `refreshSelPanel` then
  threw on every tick, because a creature is keyed by `species` into `CREATURE`
  and `counterLine` dereferenced `B[undefined].aaOnly`. Fixed at `counterLine`
  (the one place that makes an entity's counter lines) plus a creature branch in
  the panel, and `drawBug` gained the selection ring and a health bar.
  **It exposed a latent bug:** nothing removed a dead creature from `G.sel` —
  `kill()` does that for units and buildings, `updateNeutrals` never did — which
  was unreachable while nothing could select one.
- **Supply crates fall on canopies and can be found.** `DROP_T`'s comment
  already said "under canopy" and nothing drew one. The canopy routine now
  serves four kinds with one switch for what hangs underneath, and the ground
  crate is drawn at `CRATE_SC` (2×) with a `CRATE_GLOW` pulse. `CRATE_R` is
  untouched — a bigger crate is not an easier one to collect, and T77.C drives
  a man to either side of the radius to prove it.

**The trap worth carrying forward, and it cost this release twice.** Both
rendering bugs were caught by looking at ONE real Chromium frame, and neither
would ever fail `seg.sh`: an additive glow drawn inside the sprite band adds
against band content rather than the terrain (the v94 cost), and calling it
above `renderCore`'s own `const inView` threw a temporal-dead-zone error every
frame that `renderGuard` swallowed into a black board and a single toast.
**`renderGuard` means a drawing bug cannot crash the game — and cannot fail a
test either. Run a frame and look at it.**

## v99 — the AI order-discipline pass (not part of a roadmap)

**The bots stop "jittering": the army-wide twitch-and-backtrack the owner saw
was measured to its causes and both are fixed** (`tail_v99.js` T76, and
`harness/probe_v99.sh` is the measurement tool the numbers come from). Nothing
about any unit, price, building or map changed — the release only changes how
the bots COMMAND what they already have. Full evidence in the v99 section of
`harness/README.md`.

- **The wave push was a standing condition, not an event.** Its size trigger
  stayed true once the army outgrew its capped `pushSize` — launching a wave
  never made `readyArmy` smaller — so the block re-fired every aiTick: one bot
  measured **174 "waves" in a ten-minute match, 94% of them 0.6 s apart**,
  each one re-ordering the whole army at a target that rhythmically flapped
  (the `rivalIdx%3` rotation plus `scoreFoes`' srand noise). The push is now
  gated on **wave-liveness**: while the current wave lives, nothing already
  marching is ever re-aimed; when it dies, the remnant is released and the
  next push re-arms on `pr.repeat`'s clock, which is what the code always
  claimed it did.
- **Idle units reinforce; waves are never relaunched at marchers.** The spam's
  one virtue — fresh production swept into the fight — is done honestly now:
  idle ready units march to the standing aim point (`ai.waveDest`) and join
  the wave, ordered once each, with the `defendFrac` home guard held back.
- **The defend recall is a picket now: local, capped, and it hands the march
  back.** One enemy near any building used to turn every non-fighting unit on
  the map toward it (26 at once, measured). A unit now answers only from
  within `AI_DEF_R` (24) tiles of the intruder, at most `AI_DEF_N` (5) per
  intruder, closest first — and a diverted marcher writes `u.savedDest` first,
  so the attack state hands it straight back to its march when the intruder
  dies. A real assault is still met by the auto-acquire, the help response,
  garrisons and towers — the picket is early warning, not the army.
- **Waves pace on the profile's clock.** `sizeReady` launches only the FIRST
  wave now; every later one waits for `pr.repeat`'s cadence — which is what
  that field's doc comment always said, and what stops a tactical retreat from
  being relaunched at the same superior force 0.6 s after it pulled back.
- **Strength is unchanged, measured:** a 16-match A/B on identical seeds moved
  every doctrine and army inside the batch noise the v90 baseline warns about.
  Orders issued fell 49%; the worst same-tick mass diversion fell 26 → 10.

**The v89/v90 trail lesson held again:** the trails moved because the defend
picket reaches the OPENING (first scout contact inside thirty seconds), not
because the push gate does — an opening army hasn't outgrown `pushSize` yet.
And the desk trail held because its one CPU is an ALLY: no foes, no threats,
nothing for v99 to reach (the v99 repin script named that in its `UNMOVED_OK`;
the pair itself has since been carried forward to v101, per the one-shot rule).

**The owner's feedback pass on the same release (played before merge):** with
the jitter gone, the winning bot idled 39–80% of its army through the endgame
— one seed stalemated to the time limit because two stragglers held a 39-man
wave "live" (the busy floor was an absolute 2) and everything else waited on
a gate that could never open. Four changes, T76.G/H/I: the wave's busy floor
**scales** (live while a quarter still moves or fights), a wave that ended
STANDING rolls forward within seconds while a WIPED one keeps the profile's
clock, **the press** walks a live assault across the base one objective at a
time (idle wave members re-march when the aim point clears; a hill-holding
wave never advances off its hill), and **commitment scales with contact** —
CALM (no picket response 45 s) or CRUSH (twice every foe's fighters) halve
the home guard, both quarter it, recent pressure keeps it whole. Measured:
duels of 40–450 s at 39–80% idle became 29–45 s at 6–26%, attacking share
tripled. `probe_v99.sh` now prints the duel readout too.

**Fixture trap, recorded in the README too:** "killing" a unit with `hp=0`
without `kill()` leaves it in the army census — the first cut of T76.B
relaunched a wave off six corpses. And an absolute liveness floor on a group
whose size spans two orders of magnitude is a stall waiting for a big group —
the busy floor had to scale.

## v98 — four owner asks (not part of a roadmap)

Four small things the owner asked for, each landing as a change AND a check
(`tail_v98.js`, T75). Full evidence is the v98 section of `harness/README.md`.

- **The Heavy Barricade is 40 plastic (was 60), its mine roll 15% (was 10%), and
  the mine is visible to its OWNER alone.** The old price made HP-per-plastic flat
  against the cheap wall and what you bought was the aura and the mine; at 40 the
  wall is deliberately better plastic-for-HP, and the constant's comment now says
  that rather than still claiming the old argument. An ALLY no longer sees the
  mine — but `mineArms` is untouched, so a teammate is still not blown up by a
  wall he cannot see. **Sight and safety are two claims and only the first one
  moved**; T75.A drives both.
- **A release stamp in the menu's bottom-right corner.** `GAME_VER` /
  `GAME_DATE` in `01-constants.js`, printed by `menuStamp()`. `GAME_DATE` stays
  ISO and `stampDate` reformats it with a REGEX, never `new Date` — that parses
  as UTC midnight and `getDate()` reads back local, so half the world would have
  been shown the wrong day. It also exposed a hand-typed `v:86` in `saveState`,
  twelve releases stale; the tag is `GAME_VER_N` now.
- **The number row fires the selection panel's ability buttons**, 1-9 down the
  row, through `ABIL_HOT` / `abilAdd` — `MENU_HOT`'s design pointed at the other
  half of the panel, so the panel rebuild IS the context gate. **This is a
  REBINDING**: the control groups moved to F1-F9 (Ctrl+F1-F9 to save) and pause
  moved F9 → F10, because no key in this file may mean two things at once and
  eleven units carry a toggle. The owner chose that from three options.
- **A hover tick and a stronger click** on the setup screen and the Field Manual
  (`sTick`, `sMenuClick`), bound once per host by `menuAudioBind`. The twenty
  per-site `sClick()` calls in those two hosts are DELETED — a delegated click
  plus a per-site one would sound twice. `#manualBtn` keeps its `sClick`: it is
  HUD, and the HUD's voice did not change.

**The re-price is a HUMAN lever, and that bounds what it can have done to the
balance table.** Read off the tables: `aiTick` asks for a faction exclusive once
unless its row carries `mult` (the Bunker and the Turbine have it, the Heavy
Barricade does not), and `aiBarricades` names `'barricade'` at all four of its
sites. A Gray bot puts up ONE heavy wall, ever. `sim.sh` cannot measure this — no
batch was run and none is claimed.

**The trails moved, and the route is the thing to carry forward.** A GRAY-only
re-price moved a green trail, a tan trail and two AI trails. The path is not the
building: `RESEARCH.b_hbarricade`'s cost is DERIVED from `B.hbarricade.cp`, every
trail boots three real CPU opponents (one Gray), and the Gray bot starts that
research at **tick 627** — inside the 900-tick window. "No army in this match can
BUILD it" is not the same claim as "nothing in this match reads its PRICE".

**A `data-tune` slot proves the NUMBER is not a second copy. It proves nothing
about the sentence around it.** The Field Manual said "One in
`<span data-tune="hbarrMineP">`" and that slot returns a PERCENTAGE — right at
10% purely by coincidence, and wrong by a factor of two at 15%. Both the manual
and the wall's own card state a percentage now.

## v90.2 — the HUD legibility pass (not part of the roadmap)

Two interface changes the owner asked for, and a bug the second one uncovered.

- **The message toasts moved from the bottom centre to the top centre.** At
  `bottom:160px` they sat inside the selection panel — 118px minimum, 332 with a
  Construct row — so every toast covered the build menu for five seconds. The new
  offset is `calc(var(--topbarH) + 10px + var(--bannerH))`, which names the
  survival banner's own slot rather than merely happening to clear it.
- **The top bar is twice as tall (42 → 84) with bigger text** (14 → 20), buttons
  (13 → 17) and army dot (14 → 20). Raising the `.tbtn` base is the only part with
  reach: three `.tbtn` buttons live outside the bar and stay put only because each
  overrides both font-size AND padding. `T65.C` asserts all six.
- **The bar's height is a variable now, and that is the point.** Four boxes hang
  off its bottom edge and every one was a hand-typed 50 or 52 that nothing tied
  back to the 42 it came from. `T50.A` transcribed one of them in full and was
  REWRITTEN to the claim it was making, not re-pinned.

**The top screen edge has never scrolled the camera, in any release.** The test
read `MOUSE.y<14&&MOUSE.y>44` — a condition no number satisfies — while the Field
Manual has promised "push the screen edge" since v43. The `44` is the old bar's
height, so doubling the bar meant touching the line anyway. Two lessons:
`TOPBAR_H` is a deliberate second copy of a stylesheet number, allowed only
because `T65.B` scrapes the sheet and asserts they agree (the `data-tune`
contract applied to CSS); and it is the height and NOT the height plus the border,
because the sheet is global `border-box` — the first cut was 86 and only a real
Chromium measurement caught it.

**No trails moved**: the release is stylesheet plus one client-local camera bound.
`T65.D` drives the fixed band through `update()` and, because it moves the camera
inside a sim tick, also asserts `G.cam` is in neither `hashState` nor the snapshot.

## v90.1 — the build-menu pass (not part of the roadmap)

Three interface repairs the owner asked for. Two are display; the third needed a
table field and a rule.

- **Both barricade tiles were blank in every Construct menu, and had been since
  v88.** This is the SAME regression v88.1 fixed in the Field Manual, in the third
  call site that release's own note said it did not reach. `tileURL` hard-coded the
  stub's row as `'barricade'` and passed no `t`, so the Heavy Barricade drew the
  wrong silhouette and the ordinary wall threw into a bare `catch{}` and drew
  nothing. **When a painter starts reading a new field, grep for its callers and do
  not stop at the first one you fix.**
- **The build menu is one row now.** 1240px held twelve tiles and every army's menu
  has been thirteen since v85. The panel's max-width went to 1340 AND the tile
  narrows on three breakpoints, because what the panel is GIVEN is the window minus
  the minimap reserve — at a 1440px window that is 1216 whatever the max-width says.
- **The order is a declared `cat` field on the B row**: producers (Barracks, Garage,
  Helipad, in tech order), then economy, then defence, then the rest, alphabetical
  by the name on the tile inside each shelf. Declared rather than derived because
  "is this economy" has no flag that answers it, and keyed on a flag rather than a
  key because that is the v88 lesson. `T35.E`'s index-1 pin was REWRITTEN to the
  claim it was making, not re-pinned to the new index.
- **One HQ at a time, and a button over the minimap to rebuild it.** The limit is
  `lim:1`, the Radio Tower's field, so `startPlacing`, `structTile` and `execCmd`'s
  build case all honour it already. The button is `startPlacing('hq')` and grants no
  new permission — `placeDeny` is untouched, so the enemy-HQ ring, the spacing rule
  and the build-vision gate all still refuse it.

**The bot's half is correct and, in a real deathmatch, unreachable — measured.**
`aiTick` rebuilds its HQ as the first spend of any tick it holds none, and reserves
the HQ's plastic against everything but trucks while it holds none. Over the
standard 8-match batch: every losing army loses its HQ, spends 10–111 sim-seconds
without one, and reaches a bank of **110–177 median, 308 max against a 500 price** —
`aiFindSpot` was asked for an HQ spot **zero** times. The cause is not the reserve:
the HQ is a `drop` building, so losing it kills the bot's income in the same stroke
and the difficulty assist alone needs ~200 seconds to fund a replacement. **The
lever, if anyone wants this to fire, is income while HQ-less — not the reserve, and
not a discount on the HQ.** The full table is in the v90.1 section of
`harness/README.md`.

**No trails moved**, and the reason is stated rather than assumed this time: every
line added to `aiTick` sits behind a plain scan of `p.blds` that touches no seeded
number while an HQ stands, and no HQ dies inside a 900-tick trail. `tail_v90_1`
T64.F asserts that guard functionally rather than in prose.

## v90 — the AI personality pass (not part of a roadmap)

**The five behaviour profiles now differ in what they BUILD, not just in when they
attack.** Through v89 the construction wish list was almost identical for all five:
a profile could bend it in only three small ways, and three of the five wanted the
same number of guard towers. Four changes:

- **`towers`, a declared trait spanning 1..5** (aggressive 1 → turtle 5), replacing
  a two-branch guess off `defendFrac` and `aggro` that could only return 2, 3 or 4.
  A faction whose STACKING exclusive is defensive follows the same ladder, so Gray's
  Bunker is now a turtle's ring and a rusher's single. "Is it defensive" reads the
  table's own `tower` / `gar` flags — never a key name, per the v88 lesson.
- **`buyTilt`, the pacing half of `armyTilt`** (aggressive 0.00 → turtle 0.60). While
  the bank is short of the priciest unit a producer can currently build, a profile
  with a tilt leaves that share of the gap unspent rather than filling the slot with
  the cheapest thing. `armyTilt` could never do this: it biases the CHOICE among
  options already affordable, and the cheap one is affordable first.
- **`firstPush` +15% on the three non-defensive profiles** (48 / 81 / 98; defensive
  120 and turtle 150 untouched), narrowing the opening gap that makes the two slow
  doctrines lose.
- **A vestigial rolled `aggro` deleted from `makeAIBrain`** — written every match,
  read nowhere — and the stale "(also scales economy push)" note removed from the
  profile doc comment. The income assist reads DIFFICULTY and never read `aggro`.

Two things worth carrying forward:

- **Measure the mechanism, not the outcome — again.** `buyTilt`'s effect on mean unit
  cost is inside the noise of a 16-match batch, because the class mix dominates that
  number (a harasser wanting 38% air out-costs a turtle wanting 50% infantry no
  matter how either shops). What is NOT noisy is how often the tilt actually refuses
  a cheap unit, which `probe_v89.sh` reports per profile: 0% / 5.1% / 10.7% / 15.7% /
  17.6%, monotonic in exactly the profile order. Reach for that before re-tuning it.
- **The first cut of `buyTilt` was inert and the tests said so before the sim did.**
  It was gated on the bank reaching half the top price, borrowed from the faction
  floor's own idiom — but the bank at a production decision runs near 100 plastic, so
  the gate switched the tilt off precisely where it was meant to bite. The real
  anti-stall guard is not a bank threshold at all: it is that a bot **under its
  faction quota never holds out**, because the floor already outranks both reserves
  and stacking a savings tilt on it is the stall `T42.D` exists to catch.

## v89 — the AI air pass (not part of a roadmap)

**The bots now build roughly twice the air and AA they did**, measured on two seed
sets with the same tool on both sides: air 3.6% → 8.6% of production and AA 1.2% →
2.8% on the 16-match batch, with infantry down from 76.0% to 68.3%. Nothing about
any unit's cost, damage or hull changed — this is entirely a change to how the bot
SHOPS.

The finding behind it is the part worth carrying forward: **the bots were not
ignoring their air targets, they were unable to act on them.** They filled their
supply cap with one-supply infantry (`supFree` was 0 at the median helipad decision,
against a supply cap already at its 110 ceiling) and spent their plastic the instant
it arrived (a median bank of 96 against a Huey's 200). Energy, which the cost table
makes look like the obvious culprit at 80 a Huey against a Grunt's 0, was never the
problem — median 2,287. The full write-up is the v89 section of `harness/README.md`.

Three things changed, all in `aiTick` / `AI_PROFILES`:

- **`gRsv`, an expensive-class reserve.** While a class is short and its producer is
  ready to buy, every producer that cannot supply that class holds back the cheapest
  such unit's price AND its supply cost. It is the `saveExp` reserve pointed at a
  class instead of at an outpost, derived per tick, storing and hashing nothing.
- **It ranks classes by shortfall IN PROPORTION to the target**, not by the raw gap.
  The raw gap systematically hands the reserve to whichever class was asked for in
  the largest quantity — measured, vehicles won it twice as often as air on bots
  holding a third of the air they wanted.
- **`mixWant` retuned toward air across all five profiles, and the AA pairs raised.**
  With delivery working these numbers are now the real lever on what a bot flies.
  The profiles keep their ORDER on every axis, and `T31.F` pins that.

Three notes for whoever goes next:

- **`sim.sh` alone could not have found this.** Its class shares are an OUTCOME, and
  an outcome is consistent with a dozen causes. `harness/probe_v89.sh` buckets every
  production decision by the first clause that refused it, which is what separated
  "never chose air" from "chose air and could not pay for it". Reach for it before
  re-pricing anything on the bot's behalf.
- **The trails did not move and no repin was due — but the reason given here was
  WRONG, and v90 corrects it.** This section used to say testing mode boots every
  slot HUMAN so `aiTick` never fires under the trails. It does not: `triage.js`'s
  `cfgTan` / `cfgGreen` never set `test:true`, so every COMBOS trail is a real match
  against three live CPU opponents. What is true is that they run 900 ticks —
  **thirty seconds**. v89's pass needed a helipad or a mid-game bank to bite, and at
  thirty seconds a bot has neither, so it changed nothing inside the window. v90
  moved `firstPush`, which lands squarely inside it, and the trails moved at once.
  Read a clean trail after an AI change as "the opening is unchanged", never as
  "the AI is unchanged".
- **Two doctrines were near-dead** (`defensive`, `turtle`) when this was written.
  Measured again at v90 over 64 matches, defensive recovered to 14.6% and turtle did
  not move (14.5%). See the v90 balance baseline below.

## Where the balance actually stands (32 matches, RE-MEASURED at v103; SUPERSEDED at v113)

**Read the v113 chapter above first.** It re-measured on v112 (the ordering
below held: Tan 47%, Green 31%, Gray 12%, Blue 9%), then showed the table
below mixes army with doctrine — the seeded deal handed Blue the 0-for-29
doctrine 12 times in 32 — and rebuilt the instrument (`probe_v113.sh`, the
doctrine held still). With the doctrine held still on v112: Green 44%, Tan 25%,
Gray 19%, Blue 12%. What v113 ships (the owner's levers on that draft): Green
pays 5% less instead of 8%, Blue's Runner is support at two per ten fighters,
no army's trucks pay its speed penalty (Blue's keep their 15%), and Blue's
hull stays at −10%. The
measured result on the shipped bytes is the last table of the v113 section in
`harness/README.md`. Reproduce with `cd harness && ./probe_v113.sh`. The v103
table stays for its reasoning and the shape of what moved.

**Read this before acting on any faction claim elsewhere in this file or in the
harness README.** The v90 section that used to head this chapter said its own
percentages were stale and demanded a re-measure before anyone quoted one. That
re-measure has now been done, on v103 as merged: **two independent batches of 16
all-CPU matches, every army in every match, so an even game is 25% wins each.**

| army | batch 1 | batch 2 | combined | K/L per batch | units built |
|---|---|---|---|---|---|
| green | 6/16 | 9/16 | **47%** | 1.01 / 1.40 | 7,047 |
| tan | 6/16 | 5/16 | **34%** | 1.36 / 1.12 | 6,316 |
| gray | 2/16 | 1/16 | **9%** | 0.84 / 0.85 | 5,754 |
| blue | 2/16 | 1/16 | **9%** | 0.69 / 0.51 | 7,005 |

Reproduce with `cd harness && ./sim.sh 16` and `SEED0=4200 ./sim.sh 16` — **on
v106 or earlier**: since v107 `sim.sh` deals six maps, so the same seeds land on
different boards. Pass the four-map deal by hand if you need the table again.

**The four findings, restated against the new numbers.**

- **Green has overshot and the v90 hypothesis is unrefuted.** 47% against an even
  25%, top of both batches. v90 guessed the cause: every reserve added at v89/v90
  is a PLASTIC threshold and Green pays 8% less for everything, so it clears all
  of them sooner on every producer all match. **Still not measured** — check it
  with `probe_v89.sh` before re-pricing anything, and if it holds the fix is to
  scale the thresholds by `FAC[p.fac].mods.cost` so a reserve means the same
  thing to every army, NOT to touch Green's discount, which is its identity.
- **Blue is still last, and the shape says where to look.** 9%, and a K/L of
  0.69 and 0.51 — worst in both batches — while building 7,005 units, more than
  anyone except Green. It pays for an army and does not field one. That shape
  (lots of units, poor conversion) points at the −10% hull rather than at any
  single unit. Flagged first at v88.1, restated at v90, and **still untouched
  thirteen releases later.**
- **Gray has joined Blue, and that is NEW.** 9%, K/L 0.84 and 0.85. The v90
  baseline did not flag Gray at all. Its +20% toughness, paid for in speed and
  damage, is not converting.
- **The two defensive doctrines are dead, not merely weak.** `turtle` 3 wins of
  26 and `defensive` 3 of 27, against `harasser` 9/24 and `aggressive` 9/23
  (~38%). v90 recorded `defensive` recovering to 14.6% when `firstPush` moved; it
  has slipped back. `turtle` has now failed to respond to several passes, which
  is the finding — answered at v113, where both doctrines turned out to be
  starving rather than mis-timed.

**Two caveats, and the first is the project's own house rule.** Sixteen matches
is a hint, not a verdict — but both batches agree on the ORDERING and the gap
between the top pair and the bottom pair is far outside the wobble this file
warns about, so the two-tier split is safe to act on even though any single
percentage is not. Second: these are BOT-against-bot matches and a person plays
differently; it is the only systematic instrument the project has, and it is the
same one every previous baseline used.

**Production mix, stable across both batches:** infantry 56–57%, vehicles 33–34%,
air 7.2–7.5%, AA 2.1–2.3%. v89 moved air from 3.6% to 8.6% and it has held near
that; nothing about the class mix looks broken.

**Match length:** median 769–994 seconds, and **6 of 32 ran out the clock.**

The v90 reasoning is kept below rather than deleted, because the mechanisms it
records are still the best guesses at WHY, and because the older numbers show
which way things have moved.

### The v90 baseline, kept for its reasoning (64 matches, superseded above)

This was 64 matches on v90 as merged, four seed sets, 64 distinct seeds. The full
table, the reproduction recipe and the reasoning are in the v90 balance section of
`harness/README.md`. Its percentages predate v99's command model and v101's night,
and the v103 table above replaces them; what stays useful is the mechanism each
finding proposes.

Four things a new session should know before touching balance:

- **Green has overshot and it is probably our own doing.** It was average at v88.1
  (+0.4 over its expected wins) and this file said "Green is fine, do not fix it".
  At v90 it is **+10.7**, the strongest army by a wide margin. The hypothesis: every
  reserve added at v89 and v90 is a PLASTIC threshold, and Green pays 8% less for
  everything, so it clears all of them sooner on every producer all match. Not yet
  measured — check it with `probe_v89.sh` before re-pricing anything, and if it
  holds, the fix is to scale the thresholds by `FAC[p.fac].mods.cost` so a reserve
  means the same thing to every army, NOT to touch Green's discount.
- **Blue is still last and nothing has been aimed at it.** K/L 0.63 against 0.65 at
  v88.1, building the most units of any army and getting the least from them. It was
  the first lead in the v88.1 brief, two passes have gone by, and it is untouched.
- **`turtle` is the one doctrine that has responded to nothing** (14.5%, from 9.1%).
  `defensive` recovered to 14.6% from 4.8% when v90 moved `firstPush`, so turtle's
  problem is not its opening — that is the lever that just worked for the other one.
- **`harasser` is now the BEST doctrine** (37.8%, from 21%), because it is the one
  that asks for the most air and could not execute that plan before v89. The
  doctrine spread did not flatten, it reordered — do not assume the old ranking.

**Neither v89 nor v90 has a `tail_vNN.js` of its own**, the first two since v83
without one. Their checks live in the tails that own the subsystems: `tail_v59.js`
(T39.B, T39.I), `tail_v60.js` (T31.F) and `tail_v63.js` (T42.D, T42.F).

## Roadmap 3 — real art and real sound (COMPLETE, v91–v97)

The game moved from hand-drawn canvases and synthesised audio to textured,
per-pixel-lit sprites and recorded sound, one additive phase per release, while
playing exactly the same. Full evidence and per-phase records are in
`harness/README.md`; what follows is the map of what now exists and the
standing invariants.

**What did NOT change, and must not:** the deterministic core, `srand()`, the
lockstep hash trails, `hashState` / `loadState`, and the rule that a rendering
path never draws from the seeded stream. `update()` runs the game and the
renderer draws it — that seam is deliberate and load-bearing. Every phase
landed with the trails untouched; a render change that moves a trail has a bug.

- **v91 — the split.** `source/` + `order.txt` + root `build.sh`, cut at line
  boundaries and proved byte-identical to the single file. `assetsLoad()` runs
  at page open and only the Start button awaits it, so `newGame()` stays
  synchronous for the hundreds of fixtures that call it. T66.
- **v92 — recorded audio.** `ASSET_MANIFEST.snd` filled with 33 takes,
  decode-on-demand, synthesis the permanent fallback. The takes are
  offline-RENDERED from the tuned synthesis recipes (`tools/render_snd_v92.py`),
  each swappable one file at a time. `file://` refuses relative `fetch()`, which
  is why every asset ships as a `data:` URL inside the page. Ten positional
  one-shot voices are recorded; ambience, engines and UI tones stay synthesised
  on purpose. **`SNDV` is the only mixing desk** — the takes are
  peak-normalised. T67.
- **v92.1 — the audio feedback pass.** Eight owner findings, each a change and
  a check (T68): small arms RICOCHET off armor (`sfxRico`, fed from `applyDmg`,
  Math.random only); nest destruction is SILENT by decision (`sfxNestBreak` is
  deliberately empty — do not "fix" it); a wall dying under fire detonates;
  selection answers are brief; the sniper is pinned the loudest gun.
- **v93/v94 — the WebGL stage.** A dependency-free stage (`25b-webgl.js`)
  presents the 2d-drawn world through real shaders — bloom, tilt-shift, grade,
  vignette — with `compositePost()` the permanent fallback and one `POSTV`
  table feeding both looks. The planned wholesale renderer swap (PixiJS) was
  dropped on a measurement: the cell blit is a minority of the world pass. v94
  isolated the depth-sorted sprite band onto its own canvas, merged through
  `bandPresent()` — the seam lighting later slotted into. Software GL is
  refused (`failIfMajorPerformanceCaveat`; `#forcegl` overrides, `#nogl`
  disables GL entirely). T69, T70.
- **v95 — real textures, whole roster.** Every baked sprite draws from a WebP
  texture in the manifest; the seam is `imgAsset()` in `bakeSprites()`, a hit
  becomes a cell via `cellFromImg()` (identical shape to `bakeCell`, so draw
  sites, shadows and portraits cannot tell), a miss falls back to the painter.
  The textures are offline-rendered FROM the game's own painters
  (`tools/dump_base_v95.js`, roster DERIVED from `U`/`B`/`FAC`) plus a
  material pass (`tools/material_v95.py`) — the relight-everything first cut
  looked WORSE than the painter; the shipped recipe keeps the painter's shading
  and adds only high-frequency material. T71.
- **v96 — normal maps and lighting.** Every texture gained a normal map
  (`tools/normal_v96.py`, SAME rng recipe as the material pass so color grain
  and relief grain agree), the band pass mirrors them onto a second canvas in
  register (`NCTX`; rotating vehicles pick a heading-quantized variant with the
  VECTORS rotated), and the band shader lights per pixel: constant lamp,
  plastic specular, up to ten point lights from explosions, burning ground and
  muzzle flashes — every source vision-gated, because light through fog would
  be a wallhack. **The lighting is a normalized MODULATION: a flat pixel comes
  out exactly as it went in**, so every fallback rung still shows the unlit
  pixels. `LIGHTV` is the one tuning table. T72.
- **v96.1 — the graphics feedback pass.** Three owner findings (T73): the
  walls joined the texture pass (`BARR_BOX`, cells in `SPR.barr`, the hedgehog
  painter the fallback — deliberately no baked cell behind a wall); flame casts
  real light (`LIGHTV.flame` at the stream's midpoint — the muzzle source
  correctly skips weapon class 'f', which had silently meant "no light");
  infantry normal maps regenerated gentler (`KIND_NRM`) — the wash-out was
  data, not shader.
- **v97 — the detail & resolution pass.** "Blurry" and "simplistic" had
  separate causes (T74). Blur: the canvases were CSS-pixel sized, so every
  high-DPI display got a browser-upscaled frame — backing stores are device
  pixels now (`RDPR`, capped at 2, `#dpr1` escape) and RDPR multiplies exactly
  one thing, the renderer's transform; everything else (G.zoom, G.cam, MOUSE,
  audAt, camera clamps) stays in CSS pixels via `vpW()/vpH()`, DERIVED from the
  canvas, so the sim, input math and headless suite (shim pins
  devicePixelRatio=1) are untouched. The bake supersample went `SS` 3 → 4, the
  offline pipeline to RS=8. Simplicity: a deterministic molded-detail kit in
  the painters (`wallPanels`/`roofPanels`/`wallBolts`/`drumAt`/`crateAt`/
  `hullSeam`…, `prism` `opt.det` on all sixteen prism hulls) plus bespoke
  greebles per building, vehicle, trooper, wall, nest and bug — the painters
  are the texture source, so the whole set was re-rendered and the detail shows
  textured AND in the fallback.

The standing traps for the next renderer or art session live in `CLAUDE.md`, under
"Before you touch a subsystem".

## Roadmap 2 and what it left behind (COMPLETE, v85–v88.1)

Every army fields a full exclusive set — two exclusive buildings, an exclusive
unit from the Barracks, the Garage and the Helipad, and its own Radio Tower
call-in. Blue at v85 (Signal Runner, Forward Pad, Rapid Redeploy), Green at v86
(Command Truck, Observation Balloon, Command Post, Supply Drop), Tan at v87
(Firebomb Heli, Foundry, Napalm now Tan-exclusive), Gray at v88 (Choktaw Heli,
Heavy Barricade, Smokescreen). v87.1 (interface repairs) landed between; v88.1
closed the roster question. `tail_v88.js` T62.J states the completion claim
derived off `FAC` rather than transcribed — an army that grew or lost an
exclusive structure fires there.

**The seventh supply slot.** At 25 trainable units the cheap tier holds seven, so
somebody always pays 1 supply. It is the Flamethrower (Tan-exclusive, the better
occupant — three armies in four cannot field the per-supply leader). The Medic
and Sarge are one rank cheaper than at v87; that is roster arithmetic and nobody
has asked for it to change.

**The Machine Gunner is third on infantry damage-per-plastic** (re-priced 112 →
125 at v88.1 so he pays 2 supply again), behind the Flamethrower and the plain
Grunt, on purpose. What he keeps is Entrench and the toughest hull among the
infantry every army can build — `T50.C`/`T63.A` assert both.

The facts a roster change must respect live in `CLAUDE.md`, under "Before you touch
a subsystem".
