# Sound: notes

All computed (`tools/sound/`, the film's own voices), nothing recorded, no music. **Nobody has heard any of it: checked by measuring only.**

## Sounds of the page (`tools/game/sound_ui.py`, 3 seconds for all)

| file | seconds | when | what |
|---|---|---|---|
| `ui_start` | 1.50 | Start / Fly on / Play again pressed | a touch of glass, the broom goes off |
| `ui_clue` | 1.45 | a clue begins to rise (its sinking: nothing) | a swell in thick liquid, bubbles, at 1.07 s the words touch the glass |
| `ui_right` | 1.90 | right tap (the first one only) | two touches of the glass of the film's letters |
| `ui_wrong` | 0.50 | wrong tap | a soft puff, a few sparks |
| `ui_done` | 4.40 | "Stage complete" comes up | ten touches, one for each delivery, light, paper, the cat |
| `ui_nothing` | 0.32 | a try used on nothing | dull and small, no light in it |
| `ui_empty` | 1.35 | no tries left | a glass held shut, a breath let out, the paper sinks |
| `ui_chow`, `ui_chow_2`, `ui_chow_3` | 0.46 | Jiji Chow is counted on the result page: one for each biscuit, in turn, 90 ms or more apart | a small dry biscuit falls into a tin bowl and hops twice |
| `ui_buy` | 1.35 | bought in the shop | biscuits counted out on paper, it is folded over, a light goes on |
| `ui_slow_in` | 1.15 | slow time begins | breath and voice bend down |
| `ui_slow_out` | 0.95 | slow time ends: start it as the speed begins to rise | and up again, quicker |

Play them straight into `master` at gain 1, not through the filter for hurrying; their level is made for lying over the flight. They sound from the first sample on.

## Exact lengths

48 kHz, LAME head. `tools/game/sound_decode.mjs` shows what `decodeAudioData` in Chromium gives: exactly pictures x 1600 samples, no delay at the front (also for the pieces of the film: `home` and `start_loop` were found again in the film at exactly their picture). Safari and Firefox not tried.

## Clips

`tools/game/sound_portal.py [name ...]`: `home`, `flight_1` to `6`, `pass_driver` (5 seconds for all). Moments as named numbers at the head.
- The sound of a clip begins with the film's own at B (cut out of `flight_540p.mp4`), then the place goes on. The portal is the singularity of the film on the portal's clock.
- `home` begins in the middle of the swirl: where picture 80 of the portal ends (`MASTER`).
- `flight_1.mp3` is new: the film begins out of silence (0.12 s), that would be a hole behind `home`. Now the morning is already there and goes over into the film within 0.9 s; everything after that is the film as before. **`cut_piece.sh` / `cut_flight.sh` overwrite these mp3: afterwards run `python3 tools/game/sound_portal.py` once more.**
- `home` follows claude/portal 5644c70 (190 pictures; the cat leaps off at 143, lands at 155 and gallops into the film's own paws). On main it is still the stand-in with 137: take sound and picture together.

- The mp3 carry 1152 samples of the real neighbours in front and behind, which the LAME head tells the player to leave out: so the coder's edges are outside the clip. `flight_2` to `6` were written anew for that, sound unchanged. The join film > `miss_plane` (version 1) had a step of 2.4 times the usual before, now 0.3.

- **Version 2: no portal after a delivery** (PLAN2.md). `miss_*` and `back_*` are gone.
- `pass_driver` (same script): 254 pictures, V 4480 to 4733, `join` 4734 (claude/portal 136d2fa), the race without the letter. The letter's own sounds (straps, lid, paper, glove, thumb: V 4503 to 4683) are computed alone with the film's own lines and taken away from the film's sound. Found in it at exactly its place (delay 0 samples), and nothing of it is left over (correlation 0.46 to 0.84 before, at most 0.02 after). Added: one soft breath of air as she lifts away again (pictures 8-58). The engines are as loud as in the film.
- `do_*`: the tool can already end in the film: put `N` (pictures) and `JOIN` (film picture V at which the flight goes on) into the head of the act; the last 4 pictures are then the film's own samples up to `JOIN`-1, over which pictures it goes over: `RET`. `do_flowers` is made so: 144 pictures, `join` 1542 (claude/flowers 408079e). `do_liner` too: 270 pictures, `join` 2262 (claude/liner 2140ed3): on the way back wind that grows with her way, the engines stay behind, the bow wave below. `do_plane`: 189 pictures, `join` 3398 (claude/plane 20a8e17): the airliner opens up and draws ahead (126-168) while the film's cloud comes in. `do_train`: 204 pictures, `join` 788 (claude/train 2dbd19b): through the steam ring at 131 (a short rush of wet air), the train falls behind her (126-162), wind of the dive.

- **After the helpers' tables of moments:** `do_glow`: 150 pictures, B 1095, `join` 1138 (claude/flowers 7e3d7fa, checked against game/notes/glow.md): the touch at 45, then a small tone for each of 46 flowers, later and fainter the farther it stands, a seed at the cat's nose at 88, it all sinks back 92-132. `do_moon`: 140 pictures, B 4046, `join` 4122 (claude/plane c25d45d, moments of game/notes/moon.md): the town falls behind, at 58 one long quiet glass as the moon lies on her palm, fading from 90, from there over to the left and down into the dive. `do_balloons`: 150 pictures, B 3734, `join` 3797 (claude/portal f366362, moments of game/notes/do_balloons.md): the bunch squeaks as she brakes, the strings knock on the wood of the mast 64-73, a small plop at 76, then lights that climb, the cat at 90, the bunch passes close by on the right at 100, wind from 115. New numbers: GLOW, MOON, BALLOONS, WASHING, WAVE_ at the head.
- **After first drafts** (do_washing agrees with game/notes/washing.md, claude/train 322b477; do_wave checked against its final clip, claude/liner 496f4b8 and game/notes/wave.md: 150 pictures, all moments within two pictures): `do_washing`: 182 pictures, B 165, `join` 253 (claude/train 9429eac): the card out of the pocket 20, its peg bites 55, the white sheet jumps off its two pegs 58 and 61, flies, lies down on the cat 78, a dull question from under it 93, over the line 94-118, the cat comes out 111 and shakes itself 116-127; from 134 on it is exactly the start of the film (V 205). `do_wave`: 150 pictures, B 2420, `join` 2509 (claude/liner bec1253, the moments the main chat named): the roar of the hollow becomes dull as the time slows, her fingers hiss through the wall of water 33-78, a drop on the cat's nose 54, the cat shakes itself 57-74, the lip falls in behind her 79 and its spray overtakes her 84-121. Its join is flagged by sound_joins.py (step 1.36): no click, the film's own roar has larger steps near it (.22 against .18) and the high band is that of the film.

`tools/game/sound_acts.py [name ...]`: `do_train` 204 (no portal), `do_flowers` 144 (no portal), `do_liner` 270 (no portal), `do_plane` 189 (no portal). The moments are taken from the sources of 27 Dec (train 2dbd19b, flowers 408079e, liner 2140ed3 (16f304b: same moments), plane 20a8e17) and stand as TRAIN, FLOWERS, LINER, PLANE at the head. New numbers: change them there, run the script, a few seconds.
`tools/game/sound_start.py`: `start_loop` 240 (a closed circle) and `start_go` 150 pictures, moments from the table in game/notes/start.md (claude/start 390729f, in fe69068 unchanged). The stand-in on main has 155: take sound and picture of the start together.

When a clip has another number of pictures than its sound, the sound must be made again: the end would be wrong.

Joins: `sound_decode.mjs` then `sound_joins.py`: step of the wave, high band and loudness 0.1 s before and behind, on what Chromium decodes.

## Slow time: the film's sound at 0.4x

Rendered in Chromium (`playbackRate` 1 > 0.4 > 1, `setTargetAtTime` 0.1 s) at eight places of the flight, 4 s each: nothing broken. No clipping (peaks as before or lower), no holes, 1 to 4 LU quieter. But it is dull: all pitches sink by 1.3 octaves, half of the energy then lies under 50 to 270 Hz (before 130 to 720). Before the airliner 71 % is under 80 Hz: boomy on headphones, hardly there on a phone. The remedy costs no file, only three nodes in the player while time is slow: highpass 70 Hz, high shelf 900 Hz +9 dB, gain 0.62 (in `sound.js` of the shell, `slowChain`). What lies above 300 Hz (what a phone can give) is 2 to 6 dB weaker at 0.4x than at 1x; with the filters it is about 3 dB under 1x (at most 7, before the driver).

I had first named a gain of 0.75, from eight places only: too much. Over the whole flight, rendered in Chromium with these filters, 0.75 goes up to 1.15 (flight_1), 1.04 (flight_3) and 1.14 (flight_6) and clips. With 0.62 the highest peak at 0.4x is 0.95. While the speed goes down or up, a gain that falls in step with it (`1 - 0.38 k`, k = 0 at 1x, 1 at 0.4x) lets flight_4 and flight_6 go to 1.06 and 1.08 for the moment; `1 - 0.38 min(1, 1.5 k)` keeps every speed under 1.
