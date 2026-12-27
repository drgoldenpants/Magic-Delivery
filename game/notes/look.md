# The look: what lies over the video

One world with the film: the letter of V 4600. Cream paper, red wax with the bow, straw gold, ink of night blue. Sheet of all screens: `look.jpg`.

- `css/look.css` comes after `css/shell.css`, works on the markup of `index.html` as the shell has it, and also decides **where** things lie (the picture included: upright a little above the middle, so that title and stamps have their place over it and the letter under it).
- `img/title.svg`: exactly the strokes of `ENDLET` (src/69k), as curves; a breath of night under the white, for bright skies. `img/cat.webp`: the cat of V 5528, drawn by the film's own code and cut out; on the last screen it sits to the pixel where it sits in the film. It is not on the start page: there the cat itself is in the picture.
- Stamps, seal, sparks, signs: drawn by `tools/game/look_pictures.py`. Empty stamp: only an edge and a pale bow; the one being looked for has a gold edge.
- Type: Andika (made for children learning to read) for clues, Averia Serif Libre Bold for names and buttons. Both SIL Open Font License 1.1, as files: `img/fonts_licence.txt`.

Classes of the shell it uses: `.is-right .is-wrong .is-soft` (tap mark), `.is-good` (toast), `.is-found .is-now` (stamps), `.is-on` (Faster), `.is-off` (sound), `.is-wait` (loading in the flight).

## Tools

    python3 tools/game/look_title.py game/play/img/title.svg            needs shapely, numpy
    python3 tools/game/look_pictures.py game/play/img
    node tools/game/look_cat.mjs <built page> <folder>; python3 tools/game/look_cat.py <folder> game/play/img/cat.webp
    node tools/game/look_shots.cjs <stills> <out> '' '' [play folder]   all states in seven windows, and what does not fit
    node tools/game/look_live.mjs 390 844 <out> touch                  the running page with real clips
    python3 tools/game/look_sheet.py <out> game/notes/look.jpg

## Measured

Contrast: clue 13.8, "To" 7.2 to 9.5, hint 11.4, red buttons 6.1, Faster (on) 9.8; title over night, morning and clouds: 4.3 to 4.7 in the middle, 3.0 at the worst spot (large letters need 3).
Windows 390x844, 844x390, 1440x900, 820x1180, 568x320, 360x640, 2560x1080: nothing outside, touch targets at least 44 px, no text under 14 px. Only at 568x320 does the letter with a hint touch the stamps, and "One moment" the small letter.
The only repeated change of light is the glimmer: one soft swell in 2.8 s. With prefers-reduced-motion it stands still, and sparks only show and go.

## Open

- Run with main c2de0b9 (shell, tracks) and the real clips in Chromium, 1440x900, and 844x390 and 390x844 with touch: start, letter, strip, glimmer, wrong tap, right tap, stamp, last screen, play again; no errors, looked at on stills. Not seen in motion, not on a real phone, not in Safari or Firefox.
- The start picture is the first still of claude/start; if she moves to another place, the title (left 52 % of the picture) and the button (left, middle at 21 %) may have to follow.
- On a phone lying on its side the line "Read the clue ..." is left out (for screen readers it is there): no room beside her.

## Where things lie, after the tester's first report (items 4, 6, 8, 10, 11)
Measured with `node tools/game/test_cover.mjs`; free places found with `python3 tools/game/look_place.py` (map of the picture, or one rectangle, against the click tracks).
- Upright (390x844, 360x640, 820x1180): nothing lies over any of the five things any more. Faster stands upper left beside the round buttons; what is said in passing lies below the strip, and above the picture while the letter is open; on short phones the letter has its flap at the side and the hint beside the button and stays below the picture.
- Phone on its side: strip and letter lie in the upper left corner of the picture (strip: under 2 % of anything), Faster in the dark right edge, passing lines lower left (at most 25 % of the train, 19 % of the plane, 2.5 seconds). In the round of the train the letter lies lower left instead (`:has(.is-now[data-id=train])`): the train comes through the upper corner. Reopened just before the train has gone it still covers 63 % (68 % with hint) of it, for 5 % of the round.
- Wide windows: passing lines lie under the stamps (2 % of the train at most, before up to 32 %). Letter and strip unchanged, lower left.
- A new thing needs a look at these places again: run both tools. If it passes the upper left corner, name it beside the train in look.css.
- All pictures needed later are fetched with the start page (`.game::after`), about 100 KB.
