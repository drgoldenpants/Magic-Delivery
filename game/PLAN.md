# Magic Delivery: plan and common rules of the first stage

The main chat ("Magic Delivery") leads, looks at every branch and merges it into `main`. Everybody else has one job, one branch `claude/<job>` and touches only the files named for it below.

## The game

Start page with the girl and the cat -> Start -> clue (a delivery, told as a riddle) -> the flight runs -> the player taps the thing -> she does something with it -> a portal swallows her -> she comes out over the farm in the morning, exactly where the flight begins -> next clue. After five things: stage complete.

**Everything the player sees is video, joined without a cut.** V = film picture, 30 a second (V 0 = first picture of `game/media/flight_540p.mp4`).

    start_loop (repeats) -> start_go -> FLIGHT V 0 ... B --tapped--> do_<id> -> home -> FLIGHT V 0 ...
                                                     \--missed--> miss_<id> -> home -> FLIGHT V 0 ... (same clue)

Each thing has ONE branch point B, the end of the time in which it can be tapped. A tap before B is confirmed at once (light at the finger, a chime), the flight goes on to B (up to 2x fast) and there the interaction follows. Nobody tapped: at B the portal opens and takes her home. Things of other rounds just pass by.

| id | tap from | B | clue (first draft) | what she does (do_<id>) |
|---|---|---|---|---|
| `train` | 330 | 624 | I breathe white clouds, yet I am no dragon. I cross the valley on long iron legs. | she hangs a mail bag on the hook by the cab window; the whistle answers with a great ring of white steam |
| `flowers` | 1262 | 1440 | Nobody sewed this blanket. It is pink and white, and it lies on a hill for the bees. | she dips a hand in, takes one blossom, and the petals rise after her in a spiral |
| `liner` | 1975 | 2123 | A white town with a thousand windows. It has no streets, and tomorrow it will be somewhere else. | she tosses a parcel on to the open deck; the horn answers and paper streamers fly from the rails |
| `plane` | 3105 | 3262 | My wings are wide, but they never flap. I carry hundreds of dreamers over the clouds. | she knocks at a window; the blinds go up one after another, warm light behind them, the plane rocks its wings |
| `driver` | 4170 | 4480 | My red horse has four round feet and never eats hay. Bring me my letter, but do not ask me to stop! | the film goes on: she hands over the letter, thumbs up, fireworks, singularity, home at night, she waves, the cat writes the title: the end of the stage (`flight_6`, no new clip) |

The order of the rounds is the order of the table. `game/play/stage1.json` holds all of this for the page.

Usual things: a wrong tap only makes a small puff of sparks and a friendly line ("Lovely, but not for this parcel"), nothing is lost. Missed: the portal takes her home, same clue again. Hint: from the second try on, or when the thing is about to pass, a soft glimmer on it. Parts already seen: a button "Faster" (hold or tap) runs the flight 3x. The clue can always be read again.

### Clips

The flight is cut at the branch points, so every join of the game is the end of one clip and the beginning of the next: `flight_1` V 0-623, `flight_2` 624-1439, `flight_3` 1440-2122, `flight_4` 2123-3261, `flight_5` 3262-4479, `flight_6` 4480-5561 (the finale). `clips` in `stage1.json` lists what there is and how many pictures it has; `standin` says that it is not the real one yet. A clip that is missing is left out: without `start_go` the start goes straight to `flight_1`, without `do_<id>` or `miss_<id>` to `home`.
Now: the flight in 960x540 (from it better ones come later, same names, same numbers of pictures), `home` and `start_loop` are stand-ins from the film. `tools/game/cut_flight.sh`, `cut_piece.sh` made them.

## Files

    game/play/                 the game page, plain files, no build, no library: this folder is what gets published
      index.html  js/*.js      shell
      css/look.css  img/*      look
      stage1.json              the main chat
      tracks/<id>.json         click tracks
      media/<clip>.mp4         start_loop, start_go, flight_1..n, do_<id>, miss_<id>, home
      sound/<clip>.mp3         the same names
    src/69za_game.js           branches: GAME, drawBranch (the main chat)
    src/69zb_game_portal.js    portal, home, miss_*      src/69zc_game_start.js   start_loop, start_go
    src/69zd_game_train.js     src/69ze_game_flowers.js  src/69zf_game_liner.js   src/69zg_game_plane.js
    tools/game/draw.mjs        draws branches (the main chat)      tools/game/<job>*   your own helpers
    game/notes/<job>.md        what you did, what is open: short

No other file of the film is changed. If you must, ask the main chat.

**index.html in the root is never committed** (33 MB, and every branch would collide). Build your own: `node tools/build.mjs /your/scratch/page.html`, `node tools/look/syntax.cjs /your/scratch/page.html` must say `2 scripts ok`, and draw with `PAGE=/your/scratch/page.html`. The page may not grow over 32 MiB and has 260 KB left for all: a source file of the game stays below 25 KB; no new assets in `assets/`. All sources share one scope: wrap yours in a block and give new globals a name that begins with `GAME`.

## How a branch works

Read the head of `src/69za_game.js`. `GAME.add('do_train',{B:624,N:180})`, then wrap what you need, active only while `GAME.at('do_train')!=null`. Branch picture 0 is film picture B, drawn by the film's own code with the film's clock running on, so the join cannot be seen as long as **every change grows from exactly nothing at picture 0** with a soft beginning (first ~4 pictures practically the film's). Everything is a pure function of the picture number, also half a picture before (motion blur): no state, no Math.random.

A branch has two parts: the interaction (90 to 150 pictures) and the portal (the last P pictures; the portal's file gives one call for it; until it is there leave them out, and add the portal when main has it). The last picture of every `do_` and `miss_` clip is the swirl filling the whole picture; it is the same picture in all of them and it is the first picture of `home`.

## How a clip is made

Drafts: `node tools/game/draw.mjs <scratch> do_train:0-180 --size 640x360 --step 6 --jpg`, look at sheets. Final: draw at `--size 1920x1080`, `--mp4 game/play/media/do_train.mp4` writes 1280x720, 30/s, H.264 yuv420p, a key picture at least every 30, no sound in the file. All clips and the flight are made this way, so sharpness and grain agree at the joins. Drawing takes minutes until the first picture and 10-60 s a picture; run it in the background, 3 browsers on a 4 core machine. Compare picture 0 of the branch with `flight:<B>` drawn the same way: they must be equal.

Videos are silent. The sound is played by the page from `sound/<clip>.mp3`, 1:1 with the clip.

## Click tracks: `tracks/<id>.json`

    {"id":"train","from":330,"to":623,"step":2,"shapes":[ [[x,y,rx,ry,deg], ...], ... ]}

`shapes[k]` belongs to V = from + k*step: ellipses that together cover the thing; x, y middle, rx, ry half widths, all as shares of the picture's width (x, rx) and height (y, ry), 0,0 = top left; deg = turn clockwise on the screen. Empty list: not in sight. Between two entries the nearer one counts. No margin included: the page adds one of its own (at least 24 px on the screen).
Others that may be tapped by mistake: `tracks/other.json`: `{"<name>":{same fields}}` with names from `stage1.json` (`others`).

## Rules of the pictures

Girl and cat keep exactly their looks; she is normally seen from behind. Dress: hem just below the knee in flight, knees and above always covered, never lifts, opaque; plain childlike figure; camera never low. One shot: nothing pops up, fades or changes on the spot, no colour jumps, everything physically believable, clouds and light as in the film. No other people anywhere (no hands, faces or shadows at windows) except the helmeted racing driver. No lingering. Never more than 3 light changes a second over a quarter of the picture. Everything invented: no real brands, logos or persons.

## Rules of the work

Commit as `git -c user.name=Claude -c user.email=noreply@anthropic.com commit`. Push only to your own branch, early and often (the container is lost when idle). No pull requests. Only final small videos in the repo (a clip about 2-6 MB), no folders of pictures. Nothing private about the owner in the repo or in requests to outside services. Don't touch other repos.
Report to the main chat in few lines when something can be used, with branch and commit; say what you checked on stills or by measuring and what you did not. Nobody here can hear sound or watch motion: say so instead of claiming it.
