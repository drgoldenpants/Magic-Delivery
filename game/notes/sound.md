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
