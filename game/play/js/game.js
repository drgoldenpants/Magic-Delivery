// The game: rounds, taps, clue, hints, progress; everything on the page that is not the picture itself.
var Shell = globalThis.Shell || (globalThis.Shell = {});

(async function () {
  const $ = s => document.querySelector(s), game = $('.game'), stage = $('.stage');
  const ui = { strip: $('.strip'), card: $('.card.clue'), found: $('.found'), toast: $('.toast'), glimmer: $('.glimmer'), marks: $('.marks'), reticle: $('.reticle'), loading: $('.loading'),
    fast: $('.btn.fast'), sound: $('.btn.sound'), full: $('.btn.full'), home: $('.btn.home'), start: $('.btn.start'), again: $('.btn.again'), replay: $('.btn.replay'), retry: $('.btn.retry') };
  const put = (e, s, t) => { const x = e.querySelector(s); if (x.textContent !== t) x.textContent = t; };
  const hide = (e, h) => { if (e.hidden !== h) e.hidden = h; };

  const debug = /^#debug/.test(location.hash);
  const base = (debug && (location.hash.match(/media=([\w./-]+)/) || [])[1]) || ''; // tester: another folder with media/ and sound/
  const phone = matchMedia('(pointer:coarse)').matches;
  // what the player can do
  const CARD_FROM = 12, CARD_MS = 9600 /* the letter is open so long */, READ_MS = 4000 /* and so long at least before Faster, and when the thing comes */, FAST = 3, HURRY = 2, SLOW = 40 /* pictures from 3x down to 1x, before a join */, GROW = phone ? 32 : 24, LAST = 60 /* pictures with the glimmer before B */;

  // ---- progress
  const KEY = 'magic-delivery-1';
  const fresh = () => ({ round: 0, tries: 0, found: [], seen: 0, clips: [], sound: true });
  let save = fresh();
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.found) && Array.isArray(s.clips) && s.round >= 0) save = Object.assign(fresh(), s); } catch (e) {}
  let over = false; // the last parcel is delivered: whoever comes back now begins a new game (the list still shows the five)
  const anew = () => Object.assign(fresh(), { sound: save.sound, done: save.done || 0, seen: save.seen, clips: save.clips });
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(over ? anew() : save)); } catch (e) {} };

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
  const G = Shell.Graph(S), rounds = G.rounds;
  if (save.round >= rounds.length) save.round = 0;
  const tracks = Shell.Tracks(n => 'tracks/' + n + '.json', rounds.map(r => r.id));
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
  let state = 'load', go = false, tapped = false, wentBy = false, fast = false, clueShown = false, cardMs = 0, lineAt = 0, waitFor = null, doneSaid = null, lastSave = 0;
  const round = () => rounds[save.round];
  const V = () => G.isFlight(P.clip) ? G.clips[P.clip].from + P.pic : -1;
  const setState = s => { state = s; game.dataset.state = s; hide($('.screen.start'), s !== 'start'); hide($('.screen.done'), s !== 'done'); layout(); show(); };

  const P = Shell.Player([...stage.querySelectorAll('video')], {
    fps: S.fps, len: G.len, source: loader.source,
    pick: () => P.clip === 'start_loop' && !(go && ready()) ? 'start_loop' : G.next(P.clip, save.round, tapped),
    onlength: (name, n) => { wrongLength[name] = { file: n, stage1: G.len(name) }; if (debug) console.warn('wrong n in stage1.json: ' + name + ' has ' + n + ' pictures, not ' + G.len(name)); },
    onpic: pic, onshow, onend: finished, ontick: tick,
    onwait: n => { waitFor = n; },
    onblocked: () => {}
  });
  loader.hold(() => P.using());

  const wrongLength = {};
  const ready = () => P.holds(G.next('start_loop', 0, false)) && loader.ready(G.flights[0]); // can we leave the loop? start_go alone would end in a wait

  // Load, decode and hold ready what comes next
  function plan() {
    if (!P || !P.clip) return;
    const loop = P.clip === 'start_loop'; // also after Start: it goes on until the next clip is there
    const list = G.ahead(P.clip, save.round, tapped, loop);
    loader.order([P.clip, ...list]);
    const near = [];
    if (loop) near.push('start_loop', G.next('start_loop', 0, false));
    else if (G.isBranch(P.clip, save.round) && !tapped) near.push(G.next(P.clip, save.round, false), G.next(P.clip, save.round, true));
    else near.push(G.next(P.clip, save.round, tapped));
    const names = near.filter((n, i) => n && near.indexOf(n) === i);
    P.prepare(names);
    sound.prepare([P.clip, ...names]);
  }

  // ---- a new clip is on the screen
  function onshow(clip, old) {
    const r = round();
    if (state === 'load' || (clip === 'start_loop' && !go && state !== 'start')) setState('start');
    if (clip !== 'start_loop' && state !== 'play') setState('play');
    if (old && old !== clip && G.isBranch(old, save.round) && state === 'play' && !jumped) {
      if (tapped) { // delivered
        if (!save.found.includes(r.id)) save.found.push(r.id);
        doneSaid = { text: r.done, id: r.id, clip, at: /^do_/.test(clip) ? Math.min(45, G.len(clip) >> 1) : 8 };
        if (clip !== G.finale) save.round++; else over = true;
        save.tries = 0;
      } else {
        save.tries++;
        toast('It flew past! Home we go, and once more.');
      }
      tapped = clueShown = false; keep();
    }
    jumped = false;
    if (!G.isFlight(clip) && !/^start_/.test(clip)) closeCard();
    if (!save.clips.includes(clip) && old && !G.isFlight(clip)) markSeen = clip;
    show(); plan();
  }
  let jumped = false, markSeen = null, pressed = 0;

  // ---- a new picture is on the screen
  function pic(clip, n) {
    const v = V(), r = round();
    if (doneSaid && (n >= doneSaid.at || clip !== doneSaid.clip)) { toast(doneSaid.text, true); doneSaid = null; sound.ui('stamp'); show(); }
    if (markSeen === clip && n > G.len(clip) * 0.8) { save.clips.push(clip); markSeen = null; }
    if (v < 0 || state !== 'play') { hide(ui.glimmer, true); return; }
    if (v > save.seen) { save.seen = v; if (v - lastSave > 90 || v < lastSave) { lastSave = v; keep(); } }
    if (go && !clueShown && v >= CARD_FROM && v < r.from - 60) { clueShown = true; openCard(); }
    if (v >= r.from - 20 && cardMs >= READ_MS) closeCard(); // the thing comes
    if (n % 3 === 0) fold(v, r);
    // hint
    const list = v >= r.from && v < r.B && !tapped && (save.tries > 0 || v >= r.B - LAST) ? tracks.at(tracks.own[r.id], v) : [];
    const m = list.length ? tracks.middle(list) : null;
    if (m && ui.glimmer.hidden) sound.ui('hint');
    hide(ui.glimmer, !m);
    if (m) {
      const st = ui.glimmer.style;
      st.setProperty('--x', (m.x * W).toFixed(1)); st.setProperty('--y', (m.y * H).toFixed(1));
      st.setProperty('--gw', Math.max(56, Math.min(W * .5, m.w * W)).toFixed(0)); st.setProperty('--gh', Math.max(56, Math.min(H * .7, m.h * H)).toFixed(0));
    }
  }

  // The strip lies on the thing of the round: it folds up to its seal, so that the thing can be seen and tapped
  let paper = null, folded = false, foldAt = 0;
  function fold(v, r) {
    const now = performance.now();
    if (ui.strip.hidden) { paper = null; if (folded) ui.strip.classList.toggle('is-folded', folded = false); return; }
    const s = stage.getBoundingClientRect();
    if (!folded) paper = ui.strip.getBoundingClientRect();
    const list = v >= r.from && v < r.B ? tracks.at(tracks.own[r.id], v) : [];
    let on = 0, all = 0;
    if (list.length && paper && paper.right > s.left && paper.left < s.right && paper.bottom > s.top && paper.top < s.bottom)
      for (let i = 0; i < 24; i++) for (let j = 0; j < 14; j++) {
        const x = (i + .5) / 24 * s.width, y = (j + .5) / 14 * s.height;
        if (!tracks.inside(list, x, y, s.width, s.height, 0)) continue;
        all++; const X = x + s.left, Y = y + s.top; if (X > paper.left && X < paper.right && Y > paper.top && Y < paper.bottom) on++;
      }
    const part = all ? on / all : 0, want = folded ? part > .03 : part > .08;
    if (want !== folded && (want || now - foldAt > 1200)) { folded = want; foldAt = now; ui.strip.classList.toggle('is-folded', folded); }
  }

  // ---- how fast
  function mayFast() { // only what was seen before, and never past the place where the thing begins
    if (state !== 'play') return false;
    const v = V();
    if (v < 0) return save.clips.includes(P.clip) && (P.clip === 'home' || P.clip === 'start_go') && P.pic < G.len(P.clip) - SLOW;
    if (tapped || (!ui.card.hidden && cardMs < READ_MS)) return false; // first the letter
    return v < Math.min(save.seen, round().from - 25) - (fast ? 0 : 40);
  }
  let hurry = false;
  function speed() {
    if (P.clip === 'start_loop') return go && ready() && G.len('start_loop') - P.pic > SLOW ? FAST : 1;
    const v = V();
    if (tapped && v >= 0) {
      const rest = round().B - v;
      if (rest > 60) hurry = true; else if (rest < 20) hurry = false;
      return hurry ? HURRY : 1;
    }
    hurry = false;
    return fast ? FAST : 1;
  }

  // ---- every frame
  let last = 0;
  function tick(now) {
    if (!ui.card.hidden && !P.paused) { // the letter goes by time, whatever the speed
      cardMs += Math.min(100, now - last);
      if (cardMs > CARD_MS && P.clip !== 'start_loop') closeCard();
    }
    last = now;
    // decoding begins with this very tap: a start sound that comes too late is left out
    if (pressed && now - pressed > 300) pressed = 0;
    if (pressed && sound.has('start') && sound.running) { pressed = 0; sound.ui('start'); }
    if (P.clip) {
      const may = mayFast();
      if (fast && !may) setFast(false);
      hide(ui.fast, !may);
      P.rate(speed());
      sound.follow(P.run, P.clip, P.seconds(), P.now, !P.paused && !P.blocked && !P.ended && !waitFor);
    }
    loading();
    if (toastTill && now > toastTill) { toastTill = 0; hide(ui.toast, true); }
  }

  function loading() {
    let names, text;
    if (state === 'load') { names = ['start_loop']; text = 'Loading'; }
    else if (state === 'start') { names = [G.has('start_go') ? 'start_go' : null, G.flights[0]].filter(Boolean); text = go ? 'Almost there' : 'Packing the parcels'; }
    else if (waitFor) { names = [waitFor]; text = 'One moment'; }
    if (state === 'play' && P.blocked) { hide(ui.loading, false); ui.loading.classList.add('is-wait'); put(ui.loading, '.label', 'Tap to fly on'); hide(ui.loading.querySelector('.bar'), true); return; }
    hide(ui.loading.querySelector('.bar'), false);
    const p = names && loader.progress(names), busy = !!p && (state === 'load' || (waitFor && state === 'play') || !names.every(loader.ready)) && !(state === 'start' && !p.got && !go);
    hide(ui.loading, !busy);
    if (!busy) return;
    ui.loading.classList.toggle('is-wait', state === 'play');
    hide(ui.retry, !p.failed);
    put(ui.loading, '.label', p.failed ? 'The connection is gone.' : p.part === null ? text + (p.got ? ' ' + (p.got / 1e6).toFixed(1) + ' MB' : '') : text + ' ' + Math.floor(p.part * 100) + ' %');
    ui.loading.style.setProperty('--p', (p.part || 0).toFixed(3));
  }

  // ---- words
  let toastTill = 0;
  function toast(text, good) {
    ui.toast.textContent = text; ui.toast.classList.toggle('is-good', !!good); hide(ui.toast, false);
    toastTill = performance.now() + Math.max(2200, 1200 + text.length * 45);
  }
  function openCard() {
    const r = round(); cardMs = 0; clueShown = true;
    put(ui.card, '.to', r.to); put(ui.card, '.text', r.clue); put(ui.card, '.hint', r.hint || '');
    hide(ui.card.querySelector('.hint'), !(save.tries > 0 && r.hint));
    hide(ui.card, false); hide(ui.toast, true); show(); sound.ui('card');
  }
  function closeCard() { if (ui.card.hidden) return; hide(ui.card, true); show(); }
  function setFast(f) { fast = f; ui.fast.classList.toggle('is-on', f); ui.fast.setAttribute('aria-pressed', f); }

  for (const r of rounds) {
    const li = document.createElement('li'); li.className = 'item'; li.dataset.id = r.id;
    for (const c of ['pic', 'name']) { const s = document.createElement('span'); s.className = c; li.append(s); }
    ui.found.append(li);
  }
  function show() { // strip and list
    const r = round(), fly = state === 'play' && P && G.isFlight(P.clip) && P.clip !== G.finale;
    put(ui.strip, '.to', r.to); put(ui.strip, '.text', r.clue);
    hide(ui.strip, !fly || !clueShown || !ui.card.hidden);
    const list = doneSaid ? save.found.filter(i => i !== doneSaid.id) : save.found;
    [...ui.found.children].forEach((li, i) => {
      const f = list.includes(rounds[i].id);
      const now = doneSaid ? rounds[i].id === doneSaid.id : i === save.round; // the gold edge goes on when the stamp is there
      li.classList.toggle('is-found', f); li.classList.toggle('is-now', !f && state === 'play' && now);
      put(li, '.name', f ? rounds[i].found : '?');
    });
    const some = save.round > 0 || save.tries > 0;
    put(ui.start, '.label', some ? 'Fly on' : 'Start'); hide(ui.again, !some);
    ui.sound.classList.toggle('is-off', !save.sound); ui.sound.setAttribute('aria-pressed', save.sound);
  }

  // ---- taps on the picture
  let W = 1, H = 1;
  function layout() { W = stage.clientWidth || 1; H = stage.clientHeight || 1; }
  new ResizeObserver(layout).observe(stage);

  function mark(x, y, kind) {
    const m = document.createElement('div'); m.className = 'tapmark ' + kind;
    m.style.setProperty('--x', x.toFixed(1)); m.style.setProperty('--y', y.toFixed(1));
    ui.marks.append(m); setTimeout(() => m.remove(), 1200);
    while (ui.marks.children.length > 6) ui.marks.firstChild.remove();
  }
  function tap(x, y) { // px of the picture
    x = Math.max(0, Math.min(W, x)); y = Math.max(0, Math.min(H, y));
    if (state !== 'play' || P.paused) return;
    const v = V(), r = round(), now = performance.now(), k = P.now;
    if (v < 0 || P.clip === G.finale) { mark(x, y, 'is-soft'); return 'soft'; }
    const back = [0, 3 * k, 6 * k]; // what the eye saw when the finger set out
    const right = v >= r.from && v < r.B && (tracks.has(r.id) ? tracks.hit(r.id, v, back, x, y, W, H, GROW) : true);
    if (right || tapped) {
      mark(x, y, 'is-right');
      if (!tapped) { tapped = true; P.redecide(); closeCard(); setFast(false); sound.ui('right'); toast('Yes, that is it!', true); hide(ui.glimmer, true); plan(); try { navigator.vibrate && phone && navigator.vibrate(30); } catch (e) {} }
      return 'right';
    }
    mark(x, y, 'is-wrong'); sound.ui('wrong');
    const who = tracks.who(v, x, y, W, H, 8), line = S.others[who];
    if (!line && !ui.card.hidden) return 'wrong';
    if (line || now - lineAt > 2500) { toast(line || S.wrong[Math.floor(Math.random() * S.wrong.length)]); lineAt = now; }
    return 'wrong';
  }
  const wake = () => { sound.unlock(); P.unlock(); };
  game.addEventListener('pointerdown', e => {
    const at = document.elementFromPoint(e.clientX, e.clientY); // not e.target: Chrome moves a touch to a button near by
    if (e.button > 0 || (at !== game && !stage.contains(at))) return;
    const b = stage.getBoundingClientRect(), near = 44; // a little beside the picture counts too
    if (e.clientX < b.left - near || e.clientX > b.right + near || e.clientY < b.top - near || e.clientY > b.bottom + near) return;
    hide(ui.reticle, true); tapAt = performance.now();
    tap((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H);
  });
  // sound needs a finished tap on some browsers, not a finger going down
  for (const t of ['pointerup', 'click', 'keydown', 'touchend']) document.addEventListener(t, () => { if (state !== 'load' && (go || state !== 'start')) wake(); }, { passive: true });
  for (const t of ['dblclick', 'contextmenu', 'gesturestart', 'selectstart', 'dragstart']) game.addEventListener(t, e => e.preventDefault());

  // ---- buttons
  function begin() {
    if (go) return;
    go = true; wake(); pressed = performance.now(); hide($('.screen.start'), true); stage.focus({ preventScroll: true });
    openCard(); plan();
  }
  function restart() { save = anew(); over = tapped = clueShown = false; doneSaid = null; keep(); show(); }
  function toStart() { if (over) restart(); go = tapped = clueShown = false; setFast(false); closeCard(); jumped = true; doneSaid = null; loader.order(['start_loop', ...G.ahead('start_loop', save.round, false, false)]); P.cut('start_loop'); }
  ui.start.addEventListener('click', begin);
  ui.again.addEventListener('click', () => { restart(); begin(); });
  ui.replay.addEventListener('click', () => { restart(); wake(); sound.ui('start'); go = true; jumped = true; P.cut(G.next('start_loop', 0, false)); });
  ui.home.addEventListener('click', toStart);
  ui.card.addEventListener('click', () => { closeCard(); stage.focus({ preventScroll: true }); }); // it only closes, whatever lies under it
  let tapAt = 0;
  ui.strip.addEventListener('click', e => { if (e.detail && performance.now() - tapAt < 400) return; openCard(); });
  ui.fast.addEventListener('click', () => { if (mayFast() || fast) { setFast(!fast); if (fast) sound.ui('fast'); } });
  ui.sound.addEventListener('click', () => { save.sound = !save.sound; sound.set(save.sound); keep(); show(); });
  ui.retry.addEventListener('click', () => loader.retry());
  const full = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
  const isFull = () => document.fullscreenElement || document.webkitFullscreenElement;
  hide(ui.full, !full || !(document.fullscreenEnabled || document.webkitFullscreenEnabled));
  ui.full.addEventListener('click', () => {
    try {
      const p = isFull() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : full.call(document.documentElement);
      p && p.catch && p.catch(() => hide(ui.full, true)); // refused: the button is no use here
    } catch (e) { hide(ui.full, true); }
  });

  // ---- keyboard: a mark moved by the arrows, Enter or space taps there
  let kx = .5, ky = .5;
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key, onButton = e.target.closest && e.target.closest('button');
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (move && state === 'play') {
      kx = Math.max(.02, Math.min(.98, kx + move[0] * .035)); ky = Math.max(.03, Math.min(.97, ky + move[1] * .06));
      ui.reticle.style.setProperty('--x', (kx * W).toFixed(1)); ui.reticle.style.setProperty('--y', (ky * H).toFixed(1));
      hide(ui.reticle, false); e.preventDefault();
    } else if ((k === 'Enter' || k === ' ') && !onButton) {
      e.preventDefault(); if (e.repeat) return;
      if (state === 'start') begin(); else if (state === 'done') ui.replay.click();
      else if (!ui.card.hidden) closeCard(); else if (!ui.reticle.hidden) tap(kx * W, ky * H);
    } else if (e.repeat) return;
    else if (k === 'Escape') closeCard();
    else if (k === 'f' || k === 'F') { if (!ui.fast.hidden) ui.fast.click(); }
    else if (k === 'm' || k === 'M') ui.sound.click();
    else if (k === 'c' || k === 'C') { if (!ui.strip.hidden) ui.strip.click(); else closeCard(); }
  });

  // ---- hidden tab, sleeping phone
  const sleep = () => { const h = document.visibilityState === 'hidden'; P.pause(h); sound.sleep(h); if (h) keep(); };
  document.addEventListener('visibilitychange', sleep);
  addEventListener('pagehide', keep);

  // ---- the end
  function finished() {
    save.done = (save.done || 0) + 1; over = true; keep();
    setState('done'); sound.ui('done');
    loader.order([G.next('start_loop', 0, false), ...G.ahead('start_loop', 0, false, false)]);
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
  layout(); show();
  loader.order(['start_loop', ...G.ahead('start_loop', save.round, false, false)]);
  sound.preload();
  P.cut(G.has('start_loop') ? 'start_loop' : G.flights[0]);

  Shell.debug && debug && Shell.debug({ S, G, P, loader, tracks, sound, tap, plan, begin, stage,
    wrongLength, get W() { return W; }, get H() { return H; }, V, get save() { return save; }, get tapped() { return tapped; }, get fast() { return fast; }, get state() { return state; }, get go() { return go; },
    jump(clip, n) { jumped = true; go = true; tapped = false; clueShown = true; closeCard(); wake(); P.cut(clip, n || 0); },
    round(i) { save.round = i; save.tries = 0; tapped = false; show(); plan(); } });
})();
