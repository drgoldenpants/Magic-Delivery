# The beat of the city

**One pulse = 16 pictures** (0.533 s, 112.5 a minute), from picture 0 to the end, never faster or slower: the whole city goes by one clock. A pulse falls on every picture with `n % 16 == 0`. Half a pulse is 8 pictures. Only the number of pulses in a bar changes from place to place.

Nobody has to move everything in time. But what strikes, swings, turns or puffs near her should use a number below; then picture and music belong together without anyone listening. Source: `l2/sound/beat.py`; all bars with their pictures: `l2/notes/bars.csv`.

| part of the music | pictures | a bar | bars | feeling |
|---|---|---|---|---|
| S1 roofs | 0-576 | 48 (3 pulses) | 12 | music box and clockwork |
| S2 canal | 576-1248 | 96 (2 x 3 pulses) | 7 | rocking, a boat song |
| S3 foundry | 1248-1952 | 64 (4 pulses) | 11 | hammers, low strings |
| S4 great engine | 1952-2720 | 96 (3 slow beats of 32) | 8 | great slow waltz |
| S5 sky harbour | 2720-3392 | 64 (4 pulses), the last 96 | 9 + 1 | sunrise, open and wide |
| S6 high air | 3392-4160 | 96 (2 x 3 pulses) | 8 | light, floating |
| S7 glass garden | 4160-4640 | 48 (3 pulses) | 10 | woodwind-like, small and warm (she goes in at 4160, out at 4451) |
| S8 rise | 4640-4960 | 64 (4 pulses) | 5 | to the clock, step by step |
| S8 noon | 4960-5344 | 64, a stroke every 32 | 6 | the twelve strokes |
| S8 calm | 5344-5400 | - | - | it rings out |

This fits the third version of the way (`10_way.js` of 28 December). The music changes some pictures away from the edges of the stretches, where she goes in or out of a place. That is meant: she sees the next place before she is in it.

## Numbers for the things that move
`turn` = one full turn, in pictures. phase 0 at the picture named.

| where | thing | in time |
|---|---|---|
| S1 | clockwork in the shop windows, small escapements | a jerk every 16 |
| S1 | steam tram | driving wheels turn 32; four puffs a turn = one every 8 |
| S2 | paddle boat | a blade meets the water every 16 (12 blades: turn 192) |
| S2 | hanging railway | wheels over a joint of the rail: every 32, two knocks 4 apart |
| S2 | swing bridge | unlocks 960, turns until 1152, a tooth every 16, stops with a thud **1152** (as built in `32c_canal_bridges.js`) |
| S3 | great hammer A | strikes at **1248 + 64k** |
| S3 | great hammer B | strikes at **1280 + 64k** (between A) |
| S3 | small trip hammer C | strikes at 1256 + 16k |
| S3 | ladle | tips from 1504, pours 1536-1696. Hammers A and B: last strokes 1888 and 1856; from 1888 only the hot air |
| S4 | **pendulum, 40 m** | to and fro in **384** pictures. Ends of the swing at 1952 + 192k, lowest and fastest point at 2048 + 192k: `angle = A * cos(2*PI*(n-1952)/384)`. A free pendulum of 40.7 m really swings like that |
| S4 | teeth | wheels that mesh have the same tooth speed: **one tooth every 16 pictures** for the great slow train (24 teeth: turn 384; 60 teeth: 960; 240 teeth: 3840), every 8 for a fast train. A tooth comes home at `n % 16 == 0` |
| S4 | pistons and cranks | turn 96, dead point at 1952 + 96k |
| S4 | governors | turn 32 |
| S5 | the sun's edge | comes over the mist at **2720**: here the music opens |
| S5 | airships cast off | 3232 and 3360. Propellers need no beat |
| S6 | ornithopters | a stroke of the wings every 32, each bird a few pictures off its neighbour |
| S6 | whale | fins 96 for one stroke, from 3488; it calls at 3680 and blows at 3680 and 4064; into the cloud at about 3872 |
| S7 | water wheels on the terraces, before and behind the house | a bucket passes the trough every 16 (`37i_garden_works.js`) |
| S7 | watering machines in the house | their clockwork clicks every 16 |
| S7 | butterflies | free; the red-gold ones may open the wings at 4160 + 48k |
| S8 | escapement and minute hand | a jerk every 16; planets of the orrery: turns 384, 768, 1536 |
| S8 | hatches | open 4928-4960; doves burst out at **4960** |
| S8 | **the twelve strokes** | **4960 4992 5024 5056 5088 5120 5152 5184 5216 5248 5280 5312** |

## Two things for the core
- **The clock must show 12:00 at picture 4960**, with the first stroke, not at 5400. `L2.clock` should reach 12.0 there and then nearly stand still (a minute at most until the end).
- The last stroke, 5312, is also the last chord. It rings over the 90 calm pictures.

If the way has to be changed (she meets the hammers later, the garden is longer), tell the sound: parts can be moved in steps of whole bars, single things in steps of 16. The pulse itself should stay.
