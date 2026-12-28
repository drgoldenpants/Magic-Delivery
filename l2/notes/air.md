# The air of level 2 (`l2/src/1*_air*.js`, `2*_air*.js`): names, first version

`h` = hour of the day (`L2.clock(n)`), `cam`/`pcam` as `mkCam` makes them (now / half a picture before). Everything is a pure function of n and h.

| name | what |
|---|---|
| `L2AIR.day(h)` | everything the hour decides: `key, keyC` (the light that gives form: moon, from the first grey on the sun; both dark where they take turns), `sun, sunC, az, el`, `sky, hor, gnd`, `dome`, `stars`, `haze`, `low`, `mist`, `cloud` |
| `L2AIR.light(h)` | the same in the form of `L2.light`: `{sun, sunC, sky, hor, gnd, fog, fogC, exp}`. Meant to be used by the core as it is |
| `L2AIR.clear(d, h)` | clear sky in direction d, linear colour, in JS; `airClear(d)` in GLSL (`G_AIRSKY`, uniforms `L2AIR.uSky(day)`) |
| `L2AIR.sky(n, h, cam, pcam)` | draws dome, stars, sun and clouds into the bound target (colour; velocity, distance 0) where nothing solid stands. After the solid things, before the air |
| `L2AIR.air(n, h, cam, pcam, env, o)` | coming: haze, fog in the streets, sea of mist, near clouds, over the solid picture (reads distance = `length(eye - point)`) |
| `L2AIR.puff`, `L2AIR.plume`, `L2AIR.steam` | coming: steam (what `c.steam` calls) |
| `L2AIR.room({c, h, ry})` | coming: boxes in which there is no outside fog (halls) |

The sun: comes up at 14 degrees right of -z at about 6:05, at 6:40 it stands at 24 degrees, 6 high; 8:00: 54, 20 high; 10:15: 110, 43 high; 12:00: 164, 58 high. So she flies towards the first grey over the canal and into the sunrise out of the engine's tower.
