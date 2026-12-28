# do_flowers: the furrow in the cosmos

`src/69ze_game_flowers.js`, clip `game/play/media/do_flowers.mp4`: 144 pictures (4.8 s), 30 a second. Picture 0 = film picture 1440, last picture (143) = film picture 1541, so stage1.json: `"do_flowers":{"n":144,"join":1542}`. No portal in it.

| picture | what happens |
|---|---|
| 0 | the film's picture |
| 9-33 | she lets go with the left hand, leans over and sinks a little; the eye comes nearer |
| 33-62 | the hand draws a furrow through the blossoms (sound: rustle, swells to 58) |
| 36 on | petals rise behind the hand, more and more of them |
| 58 | she has picked one pink cosmos (sound: small soft pluck) |
| 62-82 | she lifts it up out of the flowers and holds it before her |
| 86-106 | the cat looks up at a petal, swats at it at 94 (misses) and at 102 (hits) |
| 95-115 | the whirl of petals round her way is at its widest |
| 110 | she opens her hand, the wind takes the blossom; it goes up over the eye by about 122 (sound: a breath of wind) |
| 114-138 | nothing carries the petals any more, she flies on out of the whirl; her hand goes back to the stick, the eye to its place |
| 143 | the film's own picture, at the film's own speed |

## How it is made
- In that turn she lies on her left side, so the left arm hangs into the flowers in full view. The film's clock runs slower while the hand is down (`rate`, lowest .615), never back, and is at full speed again at the end. The clip must not run past film picture 1542: after that the film changes to its next leg.
- The furrow's cosmos stand along the way of the hand from the beginning. Every petal is a pure function of the picture, drawn with her layer, so she and the petals cover each other rightly.
- She stands right before the sun from about 75 on. The glare over her and the bloom are softened there (wrappers of `composite` and `PHOTO.draw`), so that the cat stays black and the dress blue.

`node tools/game/draw.mjs <folder> do_flowers:0-144 --size 1920x1080 --mp4 game/play/media/do_flowers.mp4` (written with CRF=24: 5.9 MB). Sheet of the act: `flowers_sheet.jpg`.
