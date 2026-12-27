# The 3D toy set

Every 3D model in the game is made by the scripts in this folder. There are no
hand-sculpted files: a tank is a list of rounded boxes, tubes and wheels written
out in Python, which Blender turns into one smooth moulded piece.

| File | What is in it |
|---|---|
| `kit.py` | The shared moulding tools: rounded boxes, tubes, wheels, soldiers' joints, and the soft edges that make a shape read as cast plastic. |
| `units.py` | All 26 units. Soldiers are posed figures on a moulded base; vehicles come apart into hull and turret so the turret can turn. Also the parachute (`chute`), whose cloth is painted darker than it should look because the sun is bright. |
| `buildings.py` | All 19 buildings and walls, with the parts that move (radar dish, tower gun, turbine blades, windsock) as separate pieces. |
| `yard.py` | The Backyard: gnome, pot, hose, soccer ball, picnic things, insects, nests, supplies, crates and flags. |
| `rooms.py` | The other six maps: kitchen, sandbox, living room, desk, bathroom and attic. Long things (pencil, shovel, rug roll) start at the origin and run along +X at their true length, and the game stretches them to fit. |
| `build_models.py` | Builds one group, works out how much light reaches every corner, and saves it. |
| `build.sh` | Runs the lot, squeezes the files, and packs them into the game's source. |

**To change a model:** edit its function, run `./build.sh units` (or `buildings`,
`yard`, `kitchen`, `sandbox`, `living`, `desk`, `bath` or `attic`), then `./build.sh` at the root of the repository.

## The style, set by the owner

- **The original drawing is the design.** Keep its pose, props, colours and outline
  and make it solid. Do not redesign.
- **Crisp, not bubbly.** `BEV` in `kit.py` scales every rounded edge at once. Keep
  parts slim and the plastic dry.
- **About 1.3 times the drawing on screen.** `V3_MAN` and the `s` column of `V3_U`.
- **Contrast tells units apart at a glance.** Use the ready-made materials: `K()`
  black, `GL()` glass, `WH()` white, `RD()` red, `OR()` orange tips, `GD()` gold,
  `GY()` and `DK()` metal, `WD()` and `WK()` wood, `BG()` sandbag.

## The rules the game relies on

- One unit of length is one tile of the board. Height is up, and a model faces
  along +X. Its origin is the ground under its middle.
- The camera only ever sees a building's +X and -Y sides (Blender's axes), so
  that is where the doors belong. `mir()` in `buildings.py` flips the ones that
  were modelled the other way round.
- **Names are the contract.** The game finds a model by its object name (the
  tables `V3_U`, `V3_B`, `V3_PROP` in `source/js/25d-view3d.js`), and decides a
  colour by its material name: `team`, `teamd` and `teaml` are the army's plastic,
  its dark companion and its accent; `win` lights up at night; `lamp` blinks;
  `glow` always glows; `flag` waves. `T100` in the test suite reads the finished
  files and fails if a unit or building has no model.
- Vertex colour carries two numbers, not a colour. Red is how much open sky the
  spot can see, which is what darkens the creases. Green is how far along a flag
  the cloth is, so the pole stays still and the tip flies.
