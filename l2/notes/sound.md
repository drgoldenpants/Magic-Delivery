# Sound of level 2

State 28 December: **rough music for the whole run**, `l2/sound/music.mp3` (180.0 s, 192 kbit, -16 LUFS). The sounds of the places come next, when the way is settled. **Nobody has heard it; everything here is measured, not listened to.**

- `l2/sound/beat.py`: the pulse, 16 pictures; for the pictures see `beat.md`, `bars.csv`.
- `l2/sound/instr.py`: the instruments, all computed: music box, celesta, harp, glass bells, strings (groups of players), soft brass, flute, reed, oboe, drum, hammer, anvil, escapement, great bell.
- `l2/sound/music.py`: the score. `python3 l2/sound/music.py` makes the mp3 anew in half a minute.
- `l2/sound/check.py l2/sound/music.mp3`: the measurements.

One tune of 8 bars, made for this, goes through all places. It was invented without a model; whether it reminds somebody of something, only a listener can say.

| part | key | what |
|---|---|---|
| S1 | D minor | something is wound up, an escapement ticks, the music box plays the tune; low strings creep in |
| S2 | G minor | boat song: harp, a reed; iron and low strings while the bridge turns, a thud at 1056 |
| S3 | D minor | steam hammers and anvil are the rhythm, low strings run, the tune in the horns, higher strings from the pouring on |
| S4 | D minor | the great slow waltz: the tune twice as slow in the strings, bass on one, wheels on two and three |
| S5 | D major | the sun: a new broad melody of horns and strings, harp |
| S6 | A major | flute and glass bells, thin and high; the whale calls (3680, 4064) |
| S7 | G major | flute, then oboe with the tune, a reed below, plucked bass |
| S8 | D major | to the clock in five bars: the first three notes of the tune, each time higher; twelve strokes, each a D, the tune in long notes above; the last stroke is the last chord; the little box once more |

Measured: exactly 180 s in Chromium; hammers and strokes begin within 0.1 picture of their place; all strokes 146.8/293.7/587.3 Hz (D); in nearly every bar the strongest notes are those of its chord and of the tune (read off by eye from a table); the tune is the strongest or nearly strongest voice in S1, S3, S4, S5, S7; it lies some dB under the rest in S6 (thin on purpose) and at noon (under the bell); no clicks; peak below -1.5 dB.

Not judged, because it needs ears: whether it is beautiful, whether the computed strings and winds sound pleasant, whether the balance is right on small loudspeakers, whether 112 pulses a minute feel right all the way.
