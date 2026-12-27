# do_flowers: the furrow in the cosmos

`src/69ze_game_flowers.js`, clip `game/play/media/do_flowers.mp4`: 156 pictures (5.2 s), 30 a second. Picture 0 = film picture 1440.

| picture | what happens |
|---|---|
| 0 | the film's picture |
| 9-33 | she lets go with the left hand, leans over and sinks a little; the eye comes nearer |
| 33-62 | the hand draws a furrow through the blossoms (sound: rustle, swells to 58) |
| 36 on | petals rise behind the hand, more and more of them |
| 58 | she has picked one pink cosmos (sound: small soft pluck) |
| 62-82 | she lifts it up out of the flowers and holds it before her |
| 86-106 | the cat looks up at a petal, swats at it at 94 (misses) and at 102 (hits) |
| 86 on | the portal opens in the middle of the petals and draws them in, then her |
| 118-150 | the last petals go into the portal; she is gone at about 149 |
| 155 | the full swirl, the common last picture |

## How it is made
- In that turn she lies on her left side, so the left arm hangs into the flowers in full view. Her clock runs slower while the hand is down (`rate`, lowest .615). The act must not run past film picture 1543: after that the film changes to its next leg and she would lose the flower.
- The furrow's cosmos stand along the way of the hand from the beginning. Every petal is a pure function of the picture, drawn with her layer, so she and the petals cover each other rightly.
- The flower is drawn inside `drawHair`, so that the portal bends it together with her.
- The meadow scene does not call `JLIGHT.ground`, on which the portal hangs (only the journey's own scenes do). This file calls it at the same point, in its wrapper of `composite`. Any other clip in the meadow or on the hills needs the same.

`node tools/game/draw.mjs <folder> do_flowers:0-156 --size 1920x1080 --mp4 game/play/media/do_flowers.mp4`
