# The shell: how the page works (version 2, game/PLAN2.md)

`game/play/index.html`, `js/*.js` (plain scripts, one global `Shell`), `css/shell.css` (places and a bare look; `look.css` comes after it and wins).

| file | what |
|---|---|
| `graph.js` | which clip follows which, what will be needed next. No DOM |
| `loader.js` | clips as whole blobs, one at a time, the most urgent first (two only on a computer whose line was measured above 20 Mbit/s, or if something is needed at once while a far one loads); what is waited for has the whole line; a broken load goes on where it broke; lets go of the farthest above 110 MB (touch) / 220 MB, clips on their way and parts counted |
| `player.js` | three stacked videos, the joins, the speed |
| `sound.js` | `sound/<clip>.mp3` in step with the picture, `ui_*.mp3` of the page |
| `tracks.js` | where the things are. What counts as hit: the outlines (`poly`) of `tracks/<id>.json`, else its ellipses, else `coarse.json` (by eye), else the thing of that name in `other.json`; nothing at all: **any tap in its time is right** |
| `view.js` | the picture covers the window and is moved along it: `tracks/pan.json`, else after the thing of the round; up and down only where the window is wider than 16:9. At the end (black film, V 5390-5445) from covering to the whole picture, so that the title fits |
| `game.js` | the flight, presses, clue, slow time, shop, title and result page, saved game, keys |
| `debug.js` | only with `#debug`: `window.MD` |

A new clip needs only its file in `media/` (and `sound/`) and its line in `clips` of `stage1.json` with the right `n`: the join is reckoned from `n`. A clip beside the film (`do_<id>`, `pass_driver`) needs `join` as well, the film picture at which the flight goes on; without it, it is not played. `do_<id>` begins where a piece of the flight ends at the `B` of its thing.
Inside the shell a place is written `flight_3@102`: the clip from its picture 102 on, sought and decoded in advance like picture 0.

## Rules of play as built
- A flight runs whole. Asked for is always the next thing ahead that is not delivered and not over. A thing is over at `until` (optional in `rounds`, else `B`). Its clue rises at picture 12, or as soon as the one before has sunk (0.8 s).
- Right before `B`: the act `do_<id>` begins at `B`. `B` may be the end of a piece or any picture in it: then the piece is left after picture B-1 and entered again at `join`. Not tapped, or the act not here: the piece plays on, without a join. Right from `B` to `until`: delivered in the same way, but without an act. `from` may lie before the end of the thing before: it counts from the moment it is asked for.
- If an act will follow, there is no clue from the right tap until the flight is back at `join`; presses are free all that time and slow time is not to be had. If there is no act, the next clue rises at once.
- A press is reckoned at `pointerdown`: with a mouse exactly on the thing, with a finger or the keyboard up to 6 px beside it.
- It reaches the page up to 0.2 s after the picture it was aimed at. So it is right if the thing lay there in one of the pictures on the screen in the last 0.17 s, at most six, each with the place the window had then: at 1x six pictures (0.2 s), in slow time three. A thing that went by within that time is still delivered, without its act if the way is already taken. The circle stays where the finger was, while the picture moves on.
- A press costs a try while something is asked for. Free: `home`, `start_go`, the acts, 1.3 s after a right tap (double tap), and when nothing is left to find. No tries left: no circle, no clue.
- An act is loaded before the next piece of the film only if, as fast as the line is, it is here a second before its `B` and the film two seconds before it is needed; else after it. An act that is not loaded in time is left out. The flight waits only for its own pieces.
- Slow time: 0.4x for 5 s with 0.3 s to both sides; needs 45 pictures to the end of the piece, is over 15 or more before it, rests in a hidden tab. Sound: high-pass 70 Hz, +9 dB above 900 Hz, gain 0.62 (with 0.75 as first planned, three of the six flights clipped, up to 1.14).
- Jiji Chow: 5 for a flight flown to its end, 2 for each delivery in it, given at the end. A flight that is left early earns nothing, its deliveries stay. All ten delivered: the next flight asks for all ten again.
- Full screen is asked for with Start, unless it was switched off with the button. Without `start_go` the start loop is cut at once to `flight_1`.
- `start_go` begins as soon as `flight_1` is here, or will be: what is still to come needs, as fast as the line is, at most 70 % of `start_go` and the rest of the loop. If the line drops after that, the last picture of `start_go` stands until the flight is here.
- Keys: arrows and Enter/space (a mark), S slow time, Esc title page, M sound.
- Saved in localStorage `magic-delivery-2`: found, chow, slow, sound, full, done, lead (the learned delay of the joins). Deliveries and sound of `magic-delivery-1` are taken over.

## The joins, measured (Chromium, `shell_join.mjs`)
Test clips carry clip and picture number as blocks; every picture the browser puts on the screen is read back. Two runs of 12 joins (acts that lead back into the middle of a piece, `pass_driver`, slow time before every join): last picture -> wanted picture in all 24, nothing black, none backwards. Of about 830 pictures a run 4 to 6 were skipped inside clips.
The first join of the first visit comes up to 50 ms early, because the delay is not learned yet: its picture 0 stands shorter.
At a parting both ways are held ready; a right tap one picture before B still leads to the act.

Acts in the middle of a piece (`shell_join.py <folder> inner`: ten acts, five of them inside a piece) and a flight in eleven pieces (`eleven`): 84 joins in four runs, all from the wanted picture to the wanted picture. The player stops the film at picture B-1 itself, so that nothing after it can be seen if the change comes a refresh late.

## A line that breaks off
- No byte for 12 s, or an error: tried again after 1.2 s, then with growing pauses up to 15 s; a small request every 2.5 s finds out sooner that the line is back.
- What is here is kept and asked for with `Range: bytes=N-`. Only a 206 with exactly the rest of the same file (`Content-Range`, whole length, ETag or date) is joined on; 200 begins anew with that same answer; 416 or anything in doubt is asked for once more without `Range`. The whole length is checked at the end. Files packed on the way (`Content-Encoding`) are never continued.
- Whether claude.ai sends parts is not known; without them everything works, only from the beginning of the clip.
- While the flight stands, and on the title page until the first piece is here, every other load stops and goes on afterwards. Once a host has sent a part, a farther load steps aside for a nearer one in any case (one lane only: phones).

## Two sets of clips, sizes, a line that is gone
- `media_s/<clip>.mp4`, same names and numbers of pictures, for phones (coarse pointer), data saving, and computers whose line gives less than 12 Mbit/s for the first clip. A file that is not there (404) is taken from `media/`. On such a slow computer the start loop itself has already come from `media/`.
- `stage1.json` may tell the sizes in millions of bytes: `clips.<id>.mb` for media/, `mb_s` for media_s/. Used for the budget before a file was asked for, and for the progress if the host does not send the length. Without them the size is guessed from `n`.
- A clip that cannot be loaded is asked for again without end, pauses up to 15 s. Is it one of the next two, `stage1.json` is asked for every 2.5 s (HEAD) and the clip again as soon as there is any answer; also when the browser says it is online.

## Tests
    node tools/game/shell_serve.mjs                        the page at 127.0.0.1:8123 (/#debug), --rate <kB/s> for a slow line
    node tools/game/shell_graph.mjs                        order of the clips
    python3 tools/game/shell_join.py <folder>              makes the test clips; <folder>/inner inner: acts inside a piece (shell_check needs both); <folder> eleven
    node tools/game/shell_loader.mjs                       loader.js alone, against hosts that break off or answer wrongly (30 s)
    node tools/game/shell_join.mjs <folder> hhhhh          joins (1 min); hmhmm slowtime: with misses and slow time before every join
    node tools/game/shell_check.mjs <folder>               27 checks of the page round the picture; 1/2 and 2/2 behind it for the halves (2 min each, one after the other: the act inside a piece is tested alone)
    node tools/game/shell_play.mjs [ten|miss|spam|slow] [pictures]   the real stage with real presses, long ways skipped; computer, upright, lying
    node tools/game/shell_whole.mjs [Mbit/s] [upright|pc]  a whole flight in real time, nothing skipped (4 min); more: cut=8,20,silent parts all over=<folder>
    node tools/game/shell_coarse.mjs                       writes tracks/coarse.json (only used where a real track is missing)
`#debug`: `MD.to(V)`, `MD.jump(clip, picture)`, `MD.set({found, left, chow, slow})`, `MD.tapThing()`, `MD.tap(x, y)`, `MD.slowTime()`, `MD.ellipses()`, and `MD.clip .pic .V .id .left .found .chow .slows .slow .view .thing .joins .loaded .sound`. `MD.wrongLengths` and a line on the picture tell when a file has another number of pictures than `n`. `#debug-ellipses` shows what counts from the start.

## Whole flights of version 2, nothing skipped (Chromium, `shell_whole.mjs`)
| | flight begins after Start | waits | twice loaded | most in memory | flight |
|---|---|---|---|---|---|
| upright phone, 5 Mbit/s, small set (home and start_loop large) | 14.5 s | none | nothing | 69 MB | 185.4 s, the film's length |
| the same with `start_go` (5 s) and two acts | 19.1 s (25.6 when it waited for the whole piece) | none | nothing | 76 MB | 191.1 s |
| the same at 3 Mbit/s: the line is slower than the film | 32.2 s | 9.5 s before flight_2, 8.3 s before flight_5 | nothing | 76 MB | 205.4 s |
| 5 Mbit/s without `start_go`, line silent for 20 s from second 8, before the flight | 35.2 s (48.9 before) | none | nothing | 71 MB | 185.4 s |
| the same, line gone for 20 s from second 45, a host that sends parts | 15.2 s | 3.3 s before flight_3 | nothing | 68 MB | 189.1 s |
| upright phone, 5 Mbit/s, all ten tapped, nine acts (stand-ins of 2.9 MB) | 15.3 s | none; 7 of 9 acts, washing and wave come too late | nothing | 91 MB | 198.3 s |
| the same, 10 Mbit/s | 7.7 s | none, all 9 acts | nothing | 94 MB | 200.9 s |
| computer 1280x720, no limit | 0.5 s | none | nothing | 129 MB | 185.1 s |

No picture stood longer than 70 ms, the sound was at most 0.06 s from the picture (by the clocks). One flight each; in the ones without a mention of acts five things were tapped and there were no acts yet.

## Whole plays on a slow line (measured with version 1; emulated phone in Chromium, 5 Mbit/s, `test_line.mjs 5 h,m,hf,hf,hf,hf`, 28 December)

- With a full small set (stand-ins, 58 MB): flight 12 s after Start, no waits, nothing loaded twice, at most 58 MB in memory.
- Without a small set (the large files): flight 27 s after Start, no waits, 16 MB loaded again, at most 108 MB in memory (budget 110).
- With the files in the repo (home and start_loop still only large), first way only: flight 14 s after Start, no waits.

## Not tested
- Safari and the iPhone: nothing. Written for it: muted, playsinline, elements used again, the first picture asked for by a tiny seek or play() if it does not come, play() inside the tap if autoplay is refused, film taken up again if the system stops it, sound type "playback" so that the ring switch does not silence it. Look first at: the joins, the start in low power mode, sound after a phone call.
- Real full screen on a phone.
- Firefox. The frame of claude.ai (local storage, sound, full screen there). Real phones' memory.
- Nobody has heard the sound or watched the motion. Sound against picture was measured in Chromium by the clocks only: under 0.04 s apart in the samples taken.

## For publishing
media/ is 129 MB and media_s/ 61 MB (28 December), one publish takes 64 MiB: send them in four or more parts.
