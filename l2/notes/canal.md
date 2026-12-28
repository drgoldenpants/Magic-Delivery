# S2, the canal of bridges (pictures 600-1270)
Files `l2/src/32a`-`32g`, key picture `l2/key/S2.jpg` (= picture 1088). State: first complete version, single pictures looked at; nobody has watched it in motion yet.

| file | what |
|---|---|
| 32a_canal.js | the line (`CANAL.at/m/pt(s,x,y)`: s metres along `L2.CANAL`, x to the right, y over the water), quay walls, water, lamps, fenders, bollards, ladders, crates; helpers `C.sweep C.bar C.girder C.pipe C.turned C.gear C.mesh` |
| 32b_canal_houses.js | warehouses from fields of 3.36 x 3.6 m, end walls, roofs, tanks, hoists; behind them 6 kinds of plain houses and stacks with smoke |
| 32c_canal_bridges.js | two arch bridges, the lock with four gates and two houses with gauges, the swing bridge |
| 32d_canal_railway.js | the hanging railway along `L2.RAIL`: rail, frames over the water, masts on land, three cars |
| 32e_canal_boat.js | paddle boat, barges, cranes |
| 32f_canal_skin.js | skins, only inside the canal's own area: quay stone, water with waves and the wake of the boat, wet timber, oiled canvas, red and teal paint |
| 32g_canal_yard.js | rails in the paving, wagons, timber, reels, pipes, coal, vats, sheds, steam out of gratings, the ground between the houses |

## Moments
| picture | what |
|---|---|
| 600-700 | out of the street over the right quay, down to the water |
| 778 | under the first bridge |
| 905 | through the lock; the houses blow steam every 32 pictures |
| 945 | past the paddle boat (7.3 m right of the middle, 2 m/s, one blade every 16 pictures) |
| 870-1080 | the train is over the water ahead |
| 1069 | under the tall bridge |
| **960-1152** | **the swing bridge turns, away from her: 48 teeth on the ring, two driving wheels of 12, one tooth every 16 pictures; thud at 1152** |
| 1130 | past its pivot; the arm is 80 degrees open and 12 m to the right |
| 1200-1270 | over the left quay to the gate of the foundry |

`CANAL.SWING.at(n)` is its angle, `CANAL.BOAT.at(n)` the boat's s, `L2.RAIL.head(n)` the nose of the train.

## Checks
- All 674 pictures 600-1273 drawn at 640x360 with everybody's parts, measured, contact sheets read (before the last small additions at 600-660): no picture changes more than 1.14 times as much as its neighbours; largest share with more than 3 flashes a second .030 (allowed .25). The 8 strongest local steps looked at in pairs: windows and lamps that come out from behind iron, nothing pops.
- Distance to eye and her, every 6 pictures, points sampled: nothing nearer than 3.4 m (a wagon at 630, a bollard at 684).
- Lamps come up softly with distance (`CANAL.lamp`), none switches on.
- Time: 11 s a picture at 1920x1080 with three other browsers at work (limit 12).

- Shimmer: six runs of 12 consecutive pictures at 1920x1080 (from 640, 720, 830, 1000, 1110, 1196), each picture compared with both neighbours after taking out the motion: brick, stone, rails and windows are still; what is left are the glints in the water and windows seen through the lattice of the swing bridge, both looked at picture by picture and natural.
- What it costs at 1920x1080 in picture 1001, one browser alone: 12.3 s for everything; without the houses 11.0, without the bridges 11.9, without quay and yard 11.9, without the mirror 11.3. Most of it is the core.
- Nobody has watched it as a film yet.

## Still to do
Nothing known of S2 itself. A look at it in motion by a person.
