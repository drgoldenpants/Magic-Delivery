# The shell: how the page works

`game/play/index.html`, `js/*.js` (plain scripts, one global `Shell`), `css/shell.css` (places and a bare look; `look.css` comes after it and wins).

| file | what |
|---|---|
| `graph.js` | which clip follows which, what will be needed next. No DOM |
| `loader.js` | clips as whole blobs, one at a time, the most urgent first (two only on a computer whose line was measured above 20 Mbit/s, or if something is needed at once while a far one loads); lets go of the farthest above 110 MB (touch) / 220 MB, clips on their way counted |
| `player.js` | three stacked videos, the joins, the speed |
| `sound.js` | `sound/<clip>.mp3` in step with the picture, `ui_*.mp3` of the page |
| `tracks.js` | ellipses, hits. A round **without a track file: any tap in its time is right** |
| `game.js` | rounds, taps, clue, hints, progress, buttons, keys |
| `debug.js` | only with `#debug`: `window.MD` |

A new clip needs only its file in `media/` (and `sound/`) and its line in `clips` of `stage1.json` with the right `n`: the join is reckoned from `n`.

## Rules of play as built
- The letter opens at once with Start, on later flights at V 12. It closes by tap, after 9.6 s, or 20 pictures before the thing if it was open 4 s by then. Time, not pictures; Faster is offered only after 4 s of letter or when it is closed. The strip opens it again.
- A tap on the letter only closes it, whatever lies under it.
- When the strip lies on more than 8 % of the thing of the round it folds up to its seal (48 px, `.strip.is-folded`), so the thing can be seen and tapped there; it opens again below 3 %. The seal itself always opens the letter: with the flowers, which fill the picture, a tap for reading must not be a right one.
- Right tap: goes on at 2x if more than 2 s are left, back to 1x 20 pictures before B. The tap may be 6 pictures late and 24 px (touch 32 px) beside; up to 44 px outside the picture counts as its edge.
- Glimmer: last 60 pictures before B, from the second try on all the time.
- Faster (3x): only over what was seen, ends 25 pictures before the thing; also `home` and `start_go` the second time.
- After Start the loop runs to its end at 3x under the letter; as long as `start_go` or `flight_1` is not loaded it goes on at 1x, again and again.
- From the delivery of the last parcel on the saved game is a new one: a reload or Home in the finale begins anew.
- Keys: arrows and Enter/space, F faster, C clue, M sound, Esc.
- Kept in localStorage `magic-delivery-1`: round, tries, found, seen so far, sound.

## The joins, measured (Chromium, `shell_join.mjs`)
Test clips carry clip and picture number as blocks; every picture the browser puts on the screen is read back.
At 1x, 25 joins: always last picture -> picture 0; none unreadable (so nothing black), none backwards. 20 joins had 33 ms for both pictures, in 5 one of the two was a screen refresh (17 ms) too short or long. In whole runs 1 or 2 of 2050 pictures were skipped inside clips.
At 3x: no black, no step back; as at 3x everywhere, pictures are left out, at the join up to three.
The next clip lies decoded under the running one and is started a little before its turn; how much is learned from each join.
At a parting both ways are held ready; which one is decided about 0.07 s before B, and a right tap after that still changes it (tested: tap one picture before B, do_ came in time).

## Two sets of clips, sizes, a line that is gone
- `media_s/<clip>.mp4`, same names and numbers of pictures, for phones (coarse pointer), data saving, and computers whose line gives less than 12 Mbit/s for the first clip. A file that is not there (404) is taken from `media/`. On such a slow computer the start loop itself has already come from `media/`.
- `stage1.json` may tell the sizes in millions of bytes: `clips.<id>.mb` for media/, `mb_s` for media_s/. Used for the budget before a file was asked for, and for the progress if the host does not send the length. Without them the size is guessed from `n`.
- A clip that cannot be loaded is asked for again without end, pauses up to 15 s. Is it one of the next two, `stage1.json` is asked for every 2.5 s (HEAD) and the clip again as soon as there is any answer; also when the browser says it is online.

## Tests
    node tools/game/shell_serve.mjs                        the page at 127.0.0.1:8123 (/#debug), --rate <kB/s> for a slow line
    node tools/game/shell_graph.mjs                        order of the clips
    python3 tools/game/shell_join.py <folder>              makes the test clips
    node tools/game/shell_join.mjs <folder> hhhhh          joins (1.5 min); mhmhhhh fast: with misses and 3x
    node tools/game/shell_check.mjs <folder>               23 checks of the page round the picture; 1/2 and 2/2 behind it for the halves
    node tools/game/shell_play.mjs hmhhhh                  the real stage, long ways skipped
`#debug`: `MD.to(V)`, `MD.jump(clip, picture)`, `MD.setRound(i)`, `MD.tapThing()`, `MD.tap(x, y)`, `MD.ellipses()`, and `MD.clip .pic .V .round .tapped .tries .track .joins .loaded .sound`. `MD.wrongLengths` and a line on the picture tell when a file has another number of pictures than `n`. `#debug-ellipses` shows the tracks from the start. `#debug,media=../x/` takes media/ and sound/ from another folder (not tried).

## Whole plays on a slow line (emulated phone in Chromium, 5 Mbit/s, `test_line.mjs 5 h,m,hf,hf,hf,hf`, 28 December)

- With a full small set (stand-ins, 58 MB): flight 12 s after Start, no waits, nothing loaded twice, at most 58 MB in memory.
- Without a small set (the large files): flight 27 s after Start, no waits, 16 MB loaded again, at most 108 MB in memory (budget 110).
- With the files in the repo (home and start_loop still only large), first way only: flight 14 s after Start, no waits.

## Not tested
- Safari and the iPhone: nothing. Written for it: muted, playsinline, elements used again, the first picture asked for by a tiny seek or play() if it does not come, play() inside the tap if autoplay is refused, film taken up again if the system stops it, sound type "playback" so that the ring switch does not silence it. Look first at: the joins, the start in low power mode, sound after a phone call.
- A load without a byte for 12 s is begun again: not tested.
- Firefox. The frame of claude.ai (local storage, sound, full screen there). Real phones' memory.
- Nobody has heard the sound or watched the motion. Sound against picture was measured in Chromium by the clocks only: under 0.04 s apart in the samples taken.

## For publishing
media/ is 79 MB and one publish takes 64 MiB: send it in two.
