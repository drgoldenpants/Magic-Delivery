# The air of level 2 (`l2/src/1*_air*.js`, `2*_air*.js`): names, first version

`h` = hour of the day (`L2.clock(n)`), `cam`/`pcam` as `mkCam` makes them (now / half a picture before). Everything is a pure function of n and h.

| name | what |
|---|---|
| `L2AIR.day(h)` | everything the hour decides: `key, keyC` (the light that gives form: moon, from the first grey on the sun; both dark where they take turns), `sun, sunC, az, el`, `sky, hor, gnd`, `dome`, `stars`, `haze`, `low`, `mist`, `cloud` |
| `L2AIR.light(h)` | the same in the form of `L2.light`: `{sun, sunC, sky, hor, gnd, fog, fogC, exp}`. Meant to be used by the core as it is |
| `L2AIR.clear(d, h)` | clear sky in direction d, linear colour, in JS; `airClear(d)` in GLSL (`G_AIRSKY`, uniforms `L2AIR.uSky(day)`) |
| `L2AIR.sky(n, h, cam, pcam)` | draws dome, stars, sun and clouds into the bound target (colour; velocity, distance 0) where nothing solid stands. After the solid things, before the air |
| `L2AIR.air(n, h, cam, pcam, env, {lamps})` | haze of the distance, thin fog in the streets with the light of the lamps in it, sea of mist, single clouds, laid over the solid picture. Reads the distance in `env.tex[1].z` = `length(eye - point)`, 0 = sky. After the solid things and the sky. `lamps`: `[{p, col, r}]`, all of them; it takes the nearest 16 and lets the next one go dim before it drops out |
| `L2AIR.steam(n, h, cam, pcam, env, list, {lamps})` | draws the steam. After `L2AIR.air`, before glass and additive lights. Returns how many puffs |
| `L2AIR.puff(list, {p, r, v, rot, seed, dens, age, col, sun, amb, hot})` | one puff (`c.steam` can hand its things straight on) |
| `L2AIR.plume(list, n, {...})` | a whole plume, a pure function of n, see below |
| `L2AIR.room({c:[x,y,z], h:[hx,hy,hz], ry})` | a hall: no fog and haze from outside in it. At most 4 |
| `L2AIR.cloud({p, r, seed, from, to, f, dens})` | a single cloud about r metres wide near her way (S6: the whale dives through one); `f(n)` -> place if it moves by itself. At most 6 seen at once |
| `L2AIR.veil(p, eye, day)` | 0..1: how much of a point still comes through mist and street fog. For halos of lamps and sparks, which are drawn after the air: multiply their light by it |

## Order in a picture
solid things -> `L2AIR.sky` -> `L2AIR.air` -> `L2AIR.steam` -> glass, additive lights -> her -> post

## Plumes
`L2AIR.plume(list, n, {p, dir, v, tau, r0, r1, life, rate, rise, wind, turb, on, col, dens, sun, amb, hot, seed})`
- `p`: place `[x,y,z]` or a function of the picture: a tram or an airship leaves its steam behind where it was. `dir` too.
- `v` speed at the mouth (m/s), `tau` how soon the air stops it (s), `r0`, `r1` radius at the mouth and at the end (m), `life` (s), `rate` puffs a second, `rise` how fast it climbs, `wind` share of the wind (0 in halls), `turb` how far it wanders (m).
- `on(n)` 0..1: how much comes out, for valves and strokes of a piston.
- `col` [1,1,1] is steam, [.4,.38,.38] smoke. `sun`, `amb`: share of sun and sky that gets there (in a hall `sun:0, amb:.2`); lamps and fire in `lamps` light it by themselves. `hot`: own glow at the mouth.
- Guide: chimney `{v:3, tau:.7, r0:.5, r1:7, life:7, rate:2.6, rise:1.6, dens:.8}`; valve `{v:9, tau:.5, r0:.25, r1:2.4, life:2.6, rate:18, rise:.6}`. Every plume needs a `seed` of its own.
- Cost: 1700 puffs in one picture add under half a second at 960x540. What fills the picture close to the eye costs most.
- Far plumes: `rate` small, `r1` large.

The sun: comes up at 14 degrees right of -z at about 6:05, at 6:40 it stands at 24 degrees, 6 high; 8:00: 54, 20 high; 10:15: 110, 43 high; 12:00: 164, 58 high. So she flies towards the first grey over the canal and into the sunrise out of the engine's tower.

## In the core (l2/src/21_air_wire.js)
- The core takes light, sky, air and steam from `L2AIR` by itself. The hour is `L2.CLOCK` (00_core.js): sunrise at about picture 2150 (14 degrees right of -z), at 2720 the sun stands low over the sea of mist before her, 12:00 at 4960.
- `l2fog(vec3 c, vec3 p)` (GLSL): the colour c at the place p with all the air before it, haze, street fog and sea of mist, not in halls. For what is drawn after the solid things (glass, glow). For solid things use `l2air` of the core, the air comes over them afterwards in one go.
- `c.steam({p, r, dens, col, seed, age, fray, sun, hot})`: `age` in seconds turns the puff slowly, `fray` 0..1 how far it has come apart (from .1 at a mouth to 1 at the end).
- `c.plume({...})`: the whole plume of `L2AIR.plume` above, without list and n. Best choice for everything that blows steam.
- The sun reaches steam only where the shadow maps let it, so plumes light up in the beams of a hall. Halls (`L2.room`) give it their own light (`amb`) and take the sky away.
- Sea of mist: begins to rise at 2150, top at 119 m between 2720 and 3300, gone by 4150. Its crowns reach 25 m higher.
