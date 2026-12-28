# The portal: how to use it

`src/69zb_game_portal.js`. One line in your branch file (your file is read after this one):

    GAME.add('do_train',{B:624,N:200});
    GAMEPORTAL.on('do_train',{from:125,P:75});      // N = from + P: the last picture of the branch must be from+P-1

From branch picture `from` on (there the picture is still exactly yours) a point of light opens ahead of her, grows to the swirl, bends the scene and her into it, and picture `from+P-1` is the full swirl: the same picture in every branch and picture 0 of `home`. Nothing else to do: the scene, camera and her pose go on as your branch draws them, the portal lies over them.

| option | default | meaning |
|---|---|---|
| `from`, `P` | 0, 75 | first picture and length; P 60 to 80 |
| `at` | `[.5,.42]` | where it opens on the picture, shares of width and height, 0,0 = top left. Put it a little above and beside her head, on the way she flies, not behind a near thing. It goes to the middle of the picture by itself while the eye is drawn in |
| `size` | 1.35 | how large the dark middle is |
| `light` | 1 | how strong disc and dust are |
| `dim` | .35 | how much light the scene loses round the middle (helps by day) |
| `pal` | gold | three colours of the disc `[[r,g,b],[r,g,b],[r,g,b]]`: deep, middle, bright |

What you must see to:
- `at` stays fixed on the picture: the eye should fly calmly ahead from `from` on, no big turns or leans of the camera during the portal.
- Both hands on the stick and the cat on the broom before about `from+25`; from about `from+30` she and the cat are bent and drawn in, at about `from+0.9 P` they are gone.
- Do not wrap `drawRider` so that she is drawn a second time, and draw no own things over the finished picture during the portal.

`GAMEPORTAL.st()` is null outside the portal; inside, `.f` runs from 5020 to 5127 (the clock of the film's own singularity).

The hills, the flower hill and the cliff dive are laid beside each other by `38m_lay.js` and do not pass `JLIGHT.ground`; there the swirl goes in through the `over` step of `composite`, and the sun's glare over her (`post`) fades out while the portal opens. Tried on stills: train, plane, liner, flower hill, race. Not tried: wood, cliff dive, city by night.

# The five `miss` branches

84 pictures each, `from` 4, `P` 80, end of `src/69zb_game_portal.js`: the flight goes on as it is, only the portal is added. `at` is set for each scene.

# The way home

`src/69zba_game_home.js`, branch `home`, 190 pictures. Picture n is picture 8946+n of the leg Z (the landing at night); the farm, light, sky and clouds are those of the opening, with its clock running from V -190 to V 0.

| pictures | what happens |
|---|---|
| 0 | the full swirl, the last picture of every portal |
| 1-20 | the morning sky opens in the middle of the swirl (`GAMEPORTAL.out`) |
| 30-79 | she comes out of the second singularity as sparks and is whole again (`SPELLBEND.out`) |
| 80-136 | the dive to the lane, the clothes and pose of the night flight |
| 112-170 | the eye goes over to its place at V 0, measured from her, not from the ground |
| 136-184 | her place goes over to the hovering of V 0 |
| 143-155 | the cat leaps off the straw to the left; it lands running, runs on ahead, turns round in front of her (170-178) and from 178 on follows the way of the film's own gallop (27e) |
| 190 | would be V 0 |

`TAKEOFF.pos` answers with her real place only while the scene asks (its light and grass); the clothes ask the opening's own, or the skirt is torn down by a fall of 60 m.

Moments for the sound (pictures of `home`; the way and speed as functions: `GAMEHOME.her(f)`, f = 7310 + n): first point of sky 2, land to be seen from 12, sky and land whole 30; first sparks of her 36, she is whole 79; the hole closes 80-86; she shoots off at 78, fastest 95-125 (about 90 m a second), braking hard 125-150, hovers from 156. The cat pushes off 143, touches the ground 155, turns round 170-178. A few chips of straw and dew fly past at 135-150; trees and smoke move as at V 0; no birds.

# Measured (640x360, unless said otherwise)

- Join swirl to `home`: the last picture of all five miss clips is identical to `home` 0 (flowers, liner, driver measured by the tracks helper). Join `home` 189 to V 0: mean difference 11.8 of 255; before it 12.5 and 13.2, after it 10.6 and 10.8.
- Flicker (`tools/look/flash.py`, at most 25 % of the picture with more than 3 changes a second), miss_train 44-83 followed by `home` 0-30: 13 %. With the faster turn of the first versions (up to commit 186040d) it was 44 %: clips drawn from those must be drawn again from the moment the throat shows (about the last 20 pictures).
- The same measure for any clip together with what follows it: `python3 tools/game/flicker.py game/play/media/do_train.mp4 game/play/media/home.mp4` (mp4 or folder of pictures; `--from N` begins later in the first one).
- Final `home` (190 pictures drawn at 1920x1080 from commit 5644c70, CRF 24, 5.8 MB, key pictures at most 30 apart): flicker by itself at most 9 % of the picture. Joins at full size: 188>189 14.4, **189>V 0 13.4**, V 0>1 11.6, V 1>2 11.9: no jump. Looked at on stills only, not in motion.
- Sheet `portal.jpg`: miss_train 46-83, then `home` 4, 10, 16, 30.
- Second final of `home` (commit after 8788ac2): pictures 113-173 drawn again. In the first one the view tipped by 2 degrees at once between 112 and 113, because the step back of the opening's eye (SWING, 69g) came in one picture. Now it comes with the rest of the way over. `python3 tools/game/jump.py <folder of pictures>` finds such single jumps, flicker.py does not; over the whole of `home` and V 0-2 the largest change is 1.10 times that of its neighbours. All other numbers above still hold.
