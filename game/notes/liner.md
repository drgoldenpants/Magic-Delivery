# do_liner: a parcel for the white ship

`src/69zf_game_liner.js`, clip `game/play/media/do_liner.mp4` (202 pictures, 30/s, silent). B = 2123, still `liner.jpg` = picture 118.

At B she is already beside the funnel. So she brakes in a climb along lifeboats and cabins, the way bends to the right round over the open deck, and slides, roof and the blue-white funnel lie before her, rock stack and cliffs behind them.

| picture | what | sound |
|---|---|---|
| 0-55 | climb and right turn, she gets slower | wind falls off |
| 46 | takes the parcel by its string, 63 swings it back | |
| 70 | toss | small whoosh |
| 100 | parcel lands on the roof before the funnel, 109 small hop, 114 lies still | soft thump, a second very soft one |
| 104-136 | white steam out of the funnel, drifts off until about 175 | the ship's horn |
| 105-130 | streamers and confetti leave the rails, they flutter until about 170 | pops, paper |
| 116-143 | she waves once | |
| 130-201 | portal (GAMEPORTAL, from 130, P 72), 201: full swirl | portal |

How it is made
- Everything that can be turned is in `GAMELINER`: `EYE` (way of the eye, in places on the ship), `LOOK`, `HER` (her place and turn before the eye), `T` (moments), `SPOT` (where the parcel lies), `SIT`, `GRIP` (pose). Eye and she grow out of the film's own with `g5(0,26,x)`.
- `v` of the branch: the clock of the one flight (storm, evening light, clouds) softly almost stops; `journeyAt` gives the scene the pictures back, so ship, sea and she run on at the full pace. Without it the storm of the film stands over her at picture 80.
- The table of the clear sky has two ends that meet in the south, where the film never looks. They are led into each other in this branch only (`LIVESKY.uni`).
- The parcel is drawn in her layer; it grows to double its size on the way, else it would be a speck on a phone when it lands.
- The eye turns at most 1.97 degrees a picture (59 a second), 129 degrees in all, spread over pictures 10 to 100.
- Her light: the sun stands behind the eye here, so the sun on her goes down to .32 (`S.LIT`, on `it.lit`). Mean colour of the skirt: film picture 2123 (63, 91, 148), in the act (56-66, 85-94, 137-150).
- The tower of the slides has no cross arm in this branch (`FLEET.kit`: only the shape is another one, light and shadow stay those of the film's ship).
- Steam: 64 lit puffs behind one another; streamers: 116 ribbons and 2600 pieces of paper, each a pure function of the picture (thrown, stopped by the air, taken by the wind).
