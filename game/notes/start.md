# The start page: `start_loop` and `start_go`

Source: `src/69zc_game_start.js` (branches `start_loop`, `start_go`). Still: `game/notes/start.jpg`.

| clip | pictures | begins | ends |
|---|---|---|---|
| `start_loop.mp4` | 240 (8 s, repeats) | picture 0 | picture 240 would be picture 0 again |
| `start_go.mp4` | 150 (5 s) | on loop picture 0 | picture 150 would be film picture V 0: V 0 follows it |

`start_go` begins exactly on loop picture 0. Started anywhere else in the loop there is a jump: let the loop run to its end first (8 s at most) or cross-fade briefly.

## Free places (share of the picture, 16:9)
- Title: above y 16 %, whole width (sky, tree tops, the top of the smoke at x 40-44 %). The end of the broomstick reaches y 17 % at x 56 %, her bow y 27 %.
- Start button: below y 86 % (lane and grass; the cat's paws end at y 84 %).
- She, broom and cat stand between x 41 % and x 60 %. A phone held upright that shows the middle third of the width (33-67 %) has them whole.

## What happens
- Loop: she waves, lets the arm sink, looks down to the cat, the cat looks up to her, she lifts the hand again. Wind in hair, bow, dress, grass and flowers, washing, smoke, clouds.
- Go: she finishes the wave, the cat gets up, runs round her on the left and gallops ahead up the lane; she turns away, the broom rises beside her into the air, she sits on it sideways, swings ahead; the eye goes over into the film's.

## How it closes
- She and the cat: every movement is periodic in 240 pictures.
- Wind, grass, washing, hens, smoke: two takes of the same world, N pictures apart, mixed over the first 100 pictures in the *movement* (corners, leans), not in the picture, so nothing is ever seen twice. Clouds: mixed as pictures, at a third of their pace.
- Go: the goodbye and the landing of the film told backwards (`WAVE`, `NIGHTFALL`), over the last 50 pictures mixed with the film's own seat (`TAKEACT`); the cat has a run of its own up to where `CATL.run` begins.
- After a start picture has been drawn the film's own pictures are the same as before (V 0 with and without: difference 0).

## Make them again
    node tools/build.mjs /scratch/page.html
    PAGE=/scratch/page.html node tools/game/draw.mjs /scratch/out start_loop:0-240 --size 1920x1080 --mp4 game/play/media/start_loop.mp4
    PAGE=/scratch/page.html node tools/game/draw.mjs /scratch/out start_go:0-150 --size 1920x1080 --mp4 game/play/media/start_go.mp4
    python3 tools/game/start_measure.py
