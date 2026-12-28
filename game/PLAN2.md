# Version 2 of the game (the owner's wishes, 27 December)

The owner's words: "make it so you can complete multiple challenges in 1 go. Make game full screen. On mobile make it portrait. You have to press at the exact place to complete the challenge not just spam, you only have 10 tries in the whole video sequence. There are power ups that can be bought at the title screens. Start with 1 which is slow time. This will let you slow time for a brief period so you can click things that would otherwise move by too quickly."

What PLAN.md says about pictures, clips, tracks and joins stays. This file wins where they differ.

The owner, a little later: "If you run out of clicks you have to wait for the whole sequence to end. Every time it will run the whole sequence." And: "Don't port back if an object is retrieved."

## One flight, always whole, up to ten deliveries, no portal in it
- Every flight runs from V 0 to the end of flight_6 (the title). Nothing cuts it short, nothing jumps back, there is no Faster button.
- One letter at a time: the next thing ahead that is not delivered yet. When it is delivered or has gone by, the next letter comes.
- Right tap: `do_<id>`. It begins at B as before and does its act, but it has NO portal: after the act everything that was added goes softly back to nothing, she and the eye are again where the film has them, and the last picture is film picture `join`-1. The flight goes on in the next piece at `join`. The film's clock runs through the clip (slowed if needed), never back. stage1.json: `"do_train":{"n":..,"join":..}`.
- Not tapped: the flight simply goes on, flight_1 > flight_2 and so on.
- Driver tapped: flight_6 as it is, with the letter. Not tapped: `pass_driver`, the same stretch of film without the letter: she flies past, and it joins flight_6 at `join`. Until it is there: flight_6.
- At the end: all ten delivered = "stage complete", otherwise the result with what is missing. "Fly again": `home` (she comes out of the portal to the beginning), then flight_1.
- What is delivered stays delivered. The next flight asks only for what is missing.
- `miss_*` and `back_*` are not needed.

## The clue: like the answer in a magic 8 ball
The owner: "make the clue at the beginning look like a magic 8 ball effect with text only, no background. It appears after you start the game, small text at the bottom middle of the screen."
- No letter, no strip, no paper, no button, no triangle: only words, small, white, at the bottom in the middle of the window, on one line where it fits, else two, above the safe area.
- The owner: "The clue is always 1 sentence long and a few words." So one sentence of at most about 7 words (stage1.json `clue`), nothing else: no "To: ...", no hint line.
- They rise out of the deep like the answer in the ball: at first dim, blurred, a little smaller and tilted, swaying as in thick liquid, then they come up to the glass and are sharp; after that they float almost not at all. Leaving: they sink back the same way. About 1.2 s up, 0.8 s down. Text only: transform, opacity, blur of the letters.
- The first clue comes when the game has started (picture 12 or so of flight_1), and stays until its thing is delivered or gone by; then it sinks and the next one rises. A tap on the words does nothing special: it is a tap on the picture below.
- Readable over a bright sky and over snow-white foam: only by a soft dark edge of the letters themselves, no plate.

## Nothing lies over the flight, but two small things
The owner: "There is no HUD in the game, just a little number shown on top right how many clicks you have left, and a symbol for the power up with the number of usages left."
- During the flight only: top right a small number (clicks left) and beside or below it the small symbol of slow time with the number left (it is the button for it: small to see, but the touch area at least 44 px). And the clue at the bottom. Text and symbol without plates, with a soft dark edge like the clue.
- No stamps, no sound, home or full-screen button, no slips of paper with sentences, no Faster. Sound and full screen are set on the title page. The owner: "When you press, it appears as a tiny circle on the screen." So every press shows one tiny circle exactly where it was pressed (about 14 px across, thin line, soft dark edge, at once, gone after half a second), white; for a right press the same circle in gold. No big light, no sparks. Besides that only the sound, the number going down and the clip. Escape on a computer goes to the title page.
- Stamps, Jiji Chow, shop: only on the title page and the result page.

## Ten things, each clue harder than the one before
The owner: "Make it 10 items per level. Each clue for the items becomes more difficult." In the order of the flight; from and B are first values, the tracks helper settles them (windows must not overlap, at least 3 s from the clue to the last moment, more where the film allows):

| # | id | from | B | clue | what counts |
|---|---|---|---|---|---|
| 1 | washing | 12 | 210 | We hang on a line to dry. | the coloured cloths on the line |
| 2 | train | 296 | 624 | I breathe clouds, but I'm no dragon. | the train |
| 3 | glow | 880 | 1120 | I'm a flower that shines in the dark. | any of the violet shining flowers in the blue wood |
| 4 | flowers | 1242 | 1440 | I'm a pink blanket nobody sewed. | the pink ribbon on the hill |
| 5 | liner | 1942 | 2123 | I'm a white town without streets. | the great white ship |
| 6 | wave | 2345 | 2480 | I stand up only to fall down. | the breaking crest of the great wave, not all the water |
| 7 | plane | 3105 | 3262 | Hundreds sleep in me above the rain. | the airliner |
| 8 | balloons | 3655 | 3780 | Let me go and I'm gone forever. | the bunch of balloons |
| 9 | moon | 3790 | 4170 | All my light is borrowed. | the moon |
| 10 | driver | 4184 | 4480 | I hurry all night and arrive nowhere. | the red car with its driver |

A right tap on a thing without a do_ clip: gold circle, sound, next clue; the flight goes straight on. do_ clips for washing, glow, wave, balloons, moon come later; then the flight is cut at their B too.

## Ten tries in a flight
- Every tap on the picture costs one try, right or wrong. Taps on buttons or during do_ cost nothing. The number left is always to be seen.
- The tap must be on the thing itself: no added margin beyond 6 px on a phone, 0 with a mouse. A new flight begins with ten again.
- No tries left: say so; the flight goes on to its end at normal speed, taps do nothing.

## Jiji Chow and the shop
The owner: "You can earn tokens called Jiji Chow, look like cat food, every playthrough, which you use to buy power ups." (There are no stars.)
- The token is a piece of cat food: a small crunchy biscuit shaped like a fish, warm brown, drawn; it is always shown with its number ("Jiji Chow 12").
- Every flight that is flown to its end earns: 5, and 2 more for each delivery made in it. Shown on the result page: the biscuits drop into a bowl one after the other, the cat beside it. Only earned in the game, never with money.
- Title page: a small shop. One thing in it: "Slow time", 10 Jiji Chow, at most 3 carried. A new player begins with 10, enough for one.
- Slow time: a button with the number carried, usable in the flight only. The film runs at 0.4x for 5 s of real time, softly in and out (0.3 s), sound goes along. Shown by a ring that runs out. Not during do_/home, never past a join: it ends in time.
- Jiji Chow, slow times, deliveries are kept between visits (old saved games are taken over).

## Full screen
- The picture fills the window in every shape, nothing dark beside it (cover). The start button also asks the browser for full screen; where that is refused (iPhone, frame), the page fills what it has. The two small things and the clue lie over the picture.
- Phone: portrait is the normal way to hold it. The picture is as high as the screen, and a window as wide as the screen moves softly along it (`tracks/pan.json`: for every clip the middle of the window, share of the width, one number for every 3rd picture). The girl stays in the window, and the thing of the round comes wholly or for the most part into it while it may be tapped. Landscape goes on working.
- Hits are reckoned in the picture, after the move of the window.
- Later perhaps: a flight drawn in portrait. Being tried on stills.

## Decided after the first whole flights (test report 4)
- What is right by eye counts. A thing counts from the moment it can be seen (`from`) until it is gone (`until`, may lie after B). Tapped before B: the act begins at B. Tapped after B: delivered, no act.
- Things of the same kind count (every racing car for the driver, every big white passenger ship for the liner, all the pink).
- A tap is judged against the last 6 pictures shown (0.2 s): hand and touch are that late. Margin as before: 0 mouse, 6 px finger.
- No clue while an act runs; the next one rises when she is back in the flight.
- The five later things get acts too (glow first); the flight is cut at their B then.

## Title page and store, the owner's wishes of 28 December (they win over what stands above)
- The title page is the owner's own anime picture, `img/title.webp` (28 December: "use this image"): the same lane the film begins on. When she takes off it gives way to the film (`.poster`). Under it lies `start_loop`, 240 times the same picture, only so that the page's order stays as it was.
- The button says "Fly" in the lettering of the title, glowing, nothing behind it: `img/fly.svg` (`look_title.py <out> Fly`). Also on the result page.
- The store: a small icon in the lower right corner opens it. It looks like an artistic old-time shop and has no words: jar = purse, watch and snail under glass = slow time, tag = price, three hooks = what she carries, slate = how biscuits are earned. The shop is the owner's own picture, `img/shop.webp`; what stands in it: `tools/game/look_store.mjs`. Words only for screen readers.
- A public link for playtesters that follows the game as it grows.

### Title page, the owner's wishes of 28 December, second part
"remove fly when you click on the character the game starts. when you hover over the character she glows"; "do a loop animation for title screen, things moving around, wind blowing, girl is moving, with background parallax".
- No Fly on the title page any more. The girl is the start button (`.btn.start`, her outline); mouse or keyboard on her: golden glow. Touch screens have no hover, so there she glows softly by herself, up and down. The result page keeps its Fly.
- `js/title.js` draws the picture anew 30 times a second (WebGL), loop 12 s: near things shift more than far ones (slow sway, and the mouse), wind from the right in grass, leaves, washing, smoke, petals; the mill turns; she waves, breathes, blinks; hem moves only sideways. Layers from the owner's picture: `tools/game/look_layers.py`. Without WebGL or with "less motion": the still picture and the glow.

### One clue, and looking round, the owner's wishes of 28 December (they win over what stands above)
"on the phone you can drag around to view different parts of the image. the clue should only be for something later on and only 1 clue at the beginning shows".
- One clue in a flight: it rises at the beginning (picture 12), is up for 9 s with its rising, sinks, and no other comes. It is for the first thing not delivered yet, in the order of stage1.json, that comes 7 s after the start or later (`from` >= 210): never the washing, unless nothing else is left.
- Everything else not delivered yet counts too when it is tapped, without a clue: several deliveries in one flight stay possible.
- Where part of the picture lies beyond the window (upright phone): a press that moves draws the picture along and costs no click; one that stays is a click, reckoned for the moment the finger went down. The window stays 3 s where it was drawn, then it glides back to its own way (`tracks/pan.json`). The same on the title page; a drag that begins on the girl does not start the game.
