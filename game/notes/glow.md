# do_glow: the shining flower in the blue wood

Source: `src/69zh_game_glow.js`. Clip: `game/play/media/do_glow.mp4`, 150 pictures (5.0 s), 1280x720, no sound.

- **B = 1095** (picture 0 = film picture 1095). **N = 150, join = 1138** (the last picture is film picture 1137, just after the edge of the wood).
- stage1.json: `"do_glow":{"n":150,"join":1138}`.

What happens, by picture:

| n | |
|---|---|
| 0-21 | the clock slows from full speed to about 1/30; she moves over to the violet flower on the right |
| 28-52 | she leans down to it with her right hand; the fingertips rest on it from about 37 to 50 |
| 48-66 | the flower opens wide and shines |
| 50-92 | the light runs away from the flower: the near floor by 62, the foot of the hill by 71, the depth of the wood by about 90. The flowers there light up, floor and trunks turn violet, small flowers open out of the moss, seeds of light rise |
| 52-134 | one seed floats to the cat's nose (84-94), rises past it and away over her head; the cat looks after it (70-130) |
| 92-132 | the light sinks back, the small flowers close and are gone |
| 107-147 | the clock runs up to full speed; out of the wood into the field |

Portrait (window 0.26 of the width), middle of the window as a share of the width, read off the pictures: 0.50 at n 0-14, 0.64 at n 36-70 (head 0.60, hand 0.67, flower 0.71), 0.60 at n 80, 0.55 at n 92, 0.51 from n 100 on.

Sound, if wanted: a soft whoosh down at 0-20, a small clear bell at 46, a rising shimmer 50-90, one tiny note at 90 (the seed), wind back up from 110.

## How it is made
- All in room 2 of the wood; film picture 1095+x is its picture 2995+x. The flower is one of the wood's own (number 32 of the near ones). She, the hand and the eye go by its measured place.
- `arr(d)`: after how many pictures the light is d metres away; `wave(d,n)`: how bright a flower there is. The same formula stands in the programs of flowers, halos, floor, roots and leaves (`GL`, laid into the wood's own programs by `alter`), so all follow one wave.
- `cl(n)`: hair and cloth have a clock of their own that never stands still (at least about 1/14 of full speed), with the film's picture at both ends.
- The small flowers (`young`) are in the list of the wood's flowers only while these are drawn. They have size 0 before the light reaches them and after 132.

`CRF=23 node tools/game/draw.mjs <folder> do_glow:0-150 --size 1920x1080 --mp4 game/play/media/do_glow.mp4`

Her skirt: while the clock almost stands still, the film's gust would hold up the back hem for seconds. From n 3 to 128 a quiet moment of the same wind blows instead (`G.calmV`, film pictures 1109-1112). Quiet moments farther off belong to another pose: there her leg comes through the cloth.

## The final clip (150 pictures, 1280x720, CRF 23, 2.8 MB), checked
- Picture 0 = film 1095 and picture 149 = film 1137, no pixel different (drawn at 1920x1080 with the cure for the tables). So the film goes on with 1138.
- jump.py: at most 1.19 times the neighbours, no jump, joins included.
- flicker.py: 7.5 % in the clip; with 60 film pictures before and after 21.4 % (at film picture 1160). Limit 25 %.
- Hem and shoes looked at close up in 20 pictures from 4 to 108: hem closed, nothing through the cloth.
