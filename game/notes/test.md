# Test report 3: the flight in 1280x720, main 621c5ab

**A line of 5 Mbit/s waits: 44 s after Start, and once more 10 s in the flight.** Smaller files for phones are worth it.

## Lines (P, `test_line.mjs`: one line shared by all files, whole play in real time, all five hit at once, Faster from round 2)

| line | Start pressed 1.5 s after the start page comes > flight | waits in the flight | loaded |
|---|---|---|---|
| 8 Mbit/s | 28 s | none | 131 MB, nothing twice |
| 5 Mbit/s | 44 s | 1: at the end of `flight_1` in round 2, 10.0 s | 131 MB, nothing twice |
| 3 Mbit/s | 74 s | 1: the same place, 42.4 s | 131 MB, nothing twice |

While waiting for the flight the loop runs on under the letter; in the flight the picture stands with "One moment". Each wait ends with the 0.7 s of report 2, item 1.
Reckoned with the game's own loader (`test_budget.mjs`; it gave 26, 42, 71 s and 0, 9.9, 42.5 s for the three plays above, so I believe it): without Faster 5 Mbit/s does not wait in the flight, 3 waits 32 s; with Faster 6 waits 2 s.

What would help, reckoned for the same play (start / wait in the flight):

| | 8 | 5 | 3 Mbit/s |
|---|---|---|---|
| now | 26 / 0 | 42 / 10 | 71 / 43 |
| one clip at a time instead of two | 15 / 0 | 24 / 7 | 41 / 41 |
| files x 0.6 (79 MB, about the size before) | 15 / 0 | 24 / 0 | 42 / 10 |
| files x 0.6, one at a time | 8 / 0 | 14 / 0 | 24 / 7 |
| files x 0.4 (53 MB) | 9 / 0 | 16 / 0 | 27 / 0 |

The first wait is so long because `flight_1` shares the line with `home`, `do_train` and `flight_2`, `flight_2` with `flight_3`. *Shell.*

## The phone budget (110 MB), rounds 4 and 5

- Today nothing needed is dropped or late, nothing is loaded twice, **because the budget is not kept**: in all three plays all nine clips, 131 MB, were in memory at once and nothing was let go. loader.js counts only what is ready, not the two on their way, and takes 16 MB for a size it does not know yet (`flight_5` has 27.9, `flight_6` 23.2). *Shell.* Whether a phone minds 131 MB: not tested.
- **As soon as something must go, a miss in round 5 hurts.** Reckoned, each thing missed once, fast line: with the budget kept 57 MB twice (`flight_1`, `flight_4`, `flight_6`); with all clips still to come (guessed 167 MB) 36 MB twice, budget as now. At 8 Mbit/s the way home of round 5 then waits 23 to 27 s for `flight_1`, at 5 Mbit/s up to 47 s. Cause: in round 5 `flight_1` is not in the list of what may be needed (`ahead` in graph.js goes only to `home` and the finale), so it is the first to be thrown away. *Shell.* With files x 0.6 all of today's clips fit.

Also: the six new files have the right numbers of pictures, their joins show no cut, `flight_1` > `do_train` neither (14.0, neighbours 13.8 and 13.7).
Not tested: a real mobile line (delay, dropping), a real phone's memory; the missing clips are guesses in size.

---

# Test report 2: main 0748a33

Same machine and names as in report 1 below: P = 390x844, p = 360x640, L = 844x390, T = 820x1180, D = 1440x900, W = 1920x1080. Chromium only.

## What fails

1. **After a wait the new clip stands still once more, 0.7 s.** P, 5 of 5 times. Hold `do_train` back until after B (`test_ways.mjs linehold`, `linecut`, `lineonline`): "One moment", the clip arrives, its first picture comes, stays 700 to 717 ms, then it runs. Expected: runs at once. *Shell*, player.js; the time fits the net that starts a stopped film after 700 ms, so perhaps the first play() is lost (a guess). Not seen when the clip is there in time.
2. **Tap on the letter gives the flowers away, most of all in wide windows.** D, W: on the mean 67 % and 62 % of the letter (without its button) counts as a right tap while the flowers are there, at V 1308 all of it. L: 10 %, at most 42 %. P: never. Tried with a real tap on the words at V 1330: D right, L only closes. Other things: train 6 % on the mean but everything at V 614 (L, D, W), plane 8 to 9 % (D, W), liner and driver 0.
   How often: only if the clue is read again from about V 1100 on (before that the letter is gone before the flowers come) and closed by a tap on the paper, not on "Let's go". So seldom, but then at D and W two times out of three, and just for the child who does not know the answer. I would let a tap on the letter only close it: what lies under the paper nobody can aim at. *Shell.*
3. **Line back, but up to 15 s nothing happens.** P. Line cut while `do_train` loads, back 5.5 s after B without the browser's "online" signal: goes on 25 s later (15 s pause, then 6 s loading from the beginning). With the signal, or with "Try again": at once, plus loading. Expected: short pauses as long as the player is waiting for this clip. *Shell*, loader.js.
4. **Strip over the train, on its side.** L, V 448: the strip in the upper left corner covers 30 % of the train and takes taps there; short (2 % on the mean). The notes of the look say under 2 % of anything. *Look.*
5. **Letter over the train, on its side.** L, read again at the end of the round: 63 %, with hint 68 % (V 612), for 5 % of the time. Known to the look. D 39 %.
6. **Small.** For the first 1.5 s of `do_train` the train's stamp is empty and the gold edge is already on the next one: looks as if the first parcel were lost. *Shell* (`now` goes on with the round, the stamp comes at picture 45).

## The questions of the lead

- **Old list:** 0, 1, 2, 3, 4, 5, 6, 7, 9, 11, 12 repaired (7: see 3 above; of 12 the wrong taps under an open letter get words only for named things). 8 and 10: upright gone, on its side and wide see 4, 5.
- **Whole plays in real time:** P, 7 minutes, two misses, wrong taps, Faster, all five, finale, "Play again": no page error, no standstill but the last picture (one of 0.2 s on the start page and 7 pictures over 100 ms while other tests ran beside it; Start pressed 8 times alone: longest 66 ms). D, 5 minutes, all five at once with Faster: no page error, no standstill but the last picture, at normal speed no picture longer than 83 ms, the finale whole. That finale join 44 times more (D, P): never left out.
- **Join `flight_1` > `do_train`:** picture: last picture 623, then 0, 1, 2; difference across the join 14.0, its neighbours 13.2 and 13.7: no cut. Sound: recorded what the page sends out: no silence, no click, 10 to 29 ms beside the picture afterwards. After an early tap the flight is still a little quiet from the 2x just before the join (about 4 dB, back within half a second). `do_train` > `home` jumps, known.
- **Slow line:** `--rate 700` and `2000` (for each file, a real line is shared): the start loop goes on under the letter, no standstill; `do_train` is asked for before the flight begins and was there in time.
- **Wrong taps:** 27 real taps on the ten named things, three places each where possible: always the right line. 350 wild taps in 6 s: no harm.
- **Letter:** first 9.5 s (from Start on), with Faster 9.6 s; Faster is offered after 4.0 s; read again at V 262 it stays 4.1 s, at V 420 4.0 s.

Good also: first picture of each thing, last pictures before B (train, driver), girl in front, hidden tab, turning, no localStorage, keyboard, reduced motion, sound button, all six sizes (nothing too small, outside, cut off or one over the other).

**Not tested:** as in report 1: Safari, Firefox, a real phone, the ear, motion by eye, phone memory.

New tools: `test_ways.mjs linehold|linecut|lineonline|letter|letter2|others|away|awaytap`, `test_sound.mjs <out> [clip picture tap next]` (records the sound of the page round a join).

---

# Test report 1: main 8b46d8c, some of it again on main d81ff66 (second shell)

Chromium without a window, on a small computer. Sizes: P = 390x844, p = 360x640 (both upright, touch), L = 844x390 (on its side, touch), T = 820x1180, D = 1440x900, W = 1920x1080.
"Whose" is a guess from reading the code. Known gaps (do_*, miss_*, start_go, stand-ins home and start_loop) are not listed.

**State on d81ff66:** 0 and 1 gone. 2 and 7 still there, 9 half (the first letter still 3.4 s with Faster; read again not measured with Faster). 3 to 6, 8, 10 to 12 not tried again. No whole play in real time on the new version yet.

## Faults, worst first

0. **Now and then the whole finale is left out.** D. The driver found, and 17 ms after `flight_6` begins "Stage complete" lies over it: letter, thumbs up, fireworks, way home, all unseen (it runs on behind the end screen, with its sound). It happened in one of the two whole plays in real time and in 1 of 72 repeats of that join (`test_often.mjs finale`), so easily overlooked. *Shell:* player.js, a `setTimeout` from the end of the old clip fired after the change and asked for "what comes next" once more; the call was seen coming out of that timer. The second shell has no such timer; there 0 of 44. That count alone proves little at such a rate, the missing timer does more.

1. **Home button: a dead end.** P, D. Start, a few seconds of flight, press Home. The night picture with the waving girl comes and stays, with stamps and Home button, **without title and Start button**. Nothing goes on; only a reload helps. The same from the finale. Expected: the start page with "Fly on". *Shell:* `onshow` in game.js never sets the state from `play` back to `start`.
2. **Reload at the end does not begin a new game.** P, D. "Stage complete", reload (closing the page should do the same). The start page offers "Fly on" and leads into round 5 again, driver's stamp already there, no stamp marked in gold. Expected: "Start", empty stamps. *Shell:* `finished()` saves the fresh game correctly, then `pagehide` -> `keep()` writes the old one over it (seen in localStorage before and after).
3. **Reload in the finale: the last flight once more.** D. Letter delivered, reload during the finale. "Fly on" starts round 5 from the beginning although its stamp is there, and no stamp is gold. Expected: the finale, or the end, or a new game. *Shell:* `save.round` stays 4.
4. **Letter with hint hides "Faster".** P, p. Miss once, look at the letter of the second try. The button is wholly or nearly wholly under the letter (picture: only its lower edge looks out); a tap at its place closes the letter instead. That is just when one wants it. On p the letter reaches to 10 px from the lower edge, so probably also without the hint. *Look:* `.card.clue` / `.tools .fast`, upright.
5. **Slow line: after Start the picture stands still.** P. `--rate 700`: 9.5 s, `--rate 2000`: 1.1 s. The girl freezes in the middle of the wave, title and button are gone, only a small "Almost there 45 %" at the bottom. Expected: the loop goes on until the flight is ready. *Shell:* `pick` leaves `start_loop` as soon as Start is pressed.
6. **The line slip lies on the thing.** P, p, less on T, L, D. A wrong tap while the thing is there: "Not here. Read the clue again?" covers the far train and the far ship completely (V 360, V 1960). Measured with the longest line: over half of the train is covered for 55 % (P) and 67 % (p) of its time, of the ship 35 % and 52 %; T, L, D: at most a third of the train. Taps go through, but the child cannot see it. Expected: upright above or below the picture, there is room. *Look:* `.toast`.
7. **Connection back, game still says "The connection is gone."** P. `flight_5` could not be loaded for 13 s, then the line was good again. The clip stays given up; on reaching it the picture stands still at V 3261 until "Try again" is pressed (then it goes on well). Expected: tries again by itself. *Shell:* loader.js, 4 tries and then `failed` for good.
8. **Clue read again covers the thing and takes the taps.** Open it from the strip while the thing is there. p with hint: the red car wholly under the letter at V 4360, more than half for 53 % of its time. L: the train up to 63 %, with hint 79 % (V 612); a tap on the middle of the train at V 604 hits the letter. D: at most 39 %. *Look* (place) or *shell* (close it when the thing comes).
9. **With "Faster" the letter goes too soon.** D. Faster on at once: the letter is there for 3.4 s instead of 9.6 s, read again 3.0 s instead of 9 s. Too short for a child. *Shell:* `cardTill` counts pictures, not time.
10. **Strip over the thing, on its side.** L. It covers up to 25 % of the plane (V 3225) and 19 % of the flowers (V 1402), and takes the taps there. D: at most 11 %. *Look.*
11. **Stamp stays empty when the line is gone.** P. Stamp pictures are fetched only when they are won: offline there is a hole in the row; the sign on "Faster" is missing in the same way. *Look/shell:* load them at the beginning.
12. **Small things.** Keyboard: with the letter open and the ring in sight, Enter taps the picture instead of "Let's go" (Escape closes it). Wrong taps while the letter is open get sparks but no words. *Shell.*

## Good

- Played twice in real time without MD, real taps: P, 7 minutes, two misses, wrong taps, Faster, all five, finale, "Play again"; D, 5 minutes, all five at once, finale lost (0). No page error, never standing still (only the last picture), at normal speed no picture longer than 67 ms (other tests ran at the same time during the first).
- Joins: the five flight joins show no cut, in the files and on the screen (difference to the next picture like that of its neighbours). At 3x some pictures are left out at a join, as elsewhere at 3x. Cuts only at the stand-ins `home` and `start_loop`.
- Tap in the first picture of each thing counts. Tap at B-12 to B-1 (train, driver) counts and leads the right way.
- Tap on the girl in front of train, plane, flowers counts for the thing. 265 wild taps in 6 s: no harm.
- Hidden tab (simulated), also right at a join: stands and goes on. Phone turned in flight: fits, taps land right. No localStorage: plays. Sound button: state right, 11 ms off after a join (measured, not heard).
- Keyboard only: Start, letter, ring, tap work. prefers-reduced-motion: plays, glimmer stands still.
- All six sizes: no button under 44 px, nothing outside the window, no text cut off.

## Not tested

Safari, Firefox, a real phone, the ear (nothing was heard), motion seen by an eye (only stills and numbers), memory of a phone, a really sleeping phone, full screen, screen reader. Tapping the girl or cat was tried only where she is in front of the thing. `tracks/other.json` is not in main: the server for tests puts a stand-in there, the published page has none.

## Tools

    node tools/game/test_real.mjs p390 <out> h,m,wf,hf,m,hf,hf    a real play without MD (h hit, m miss, w wrong taps, f Faster), 5 to 8 minutes
    python3 tools/game/test_rec.py <out>/p390_rec.json            joins and picture lengths of that play
    node tools/game/test_ways.mjs <out> [case,...]                the special ways: home, endreload, reload, retry, slow, last4_1 ...
    node tools/game/test_cover.mjs; node tools/game/test_shots.mjs <out>     what lies over the thing, numbers and pictures
    node tools/game/test_layout.mjs <out>                         every screen on every size (toast, Faster and "One moment" are put there by the tool)
    node tools/game/test_often.mjs finale 22 d1440                the same join many times, for faults that come and go
    python3 tools/game/test_joins.py                              the joins in the files
