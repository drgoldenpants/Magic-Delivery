# The shell: how the page works

`game/play/index.html`, `js/*.js` (plain scripts, one global `Shell`), `css/shell.css` (places and a bare look; `look.css` comes after it and wins).

| file | what |
|---|---|
| `graph.js` | which clip follows which, what will be needed next. No DOM |
| `loader.js` | clips as whole blobs, two at a time, the most urgent first; lets go of the farthest above 110 MB (touch) / 220 MB |
| `player.js` | three stacked videos, the joins, the speed |
| `sound.js` | `sound/<clip>.mp3` in step with the picture, `ui_*.mp3` of the page |
| `tracks.js` | ellipses, hits. A round **without a track file: any tap in its time is right** |
| `game.js` | rounds, taps, clue, hints, progress, buttons, keys |
| `debug.js` | only with `#debug`: `window.MD` |

A new clip needs only its file in `media/` (and `sound/`) and its line in `clips` of `stage1.json` with the right `n`: the join is reckoned from `n`.

## Rules of play as built
- Clue card at V 12, closes by tap or at V 300 (20 pictures before the thing if that is sooner). The strip opens it again.
- Right tap: goes on at 2x if more than 2 s are left, back to 1x 20 pictures before B. The tap may be 6 pictures late and 24 px (touch 32 px) beside; up to 44 px outside the picture counts as its edge.
- Glimmer: last 60 pictures before B, from the second try on all the time.
- Faster (3x): only over what was seen, ends 25 pictures before the thing; also `home` and `start_go` the second time.
- After Start the loop runs to its end at 2x before the next clip: up to about 2.5 s with the 155 pictures of now.
- Keys: arrows and Enter/space, F faster, C clue, M sound, Esc.
- Kept in localStorage `magic-delivery-1`: round, tries, found, seen so far, sound.

## The joins, measured (Chromium, `shell_join.mjs`)
Test clips carry clip and picture number as blocks; every picture the browser puts on the screen is read back.
At 1x, 25 joins: always last picture -> picture 0; none unreadable (so nothing black), none backwards. 20 joins had 33 ms for both pictures, in 5 one of the two was a screen refresh (17 ms) too short or long. In whole runs 1 or 2 of 2050 pictures were skipped inside clips.
At 3x: no black, no step back; as at 3x everywhere, pictures are left out, at the join up to three.
The next clip lies decoded under the running one and is started a little before its turn; how much is learned from each join.
At a parting both ways are held ready; which one is decided about 0.07 s before B. A right tap in that last moment still counts as delivered, but the clip shown is miss_ (from the code, not tested).

## Tests
    node tools/game/shell_serve.mjs                        the page at 127.0.0.1:8123 (/#debug), --rate <kB/s> for a slow line
    node tools/game/shell_graph.mjs                        order of the clips
    python3 tools/game/shell_join.py <folder>              makes the test clips
    node tools/game/shell_join.mjs <folder> hhhhh          joins (1.5 min); mhmhhhh fast: with misses and 3x
    node tools/game/shell_check.mjs <folder>               11 checks of the page round the picture
    node tools/game/shell_play.mjs hmhhhh                  the real stage, long ways skipped
`#debug`: `MD.to(V)`, `MD.jump(clip, picture)`, `MD.setRound(i)`, `MD.tapThing()`, `MD.tap(x, y)`, `MD.ellipses()`, and `MD.clip .pic .V .round .tapped .tries .track .joins .loaded .sound`. `#debug-ellipses` shows the tracks from the start. `#debug,media=../x/` takes media/ and sound/ from another folder (not tried).

## Not tested
- Safari and the iPhone: nothing. Written for it: muted, playsinline, elements used again, the first picture asked for by a tiny seek or play() if it does not come, play() inside the tap if autoplay is refused, film taken up again if the system stops it, sound type "playback" so that the ring switch does not silence it. Look first at: the joins, the start in low power mode, sound after a phone call.
- Firefox. The frame of claude.ai (local storage, sound, full screen there). Real phones' memory.
- Nobody has heard the sound or watched the motion. Sound against picture was measured in Chromium by the clocks only: under 0.04 s apart in the samples taken.

## For publishing
media/ is 79 MB and one publish takes 64 MiB: send it in two.
