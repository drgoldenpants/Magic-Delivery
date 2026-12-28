# S5, the sky harbour (2700-3450)

Files: `l2/src/35a` shapes (HB collects triangles, HSHIP airships), `35b` piers, masts, cranes, `35c` linen shader, `35d` ground plan (all places and times in one object HBPLAN), `35e` what moves (ropes, pennants, gulls, lamps, steam). Everything is a pure function of n.

- Mist top y 120, decks y 215, 290, 370, wind from the north, ships nose north at the mast.
- Way and eye: see the comments in the message to the way helper; numbers that count will be in `10_way.js`.
- Ropes: each has a fixed length; the ship rides on the wind, so a rope sags (`sqrt(3/8 d (l-d))`) or is drawn tight. Let go, its end swings under the ship.
- Casting off: west ship 3232, east ship 3360. Gangways drawn in before, propellers start before.
- Linen: the ray of the low sun is followed back through the hull; rings and long bars of the far side throw soft shadows on the near skin, whose own bars stand dark before it.
- Gas: striped ship 180 x 40 m, about 136 000 m3, carries about 140 t with hydrogen-like gas: car, engines and frame fit in that.
- `l2/key/S5.jpg` = picture 2930, drawn with a stand-in for sky, mist, materials and light; girl and cat are the ones of level 1 in a borrowed pose.
