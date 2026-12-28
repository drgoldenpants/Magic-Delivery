# do_plane: she knocks at a window of the airliner

File `src/69zg_game_plane.js`, clip `game/play/media/do_plane.mp4`. For stage1.json: `"do_plane":{"n":189,"join":3398}`.

`GAME.add('do_plane',{B:3262,N:189,join:3398})`. Picture 0 is film picture 3262, picture 188 is film picture 3397; the flight goes on at 3398 (flight_5, its picture 136). The film's clock runs through, slowed to 0.56 between about 43 and 127 and back to its full pace by 160; it never runs back. No portal.

## What happens when (branch pictures, 30 a second) and what the sound needs

| picture | what | sound |
|---|---|---|
| 0-38 | she drifts from beside the engine to the row of windows; the blinds are drawn, each at its own time | wind nearer and calmer along the body |
| 43, 50, 57 | the knuckles touch the glass | three knocks, small and clear |
| 64 | the blind of her window goes up (each takes about 9 pictures), then the others outwards along the body: 68, 71, 74, 77, 79, 81 ... | first blind: soft slide and a small warm tone, then a run of quieter ones that gets denser and fainter |
| about 122 | the last, farthest blind | the run ends |
| 70, 81 | the cat jumps from the stick, lands on her shoulder and looks in | small meow if wanted |
| 97, 108 | the cat jumps back, lands on the stick | |
| 78-130 | she slides out, rises over engine and wing and falls back | wind stronger, fastest at about 104 |
| 103-143 | the airliner rocks its wings: left wing down (deepest about 113), then right wing down (deepest about 133) | a deep, soft swell for each |
| 108, 122 | its lamps swell | two soft chimes if wanted |
| 105-140 | she waves | |
| 128-165 | the airliner opens up, draws ahead and leans into its turn, windows still lit | engines swell and fade away |
| 138-158 | her hand comes down from the wave into the cloud, as in the film; threads from about 154 on | as in the film (3340-3390) |
| 162-188 | the film itself: she tips over into the cloud | as in the film from 3371 on |

## How it is made

Laid out in the axes of the airliner (its course without the rocking): eye and girl leave the film's own places with a weight that is nothing at picture 0. From 112 on the film's movement (hand in the cloud, dive, the airliner's departure) goes on beneath and takes over between 120 and 162. From 162 on every hook but the light in the windows is off; the airliner is behind the cloud before the join. The film's functions are wrapped, not changed.

## The clip

189 pictures drawn at 1920x1080, scaled to 1280x720, one coding from all PNGs; stills: `plane.jpg`. All were drawn once more after the cure in `drawBranch` (tables for the whole flight must be laid down by the film's own pictures).
Checked: picture 0 equals film picture 3262; picture 188 fits film picture 3397 in the flight video (what is left is the coding); no step between neighbouring pictures sticks out (largest 1.09 x its neighbours). Motion and sound cannot be judged here.
