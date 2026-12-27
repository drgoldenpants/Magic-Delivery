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
