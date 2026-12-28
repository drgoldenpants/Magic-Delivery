# S7, the glass garden (pictures 3980-4650)

Files `l2/src/37a..i`, put together in `37z_garden_scene.js`. Everything stands on `L2.GARDEN`; if the garden moves, all of it follows.

- Axes of the house (`PALM.B`): x = to the right of her way (u), y = height, z = -l. `PALM.at(l,u,y)` gives the world, `PALM.loc(p)` gives [l, u, y].
- `37a` plan, room, mirror, exposure; `37b` iron and glass; `37c` shapes of the plants; `37d` how leaves, petals, lawn, falling water and coloured glass look (kinds 0-10); `37e` what grows where; `37f` butterflies (`FLIT.hero` follows `L2.THINGS.butterfly.p`, seen 4212-4462); `37g` dew on the panes, fountains, baskets, watering machines; `37h` hill of nine terraces; `37i` cascades, water wheels, aqueducts, the way out.
- Water wheels: 32 buckets, one passes the trough every 16 pictures (`WORKS.turn`).
- `37h` replaces the round hill of `L2.ground` by the terraces and tells `LAND.hole` where nothing of the town may stand: terraces, two aqueducts, two channels of the way out. `L2.GARDEN.hill=1` switches off the green hill in `31c_city_land.js`.
- Saving time: ferns and tree ferns have a second shape with fewer leaflets from 52 m on; from inside the house the lower terraces are not drawn (`HILL.hid`), the edge of the upper one hides them.
- Free room, every 25th point of every plant measured every 5th picture from 4130 to 4470: nearest leaf 3.9 m from the eye, 4.1 m from her.
- From 55-80 m on the thin bars of the palm house are not drawn as bars; the panes carry the lattice (`PALMT.LAT`, shader `s7lat`), the ribs from about 230 m.
- The two channels of the way out end in water towers (`WORKS.cistern`, axis at l 328, u -7 and 25): basin, green cupola, falls. Nearest to her 10 m (4646).
