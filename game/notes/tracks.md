# Click tracks

`game/play/tracks/<id>.json`, step 2, 1 to 6 ellipses. Sheet: `tracks.jpg` (yellow = target without the page's margin).

| id | from - to | stage1.json says from | remark |
|---|---|---|---|
| train | 296 - 623 | 330 | stands free over the pond from 296 on: could begin there. The steam does not count |
| flowers | 1242 - 1439 | 1262 | the pink band at the right is there from about 1242. To 1276 only the band, from 1280 the whole hill in bloom |
| liner | 1942 - 2122 | 1975 | seen as soon as she has come out of the drop |
| plane | 3105 - 3261 | 3105 | the nose comes out of the cloud at 3104; to 3109 only what stands before the cloud |
| driver | 4184 - 4479 | 4170 | **later than planned**: the red car comes in from the right edge at 4184; before that only other cars are there |

How: `tools/game/tracks_mask.cjs` poses every picture with the film's own code and draws only the solid things, each program with its own number, into 320x180 with depth. `tracks_fit.py` lays the ellipses over the thing and smooths them in time.
The flower bed comes from the colours of the video (`tracks_flowers.py`). `tracks_sheet.py` lays a track over stills, `tracks_phone.py` measures it on a phone.

Where the girl flies in front of the thing (train 564-622, plane 3140-3230, flowers) the ellipses go on behind her: a tap on her there counts for the thing. So ask for the thing of the round first, for `girl` and `cat` afterwards.

## On a phone, 390 points wide (picture 390 x 219), 24 points margin

The widest circle that fits into the target, in points:

- train 54 to 172. Thin far line to about 390 (6 high, with the margin 54). Fast (over 100 points a second) at 390-394, 442-478, 586-610.
- flowers 76 to 204. liner 67 to 184. plane 62 to 148, fast at 3197-3199 and 3225-3235.
- driver 42 to 157. **Hardest: 4366-4450**, she is high above and only the rear of the car stands at the lower edge of the picture, a tap must go to the lowest 40 points; under 44 at 4376-4402. Fast at 4456-4472. It is easy at 4190-4330.
  Suggestion: let a tap a little below the picture count as well.

## Checked, not checked

At least 16 stills of each thing with the shapes over them, looked at by eye; share of the thing that is covered (without margin): on the mean 95 to 97 %, at the worst 81 %. Not checked: how it feels in motion on a real phone.

## `tracks/other.json`: things tapped by mistake

One track for each name, step 4, 1 to 4 ellipses, V 0 to 4479 at most; an empty list where the thing is not in sight.

| name | in sight |
|---|---|
| girl | always (broom included) |
| cat | always but for the times she hides it; often only a small piece beside her |
| house, windmill | to 208, then the dust covers them |
| waterfall | 1600-1956, small up to about 1900 |
| boxship, tanker | 1596-1812 from the cliff, then 1932-2260 and 1932-2344 |
| balloons | the bunch 3692-3748; the hot-air balloons over the city 3432-3848, very small |
| gull | a few far ones at 1720-1800 and 2064-2116, the one beside the cat 3780-3924 |
| moon | 3656-3856, 3996-4128, 4308-4324, 4436-4472 |

Order for the page: the thing of the round, then the small ones, `cat`, and `girl` last (with the margin she covers her cat).
The masks know no clouds, rain or fog: far ships may count a little where a veil lies before them. Her image in the glass front (3944-4012) is left out. The far boats, cars and other birds have no names and get the lines of `wrong`.
Made by `tools/game/tracks_other.py`; pictures 2120-2348 with SKIP=stormsea,osea.

## Version 2: ten things, exact outlines, window for phones held upright

**Exact outlines.** `tracks/<id>.json` has in addition `poly: {from, step, list}`: for every picture a list of closed polygons `[x, y, x, y, ...]` in ten-thousandths of the picture. A tap wins inside any of them; an empty list means there is nothing to hit. She, the cat and the broom are cut out. `shapes` (ellipses) stay for the middle and as a fallback.
How: `FINE=3 node tools/game/tracks_mask.cjs <page> <folder> 1 296-622:2 ...` (masks 960x540 from the film's own drawing), then `python3 tools/game/tracks_outline.py <folder> <stills %05d.jpg 960x540> game/play/tracks [id ...]`.

| id | from | B | what counts |
|---|---|---|---|
| washing | 12 | 165 | each cloth by itself, not the line, not the posts (masks of a page whose function `farm` draws only `washing` without `pole`, `limb`, `box`; folder `<folder>w`) |
| train | 296 | 624 | the whole train, not the steam |
| glow | 880 | 1113 | every violet flower, by its colour (`tracks_more.py`); nothing 940-958 |
| flowers | 1250 | 1440 | where the bed is really pink (`tracks_hem.py`), not the green and yellow, not the streaks at the bottom |
| liner | 1942 | 2123 | the white ship |
| wave | 2350 | 2475 | from outside the white crest, from inside the lit curtain; not the dark water |
| plane | 3106 | 3262 | the airliner |
| balloons | 3656 | 3749 | the bunch; a dot until 3684 |
| moon | 3750 | 4130 | the moon; behind houses 3860-3995 |
| driver | 4184 | 4480 | the red car |

**Window.** `tracks/pan.json`: `{step: 3, clips: {id: [middle, ...]}}`, share of the width, straight line between two numbers; made by `tracks_pan.py`, sheet: `tracks_pan.jpg` (window .26, 390x844). Reckoned for a window of .255: her head is never cut, speed at most .3 widths a second, change of speed at most .55. The flight is one piece; the branch clips begin and end with place and speed of the flight at B and `join` (from stage1.json).
Girl and thing do not fit together: washing (they need .40 of the width: here the window leaves her 60-190), moon 3752-3785, 3800-3856 and 3996-4025, plane 3250-3261, driver 4184-4195 and 4466-4479, wave from 2462, glow 40 and flowers 40 pictures here and there. Everything else: at least a part of the thing can be tapped.
Looked at on stills only, not in motion.

## What is right by eye counts (tester's report 4)

`until` is the first picture in which the thing no longer counts; B stays the picture where its act begins. After B a right tap delivers without an act. The numbers live in `SEEN` in `tools/game/tracks_outline.py`.

| id | from | B | until | what counts |
|---|---|---|---|---|
| washing | 12 | 165 | 210 | all cloths on the line |
| train | 228 | 624 | 692 | the train; up to 348 her white steam too, for far off nothing else can be seen |
| glow | 856 | 1095 | 1128 | every shining flower, the small pale ones and the big white ones too; none in sight 940-959 |
| flowers | 1244 | 1440 | 1562 | the bed wherever pink flowers stand in it, foreground too |
| liner | 1592 | 2123 | 2190 | the white ship below the cliff and the one far out (to 1887), then the great one from 1932; none 1888-1931 |
| wave | 2348 | 2420 | 2480 | the breaking crest, what the light shines through, and the dark wall above the horizon |
| plane | 3108 | 3262 | 3376 | body, wings, engines; at the end a small dark shape in the haze |
| balloons | 3500 | 3734 | 3750 | the bunch, hot-air balloons, sky lanterns |
| moon | 3656 | 4046 | 4131 | its disc; behind the houses 3860-3995 |
| driver | 4060 | 4480 | 4480 | every racing car, however small |

Overlaps: balloons and moon 3656-3749, moon and driver 4060-4130. The moon is in the sky again in `flight_6` (about 4680 to 5370) and the washing in the last scene; they are not in these files, because a late `until` would hold back every clue after it.

Masks: `STEP=2` needs a mask for every second picture (`FINE=3`); `COARSE=<folder>` with `STEP=4` makes do with the coarse ones. The window for phones held upright (`tracks_pan.py`) goes to the thing only until a tenth of the window shows it (`ENOUGH`); cutting her is dear also while a thing is there (`BODY`).

The moon, upright: only taps before 4046 bring her act, so the window goes to the moon from 3965 on; she is out of it from about 3972 to 4036, the moon is in it from 3996 (1.7 s before B without a break). At 3780-3800 half of the disc is seen beside her.

Windows made by hand with `tools/game/pan_act.py` stand in `HAND` in `tracks_pan.py`; they, and every clip there are no masks for, are carried over from the `pan.json` that is there.

## Weight, and faulty masks

Phones load the whole folder at the start: it may hold 1.2 MB, it holds 1.06. So: glow every picture (the flowers move by more than their size in two), liner, wave, balloons and driver every 2nd picture, the others every 4th (`FAST`); outlines may leave the thing by 1.4 px of 960 (`EPS`); a small piece that a box fits is a leaning box (`SMALL`); the ellipses, only for the middle, every 8th picture. `other.json` (it names the thing hit by a wrong press) goes through `tracks_light.py`.

Now and then, above all in the first picture of a job of `tracks_mask.cjs`, the scene gets into the mask of the rider and cuts holes into the outlines (1040 and 1114 of the shining flower). `python3 tools/game/tracks_mend.py <folder of masks>` finds and mends them; run it before `tracks_outline.py` and `tracks_pan.py`.

Of girl, cat and broom together two thirds shall be in the window (`WHOLE`): so she stays whole at 422-546, 2428-2468, 4176-4270 and 4396-4434; the price: the train is out of the window for 0.7 s (426-446), the red car for 0.5 s (4200-4215). `do_train`: the window shows hook, hand and bag from 28 to 86.

Windows from the drafts: do_moon (n 140, join 4122: her, the hand and the whole moon 46 to 94), do_balloons (n 150, join 3797: head, bunch, white balloon at the mast), do_glow (n 150, join 1138: hand and flower 33 to 77). If one of these acts changes, its masks have to be drawn again (`tracks_mask.cjs <page> <out> 1 do_moon:0-139:6 do_moon:139`).

do_washing (n 182, join 253): the film's own window leaves the line from about 140 on (`LEAVE`), so she is whole in it when the act begins at 165; then card 40 to 66, sheet 72 to 81, the cat under it 90 to 117.

do_wave (n 150, join 2509): she swings from the right to the wall within 16 pictures. So the flight's window is held further left around 2420 (`HOLD`), and the act may move faster (`QUICK`, 1.2 window widths a second). Hand, start of the white line and cat 48 to 80. Its masks are drawn finer (every 2nd or 3rd picture from 8 to 108), as the wave rocks her.

The moon upright, before B 4046: from 3808 on her head and the middle of the moon are .30 to .55 of the width apart, the window is .26: they do not fit together. So at 3780 to 3802 a part of the moon at the right edge with her whole head at the left (`AIM`), and from 3996 on the moon (`MOON`): 2.5 s for a finger. The other way, she out of the window for 1.6 s and the moon whole from 3806 to 3834 (3.9 s for a finger): `MOON1=3798,3856 AIM=3774,3798,.60,150 python3 tools/game/tracks_pan.py ...`.
