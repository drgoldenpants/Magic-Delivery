# The way (l2/src/10_way.js) and the ground plan (l2/src/11_ground.js)
Third version, meant to stay. Pictures: `../key/way.jpg` (real pictures of the page; the boxes in them are stand-ins of 11_ground.js), `way_plan.jpg` (from above, and height over the pictures), `way_sheet.jpg` (every 60th picture as lines; the two marks at the top are the upright window in the middle).

| | pictures | eye from | to | length | mean m/s |
|---|---|---|---|---|---|
| S1 roofs | 0-600 | (-1, 62, 6) | (31, 13, -247) | 269 m | 13 |
| S2 canal | 600-1270 | (31, 13, -247) | (184, 11, -789) | 568 m | 25 |
| S3 foundry | 1270-1980 | (184, 11, -789) | (417, 42, -1171) | 460 m | 19 |
| S4 engine | 1980-2730 | (417, 42, -1171) | (400, 156, -1494) | 510 m | 20 |
| S5 harbour | 2730-3370 | (400, 156, -1494) | (327, 307, -2124) | 667 m | 31 |
| S6 high air | 3370-3980 | (327, 307, -2124) | (-246, 261, -2304) | 863 m | 42 |
| S7 garden | 3980-4650 | (-246, 261, -2304) | (-368, 167, -1855) | 510 m | 23 |
| S8 clock | 4650-5400 | (-368, 167, -1855) | (-526, 260, -1772) | 314 m | 13 |

Where the blocks stand (all numbers in `l2/tools/way_place.json`; in code `L2.PLACE.m('foundry'|'engine'|'harbour')` is the matrix from the helper's own metres to the world)
- Foundry: gate, middle of the floor (185, 4, -792), runs 35.8 degrees right of north, 384 m long. Middle of the roof open from 300 m on, with trusses and ties; the gable of the end wall stands, she goes over it at 1880.
- Engine: middle of the tower (404.8, 0, -1415.4), axis 3 degrees LEFT of north. She flies exactly the course of `engine_way.csv` from 1990 to 2700 (within .2 m, measured every 20th picture) and goes between two spokes of the great wheel at 2295.5, the eye at 2300.5.
- Harbour: its point P (649, 182, -1480) stands at O (402, 164, -1519), yaw 8. The striped ship is on her right, between her and the sun.
- Whale, garden, hill and clock: as in version 2, all moved by (-123, -134) in x and z. Garden middle about (-300, -2090), clock tower middle (-435, -1806).
- Clock: she comes to the face that looks south, outward (-.34, 0, .94), full in the noon sun. 4950-5060 the middle of the face is at x .21 to .28, y -.06 to -.17 of the half picture; 54-62 m away, 8-12 m/s. After that slowly up and away to the south-west; the tower stays in the right half to the end.

How to use it
- `L2.way(n)`, `L2.her(n)`: see the head of the file. `mkCam(w.rot, w.eye, w.F)`. Half pictures are fine.
- Before you set something solid: `L2.boxFree({c:[x,y,z], h:[half sizes], yaw}).d` must be more than `L2.AIR` (3 m); `L2.free(p)` for a point. Both know the eye and her, over the whole run. Moving things: test them at their pictures with `L2.dist`.
- Hall: `L2.HALL.at(along, side, y)`; tower: `L2.towerAt(degrees, radius, y)`; garden: `L2.GARDEN.at(along, side, y)`; canal and street: `L2.CANAL.at(s)`, `L2.STREET.at(s)`.
- The ten things: `L2.THINGS`, `L2.thing(id, n)`.

Changing it: `l2/tools/way_keys.py` and `way_place.json`, then `node l2/tools/way_blocks.mjs && python3 l2/tools/way.py && node l2/tools/way_check.mjs`; pictures: `node l2/tools/way_view.mjs <folder> [--film]`.

Checked by numbers (`way_check.mjs`)
- The eye leans 5 degrees at most and is always at least .56 m above her. Speed-up at most 8.9 m/s2 outside the engine; in the engine 16 (20 m/s round a circle of 24.5 m asks for that).
- Seen clearly, wide / upright, in seconds: lamp 3.2/2.9, railway 8.9/8.9, swing bridge 4.8/4.3, ladle 3.8/3.5, red wheel 3.2/3.2, pendulum 3.0/2.3, striped ship 5.9/4.0, whale 7.6/5.1, butterfly 9.0/9.0, clock 17.8/14.7. So only the upright window falls short of the wished 3 s: lamp 2.9, pendulum 2.3.
- Less than 3 m of air: only the terrace at the start (1.6 m, she stands on it).
- She is seen from beside straight behind by 34 to 48 degrees from 4860 to 5040 (looking at the clock, most at 5040) and by 36 at 3840 (whale); else by 30 at most (measured every 60th picture).

Looked at: single real pictures, 640x360, about two in each stretch. NOT looked at: motion, the upright window with real things, the inside of the engine with its real wheels.

# The city (l2/src/31c_city_land.js), pictures 1540-5400
- `LAND.f(x,z)` metres to the nearest water (minus: in it), `LAND.hole(x,z,r)` places left free for foundry, engine, garden, clock; `LAND.town(x,z)` the quarter; `LAND.RAILS`, `LAND.MOLES` lines on the ground.
- `LAND.plan()` makes the lists once: houses, great things, smoke, lots, trees, squares. They go to `L2.CITY.parts`. The plain houses are drawn here until somebody draws the parts better and sets `L2.CITY.draws=1`.
- Every house keeps 14 m from the way. Under foundry and engine the ground lies at 3.2, else at 4.
- Looked at on single pictures of 960x540. Not looked at in motion; speed of drawing not measured.
- The seven tall stacks (`plan().tall`) are drawn here, not with the other great things: they rise by 60 m while the sea of mist sinks, 3200-3520, and smoke from 3500 on. Within 950 m of the harbour the other stacks are kept low.

# Walk against what is really drawn
`PAGE=<built page> NP=3 node l2/tools/way_walk.mjs <folder outside the repo> [from-to]`: distances of eye and her to everything drawn, and whether something covers her. How it works and what it cannot see is at the head of the file. About 25 minutes for the whole run.
