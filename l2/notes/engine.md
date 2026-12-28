# S4 The great engine (pictures 1950-2700)

Files: `l2/src/34a_engine_numbers.js` (all that moves, as numbers) · `34b_engine_shapes.js` (collector with broken edges, bolts, girders; wheels) · `34c_engine_light.js` (materials, sun beams, haze, dust) · `34d_engine_house.js` (nave and tower) · `34e_engine_works.js` (steam engines, pendulum, shafts, bearings) · `34f_engine_scene.js` (the scene). Check: `node l2/test_engine.mjs`.

**Frame.** Origin on the axis of the main shaft at water level: world (600, 0, -1365), -z = her way in, 36 degrees east of north. `ENG.W` puts it into the world.

**Plan.** Nave z 214..46, 84 m wide, 76 m high: 2 x 12 upright steam engines, crank below, cylinder above. Tower 92 x 92 m, 172 m high, three rows of windows, sun ahead on the right.
Crankshaft right (96 pictures) -> 24 m wheel -> pinion -> GREAT WHEEL 60 m (960 pictures, a tooth every 16) -> bevels -> main shaft (480; every wheel behind it a tooth every 8) -> four storeys with side wheels; two cross shafts to upright trains on the wall ahead (with the RED-GOLD wheel, 14 m, at (-10, 84, -37)) and on the right wall (pendulum there: 40.7 m to the middle of the bob, 384 pictures, as gravity wants it). The left engines hang on the same great wheel.

**Her way** (proposal, `ENG.way(n)`): 506 m, 20 m/s: nave at 41 m -> between two spokes of the great wheel (picture 2296) -> once round the main shaft, up from 48 to 149 m -> out through the open gate ahead at (-11, 151, -46). As a list: `engine_way.csv`. The spokes of the great wheel set themselves so that a gap is open just then, whatever the course.
Eye always behind and above her, also on the climb.

**Light.** Sun nearly level and ahead, 18 degrees right of the axis of the hall (`ENL.SUN`): the spokes cut it into a turning star. For that the axis should lie so that the sun of pictures 2150-2300 (about 15 degrees right of north) stands 15 to 20 degrees to the right of it, that is: the axis close to north.

**Picture.** `l2/key/S4.jpg` is picture 2226. Her pose is a stand-in from level 1.

**Open.** Left wall and wall behind still without wheels, governors not placed, outside of the house, steam, joints to S3 and S5, simple forms for far things.
