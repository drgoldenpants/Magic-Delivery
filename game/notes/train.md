# do_train: the mail bag on the hook

`src/69zd_game_train.js`, clip `game/play/media/do_train.mp4` (1280x720, 30/s, no sound). **B 624, n 204, join 788**; no portal. Still of the moment: `train.jpg` (picture 60), sheet of the new end: `train_end.jpg` (72-203).

| picture | second | what happens |
|---|---|---|
| 0-46 | 0-1.5 | she slows down to the speed of the train and comes in beside the cab; from 13 the bag slides out from behind her, from about 18 an iron hook is seen turning out of the cab wall |
| 54 | 1.80 | the strap goes over the hook |
| 58 | 1.93 | the fingers open; the bag swings and stays with the train |
| 84-90 | 2.8-3.0 | she leaves the cab behind, the bag goes out of the picture |
| 92-131 | 3.07-4.37 | she flies ahead over the engine and through the middle of the steam ring (131) |
| 131-165 | 4.4-5.5 | a long turn to the right, over the side of the bridge and down |
| 165-203 | 5.5-6.8 | low over the treetops into the line of the film; from 200 on every picture is the film's (784-787) |

## For the sound (picture, second in the clip)

- **54** (1.80): bag on the hook: leather and a small iron clink; a soft creak while it swings, to about 84
- **74-79** (2.47-2.63): whistle, short
- **85-106** (2.83-3.53): whistle, long; the steam is weaker from 100 on
- **92** (3.07): the ring leaves the chimney: one deep soft puff; it stands upright at about 128
- **129-133** (4.3-4.45): she goes through the ring: a soft rush of air
- **the train** runs under all of it to about 130, then it falls behind her and is gone by about 160; the chimney is quiet from about 80 to 118
- **140-180**: wind of the dive, fastest about 170-185, then the film's own air over the treetops

## How the way back works

- The clock of the film runs at full pace to 125, more slowly (down to about a quarter) while she turns down into the valley, and at full pace again before 200. It never runs back. Only birds and the steam behind her could show it.
- At film picture 701 (picture 77 here) the film itself goes over from one drawing of this land to the other; so does the branch, at the same moment.
- Her way: up to 92 in the axes of the train, then two smooth curves in the land, the second one ending with place, speed and bend of the film's way at 784. The eye turns at most 1.8 degrees a picture (54 a second).

## Checks of the final (204 pictures drawn at 1920x1080, all with the film's own pictures drawn first in every browser)

- Join: last picture against film picture 787, drawn on its own: mean difference 0.004 of 255, 174 of 2 million pixels differ by more than 8 (straw and hem).
- `jump.py`: strongest change 1.21 times that of its neighbours (131, the ring goes by), no jump.
- `flash.py`: largest share of the picture with more than 3 flashes a second 0.212 (pictures), 0.236 (video); limit 0.25. For this the eye stays open longer in the turn (104-186, `composite` at the end of the file); before it was 0.32.
- The dark patch at her right hip (76-140 in the older clip) is gone: from 58 on cloth and hair come from the calm recording, and the hip is a little slimmer there. Counted on every 3rd picture from 51 to 201: no hip pixel outside the skirt.
- Not checked: on a phone, and in the game page.
