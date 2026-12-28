# Level 2: the clockwork city (the owner's wish, 28 December)

The owner's words: "start working on level 2, think steam punk style. video of whole run first, must match or better the quality of level 1, think this will be a 2 day job."

So: FIRST the video of the whole run. Game things (acts, clues, tap outlines) come after it, but the things to be found are built into the run from the beginning (table below).

## The idea
One city, one flight, one morning. She sets out in the last hour of the night, by gaslight, and must have flown her round by noon. Level 1 went from dawn into the night; level 2 goes from the night into the full day. The great clock of the city is seen from nearly everywhere, small at first, and always shows the right time: 4:40 at picture 0, 12:00 at picture 4960. It is where she is going.

One world with one ground plan, NOT many worlds with links between them as in level 1. What she will fly through later already stands in the distance, and at the end the whole way lies below her in the sun.

Everything is invented: no real town, firm, name, logo, no copy of a known film, book or game. Lettering only invented and rare.

## The run: 5400 pictures, 30 a second, 3 minutes
Metres, x east, y up, z south; she starts northwards (-z). Water level y = 0. The numbers are the frame for everybody; the way helper settles them exactly in `l2/src/10_way.js`, and that file wins.

| | pictures | place | way (about) | time and light | what it is |
|---|---|---|---|---|---|
| S1 | 0-600 | Lamplight roofs | (0,62,0) to (40,14,-260), 14 m/s | 4:40, deep blue hour, gas lamps, thin fog in the streets | A crooked roof terrace of a brick house, a lamp, a letter box. Forest of chimneys, wet slate and copper roofs, water tanks, pipes, weather vanes that turn. She lifts off, glides over the ridge and down into a street of iron balconies, lamps, shop fronts with clockwork in the windows, a steam tram below |
| S2 | 600-1250 | The canal of bridges | to (160,10,-760), 24 m/s | 5:20, first grey-violet in the east, lamps mirrored in the water | Low over a canal between brick warehouses: riveted arch bridges, lock gates, cranes, a paddle boat; a swing bridge that turns open on a great toothed ring; the hanging railway comes over her and runs along above the water |
| S3 | 1250-1950 | The foundry | to (420,40,-1120), 20 m/s | inside: orange fire against blue windows | In through the great open gate of a hall 380 m long: rivers of glowing metal, a pouring ladle on a crane, steam hammers in rhythm, rollers, chains, sparks that fall and bounce, heat in the air. Out on the hot air through the open roof |
| S4 | 1950-2700 | The great engine | to (640,150,-1420), 16 m/s | 6:10, first sun rays in slanting shafts through high windows, dust in them | The works that drive the city: wheels from 1 m to 60 m that mesh and turn rightly, shafts, governors with balls, pistons, a pendulum 40 m long; she weaves between the teeth and rises round the main shaft. The heart of the level: awe |
| S5 | 2700-3450 | The sky harbour | to (500,420,-2150), 30 m/s | 6:40, SUNRISE, gold and rose over a sea of mist, long shadows | Out of the engine tower into the sun: iron piers 200 m up, airships at their masts, ropes, gangways, signal lamps going out, propellers starting; along the side of a great airship, under its belly, between two that cast off |
| S6 | 3450-4150 | The high air | to (-500,520,-2400), 45 m/s | 8:00, clear morning, white clouds, wide blue | A flock of ornithopters beating linen wings; the copper whale: an airship built like a whale, plates, fins that row, an eye of glass, steam from its blow hole, it dives through a cloud beside her; a few small gardens carried by balloons on ropes |
| S7 | 4150-4800 | The glass garden | to (-900,120,-1950), 24 m/s | 10:15, warm sun through glass, green | Down to terraces with water wheels and aqueducts, and in through an open window of a palm house of iron and glass, 160 m long: tree ferns, water lilies, drops, clockwork butterflies of brass and coloured glass; out at the other end over cascades |
| S8 | 4800-5400 | The noon clock | round the tower at (-560,0,-1240), 240 m high, to a view over all | 11:50 to 12:00, full sun | Up along the tower, round the clock face (24 m), past its hands and the turning planets of an orrery on top; it strikes twelve; brass doves burst out of the hatches; she swings out, and canal, foundry, engine, harbour and garden all lie below her, steam rising everywhere. The last 90 pictures are calm: she hovers with the cat before the lit city; room for a title |

No stretch ends with a cut, fade, curtain of steam or white-out. The next place is seen before she gets there. The change of place comes from flying.

## The things to be found later (must be clear to see for at least 3 s, also in an upright window of .26 of the width; she passes near)
lamp (S1, "I eat gas and drink the dark") · hanging railway (S2, "I ride below my own rails") · swing bridge (S2, "I step aside for boats") · ladle (S3, "I pour, but I'm never wet") · the one red-gold wheel (S4, "I have teeth, but never bite") · pendulum (S4, "Always on my way, never gone") · the airship with the striped envelope (S5, "I'm the biggest here and weigh nothing") · copper whale (S6, "I swim where there's no water") · clockwork butterfly (S7, "I was never a caterpillar") · great clock (S8, "My hands have never held a thing")

## Rules of the pictures (all from level 1, none is softened)
- Girl and cat keep exactly their looks, nearly always seen from behind. Dress: hem just below the knee in flight, knees and above always covered, never lifts, opaque; plain childlike figure; the eye is never low under her. She wears no new things (no goggles, no corset): the city is steampunk, she is herself.
- One continuous shot. Nothing pops up, fades or changes on the spot. No jumps of colour: light glides with the hour, never faster than one can feel; going into and out of a hall the eye gets used to it.
- Physically believable: wheels that mesh have fitting tooth numbers and speeds, what hangs is held, what floats has a balloon, what smokes has a fire, weight in every movement.
- No other people, not even small or behind glass. Machines and clockwork animals live here. No machine that looks like a human.
- No flashing: never more than 3 light changes a second over a quarter of the picture. No lingering.
- Every scene as rich as the train scene of level 1: near, middle and far, each with things in it; nothing smooth, nothing empty. `python3 tools/yardstick.py` if it serves; detail at least 8.
- Not a brown soup: every stretch has its own colour pair (S1 blue/amber, S2 violet/teal/amber, S3 orange/steel blue, S4 gold/deep green, S5 rose/gold/slate, S6 white/copper/blue, S7 green/white iron/turquoise, S8 gold/white stone/sky).

## How it is built
- Drawn by the code of level 1 (WebGL2, `src/`): her body, cloth, hair, cat, broom, straw, motion blur, bloom, grade, live clouds are taken over as they are. `src/` belongs to level 1: change nothing there for level 2; wrap from `l2/src/`.
- Level 2 lies in `l2/`: `l2/src/*.js` (joined after all of `src/*.js`), `l2/assets/` (small baked files, best none: build things in the page), `l2/notes/`. `node l2/build.mjs <out.html>` builds the drawing page OUTSIDE the repo (never commit it; its size is free, it is only a tool). `node l2/draw.mjs <folder> 0-5400 --step 60 --size 640x360` draws pictures, like tools/game/draw.mjs.
- One scene in `l2/src/20_world.js`, picture n = 0..5399, everything a pure function of n (pictures are drawn in any order on many machines): no state from picture to picture, no Math.random (use the seeded one).
- Files: `00-19` core, `2x` kit, `3x` S1 ... `37x` S7, `38x` S8 (`31a_roofs.js`, `34c_pendulum.js`). Everybody writes only his own files.

### What the core gives (`L2`)
```
L2.way(n)   -> {eye:[x,y,z], rot: mat4, F}          camera; n need not be whole
L2.her(n)   -> {p:[x,y,z], rot, lean, look, hands}  her place in the world
L2.clock(n) -> hour of the day in hours (4.667 .. 12)
L2.light(n) -> {sun, sunC, sky, hor, gnd, fog, fogC, exp}   one glide over the whole run
L2.add({id, from, to, near, init(k), frame(n, c)})
   init(k): build meshes once (first time the stretch is in sight). from/to: pictures in which it can be seen at all
   frame(n, c): c.solid(mesh, m, pm, u)  opaque thing (m now, pm half a picture before, for motion blur)
                c.inst(mesh, data, u)    many equal things
                c.glow(...)              additive light: lamp halos, sparks
                c.steam({p, r, dir, age, seed, dens, col})   steam and smoke, sorted and lit by the kit
                c.lamp({p, col, r})      a light that shines on things near it (the nearest 12 count)
                c.glass(mesh, m, u)      drawn after everything solid
```
Colour and movement go into the same two targets as in level 1 (`POST.env`: colour; velocity xy, distance z). Materials are chosen by a number per vertex (`KIT.M.brass`, `.copper`, `.verdigris`, `.iron`, `.steel`, `.brick`, `.slate`, `.cobble`, `.wood`, `.glasslit`, `.linen`, `.stone`, `.hot` ...); the kit's one shader gives them grain, rivets, seams, wear, wet, soot, edge light, reflection of the sky.
KIT also makes shapes: `gear(teeth, module, width, spokes, style)`, `pipe(points, r, flanges)`, `girder`, `rivets`, `chain`, `rope`, `window`, `arch`, `lampPost`, `chimney`, `roof`, `rail`, `bridge`.

### Cost
One picture 1920x1080 at most 12 s of a machine with four browsers working (level 1: 8-9 s). Things far off have simple forms, what is behind her is not drawn.

## Who does what
| part | helper |
|---|---|
| core: build, draw tool, world, light over the day, shadow of the sun, depth, `L2`; then S8 | start |
| way: her course and the eye for all 5400 pictures, one smooth line without jerks, and a wire model of the ground plan; later outlines and upright windows | tracks |
| kit: the materials, shapes and lamps; then S1 | look |
| air: sky from night to noon, clouds, mist in the streets, sea of mist, steam and smoke; then S7 | flowers |
| her: pose, cloth, hair, cat for the whole run (quiet wind; hem and knees safe everywhere), what she and the cat do on the way | portal |
| S2 canal | liner (after do_wave) |
| S3 foundry | train |
| S4 great engine | tester |
| S5 sky harbour | plane |
| S6 high air and whale | shell |
| sound and music of the run | sound |

**Branches** (each helper can push only to the one of its session): core `claude/start`, way `claude/tracks`, kit `claude/look`, air `claude/flowers`, her `claude/portal`, S2 `claude/liner`, S3 `claude/train`, S4 `claude/test`, S5 `claude/plane`, S6 `claude/shell`, sound `claude/sound`. Fetch what you need from there; the lead merges into main, merge main often.
**The beat**: `l2/notes/beat.md` wins for everything that strikes, swings or turns in time (one pulse = 16 pictures). The clock shows 12:00 at picture **4960** (first stroke; the last is 5312) and then nearly stands still.
**Before every push**: merge main, build, `node tools/look/syntax.cjs <page>` must say "2 scripts ok" (all files share one space of names with level 1: a name that `src/` already has breaks everything, so give yours a prefix), and draw one picture with `l2/draw.mjs`.
**Pictures for the lead**: one jpg per helper, `l2/key/<S1..S8 or name>.jpg`, 1280x720, at most 300 KB, always the same name. Nothing else but code, small baked files and notes.

## In what order
1. **Skeleton**: core, way with a wire model, first materials, her in the picture. Push it as early as it runs, even ugly: all others wait for it. Until then: read level 1's best scenes, plan your stretch, write the shapes.
2. **One key picture per stretch** (1280x720), as finished as you can: it decides the look. To the lead at once, the owner looks at them.
3. **The rough run**: all 5400 pictures small, every stretch there from end to end. Movement and way are judged here.
4. **Detail**, stretch by stretch, against level 1's best pictures side by side; joints between stretches by the two neighbours together (the later one is in charge).
5. **Checks**: jumps, flicker, colour glide, hem and knees from close up, wheels mesh, cost.
6. **Final** 1920x1080, split over all machines, one film with sound.
