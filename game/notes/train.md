# do_train: the mail bag on the hook

`src/69zd_game_train.js`, clip `game/play/media/do_train.mp4` (1280x720, 30/s, 184 pictures, 6.1 s, no sound); still of the moment: `train.jpg` (branch picture 60). B 624, portal from 116, 68 pictures long.

| picture | second | what happens |
|---|---|---|
| 0-46 | 0-1.5 | she slows down to the speed of the train and comes in beside the cab; from 13 the bag slides out from behind her, from about 18 an iron hook is seen turning out of the cab wall |
| 54 | 1.80 | the strap goes over the hook |
| 58 | 1.93 | the fingers open; the bag swings and stays with the train |
| 84-90 | 2.8-3.0 | she leaves the cab behind, the bag goes out of the picture |
| 116-183 | 3.87-6.1 | the portal opens in the middle of the ring; she is drawn in from about 150, the full swirl fills the picture from about 178 |

## For the sound (picture, second in the clip)

- **54** (1.80): bag on the hook: leather and a small iron clink; a soft creak while it swings, to about 84
- **74-79** (2.47-2.63): whistle, short
- **85-106** (2.83-3.53): whistle, long; the steam is weaker from 100 on
- **92** (3.07): the ring leaves the chimney: one deep soft puff; it stands upright at about 128 (4.27)
- **116** (3.87): the portal begins
- the train runs under all of it; the chimney is quiet from about 80 to 118

## Checked

- Picture 0 against film picture 624, both drawn at 1920x1080 from the same page: difference 0 in every pixel. In the videos the step from `flight_1` into the clip is as large as the film's own steps before and after it.
- `tools/look/jumps.py` over all 184 pictures of the video: no jump, no stand-still.
- Drawn with the portal of 5644c70 (calmer swirl, nothing mirrored at the rim); pictures 0-115 are those of the first version.
- Flicker (`tools/look/flash.py`, limit 25 % of the picture with more than 3 changes a second): 24 % at picture 181, close to the limit; the first version had 34 %.
- Over the join with `home` (pictures 0-30 drawn from claude/portal 5644c70 at 640x360): flicker stays at 24 % (miss_train 13 %), no jump. The last picture of the clip and picture 0 of `home` are the same one, so it is shown twice: the swirl stands still for one picture (change 19, 4, 19). It goes away if `home` begins with its picture 1.
- Stills by eye: nobody in the cab, hem over the knees, bag not in sight up to picture 11 (it then comes from behind her at full size).

## Not checked

- Nobody has seen the clip in motion or on a phone; all of this is from stills and measurements.

Made with `tools/game/draw.mjs`, CRF 25 in place of 20 (at 20 the file has 10.9 MB).

## miss_train

`game/play/media/miss_train.mp4` (84 pictures, 2.8 s, coded as do_train), drawn from claude/portal 5644c70. Picture 0 = film picture 624, picture 83 = the last picture of do_train (difference 0 each, at 1920x1080); no jump; flicker 8 %; hem over the knees on the stills. Not seen in motion.
