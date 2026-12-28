# The look, version 2

Files: `game/play/css/look.css`, `game/play/img/*`; tools `tools/game/look_*`. Pictures: `game/notes/look2.jpg` (version 1: `look.jpg`).
Loaded after `shell.css`. The shell owns the geometry of the picture (`.stage` = window, `.pic` = 16:9, covering); look.css owns the places of everything over it.

## Markup it dresses (settled with the shell helper)
- Flight, children of `.game`: `p.clue[data-text] > span.w` (`.is-leaving` 800 ms before `hidden`), `p.tries > span.num` (a new span on each change ticks; `.is-low` at 3 or fewer), `button.btn.slow > span.num + span.label` (`.is-on` and `--left` 1 to 0; `disabled`), `.tapmark` in `.marks` with `--x --y`, `.is-right` for gold, away after 500 ms; `.reticle`; `.loading.is-wait`.
- `.screen.start > h1.title, p.lead` (screen readers only), `ul.mail > li.item[data-id](.is-found) > .pic + .name, .btn.start, section.shop > p.purse, .ware (h2.name, p.about, p.have, .btn.buy), p.need`. The stamps are shown from the first delivery on.
- `.screen.done(.is-all) > h1.title, p.lead, ul.mail (.is-new), div.bowl > i[style=--i:n]` (one for each biscuit, up to 25), `p.won, .btn.replay, .btn.toshop`. The first biscuit lands at 1.3 s, then one every 0.13 s.
- `.tools > .btn.sound (.is-off), .btn.full`: only on start and result page. What belongs to version 1 is hidden.

## The clue, like the answer in a magic 8 ball
1.2 s up: a pale, blurred copy of the sentence (`::after`) comes out of the deep, small and tilted, swaying in three swings; the words themselves become sharp one after the other, not in order; a copy that is only a dark edge (`::before`) comes with them. Then it floats 2 px in 9 s. 0.8 s down, the same way back. Only transform and opacity move, the blur stands still. Reduced motion: it only fades in and out (checked).
Contrast against its own dark edge: 6.7 over the brightest picture of the flight (flight_4, picture 545), 10 to 13 elsewhere. Clicks left: 6.0 and more.

## Drawn (`python3 tools/game/look_pictures.py game/play/img`)
Ten stamps and the empty one, wax seal, dust, pocket watch, biscuit `chow.svg`, `bowl.svg` and its front `bowl_front.svg` (lies over the biscuits), signs for sound and full screen. Title: strokes of the film's lettering (`look_title.py`). Cat: from the film (`look_cat.*`). Fonts: Andika and Averia Serif Libre, both OFL, `img/fonts_licence.txt`.

## Checked
`node tools/game/look_shots.cjs <stills> <out>`: every state in nine windows (390x844, 360x640, 360x740, 430x932, 844x390, 568x320, 1440x900, 820x1180, 2560x1080): nothing outside the window, no touch area under 44 px, no text under 14 px, nothing over anything else. Looked at on stills.
`node tools/game/look_live.mjs <w> <h> <out> [touch]`: the running page of claude/shell 0679ba9 with real clips and taps in 390x844, 360x640, 844x390, 1440x900: no errors, nothing outside or over anything else. That page still had five things and stars, so ten stamps, biscuits and bowl were seen only in the tool's own markup. In 1440x900 the tap for a right press came too late there, so no gold circle was seen in that size.
Not checked: motion by eye, a real phone, Safari, Firefox.
