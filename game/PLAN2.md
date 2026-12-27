# Version 2 of the game (the owner's wishes, 27 December)

The owner's words: "make it so you can complete multiple challenges in 1 go. Make game full screen. On mobile make it portrait. You have to press at the exact place to complete the challenge not just spam, you only have 10 tries in the whole video sequence. There are power ups that can be bought at the title screens. Start with 1 which is slow time. This will let you slow time for a brief period so you can click things that would otherwise move by too quickly."

What PLAN.md says about pictures, clips, tracks and joins stays. This file wins where they differ.

## One flight, up to five deliveries
- A flight runs from V 0 to the end. One letter at a time: always the next thing ahead that is not delivered yet. When it is delivered or has gone by, the next letter comes.
- Right tap: `do_<id>` as before, it ends in the full swirl, then `back_<id>`: the swirl opens on the flight again, and the flight goes on in the next piece at picture `join`. (New clips: back_train, back_flowers, back_liner, back_plane.)
- Not tapped: the flight simply goes on, flight_1 > flight_2 and so on. No portal.
- Driver tapped: flight_6 as before. All five delivered: "stage complete". Otherwise the result: which are missing.
- Driver not tapped: `miss_driver` > `home` > result.
- What is delivered stays delivered. The next flight asks only for what is missing; delivered things are flown past.

## Ten tries in a flight
- Every tap on the picture costs one try, right or wrong. Taps on buttons, on a letter, or during do_/back_/home cost nothing. The number left is always to be seen.
- The tap must be on the thing itself: no added margin beyond 6 px on a phone, 0 with a mouse. A new flight begins with ten again.
- No tries left: say so, fly on at 3x to the next branch point, there `miss_<id>` > `home` > result.

## Stars and the shop
- Stars are earned in the game only, never with money: 10 for each new delivery, and at the end of a flight with a new delivery 1 for each try left.
- Title page: a small shop. One thing in it: "Slow time", 15 stars, at most 3 carried. A new player begins with 15 stars, enough for one.
- Slow time: a button with the number carried, usable in the flight only. The film runs at 0.4x for 5 s of real time, softly in and out (0.3 s), sound goes along. Shown by a ring that runs out. Not during do_/back_/home, never past a join: it ends in time.
- Stars, slow times, deliveries are kept between visits (old saved games are taken over).

## Full screen
- The picture fills the window in every shape, nothing dark beside it (cover). The start button also asks the browser for full screen; where that is refused (iPhone, frame), the page fills what it has. Buttons, letter, stamps, tries lie over the picture and keep off the thing of the round.
- Phone: portrait is the normal way to hold it. The picture is as high as the screen, and a window as wide as the screen moves softly along it (`tracks/pan.json`: for every clip the middle of the window, share of the width, one number for every 3rd picture). The girl stays in the window, and the thing of the round comes wholly or for the most part into it while it may be tapped. Landscape goes on working.
- Hits are reckoned in the picture, after the move of the window.
- Later perhaps: a flight drawn in portrait. Being tried on stills.
