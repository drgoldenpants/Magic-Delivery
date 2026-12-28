# The start page: `start_loop` and `start_go`

Source: `src/69zc_game_start.js` (branches `start_loop`, `start_go`). Still: `game/notes/start.jpg`.

| clip | pictures | begins | ends |
|---|---|---|---|
| `start_loop.mp4` | 240 (8 s, repeats) | picture 0 | picture 240 would be picture 0 again |
| `start_go.mp4` | 150 (5 s) | on loop picture 0 | picture 150 would be film picture V 0: V 0 follows it |

`start_go` begins exactly on loop picture 0. Started anywhere else in the loop there is a jump: let the loop run to its end first (8 s at most) or cross-fade briefly.

## Free places (share of the picture)
Sheet with the phone window drawn in: `game/notes/start_sheet.jpg` (yellow 0.26, white 0.32 of the width; red: where the lower third begins).
- Phone upright: the middle of the window is 0.5 in `start_loop`; in `start_go` `tracks/pan.json` lets it glide from 0.5 to 0.5585, where the flight's window begins. Measured against that way she and the cat stay inside at 0.26 width; only on the very last picture her side touches the left edge. In `start_loop` she, broom and cat lie between x 0.44 and 0.56; in `start_go` between 0.39 and 0.61.
- Title: above y 22 %, sky and tree tops. The end of the broomstick reaches y 23 %, her bow y 31 %.
- Start and shop: below y 67 % only lane, grass and flowers. Her shoes end at y 64 %, the cat's paws at y 66 %.

## For the sound (pictures at 30/s)
| clip | picture | what |
|---|---|---|
| `start_loop` 240 | 0-50 | she waves (cloth, softly) |
| | 58-70, 186-200 | the arm sinks; the arm rises again (sleeve) |
| | all the time | wind, grass, washing, hens beside the house, chimney; the cat's tail makes no sound |
| `start_go` 150 | 0-22 | last wave; 23-34 the arm sinks |
| | 4-24 | the cat gets up and slips off to the left |
| | 25-125 | its paws, getting quieter up the lane: fore 25 34 41 50 61 71 82 92 101 106 113 122, hind 30 38 45 56 66 77 87 97 104 109 117 |
| | 32-58 | she turns away (dress, two steps on the lane) |
| | 62-86 | the broom rises beside her (a soft hum begins) |
| | 86-96 | she rises onto the stick; feet leave the ground about 88 |
| | 94-104 | she slides into the seat (cloth on wood) |
| | 106-140 | she swings ahead and sinks into her place; from 140 on she hovers as at V 0 |
| | 128-150 | the cat gallops back towards her, as at V 0 |

## What happens
- Loop: she waves, lets the arm sink, looks down to the cat, the cat looks up to her, she lifts the hand again. Wind in hair, bow, dress, grass and flowers, washing, smoke, clouds.
- Go: she finishes the wave, the cat gets up, runs round her on the left and gallops ahead up the lane; she turns away, the broom rises beside her into the air, she sits on it sideways, swings ahead; the eye goes over into the film's.

## How it closes
- She and the cat: every movement is periodic in 240 pictures.
- Wind, grass, washing, hens, smoke: two takes of the same world, N pictures apart, mixed over the first 100 pictures in the *movement* (corners, leans), not in the picture, so nothing is ever seen twice. Clouds: mixed as pictures, at a third of their pace.
- Go: the goodbye and the landing of the film told backwards (`WAVE`, `NIGHTFALL`), over the last 50 pictures mixed with the film's own seat (`TAKEACT`); the cat has a run of its own up to where `CATL.run` begins.
- The eye stands about a metre farther back than at V 0; the meadow behind the film's eye is sown for these pictures only.
- After a start picture has been drawn V 0 is the same as before (difference 0). V 60 is too if the page drew the film first; if the start picture was the very first of a page, the cat's light differs a little at V 60 (the film sets it up only once).
- The film itself depends on the order as well: a page that begins with a late picture (tried: V 2500) plants some trees beside the lane differently at V 60. Draw the lane from a fresh page.

## Make them again
    node tools/build.mjs /scratch/page.html
    PAGE=/scratch/page.html node tools/game/draw.mjs /scratch/out start_loop:0-240 --size 1920x1080      (31 min with 3 browsers)
    PAGE=/scratch/page.html node tools/game/draw.mjs /scratch/out start_go:0-150 --size 1920x1080        (20 min)
    tools/game/start_encode.sh /scratch/out/start_loop 240 game/play/media/start_loop.mp4 && tools/game/start_encode.sh /scratch/out/start_go 150 game/play/media/start_go.mp4
    python3 tools/game/start_measure.py
Not with `--mp4` of draw.mjs: that gave 18 MB for the loop.

## Measured (28 December)
Mean difference of neighbouring pictures, 0-255:
| place | drawn pictures | finished videos (neighbours) |
|---|---|---|
| loop 239 -> 0 | 2.3, like its neighbours | 5.3 (1.4-2.2): only the compression begins afresh; fine detail 4 % sharper |
| loop 239 -> go 0 | 2.3 | 5.3 (1.4-2.2), the same step |
| go 0 against loop 0 | 0 | 0 |
| go 149 -> V 0 | like its neighbours | 7.7 (3.3-9.6) |

Drawn again at full size in browsers that had first drawn film pictures 0, 30 and 60 (16 pictures of `start_go`, one or more from every block; 10 of `start_loop`):
- She, skirt, straw, lane: the same in all 26. `start_go` 144, 146, 148, 149: the whole picture the same (difference 0).
- Only the cat's light differs before that (ears and eyes a little darker with the film first, `start_go` 5-137 and the loop), and in the loop the edges of the clouds, barely to be seen.
- Inside the clips nothing of it shows: the step from block to block (every 12 pictures) is no larger than between other neighbours (at most 1.01 times in `start_loop`, 1.01 in `start_go`; elsewhere up to 1.04).

Played in the real game (`start_play.mjs`: 1440x900, 390x844, 844x390; `shell_play.mjs` ten and miss): no stall, no error, all joins without a gap. From the tap on Start to the first picture of `start_go` up to 2.8 s, to the flight up to 8 s. Nobody has watched the motion or heard anything.

## Critique
- Phone upright, put right by the main chat since: the title lies over the end of the broomstick and touches the bow, while the sky above y 20 % is empty. Start stands at 62 % of the width.
- Phone upright: from about V 60 to V 130 she is out of the window, it follows the washing. Only just mounted, the heroine is gone.
- From the tap to the flight up to 8 s; the first 2.8 s of them she only waves faster. On a second flight that may feel long.
- She is small on a wide screen (a third of the height); her face is hard to read there.
- The upper end of the broomstick has a pink sheen against the sky; pieces of grass look like a row of blades in the middle of the lane.
