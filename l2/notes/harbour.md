# S5, the sky harbour (2700-3450)

Files: `l2/src/35a` shapes (HB collects triangles, HSHIP airships), `35b` piers, masts, cranes, `35c` linen shader, `35d` ground plan (all places and times in one object HBPLAN), `35e` what moves (ropes, pennants, gulls, lamps, steam). Everything is a pure function of n.

- Mist top y 120, decks y 215, 290, 370, wind from the north, ships nose north at the mast.
- Way and eye: see the comments in the message to the way helper; numbers that count will be in `10_way.js`.
- Ropes: each has a fixed length; the ship rides on the wind, so a rope sags (`sqrt(3/8 d (l-d))`) or is drawn tight. Let go, its end swings under the ship.
- Casting off: west ship 3232, east ship 3360. Gangways drawn in before, propellers start before.
- Linen: the ray of the low sun is followed back through the hull; rings and long bars of the far side throw soft shadows on the near skin, whose own bars stand dark before it.
- Gas: striped ship 180 x 40 m, about 136 000 m3, carries about 140 t with hydrogen-like gas: car, engines and frame fit in that.
- `l2/key/S5.jpg` = picture 2930, drawn with a stand-in for sky, mist, materials and light; girl and cat are the ones of level 1 in a borrowed pose.

## State in the common page
- `35f_harbour_draw.js` puts the harbour on `L2.add` (always on: measured with and without, it is seen from the first roofs at 40, from 2480 to 4400 with up to a quarter of the picture, and at 5000). `HBPLAN.P/O/yaw` move the whole block; `HBPLAN.w(p)` turns a harbour place into a world place.
- Block at O (402,164,-1519), yaw 8. Fitted to the third version of the way (claude/tracks 72e630b): along pier 1 with the striped ship on her right 2860-3040, beside pier 2 and under the freighter's gondola 3140-3250, between the two that cast off (3232 and 3360) 3300-3400. If the way changes there, piers 2 to 4 have to follow.
- `35g_harbour_machines.js`: engines (flywheel 64 pictures a turn, crank, rod, governor), trains of wheels 18/80/48 teeth, winches 18/32, balls of gas, dials that show the hour of the flight. All are functions of n only.
- Every ship has a boiler with gauges behind the gondola, steam pipes along the keel, and four rudders on hinges (`HBPLAN.helm`).
- Key picture: picture 2990.
- Measured: nearest fixed or moving thing to the eye 6.9 m (a rope, 3278), to her 6.6 m (3274); the wheels, engines and boilers are not in that measurement.

**At night, from the town** (`35h_harbour_night.js`): until picture 1290 (`HBPLAN.DAWN`, the gate of the foundry, where the harbour is hidden) the lattice towers are soft dark shapes that dissolve downwards into the haze; decks, ships and lamps stay. The change at 1290 was measured: 0-1 pixel. Day pictures are the same to the pixel as before.

**Free room on the third way** (2700-3560, every 2nd picture, measured from points on the shapes): nearest are the freighter's mooring rope (her 6.6 m at 3274, eye 6.9 m at 3278) and its car (eye 8.4 m at 3250). Everything else keeps at least 9 m, the machines, boilers and fittings at least 11 m.

**Shimmer** (looked at and measured in full size, every picture 2880-2940 and 3240-3300): the towers of piers 2-4 and of the far berths are built with a closed riveted shaft and few strong bars (`o.d`, in `HPIER.tower`), the far berths without small things (`o.far`). It is one shape for near and far, so nothing is exchanged on the way. New thin things that are seen from hundreds of metres: at 300 m a pixel is about 0.35 m wide, so nothing that repeats should be narrower than twice that.

**Haze along the canal** (`HBPLAN.haze(n)`, 860-1100): piers, decks and moored ships go into the haze, each at its own time (first my cloth is reckoned farther and farther away, then it covers less of a pixel in quarters); lamps and ships under way stay. All is back from 1290 on, behind the foundry's gate (2 pixels of 640x360 differ there).
