# Sound: notes

All computed (`tools/sound/`, the film's own voices), nothing recorded, no music. **Nobody has heard any of it: checked by measuring only.**

## Sounds of the page (`tools/game/sound_ui.py`, 3 seconds for all)

| file | seconds | when | what |
|---|---|---|---|
| `ui_start` | 1.50 | Start / Fly on / Play again pressed | a touch of glass, the broom goes off |
| `ui_card` | 1.05 | the clue card opens (by itself or from the strip) | the wax breaks, stiff paper unfolds |
| `ui_right` | 1.90 | right tap (the first one only) | two touches of the glass of the film's letters |
| `ui_wrong` | 0.50 | wrong tap | a soft puff, a few sparks |
| `ui_hint` | 1.60 | the glimmer appears (once, not every picture) | barely there |
| `ui_stamp` | 0.95 | a stamp comes into the found list | rubber on paper, a small ring |
| `ui_done` | 3.90 | "Stage complete" comes up | five touches, light, paper, the cat |
| `ui_fast` | 0.75 | "Faster" is switched on (off: nothing) | a short breath of wind |

Play them straight into `master` at gain 1, not through the filter for hurrying; their level is made for lying over the flight. They sound from the first sample on.

## Exact lengths

48 kHz, LAME head. `tools/game/sound_decode.mjs` shows what `decodeAudioData` in Chromium gives: exactly pictures x 1600 samples, no delay at the front (also for the pieces of the film: `home` and `start_loop` were found again in the film at exactly their picture). Safari and Firefox not tried.

## Clips

`tools/game/sound_portal.py [name ...]`: `miss_*`, `home`, `flight_1` (5 seconds for all). Moments as named numbers at the head.
- The sound of a clip begins with the film's own at B (cut out of `flight_540p.mp4`), then the place goes on. The portal is the singularity of the film on the portal's clock.
- Portal, last picture of every `do_`/`miss_` and beginning of `home` are one unbroken piece (`MASTER`), whatever length a portal has: its last 6 pictures are the same samples everywhere.
- `flight_1.mp3` is new: the film begins out of silence (0.12 s), that would be a hole behind `home`. Now the morning is already there and goes over into the film within 0.9 s; everything after that is the film as before. **`cut_piece.sh` / `cut_flight.sh` overwrite these mp3: afterwards run `python3 tools/game/sound_portal.py` once more.**
- `home` follows claude/portal 7f55536 (190 pictures; the cat leaps off at 143, lands at 155 and gallops into the film's own paws). On main it is still the stand-in with 137: take sound and picture together.

- The mp3 carry 1152 samples of the real neighbours in front and behind, which the LAME head tells the player to leave out: so the coder's edges are outside the clip. `flight_2` to `6` were written anew for that, sound unchanged. The join film > miss_plane had a step of 2.4 times the usual before, now 0.3.

`tools/game/sound_acts.py [name ...]`: `do_train` 184 (portal from 116), `do_flowers` 156 (86), `do_liner` 202 (130), `do_plane` 200 (125). The moments are taken from the sources of 27 Dec (train d356d3b, flowers 1453eeb, liner 31d18a6, plane 17b49b8) and stand as TRAIN, FLOWERS, LINER, PLANE at the head. New numbers: change them there, run the script, a few seconds.
`tools/game/sound_start.py`: `start_loop` 240 (a closed circle, moments from claude/start 0cf6a1d), `start_go` 150 pictures (moments worked out from the source 7a7ff5b, there is no table of them). The stand-in on main has 155: take sound and picture of the start together.

When a clip has another number of pictures than its sound, the sound must be made again: the end would be wrong.

Joins: `sound_decode.mjs` then `sound_joins.py`: step of the wave, high band and loudness 0.1 s before and behind, on what Chromium decodes.
