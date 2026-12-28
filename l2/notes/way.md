# The way (l2/src/10_way.js) and the ground plan (l2/src/11_ground.js)
First complete version. Pictures: `way_plan.jpg` (from above, and height over the pictures), `way_sheet.jpg` (every 60th picture as lines; the two marks at the top are the upright window in the middle).

| | pictures | from | to | length | mean speed |
|---|---|---|---|---|---|
| S1 roofs | 0-600 | (-1, 62, 6) | (31, 13, -247) | 269 m | 13 m/s |
| S2 canal | 600-1270 | | (184, 11, -789) | 568 m | 25 |
| S3 foundry | 1270-1980 | | (460, 51, -1174) | 483 m | 20 |
| S4 engine | 1980-2730 | | (524, 176, -1362) | 437 m | 17 |
| S5 harbour | 2730-3370 | | (450, 324, -1990) | 664 m | 31 |
| S6 high air | 3370-3980 | | (-123, 306, -2170) | 873 m | 43 |
| S7 garden | 3980-4650 | | (-246, 158, -1790) | 475 m | 21 |
| S8 clock | 4650-5400 | | (-406, 270, -1771) | 407 m | 16, still from 5290 |

What is different from PLAN.md, and why
- The house of S1 stands on a hill, the street falls 27 m to the quay: so she can glide from y 62 to 13 without a dive, and the tram climbs.
- The engine is a round tower, 60 m inside, middle (492,-1273), main shaft in the middle; she goes once and a little more round it, to the left, from y 54 to 158. In through the south, out through the north.
- S6 is one great bow to the left, at most y 433 (not 520): higher would make the dive to the garden steeper than 31 degrees.
- Garden and clock tower stand nearer: palm house from (-152,-2034) to (-200,-1881), floor y 139; tower at (-312,-1672). Only so there is time to go round the clock slowly.
- She passes the clock at the height of its faces (y 181 to 228), not up from the ground. The tower has four faces, so one is seen from everywhere.
- The last look is from the north-west over the tower: garden, harbour, engine, foundry and clock are all in the picture, the canal far behind at the right. The last 80 pictures are nearly still.

How to use it
- `L2.way(n)`, `L2.her(n)`: see the head of the file. `mkCam(w.rot, w.eye, w.F)`. Half pictures are fine.
- Before you set something solid: `L2.boxFree({c:[x,y,z], h:[half sizes], yaw}).d` must be more than `L2.AIR` (3 m); `L2.free(p)` for a point. Both know the eye and her, over the whole run. Moving things: test them at their pictures with `L2.dist`.
- Hall: `L2.HALL.at(along, side, y)`; tower: `L2.towerAt(degrees, radius, y)`; garden: `L2.GARDEN.at(along, side, y)`; canal and street: `L2.CANAL.at(s)`, `L2.STREET.at(s)`.
- The ten things: `L2.THINGS`, `L2.thing(id, n)`. Build them where that says, or tell me where you want them: she and the eye are led past them.

Changing it: `l2/tools/way_keys.py`, then `python3 l2/tools/way.py && node l2/tools/way_check.mjs`; pictures: `node l2/tools/way_view.mjs <folder> [--film]`.

Checked by numbers (`way_check.mjs`): each of the ten things is clear for 3 s or more, also in the upright window with her head in it. The ladle's crane carries it slowly along the hall (5 m/s), so it is seen long enough. A face of the clock is in the picture from 4600 to 5040; she is seen from behind all the time, at most 28 degrees from the side (4964). Nothing has been judged with her real body yet.
