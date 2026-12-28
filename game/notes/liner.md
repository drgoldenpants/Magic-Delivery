# do_liner: a parcel for the white ship

`src/69zf_game_liner.js`, clip `game/play/media/do_liner.mp4` (n 270, 30/s, silent). B = 2123, join = 2262 (last picture = film picture 2261). Stills: `liner.jpg` picture 118, `liner_back.jpg` the way back.

At B she is already beside the funnel. So she brakes in a climb along lifeboats and cabins, the way bends to the right round over the open deck, and slides, roof and the blue-white funnel lie before her, rock stack and cliffs behind them. After waving she turns back to the left, flies over the dome, past the mast and over the bow and is on the film's own way again: the film itself climbs over the bow there.

| picture | what | sound |
|---|---|---|
| 0-55 | climb and right turn, she gets slower | wind falls off |
| 46 | takes the parcel by its string, 63 swings it back | |
| 70 | toss | small whoosh |
| 100 | parcel lands on the roof before the funnel, 109 small hop, 114 lies still | soft thump, a second very soft one |
| 104-136 | white steam out of the funnel, drifts off until about 175 | the ship's horn |
| 105-130 | streamers and confetti leave the rails, they flutter until about 170 | pops, paper |
| 113-138 | she waves once | |
| 118-205 | turn back to the left, over the dome (164), past the mast (187) | wind grows again from about 150 |
| 200-265 | over the container ship into the film's way, storm front ahead | wind, first far thunder of the film (lightning 242) |
| 266-269 | the film's own pictures | |

How it is made
- Everything that can be turned is in `GAMELINER`: `EYE` (way of the eye, in places on the ship), `LOOK`, `HER` (her place and turn before the eye), `T` (moments), `SPOT` (where the parcel lies), `SIT`, `GRIP` (pose). Eye and she grow out of the film's own with `g5(0,26,x)`.
- Two clocks, both 138 pictures long over the clip and at full pace at both ends, never back. `C`: the scene (sea, ships) runs at about .42 between 34 and 232. `V` (= `v` of the branch: storm, evening light, clouds) almost stops from 24 to 122 and is at full pace again from 176: else the storm of the film stood over her in the act. `journeyAt` gives the scene the difference. `S.f`/`S.n` turn pictures of the scene into pictures of the branch and back.
- `back(x)`: from N-54 to N-4 eye, she and sky go over into the film's own. Streamers, steam and parcel are behind her by then, nothing is faded out for the end.
- The table of the clear sky has two ends that meet in the south, where the film never looks. They are led into each other in this branch only (`LIVESKY.uni`).
- The parcel is drawn in her layer; it grows to double its size on the way, else it would be a speck on a phone when it lands.
- The eye turns at most 1.97 degrees a picture (59 a second): 129 degrees to the right over pictures 10 to 108, and back over 110 to 215.
- Her light: the sun stands behind the eye here, so the sun on her goes down to .32 (`S.LIT`, on `it.lit`). Mean colour of the skirt: film picture 2123 (63, 91, 148), in the act (56-66, 85-94, 137-150).
- The tower of the slides has no cross arm in this branch (`FLEET.kit`: only the shape is another one, light and shadow stay those of the film's ship).
- Steam: 64 lit puffs behind one another; streamers: 116 ribbons and 2600 pieces of paper, each a pure function of the picture (thrown, stopped by the air, taken by the wind).
