# do_washing: a postcard on the line, and a ghost on the broom

`src/69zi_game_washing.js`, clip `game/play/media/do_washing.mp4` (1280x720, 30/s, no sound). **B 165, n 182, join 253**. Sheet: `washing.jpg`.

| picture | second | what happens |
|---|---|---|
| 0-40 | 0-1.3 | she turns off the path, over the fence, to the washing line |
| 20-32 | 0.7-1.1 | the left hand takes a postcard out of the pocket before her |
| 40-55 | 1.3-1.8 | she stands in the air behind the line and holds the card to it |
| 55-61 | 1.83-2.03 | a wooden peg holds the card; the hand opens and goes back to the stick |
| 58-64 | 1.93-2.13 | the wind of her broom takes the white sheet off its pegs, the left peg first |
| 64-78 | 2.1-2.6 | the sheet sails over her head and comes down |
| 78-111 | 2.6-3.7 | it lies on the cat: a ghost with two ears, which shakes its head twice (83-93, 96-106) |
| 94-110 | 3.1-3.7 | she hops over the line |
| 111-117 | 3.7-3.9 | the sheet slides off and the cat is out again |
| 117-130 | 3.9-4.3 | the sheet stays hanging over the line |
| 134-181 | 4.5-6.0 | the start of the film, she is a few metres ahead of it and goes softly into its line; from 179 on every picture is the film's (250-252) |

## For the sound (picture, second in the clip)

- **20-32** (0.7-1.1): paper out of the pocket
- **55** (1.83): the peg: a small wooden click; **61** (2.03): the hand lets go
- **58** (1.93) and **61** (2.03): the two pegs of the sheet spring off, then a flap of cloth
- **64-78**: cloth in the wind, softer and softer; **80** (2.67): it settles, almost nothing
- **83-93**, **96-106**: the cat under the sheet shakes its head: rustling, perhaps a small questioning sound
- **94-106**: the hop, a breath of air
- **111-117** (3.7-3.9): the sheet slides off
- **134** (4.47): the start, as in the film at its picture 205

## How it works

- The clock of the film goes on from 165, slowly (down to 0.18) while she has her errand, and with full pace from 134 on, where the film starts off (205). It never runs back.
- The sheet is a net of 19 x 27 threads that do not stretch, reckoned once for the whole act. It falls on what is there: cat, broom, bag, back. The wind leads it to above the cat, there it is let go. Two small tents hold the cloth up at the tips of the ears.
- The film's own cloths on the line are taken out of the farm while the act runs and hung again in the same place, with the wind of her broom added.
- Her place and the eye at a picture of the film are always reckoned with the step of the eye that belongs to that picture (EYEBACK, SWING), so it makes no difference which picture a browser draws first.
- The skirt (`src/69zia_game_washing_skirt.js`): from so near the fold over the broomstick looked like a dark slit beside the cat. In this act the cloth is drawn smoothly over it (full from 24 to 114, nothing at 4 and at 134).

## Checks on drafts

- Picture 0 = film 165 and picture 181 = film 252: no pixel different (640x360).
- `flash.py` 0.119 (limit 0.25), `jump.py` at most 1.32 times (77, the sheet comes down before her), on all 182 pictures at 640x360, before the change of the skirt.
- Full-size count of legs and hip, every 7th picture: hip never outside the skirt; bare skin only below the knee, as in the film.
- She passes the near fence 0.83 m above it; feet at least 0.07 m above the line in the hop.
