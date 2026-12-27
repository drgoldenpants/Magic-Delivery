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
