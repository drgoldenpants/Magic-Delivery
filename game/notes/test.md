# Report 6: second round of the taps, main 2a6130f

**The taps that are right by eye count now, but for the shining flower.** Fault 2 of report 4 stays open, the others are cured.

## Still open, worst first

1. **Shining flower: between two outlines about half of the pink does not count (great).** The outlines are 4 pictures apart, the flower moves on by more than its own size in that time (an outline and the next one overlap by 8 % on the average). Measured by the pink colour in the film itself, look back included (`test_flower.py`), share of the pink in sight that counts:

   | | on the picture of an outline | 1, 2, 3 pictures after it |
   |---|---|---|
   | mouse, 1440x900 | 95 % | 35, 36, 41 % |
   | finger, 390x844 | 96 % | 51, 49, 56 % |

   A finger that is 0.1 or 0.17 s late fares the same (55 and 51 %, 65 and 61 %): the look back helps the late, not the gaps. In 39 of 169 pictures less than a quarter counts with a mouse. Seen: V 1118, a large pink flower at the left with no outline near it. Expected: an outline for **every** picture of `glow`. File: tracks.
   By the same reckoning every 2nd picture would do for the balloons (overlap 58 %, small ones V 3532-3700), the ship below the cliff V 1692-1752 and the far cars V 4060-4092. Commits e2a1c6c and 6a6ddec had train, flowers and balloons at every 2nd; on main all three are at every 4th again. Meant so?

2. **Upright: the moon is in the window for 2.3 s only (middle; was 3.0).** V 4022 to 4090, of 11.1 s in which it is large enough in the film; the clue stands from V 3750. V 3656 to 3749, which counts now, is never in the upright window. Balloons: 2.8 of 6.3 s, hot-air balloons hardly at all. File: `pan.json`.

3. **Upright: girl cut off (small).** Better at the flower bed (gone) and at the car (V 4190-4268, 2.7 s instead of 4.7). Left, less than 60 % of her: V 422-500 2.7 s, V 508-546 1.3 s, V 2428-2468 1.4 s, V 4396-4434 1.3 s, washing line 4.8 s. File: `pan.json`.

## The taps (`test_rules.mjs`, cases `eye` and `eyeup`; places read from the pictures, not from the outlines)

- **1440x900: 50 taps.** 37 on the things: 33 right. All those of report 4 are among the 33: engine, pink slope, pink foreground, ship below the cliff, liner beside her, airliner and wing, moon over the street, violet, orange, pink and green cars. The four others: the flower at V 1118 (above); far train V 250, wing V 3312 and engine of the airliner V 3342, where the place I had read lay on the very edge or in a gap of the outline: no fault.
- 13 beside the thing (sky, wood, hills, container ship, cliff, sea, sun, house, road, lights, a cow, the girl): 12 wrong as they should be. One right: the girl in the middle of the flower bed, V 1328. Kind, not a fault.
- **390x844: 26 of the 50 lie in the window**, 25 as the eye says, the last is the same edge of the wing.

## One whole flight each, in real time

- **390x844, 5 Mbit/s, small set:** flight 13.1 s after Start (pressed at once), then no wait, ten delivered with ten clicks, +25.
- **1440x900, no limit:** the same, +25, no standstill, no page error.
- No words during do_flowers; the next clue rises after it. The title at the end is whole upright. New `home` also in the small set.
- Result page at 844x390: buttons end 17 px above the edge.

Not tested: as in report 4, and the look back with a real hand.

# Report 5: the line breaks off for 20 s, and the new way home (main 93d9112)

Three whole flights in real time, small set, 5 Mbit/s, the line gone for 20 s (`CUT=8,20,dead node tools/game/test_flight.mjs ...`). **Every flight came back by itself and to its end**, all ten delivered, +25, no page error, no press needed.

| line gone | what then | standstill |
|---|---|---|
| 8 s after the beginning, connections end (390x844) | on the bridge "The connection is gone." with "Try again", 0.1 s after the line is back "One moment 15 %" | 26.0 s at V 623 |
| 8 s after the beginning, connections stay open, nothing comes (844x390) | "One moment" without a number for 7 s, then slowly up | **37.4 s** at V 623 |
| 45 s after the beginning, connections end (390x844) | nothing seen during the cut; a short wait later | 6.2 s at V 2122 |

A wait is not to be avoided in the first two (the next piece was not here yet), but it is longer than it need be:

1. **After a silent line two pieces load side by side (middle).** `flight_2` gave up after 12 s, `flight_3` was begun in its place; when `flight_2` was begun again `flight_3` went on, so the piece she waits for had half the line: 30 s instead of about 18.5. Expected: what is less urgent stops, or waits, while a piece is waited for. File: `loader.js` (`pump`: "one more only if ...").
2. **What was already here is thrown away (small to middle).** Third flight: 8.7 of 12.7 s of `flight_4` were loaded, then all from the beginning; with the rest only (`Range`) there would have been no wait. In the first flight about 8 s less. Whether the place where the game lies can send a part of a file I have not tested. File: `loader.js`.

The panel stands in the middle, over the girl; readable, button large enough, the clue stays. Clear.

**New `home`** (played after "Fly again" at 390x844 and 1440x900): first picture 28 ms after the press, no single jump, 17-34 ms into `flight_1`, no standstill; portal, girl and house are in the upright window. Nothing to report. New sound of `do_train`: not heard.

# Report 4: version 2, main 0816bfa

Played in real time by touch or mouse, without jumping: 390x844 on a shared line of 5 Mbit/s (two whole flights, 7 and then 2 delivered) and 844x390 without a limit (two whole flights: all ten, then again from the beginning). The other cases one by one, tools at the end.

**In short: the flight itself is clean** (not one wait or standstill in four flights, no page error, Jiji Chow right each time). **The faults are nearly all of one kind: taps that are right by eye and cost a click.**

## Faults, worst first

1. **The thing is still there, large, but its time is over (great).** The clue has gone to the next thing, and a tap on the old one costs a click. Tapped at 1440x900, all counted wrong:
   - the white liner beside her, V 2150: it fills a third of the picture until about V 2180, its time ends at 2123, before it is best seen
   - the pink slope, V 1470: the pinkest moment of the whole film; flowers until about V 1550, time ends at 1440
   - the engine beside her, V 650: until about V 690, time ends at 624
   - the airliner, V 3275: until about V 3310, time ends at 3262

   Expected: right as long as the thing can be seen, the clue stays as long. The ends are those of the clips (place for the acts); as long as an act does not exist its thing need not end at the join. At the least such a tap should be free. File: `stage1.json` (B), `game.js`, tracks beyond the join.

2. **The shining flower can hardly be hit with a real finger (great).** It moves so fast that a finger 0.1 s late misses. Reckoned from the outlines, taps aimed at where the thing was 0 / 0.1 / 0.17 s before still count: **flower 100 / 41 / 17 %** (upright, finger), **100 / 32 / 9 %** (computer, mouse). Next worst are the flower bed (74 / 59 %) and, with a mouse, the moon (72 / 56 %); the others 77-94 % at 0.1 s. Expected: a tap counts if the point lay on the thing at any picture of the last 0.2 s (about 6 pictures; the window's place of then too). That also covers the step of 4 pictures in the tracks. It is a reckoning, not a hand: nobody aims ahead in it. File: `game.js` / `tracks.js`. Tool `test_late.py`.

3. **The white ship below the cliff is not "a white town" (great).** V 1640 to 1810 a big white-grey passenger ship lies there, exactly under the clue "I'm a white town without streets", and costs a click (tapped at V 1722 and V 1800). The one meant comes only at V 1942. Expected: this ship counts too, or is free. File: tracks (liner from about V 1640), `stage1.json`.

4. **Only the red racing car counts (middle).** "I hurry all night and arrive nowhere" fits every car. From V 4132 violet and orange cars drive large before her, the time begins at 4184; V 4380 to 4430 there are four or more cars in the middle and the red one is a small piece at the lower edge, behind the words for 1 to 2 s. Tapped: orange V 4160, violet V 4380, both wrong. Expected: every racing car counts, from V 4132. File: tracks (driver), `stage1.json`.

5. **Flower bed: the pink flowers right before her do not count (middle).** V 1300 to 1390 the outline has the far strip and a few patches; the foreground full of pink flowers is outside. Tapped at V 1326 upright and wide: wrong. "poly" does not cure it, the outlines have the same gaps. File: tracks (flowers).

6. **The thing is seen before its time begins (middle).** The clue is up, the tap costs a click: the moon over the street V 3656 to 3749 (second flight, balloons already delivered: its clue has been up for a long while); the train with its white steam in the distance V 235 to 295. Flying sky lanterns and hot-air balloons under "Let me go and I'm gone forever" (V 3432 to 3700) are of the same kind, seen in the pictures, not tapped. File: `stage1.json` (from), tracks.

7. **Upright: the thing is large enough in the film but beside the window (middle).** Time in which a finger finds at least 28x28 px of it at 390x844, reckoned from `pan.json`: moon **3.0 s of 8.1** (V 3780-3798 and 4022-4090; all the while from V 3800 to 4020 the clue asks for a moon that is not in the window), shining flower 4.5 of 6.9, others nearly all the time. File: `pan.json`.

8. **Upright: girl cut off (small to middle).** Less than 60 % of her in the window: V 4176-4316 (4.7 s, least 24 %), V 1310-1370 (2.1 s, least 16 %), V 422-540 (3.3 s with a pause, least 43 %), V 4390-4436 (1.6 s, least 28 %), V 52-194 at the washing line (4.8 s, wholly gone; known). In the pictures the back half of her lies on the edge while the other side of the window is empty road. With V 4404 the driver was already delivered: the window still followed the car. File: `pan.json`.

9. **Second flight: one clue for more than a minute (small).** With only the moon left, "All my light is borrowed." stood from V 1463 to 3750, 76 s, with nothing to find. As planned, but it reads as if the thing were there. Likewise after the tenth click is spent: up to three minutes without anything to do and no way out by touch (Escape exists only on a keyboard). For the lead to decide.

10. **844x390, result page (small):** "Fly again" and "Shop" end 5 px above the lower edge of the screen, where a phone has its own bar. The page also shows what was won, not what is in the purse. File: `look.css`.

## Checked again with main a478501 (outlines count, first act)

The eleven taps of `eye` are all still wrong (faults 1, 3 to 6), the windows of the film are the same (7, 8). The late finger was reckoned for outlines from the start (2).
`do_flowers`, played at 390x844 and 1440x900: both joins 33-34 ms, no standstill, against the film no jump (first picture of the act 3.0 from the film's, two pictures of the film in a row 21). Slow time was over before it. The flower she picks is in the upright window; the cat is cut off there while she picks it. A tap in the act is free. One thing: **the next clue, "I'm a white town without streets.", stands under the whole act**; without words her moment would be hers. For the lead to decide (`letter()` in `game.js`).

## Clean

- **Line of 5 Mbit/s, small set:** start page after 6.6 s, flight 21.9 s after opening the page (Start was pressed at 8.5 s); then no wait in two flights. Every clip fetched once, all here 117 s after opening. No standstill at any join in the four flights.
- **Clues:** the first at picture 13, each next one 0.8 s after the last one was done with; all words readable, none cut off (measured at 360x640, 390x844, 844x390: each clue on one line).
- **Jiji Chow:** +19 for 7, +25 for 10, +9 for 2, +5 for none, +7 for the tenth. Shop: 34 buys three, a fourth is refused, 4 is too little and the hint appears.
- **Second flight** asks only for the missing ones; a delivered thing is not asked for again. All ten: "Stage complete", then all ten are asked for again, Jiji Chow stays, also after a reload.
- **Slow time near joins:** pressed 46, 60, 70 and 46 pictures before four joins: at normal speed again for the last pictures, 33-34 ms over the join. At 30 pictures it is refused and costs nothing. A second press while it is on costs nothing. A hidden tab holds it.
- **Clicks:** double tap costs one; the moon 0.7 s after the balloons is free and not counted, at 1.7 s it counts; taps in `home` and with nothing asked are free; none left: number 0, clue sinks, the flight goes on.
- Phone turned in the flight, Escape and "Fly on", reload in the flight (delivered kept), save of version 1, no store, arrows and Enter: right. Clock and number cover no thing for longer than 0.1 s.

## Not tested

Safari, a real phone, a real hand (fault 2 is reckoned), the ear (sounds not listened to in this version), the big set on a slow line on a computer, a line that breaks off in version 2.

Tools: `test_flight.mjs` (whole flights over one line), `test_rules.mjs` (special cases; `eye` = taps right by eye), `test_window.py` (what the upright window shows), `test_late.py` (a finger that comes late), `test_cover.mjs` (clock, number and words over the thing). The tools of version 1 are gone (in git until 621c5ab).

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
