# Sound of level 2

State 28 December: **rough music for the whole run**, `l2/sound/music.mp3` (180.0 s, 192 kbit, -16 LUFS). The sounds of the places are there too, see below. **Nobody has heard it; everything here is measured, not listened to.**

- `l2/sound/beat.py`: the pulse, 16 pictures; for the pictures see `beat.md`, `bars.csv`.
- `l2/sound/instr.py`: the instruments, all computed: music box, celesta, harp, glass bells, strings (groups of players), soft brass, flute, reed, oboe, drum, hammer, anvil, escapement, great bell.
- `l2/sound/music.py`: the score. `python3 l2/sound/music.py` makes the mp3 anew in half a minute.
- `l2/sound/check.py l2/sound/music.mp3`: the measurements.

One tune of 8 bars, made for this, goes through all places. It was invented without a model; whether it reminds somebody of something, only a listener can say.

| part | key | what |
|---|---|---|
| S1 | D minor | something is wound up, an escapement ticks, the music box plays the tune; low strings creep in |
| S2 | G minor | boat song: harp, a reed; iron and low strings while the bridge turns, a thud at 1152 |
| S3 | D minor | steam hammers and anvil are the rhythm, low strings run, the tune in the horns, higher strings from the pouring on |
| S4 | D minor | the great slow waltz: the tune twice as slow in the strings, bass on one, wheels on two and three |
| S5 | D major | the sun: a new broad melody of horns and strings, harp |
| S6 | A major | flute and glass bells, thin and high; the whale calls (3680, 4064) |
| S7 | G major | flute, then oboe with the tune, a reed below, plucked bass |
| S8 | D major | to the clock in five bars: the first three notes of the tune, each time higher; twelve strokes, each a D, the tune in long notes above; the last stroke is the last chord; the little box once more |

Measured: exactly 180 s in Chromium; hammers and strokes begin within 0.1 picture of their place; all strokes 146.8/293.7/587.3 Hz (D); in nearly every bar the strongest notes are those of its chord and of the tune (read off by eye from a table); the tune is the strongest or nearly strongest voice in S1, S3, S4, S5, S7; it lies some dB under the rest in S6 (thin on purpose) and at noon (under the bell); no clicks; peak below -1.5 dB.

Not judged, because it needs ears: whether it is beautiful, whether the computed strings and winds sound pleasant, whether the balance is right on small loudspeakers, whether 112 pulses a minute feel right all the way.

## The sounds of the places
**`l2/sound/run.mp3` is the whole thing: music and places together**, 180.000 s, -16 LUFS. `music.mp3` is the music alone. `python3 l2/sound/run.py` makes it anew in 40 s, after every change of the way or of the beat. The mp3 in the repo is renewed only when the lead asks, so it can be a little older than the code.

- `l2/sound/way.mjs` reads `10_way.js`, `10z_blocks.js` and `11_ground.js` (third version of the way) and gives distance and side of everything that sounds; loudness and side therefore follow the way by themselves.
- `l2/sound/places.py`: the sounds. `l2/sound/run.py`: the mix; the music gives way by 2 to 3 dB for the thud of the bridge, the hammers, the pendulum, the whale.

What the sound takes for granted. **Who builds one of these differently, please say so; it is one number here.**

| where | what is heard | pictures |
|---|---|---|
| S1 | lamp by her ear 0-420; street lamps left and right from 300, every 34 | |
| S1 | steam tram comes up the street (place of `31c_tram.js`), a puff every 8, two strokes of its bell at 384, 392; she flies over it | 450 |
| S2 | under the arches | 780, 1075 |
| S2 | paddle boat on the right (place of `32e_canal_boat.js`), a blade every 16 | 752-1104, nearest where she overtakes it |
| S2 | hanging railway, a joint every 32 | 864-1300 |
| S2 | swing bridge unlocks, a tooth every 16, thud | 960, **1152** |
| S2 | the lock houses blow steam every 32 | 840-968 |
| S3 | hammers, right 1248 + 64k, left 1280 + 64k; last 1888 and 1856 | nearest 1640-1760 |
| S3 | ladle pours; rolling mill | 1536-1700; 1690-1850 |
| S4 | a tooth every 16, each of the great wheels at its own place with its own voice (`10z_blocks.js`); the engines in the nave, one every 8, 2016-2312; between the spokes 2296; steam every 48 (the crank turns in 96); pendulum fastest at 2048 + 192k | she passes it 2390-2570 |
| S5 | screws of the striped ship and of the freighter; west ship casts off, east ship casts off; winches, gulls | 2790-3110, 3040-3330; 3232; 3360 |
| S6 | the whale: fins 3488 + 96k, calls and blows (its course is read out of `36z_high_scene.js`); a flock of thirteen, a stroke every 32, 3424-3920; the second blow dull, far off on the right; she passes a cloud | 3680, 4064; cloud 3930-4070 |
| S7 | outside: cascades, water wheels (a bucket every 16), falls from the aqueducts (`37h`, `37i`) | 4040-4180, 4430-4720 |
| S7 | in and out of the palm house; three fountains in the pond at 62, 99, 136 m, four watering machines (`37z_garden_scene.js`), brass birds (heard, not drawn), the butterfly beside her every 48 | 4160, 4451 (read from the way) |
| S8 | the escapement every 16, hatches, doves, nine of which stay beside her, steam at every stroke, twelve small bells | 4544 on; 4928-4952; 4960; 4960 + 32k; 4976-5390 |

Measured: of 50 moments of the places all but one (the last breath of wind under the ringing chord) stand above the music in at least four of 24 bands, most in ten or more; no step that looks like a click. Not measured and not known: whether one recognises each thing by ear, and whether the whole is too full.
