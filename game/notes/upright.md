# The flight upright: a study with stills

Sheet: `upright.jpg`, 16 pictures of the film (number = picture V), 9:16. Nothing in `src/` is changed for it, nothing is in the game.

How: `tools/upright/page.mjs` makes a second page out of the built one, in which every camera sees 1/3 more (lens x 0.75); `tools/upright/draw.mjs` draws the wide picture 1280 high and keeps a strip 9:16 of it. So the middle three quarters of the height are the film's picture, above and below there is more sky and ground, and she is as large as in the film.

What was looked at
- All 16 wide pictures against the film (854x480 against the middle of 1138x640): mean difference 2.3 to 7.1 of 255. By eye the same picture; what differs is the vignette, glow and streaks, sparks and spray.
- The new parts above and below have no holes in these 16 pictures.
- The strip follows her. Beside the train (480, 600), the liner (2100), the airliner (3180, 3250) and the red car (4300) its place was chosen by hand so that both can be seen. In 4300 she and the car do not both fit whole. A film needs a table of the strip's place, softly moved.

Not known
- Stills only: nothing was looked at in motion, and 16 of 5562 pictures are few. Things made for the wide picture's edges (letter, map, start and end) were not looked at.
- `STRIP=1` (reckon only the strip) does NOT work: the world stays black in 60, 330, 480, 3180, 3250 and 3800. The times measured with it are worth nothing.
- One browser that has drawn about four worlds at 2276x1280 runs out of graphics memory with three of them side by side: a new browser for every part of the film.

Time (reckoned, not measured): the final of `do_train` took 6.1 s a picture on one machine (1920x1080, 3 browsers, starts included). 2276x1280 has 1.4 times as many pixels, so about 8 to 9 s a picture, 12 to 14 hours for 5562 pictures on one machine, about 3 hours on five; the acts of the game would come on top.
