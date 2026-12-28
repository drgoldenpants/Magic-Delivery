# The start page: `start_loop` and `start_go`

Source: `src/69zc_game_start.js` (branches `start_loop`, `start_go`). Still: `game/notes/start.jpg`.

| clip | pictures | begins | ends |
|---|---|---|---|
| `start_loop.mp4` | 240 (8 s, repeats) | picture 0 | picture 240 would be picture 0 again |
| `start_go.mp4` | 150 (5 s) | on loop picture 0 | picture 150 would be film picture V 0: V 0 follows it |

`start_go` begins exactly on loop picture 0. Started anywhere else in the loop there is a jump: let the loop run to its end first (8 s at most) or cross-fade briefly.

## Free places (share of the picture)
Sheet with the phone window drawn in: `game/notes/start_sheet.jpg` (yellow 0.26, white 0.32 of the width; red: where the lower third begins).
- Phone upright: the middle of the window is **0.5 for every picture of both clips** (V 0 needs no other). In `start_loop` she, broom and cat lie between x 0.44 and 0.56; in `start_go` between 0.39 and 0.61.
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
- After a start picture has been drawn the film's own pictures are the same as before (V 0 with and without: difference 0).

## Make them again
    node tools/build.mjs /scratch/page.html
    PAGE=/scratch/page.html node tools/game/draw.mjs /scratch/out start_loop:0-240 --size 1920x1080 --mp4 game/play/media/start_loop.mp4
    PAGE=/scratch/page.html node tools/game/draw.mjs /scratch/out start_go:0-150 --size 1920x1080 --mp4 game/play/media/start_go.mp4
    python3 tools/game/start_measure.py
