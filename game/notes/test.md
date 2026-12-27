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
