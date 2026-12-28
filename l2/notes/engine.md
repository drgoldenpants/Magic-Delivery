# S4 The great engine (pictures 1950-2700)

Files: `l2/src/34a_engine_numbers.js` (all that moves, as numbers) · `34b_engine_shapes.js` (collector with broken edges, bolts, girders; wheels) · `34c_engine_light.js` (materials, sun beams, haze, dust) · `34d_engine_house.js` (nave and tower) · `34e_engine_works.js` (steam engines, pendulum, shafts, bearings) · `34f_engine_scene.js` (the scene). Check: `node l2/test_engine.mjs`.

**Frame.** Origin on the axis of the main shaft at water level: world (404.8, 0, -1415.4) (third way), -z = her way in, 3 degrees left of north. `ENG.W` puts it into the world.

**Plan.** Nave z 214..46, 84 m wide, 76 m high: 2 x 12 upright steam engines, crank below, cylinder above. Tower 92 x 92 m, 172 m high, three rows of windows, sun ahead on the right.
Crankshaft right (96 pictures) -> 24 m wheel -> pinion -> GREAT WHEEL 60 m (960 pictures, a tooth every 16) -> bevels -> main shaft (480; every wheel behind it a tooth every 8) -> four storeys with side wheels; two cross shafts to upright trains on the wall ahead (with the RED-GOLD wheel, 14 m, at (-10, 84, -37)) and on the right wall (pendulum there: 40.7 m to the middle of the bob, 384 pictures, as gravity wants it). The left engines hang on the same great wheel.

**Her way** (proposal, `ENG.way(n)`): 506 m, 20 m/s: nave at 41 m -> between two spokes of the great wheel (picture 2296) -> once round the main shaft, up from 48 to 149 m -> out through the open gate ahead at (-11, 151, -46). As a list: `engine_way.csv`. The spokes of the great wheel set themselves so that a gap is open just then, whatever the course.
Eye always behind and above her, also on the climb.

**Light.** Two lights (`ENL.at(n, L2.light(n))`): the sun of the day, nearly level, red-gold, from the north through the low windows of the north wall: the spokes of the great wheel cut it into a turning star (2150-2260); and the same sun thrown down steeply by the sun catchers, brass mirrors on the roofs. Direction and colour come from the core, the strength is the hall's own (the eye is used to the dark). Before `ENG.RISE` = 1995 only lamps and dawn in the panes. For the star the axis of the hall has to lie 0 to 5 degrees left of north.

**In the core.** `ENGS.prep` (own sun maps, nearness, dark corners) in `frame`, `ENGS.main` in pass main, `ENGS.air` (beams, haze, dust) in pass air. Everything goes through the one matrix `ENG.W`.

**Cost.** 1920x1080, four browsers: 7 s a picture. Memory: at 1720-2000 foundry, city and engine are loaded together; four browsers then need 12.6 GB at most. The collector `ENS` packs a vertex into 20 bytes and hands it over in blocks: do not go back to lists.

**Picture.** `l2/key/S4.jpg` is picture 2226 of the run itself.

**Riddles.** Red-gold wheel: the only red one, clear 3.2 s (2274-2368). Pendulum: golden bob of 4 m, clear 3.0 s (2384-2472). Both by `node l2/tools/way_check.mjs` with the wheels of this branch. After changing a wheel, look again.

**More** (`34g_engine_more.js`, `ENX`): ten governors on the beat, sun catchers (brass mirrors on forks: two on the turrets of the front, two outside the gate high up), south front with gate, yard at street level (y 4), steam of the valves. The house is drawn from 1720 on.

**Haze.** The air pass counts only inside the house and ends at what stands before it (checked 1720-1925 with and without it: only the gate opening changes).

**Phases.** A spur wheel here stands exactly one tooth from what `KIT.meshAngle` gives, so in the same place.

**Shimmer.** Measured with `l2/tools/shimmer.py` (2100-2160, every picture, 1920x1080). `ENS` writes the own width of narrow things into the material byte (class 1-7): bolts and rivets go away under about a pixel, bevels and teeth lose their shine first, rods and thin bars are kept at .8 pixel (vertex shader, `uPz`). Sun maps move in whole points. Use `S.bolt`, `S.rivet`, `S.rod`, `S.box`, then this comes by itself.

**Floor.** The halls' floor lies at `ENG.FL` = 3.6, because the city's ground lies at 3.2 under the house and hides everything lower. Material 19 (`K.floor`): plates, brass lines, bed of the rails; the rows of lamps are mirrored in it by reckoning (their places stand in the shader: change them together with `34e`).

**Lamps.** Twenty lamps light the house at a time (`ENGS.lamp`); the last of the list fade, so none goes on or off from one picture to the next. `first` < 1 gives a lamp a place further up.

**From afar.** `34h_engine_far.js`: only the outside, for 3700-5400.

**Open.** The sides of the nave are plain outside, but no picture of the run shows them.
