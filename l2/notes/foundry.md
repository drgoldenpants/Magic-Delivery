# S3, the foundry (l2/src/33*.js)
Key picture: `l2/key/S3.jpg` (picture 1562). The hall stands on `L2.HALL`; own metres: x to the right, y up from the floor, z = -s (s = metres from the gate). `F3.HM` hall -> world, `F3.HI` back, `F3.PORT`, `F3.HAM`, `F3.LAD` ... = where things stand (33a).

| file | what |
|---|---|
| 33a plan | places, materials `FM`, colour of the light `F3.hot`, builder `FB` |
| 33b hall | columns, trusses, crane rail, walls, roofs, glazed lantern, the opened roof from s 300 on |
| 33c works | river, casting beds, furnaces, converters, crane, ladle, jet |
| 33d hammers | steam hammers, table of rollers, mill, reheating furnaces, wheels on the wall, things lying about |
| 33i brass | portals with meshing wheels and dials, valve stands, boilers, wheels of the crane, trip hammers (shapes of the kit through `FB.kit`) |
| 33k end | cooling bank, works train, end gable with wheels in mesh; the yard behind the hall, which fills only what the city's lots, railways and the engine leave free (`own`) |
| 33e light | grid of .75 m, filled once from everything that glows, three bounces; `F3.lightAt(p)` = light at a place, from any direction (her light) |
| 33f shade | the one shader of the inside |
| 33g air | smoke lit by the grid, puffs of steam, sparks |
| 33h frame | hook into the core: passes main, air, over; room, grade |
| 33j outside | front with the gate, sides, roofs, chimneys (kit, light of the day) |

Beat (`beat.md`): great hammers right 1248+64k, left 1280+64k; trip hammers 1256+16k; ladle tips 1504, pours 1536-1696; great wheels one tooth every 16 pictures.
The inside was tuned at exposure 1: `F3.K(n)` takes the exposure of the day out again. Things that move (ladle, crane, jet) are not in the grid, their light is in `F3.fires`.
Cost: once per browser about 5 s; a picture at 1920x1080 8.9 s with one browser alone, 2.3 s of it the hall (before 33k). Four browsers: 40 pictures 1560-1599 in 161 s with their start.
