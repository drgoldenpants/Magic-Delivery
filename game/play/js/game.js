// The game: one whole flight, ten tries, deliveries, Jiji Chow, slow time, title and result page; everything that is not the picture itself.
var Shell = globalThis.Shell || (globalThis.Shell = {});

(async function () {
  const $ = s => document.querySelector(s), game = $('.game'), stage = $('.stage');
  const ui = { clue: $('.game>.clue'), tries: $('.tries'), slow: $('.btn.slow'), marks: $('.marks'), reticle: $('.reticle'), loading: $('.loading'),
    startPage: $('.screen.start'), donePage: $('.screen.done'), shop: $('.shop'), store: $('.btn.store'), counter: $('.counter'), shut: $('.btn.shut'), won: $('.won'), bowl: $('.bowl'), buy: $('.btn.buy'), need: $('.need'),
    sound: $('.btn.sound'), full: $('.btn.full'), start: $('.btn.start'), replay: $('.btn.replay'), toshop: $('.btn.toshop'), retry: $('.btn.retry') };
  const put = (e, s, t) => { const x = e.querySelector(s); t = String(t); if (x.textContent !== t) x.textContent = t; };
  const hide = (e, h) => { if (e.hidden !== h) e.hidden = h; };

  const debug = /^#debug/.test(location.hash);
  const base = (debug && (location.hash.match(/media=([\w./-]+)/) || [])[1]) || ''; // tester: another folder with media/ and sound/
  const phone = matchMedia('(pointer:coarse)').matches;
  // what the player can do
  const TRIES = 10, REACH = 6 /* px beside the thing that count with a finger; none with a mouse */;
  const FLIGHT = 5, DELIVERY = 2, PRICE = 10, FIRST = 10, CARRY = 3; // Jiji Chow: for a flight, for each delivery in it; slow time costs; a new player has; at most carried
  const SLOW = 0.4, SLOW_MS = 5000, SOFT_MS = 300, SLOW_LAST = 22 /* pictures before a join: at normal speed again */, SLOW_NEED = 45 /* as many must be left to begin */;
  const CLUE_FROM = 12, CLUE_MS = 9000 /* it is up so long, once in a flight */, CLUE_AHEAD = 210 /* pictures: its thing comes at the earliest 7 s after the start */, SINK_MS = 800, REST_MS = 1300 /* after a right tap nothing is counted: a double tap costs nothing */;

  // ---- progress
  let P = null;
  const KEY = 'magic-delivery-2', OLD = 'magic-delivery-1';
  const fresh = () => ({ found: [], chow: FIRST, slow: 0, sound: true, full: true, done: 0 });
  const read = key => { try { const s = JSON.parse(localStorage.getItem(key)); return s && Array.isArray(s.found) ? s : null; } catch (e) { return null; } };
  const count = (n, max) => Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0;
  let save = fresh();
  { const s = read(KEY), old = !s && read(OLD);
    if (s) save = Object.assign(fresh(), s, { chow: count(s.chow ?? FIRST, 1e6), slow: count(s.slow, CARRY) });
    if (old) Object.assign(save, { found: old.found, sound: old.sound !== false, done: count(old.done, 1e6) }); }
  const keep = () => { if (P) save.lead = Math.round(P.lead); try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };

  // ---- the parts
  let S;
  for (let k = 0; !S; k++) {
    try { const r = await fetch('stage1.json'); if (!r.ok) throw 0; S = await r.json(); } catch (e) {
      if (k < 2) { await new Promise(r => setTimeout(r, 700 * (k + 1))); continue; }
      put(ui.loading, '.label', 'The game could not be loaded.'); hide(ui.retry, false);
      await new Promise(r => ui.retry.addEventListener('click', r, { once: true }));
      hide(ui.retry, true); put(ui.loading, '.label', 'Loading'); k = -1;
    }
  }
  const G = Shell.Graph(S), rounds = G.rounds, ids = rounds.map(r => r.id);
  save.found = ids.filter(id => save.found.includes(id));
  const tracks = Shell.Tracks(n => 'tracks/' + n + '.json', ids);
  const view = Shell.View({ stage, pic: $('.pic'), graph: G, tracks, url: 'tracks/pan.json' });
  let lineKnown = false, little = phone || !!(navigator.connection && navigator.connection.saveData);
  const loader = Shell.Loader({
    // two sets of the same clips: media_s/ is for phones and slow lines; what is not there is taken from media/
    url: (n, s) => base + (s ? 'media_s/' : 'media/') + n + '.mp4', small: () => little, narrow: phone, budget: phone ? 110e6 : 220e6, probe: 'stage1.json',
    // stage1.json may tell the sizes in millions of bytes (mb, mb_s); else a guess from the length
    size: (n, s, sure) => { const c = G.clips[n]; return c ? (s ? c.mb_s : c.mb) * 1e6 || (sure ? 0 : c.n * (s ? 11e3 : 23e3)) : 0; },
    onchange: e => { // the first clip measures the line, before the big ones are asked for
      if (e.state !== 'ready' || lineKnown) return;
      lineKnown = true; if (!little && loader.speed && loader.speed < 1.5e6) little = true;
    },
    onmissing: n => { G.miss(n); plan(); }
  });
  const sound = Shell.Sound(n => base + 'sound/' + n + '.mp3');
  sound.set(save.sound);

  // ---- state
  let state = 'load', go = false, waitFor = null, pressed = 0;
  let left = TRIES, won = 0, news = [];      // of this flight: tries, Jiji Chow, deliveries
  let rest = 0;                              // ms after a right tap in which taps are free
  const V = () => G.isFlight(P.clip) ? G.clips[P.clip].from + P.pic : -1;
  const hit = r => news.includes(r.id);        // delivered in this flight; what an earlier one delivered is not asked for and has no act
  const exit = playable => G.exit(P.clip, P.pic, hit, playable || (c => P.holds(c))); // a side clip that is not here in time is left out
  const open = r => left > 0 && !save.found.includes(r.id);
  // One clue in a flight, at its beginning: for the first thing not delivered yet that comes only later on (in the order of stage1.json: each harder).
  // Is nothing else left but what is there at once, then for that
  let aim = null;
  const choose = () => { const open = rounds.filter(r => !save.found.includes(r.id)); return open.find(r => r.from >= CLUE_AHEAD) || open[0] || null; };
  // The next thing ahead that is not delivered; it counts with a clue or without. None in a clip beside the film, and none from a right tap to the act that follows it
  const nextAt = v => rounds.find(r => G.until(r) > v && !save.found.includes(r.id)) || null;
  function letter() {
    const c = P.clip;
    return state !== 'play' || !G.isFlight(c) || left < 1 || G.inside(c, P.pic).some(r => hit(r) && G.act(r, true)) ? null : nextAt(V());
  }
  // ... and what a tap is reckoned for: only in the flight itself
  const asked = () => rest <= 0 ? letter() : null;
  // the store: a slip of paper over the title page, opened by the small icon
  function store(open) {
    if (ui.counter.hidden !== open) return;
    hide(ui.counter, !open); ui.store.setAttribute('aria-expanded', open); (open ? ui.shut : ui.store).focus({ preventScroll: true });
  }
  const setState = s => { if (s !== 'start') hide(ui.counter, true); state = s; game.dataset.state = s; hide(ui.startPage, s !== 'start'); hide(ui.donePage, s !== 'done'); view.size(); show(); };

  P = Shell.Player([...stage.querySelectorAll('video')], {
    fps: S.fps, lead: save.lead, len: G.len, source: loader.source,
    pick: () => P.clip === 'start_loop' && !(go && ready()) ? 'start_loop' : exit().to,
    leave: () => exit().n,
    onlength: (name, n) => { wrongLength[name] = { file: n, stage1: G.len(name) }; if (debug) console.warn('wrong n in stage1.json: ' + name + ' has ' + n + ' pictures, not ' + G.len(name)); },
    onpic: pic, onshow, onend: finished, ontick: tick,
    onwait: n => { waitFor = n; },
    onblocked: () => {}
  });
  loader.hold(() => P.using());

  const wrongLength = {}, first = () => G.film('start_loop');
  // The title page is a drawn picture; under it lies start_loop, a clip that stands still. Can we leave it? When the flight is here, or will be: what is still to come needs at most
  // 70 % of start_go. If the line drops after that, the last picture of start_go stands a while.
  function ready() {
    if (!P.holds(first())) return false;
    if (loader.ready(G.flights[0])) return true;
    return go && first() === 'start_go' && P.clip === 'start_loop' && loader.eta(G.flights[0]) < G.len('start_go') / S.fps * 0.7;
  }

  // Load, decode and hold ready what comes next
  function plan() {
    if (!P || !P.clip) return;
    const c = P.clip, loop = c === 'start_loop', again = G.again(); // the loop: also after Start it goes on until the next clip is there
    // An act is loaded before the film that follows only if it is here a second before its B, and the film two seconds before it is needed: rather no act than a flight that stands
    const secs = n => (n - P.pic) / S.fps;
    const roomy = (acts, film) => {
      let b = 0, more = 0; if (!loader.speed) return false;
      for (const a of acts) { b += loader.lacks(a.clip); if (b && b / loader.speed > secs(a.r.B - G.clips[c].from) - 1) return false; if (a.sure) more += G.len(a.clip) / S.fps; }
      const f = film ? loader.lacks(film) : 0; return !f || (b + f) / loader.speed < secs(G.len(c)) + more - 2;
    };
    loader.order([...new Set([c, ...G.ahead(c, P.pic, hit, open, loop, roomy), again, ...G.ahead(again, 0, () => false, open)])]);
    const r = G.inside(c, P.pic).find(r => G.act(r, true) || G.act(r, false)); // the next place with an act; both ways are held ready
    const near = [loop && c, r && G.act(r, hit(r)), G.film(c), r && !hit(r) && open(r) && G.act(r, true), c === G.finale && again].filter(Boolean);
    P.prepare(near);
    sound.prepare([...new Set([c, ...near.map(k => Shell.split(k).clip)])]);
  }

  // ---- a new clip is on the screen
  function onshow(clip, old) {
    view.to(clip, P.pic);
    if (state === 'load' || (clip === 'start_loop' && !go && state !== 'start')) { setState('start'); if (toStore) store(true); toStore = false; }
    if (clip !== 'start_loop' && state !== 'play') setState('play');
    if (!G.isFlight(clip)) endSlow(true);
    leaving = false; clue(); show(); plan();
  }

  // ---- a new picture is on the screen
  let placesLeft = 0;
  function pic(clip) {
    view.to(clip, P.pic);
    const b = G.inside(clip, P.pic).length; if (b !== placesLeft) { placesLeft = b; plan(); } // gone by one: what comes next is another
    const v = V(), l = seen[seen.length - 1];
    if (l && l.v === v) { l.at = view.at; return; }
    if (l && (v < l.v || v > l.v + 15)) seen.length = 0; // a jump
    seen.push({ v, at: view.at, t: performance.now() }); if (seen.length > LATE_PICS) seen.shift();
  }
  // A press reaches the page up to 0.2 s after the picture it was aimed at. So what counts is every picture that was on the screen
  // in the last LATE_MS, with the place of the window it had then: at normal speed the last six (0.2 s), in slow time fewer, never more.
  const LATE_MS = 167, LATE_PICS = 6, seen = [];
  const justSeen = () => { const from = performance.now() - LATE_MS; return seen.filter((s, i) => s.v >= 0 && (i === seen.length - 1 || seen[i + 1].t > from)); };

  // ---- the clue: words that rise and sink (the effect itself: look.css)
  let clueId = null, sinkAt = 0, clueAt = 0; // clueAt: since when it is up; -1: it was, in this flight no more
  function clue() {
    const now = performance.now(), v = V();
    if (sinkAt) { if (now < sinkAt) return; sinkAt = 0; clueId = null; hide(ui.clue, true); ui.clue.classList.remove('is-leaving'); }
    if (clueId) { if (state === 'play' && aim && aim.id === clueId && !save.found.includes(clueId) && left > 0 && (now - clueAt < CLUE_MS || P.paused)) return; clueAt = -1; sinkAt = now + SINK_MS; ui.clue.classList.add('is-leaving'); return; }
    if (state !== 'play' || !aim || clueAt || v < CLUE_FROM || G.until(aim) <= v || save.found.includes(aim.id) || left < 1) return;
    clueId = aim.id; clueAt = now; ui.clue.classList.remove('is-leaving'); ui.clue.dataset.text = aim.clue;
    ui.clue.replaceChildren(...aim.clue.split(' ').flatMap((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i); s.textContent = w; return i ? [' ', s] : [s]; }));
    hide(ui.clue, false); sound.ui('clue');
  }

  // ---- slow time: 0.4x for five seconds, softly in and out, over before the next join
  let slow = null; // {ms, out}
  const pastSlow = () => G.isFlight(P.clip) ? exit().n - P.pic : 0; // pictures left until it is left
  const maySlow = () => G.isFlight(P.clip) && !!letter() && !slow && save.slow > 0 && !P.paused && pastSlow() >= SLOW_NEED;
  function startSlow() {
    if (!maySlow()) return;
    save.slow--; keep(); slow = { ms: 0, out: false }; sound.ui('slow_in'); show();
  }
  function endSlow(now) { if (!slow) return; if (!slow.out) sound.ui('slow_out'); slow = now ? null : Object.assign(slow, { out: true }); if (!slow) show(); }
  function runSlow(d) {
    if (!slow) return;
    if (!P.paused && !waitFor) slow.ms += d;
    if (!slow.out && (slow.ms >= SLOW_MS - SOFT_MS || pastSlow() <= SLOW_LAST)) endSlow();
    if (slow.out && P.now === 1 && P.aim === 1) endSlow(true);
  }

  function speed() {
    return slow && !slow.out ? SLOW : 1;
  }

  // ---- every frame
  let last = 0;
  function tick(now) {
    const d = Math.min(100, now - last); last = now;
    if (rest > 0 && !P.paused) rest -= d;
    // decoding begins with this very tap: a start sound that comes too late is left out
    if (pressed && now - pressed > 300) pressed = 0;
    if (pressed && sound.has('start') && sound.running) { pressed = 0; sound.ui('start'); }
    if (P.clip) {
      drops(now);
      if (go && leaving !== true && P.clip === 'start_loop' && ready()) { leaving = true; P.cut(first()); } // at once: the drawn picture gives way to the film (look.css, .poster)
      runSlow(d);
      P.rate(speed());
      const s = ui.slow, off = !maySlow() && !slow;
      if (s.disabled !== off) s.disabled = off;
      if (slow) s.style.setProperty('--left', Math.max(0, 1 - slow.ms / SLOW_MS).toFixed(3));
      sound.follow(P.run, P.clip, P.seconds(), P.now, !P.paused && !P.blocked && !P.ended && !waitFor);
      clue();
    }
    loading();
  }
  let leaving = false;

  function loading() {
    let names, text;
    // the whole line for what is waited for; on the title page that is the beginning of the flight
    loader.urgent(waitFor || ((state === 'start' || P.clip === 'start_go') && [Shell.split(first()).clip, G.flights[0]].find(n => !loader.ready(n))) || null);
    if (state === 'load') { names = ['start_loop']; text = 'Loading'; }
    else if (state === 'start') { names = [G.has('start_go') ? 'start_go' : null, G.flights[0]].filter(Boolean); text = go ? 'Almost there' : 'Packing the parcels'; }
    else if (waitFor) { names = [waitFor]; text = 'One moment'; }
    if (state === 'play' && P.blocked) { hide(ui.loading, false); ui.loading.classList.add('is-wait'); put(ui.loading, '.label', 'Tap to fly on'); hide(ui.loading.querySelector('.bar'), true); return; }
    hide(ui.loading.querySelector('.bar'), false);
    const p = names && loader.progress(names), busy = !!p && (state === 'load' || (waitFor && state !== 'start') || !names.every(loader.ready)) && !(state === 'start' && !p.got && !go);
    hide(ui.loading, !busy);
    if (!busy) return;
    ui.loading.classList.toggle('is-wait', state === 'play');
    hide(ui.retry, !p.failed);
    put(ui.loading, '.label', p.failed ? 'The connection is gone.' : p.part === null ? text + (p.got ? ' ' + (p.got / 1e6).toFixed(1) + ' MB' : '') : text + ' ' + Math.floor(p.part * 100) + ' %');
    ui.loading.style.setProperty('--p', (p.part || 0).toFixed(3));
  }

  // ---- the two small numbers, the pages
  for (const ul of document.querySelectorAll('.mail')) for (const r of rounds) {
    const li = document.createElement('li'); li.className = 'item'; li.dataset.id = r.id;
    for (const c of ['pic', 'name']) { const s = document.createElement('span'); s.className = c; li.append(s); }
    ul.append(li);
  }
  // a new number is a new element: look.css lets it tick
  const number = (e, n) => { const x = e.querySelector('.num'); if (x.textContent === String(n)) return; const y = document.createElement('span'); y.className = 'num'; y.textContent = n; x.replaceWith(y); };
  const say = (n, one, many) => n + ' ' + (n === 1 ? one : many);
  function show() {
    number(ui.tries, left); ui.tries.classList.toggle('is-low', left <= 3); ui.tries.setAttribute('aria-label', say(left, 'click left', 'clicks left'));
    number(ui.slow, save.slow); ui.slow.setAttribute('aria-label', 'Slow time, ' + save.slow + ' left'); ui.slow.classList.toggle('is-on', !!slow);
    for (const li of document.querySelectorAll('.mail .item')) {
      const id = li.dataset.id, f = save.found.includes(id);
      li.classList.toggle('is-found', f); li.classList.toggle('is-new', f && news.includes(id) && ui.donePage.contains(li));
      put(li, '.name', f ? rounds[ids.indexOf(id)].found : 'Not delivered yet');
    }
    // shop
    put(ui.shop, '.purse .num', save.chow); put(ui.shop, '.have .num', save.slow);
    ui.shop.querySelectorAll('.hooks i').forEach((h, i) => h.classList.toggle('is-full', i < save.slow));
    ui.buy.disabled = save.chow < PRICE || save.slow >= CARRY; hide(ui.need, save.chow >= PRICE || save.slow >= CARRY);
    // result
    const all = save.found.length === ids.length;
    ui.donePage.classList.toggle('is-all', all);
    put(ui.donePage, '.title', all ? 'Stage complete' : save.found.length + ' of ' + ids.length + ' delivered');
    put(ui.donePage, '.lead', all ? 'Ten parcels, ten happy faces. The cat is proud of you.' : 'The other parcels are still in the bag. Fly again!');
    put(ui.won, '.num', won);
    ui.sound.classList.toggle('is-off', !save.sound); ui.sound.setAttribute('aria-pressed', save.sound);
  }

  // ---- presses on the picture
  function mark(x, y, right) { // px of the picture -> of the window: there it stays, whatever the picture does
    [x, y] = view.window(x, y);
    const m = document.createElement('div'); m.className = 'tapmark' + (right ? ' is-right' : '');
    m.style.setProperty('--x', x.toFixed(1)); m.style.setProperty('--y', y.toFixed(1));
    ui.marks.append(m); setTimeout(() => m.remove(), 500);
  }
  // what the finger saw when it went down: a press is reckoned for that moment, though it is known only when the finger goes up that it was no drag
  const look = (x, y) => { const l = seen[seen.length - 1]; if (l) l.at = view.at; return { x, y, v: V(), r: asked(), X: view.window(x, y), pics: justSeen().reverse() }; };
  function tap(x, y, reach = REACH, eye = look(x, y)) { // px of the picture; what is on the screen at this moment counts, or was just before (justSeen)
    if (state !== 'play' || P.paused || P.blocked || left < 1) return 'none';
    const W = view.width, H = view.height, { v, r, X } = eye;
    if (!r || rest > 0) { mark(x, y); return 'free'; } // home, an act, or nothing is left to deliver: costs nothing
    const on = (r, v, x, y) => v >= r.from && v < G.until(r) && !save.found.includes(r.id) && (tracks.has(r.id) ? tracks.hit(r.id, v, x, y, W, H, reach) : r === nextAt(v));
    let hit = rounds.find(r => on(r, v, x, y)) || null; // else a thing in one of the pictures just before: it may have gone by since
    for (const s of eye.pics) { if (hit) break; hit = rounds.find(q => on(q, s.v, ...view.back(...X, s.at))) || null; }
    const right = !!hit;
    left--; mark(x, y, right);
    let what = 'right';
    if (right) {
      rest = REST_MS; save.found.push(hit.id); news.push(hit.id); keep(); sound.ui('right');
      P.redecide(); plan();
      try { navigator.vibrate && phone && navigator.vibrate(30); } catch (e) {}
    } else {
      const thing = tracks.who(v, x, y, W, H, 0) || ids.find(id => tracks.hit(id, v, x, y, W, H, 0));
      sound.ui(thing || !sound.has('nothing') ? 'wrong' : 'nothing'); what = thing ? 'wrong' : 'nothing';
    }
    if (left < 1) { setTimeout(() => sound.ui('empty'), right ? 1100 : 250); plan(); }
    clue(); show();
    return what;
  }
  const wake = () => { sound.unlock(); P.unlock(); };
  game.addEventListener('pointerdown', e => {
    const at = document.elementFromPoint(e.clientX, e.clientY); // not e.target: Chrome moves a touch to a button near by
    if (e.button > 0 || !e.isPrimary || (at !== game && !stage.contains(at))) return;
    hide(ui.reticle, true);
    const p = view.point(e.clientX, e.clientY), reach = e.pointerType === 'mouse' ? 0 : REACH;
    if (state !== 'play' || !view.wide) { tap(...p, reach); return; }
    // part of the picture lies beyond the window: a press that moves draws the picture along, one that stays is a click
    finger = { id: e.pointerId, x: e.clientX, y: e.clientY, far: false, p, reach, eye: look(...p) };
  });
  let finger = null; const DRAG = { mouse: 5, touch: 10, pen: 8 };
  document.addEventListener('pointermove', e => {
    const f = finger; if (!f || e.pointerId !== f.id) return;
    if (!f.far) { if (Math.hypot(e.clientX - f.x, e.clientY - f.y) < (DRAG[e.pointerType] || 10)) return; f.far = true; view.grab(); game.classList.add('is-drag'); }
    view.drag(e.clientX - f.x, e.clientY - f.y); f.x = e.clientX; f.y = e.clientY;
  });
  const lift = e => {
    const f = finger; if (!f || e.pointerId !== f.id) return; finger = null; game.classList.remove('is-drag');
    if (f.far) view.free(); else if (e.type === 'pointerup') tap(...f.p, f.reach, f.eye);
  };
  document.addEventListener('pointerup', lift); document.addEventListener('pointercancel', lift);
  // sound needs a finished tap on some browsers, not a finger going down
  for (const t of ['pointerup', 'click', 'keydown', 'touchend']) document.addEventListener(t, () => { if (state !== 'load' && (go || state !== 'start')) wake(); }, { passive: true });
  for (const t of ['dblclick', 'contextmenu', 'gesturestart', 'selectstart', 'dragstart']) game.addEventListener(t, e => e.preventDefault());

  // ---- full screen: asked for with Start, silently without where it is refused
  const root = document.documentElement, askFull = root.requestFullscreen || root.webkitRequestFullscreen;
  const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement), canFull = !!askFull && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  hide(ui.full, !canFull);
  function toFull() { if (!canFull || isFull()) return; try { const p = askFull.call(root, { navigationUI: 'hide' }); p && p.catch && p.catch(() => {}); } catch (e) {} }

  // ---- buttons
  function newFlight() {
    left = TRIES; won = 0; news = []; rest = 0; slow = null;
    if (save.found.length === ids.length) save.found = []; // everything is delivered: the stage begins anew, Jiji Chow stays
    aim = choose(); clueAt = 0; view.forget();
    go = true; keep(); show();
    wake(); if (save.full) toFull(); stage.focus({ preventScroll: true });
  }
  function begin() {
    if (go) return;
    newFlight(); pressed = performance.now(); hide(ui.startPage, true); plan();
  }
  function replay() { newFlight(); sound.ui('start'); P.cut(G.again()); }
  function toStart() {
    go = false; rest = 0; slow = null; left = TRIES; leaving = false;
    loader.order(['start_loop', ...G.ahead('start_loop', 0, hit, open)]); P.cut('start_loop');
  }
  ui.start.addEventListener('click', begin);
  ui.replay.addEventListener('click', replay);
  let toStore = false; // from the result page straight into the store
  ui.toshop.addEventListener('click', () => { toStore = true; toStart(); });
  ui.store.addEventListener('click', () => store(true));
  ui.shut.addEventListener('click', () => store(false));
  ui.counter.addEventListener('click', e => { if (e.target === ui.counter) store(false); });
  ui.slow.addEventListener('click', () => { startSlow(); stage.focus({ preventScroll: true }); });
  ui.buy.addEventListener('click', () => {
    if (save.chow < PRICE || save.slow >= CARRY) return;
    save.chow -= PRICE; save.slow++; keep(); sound.unlock(); sound.ui('buy'); show();
  });
  ui.sound.addEventListener('click', () => { save.sound = !save.sound; sound.set(save.sound); keep(); show(); });
  ui.retry.addEventListener('click', () => loader.retry());
  ui.full.addEventListener('click', () => {
    save.full = !isFull(); keep();
    if (save.full) toFull(); else try { const p = (document.exitFullscreen || document.webkitExitFullscreen).call(document); p && p.catch && p.catch(() => {}); } catch (e) {}
  });
  new ResizeObserver(() => view.size()).observe(stage);

  // ---- keyboard: a mark moved by the arrows, Enter or space taps there
  let kx = .5, ky = .5; // shares of the window
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key, onButton = e.target.closest && e.target.closest('button');
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    const place = () => { const [x, y] = view.point(kx * stage.clientWidth, ky * stage.clientHeight); ui.reticle.style.setProperty('--x', x.toFixed(1)); ui.reticle.style.setProperty('--y', y.toFixed(1)); return [x, y]; };
    if (move && state === 'play') {
      kx = Math.max(.02, Math.min(.98, kx + move[0] * .03)); ky = Math.max(.03, Math.min(.97, ky + move[1] * .04));
      place(); hide(ui.reticle, false); e.preventDefault();
    } else if ((k === 'Enter' || k === ' ') && !onButton) {
      e.preventDefault(); if (e.repeat) return;
      if (state === 'start') begin(); else if (state === 'done') replay(); else if (!ui.reticle.hidden) tap(...place());
    } else if (e.repeat) return;
    else if (k === 'Escape') { if (state === 'play' || state === 'done') toStart(); else store(false); }
    else if (k === 's' || k === 'S') startSlow();
    else if (k === 'm' || k === 'M') ui.sound.click();
  });

  // ---- hidden tab, sleeping phone
  const sleep = () => { const h = document.visibilityState === 'hidden'; P.pause(h); sound.sleep(h); if (h) keep(); };
  document.addEventListener('visibilitychange', sleep);
  addEventListener('pagehide', keep);

  // ---- the end of the flight: biscuits for the cat, they fall one after the other (look.css: the first lands at 1.3 s, then one every 0.13 s)
  let falling = null;
  function finished() {
    won = FLIGHT + DELIVERY * news.length; save.chow += won;
    const all = save.found.length === ids.length; if (all) save.done++;
    ui.bowl.replaceChildren(...Array.from({ length: won }, (_, i) => { const b = document.createElement('i'); b.style.setProperty('--i', i); return b; }));
    falling = { from: performance.now(), n: 0 };
    keep(); setState('done'); if (all) sound.ui('done');
  }
  function drops(now) {
    if (!falling) return;
    if (state !== 'done' || falling.n >= won) { falling = null; return; }
    if (now - falling.from < 1300 + falling.n * 130) return;
    sound.ui(['chow', 'chow_2', 'chow_3'][falling.n++ % 3]);
  }

  // ---- the pictures of the look, all at the beginning: a stamp that is won when the line is gone must not be empty
  const pictures = [];
  function fetchPictures() {
    const seen = new Set();
    for (const sheet of document.styleSheets) {
      let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
      for (const rule of rules) for (const m of (rule.cssText || '').matchAll(/url\("?([^")]+\.(?:svg|webp|png|jpg))"?\)/g)) seen.add(new URL(m[1], sheet.href || location.href).href);
    }
    for (const src of seen) { const im = new Image(); im.src = src; pictures.push(im); }
  }
  if (document.readyState === 'complete') fetchPictures(); else addEventListener('load', fetchPictures, { once: true });

  // ---- begin
  view.size(); show();
  loader.order(['start_loop', ...G.ahead('start_loop', 0, hit, open)]);
  sound.preload();
  P.cut(G.has('start_loop') ? 'start_loop' : G.flights[0]);

  Shell.debug && debug && Shell.debug({ S, G, P, loader, tracks, sound, view, tap, begin, startSlow, asked, get aim() { return aim; }, wrongLength, V, pic: $('.pic'),
    get save() { return save; }, get state() { return state; }, get left() { return left; }, get won() { return won; }, get rest() { return rest; }, get slow() { return slow; },
    jump(clip, n) { if (!go) newFlight(); leaving = true; rest = 0; slow = null; P.cut(clip, n || 0); },
    set(o) { if (o.found) save.found = o.found.slice(); if (o.left >= 0) left = o.left; if (o.chow >= 0) save.chow = o.chow; if (o.slow >= 0) save.slow = o.slow; rest = 0; keep(); show(); plan(); } });
})();
