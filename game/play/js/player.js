// One picture out of several video elements that lie on top of each other. The next clip lies underneath, decoded on its
// first picture; it is started a moment before the running one is over (that moment is learned from every join) and is put
// on top when the time of the last picture is up. If it is not ready the last picture stays: never black, never a gap.
// A clip need not be played to its end: o.leave() tells how many pictures of the running one are played this time; the last of them stays as if the file ended there.
// Clips are named by keys: "flight_3", or "flight_3@102" for the clip from its picture 102 on (sought and decoded in advance as well).
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Player = function (videos, o) {
  const FPS = o.fps || 30, PIC = 1000 / FPS;
  const hasRV = 'requestVideoFrameCallback' in HTMLVideoElement.prototype;
  const slots = videos.map((v, i) => ({ i, v, clip: null, run: 0, painted: false, sure: false, pic: -1, disp: 0, at: 0 }));
  const joins = [];
  let front = null, wanted = [], commit = null, cut = null;
  let rate = 1, target = 1, rateAt = 0, paused = false, blocked = false;
  let lead = o.lead >= 0 && o.lead <= 250 ? o.lead : 45, frame = 16.7, lastTick = 0, ended = false, waiting = 0, nudged = 0;

  const picOf = t => Math.floor(t * FPS + 0.5);
  const is = (s, key) => { const k = Shell.split(key); return s.clip === k.clip && s.at === k.at; };
  const keyOf = s => s.clip && s.clip + (s.at ? '@' + s.at : '');
  const isFree = s => s !== front && !s.leaving && !(commit && commit.slot === s) && !(cut && cut.slot === s);

  const stopAt = () => commit ? commit.stop : o.leave ? o.leave() : o.len(front.clip);
  const hold = s => { if (s === front && commit && commit.stop < o.len(s.clip) && s.pic >= commit.stop - 1 && !s.v.paused) s.v.pause(); };

  function painted(s, sure) { s.painted = true; if (sure) s.sure = true; }

  function shown(s, run, now, meta) {
    if (s.run !== run) return;
    s.pic = picOf(meta.mediaTime); s.disp = Math.abs(meta.expectedDisplayTime - now) < 500 ? meta.expectedDisplayTime : now; s.count++;
    if (!s.seeking || s.pic === s.at) painted(s, true);
    if (s.learn && s.pic > s.at && !paused) { // how late did the clip really begin?
      const off = s.disp - (s.pic - s.at) * PIC / rate - s.learn.end;
      s.learn.log.off = Math.round(off * 10) / 10;
      if (Math.abs(off) < 400 && s.learn.steady) lead = Math.max(0, Math.min(250, lead + off * 0.5));
      s.learn = null;
    }
    if (s.log) { s.log.push([s.pic, Math.round(s.disp * 10) / 10]); if (s.log.length > 5) s.log = null; }
    if (s === front) { hold(s); o.onpic(s.clip, s.pic); }
    s.v.requestVideoFrameCallback((n, m) => shown(s, run, n, m));
  }

  function load(s, name, at) {
    const run = ++s.run, v = s.v, mine = () => s.run === run;
    Object.assign(s, { clip: name, painted: false, sure: false, pic: -1, disp: 0, at: at || 0, count: 0, learn: null, log: null, ready: false, seeking: !!at });
    o.source(name).then(src => {
      if (!mine() || !src) return;
      v.pause();
      v.defaultPlaybackRate = rate; v.muted = true; v.src = src; v.load(); v.playbackRate = rate;
      if (hasRV) v.requestVideoFrameCallback((n, m) => shown(s, run, n, m));
      const data = () => {
        if (!mine() || s.ready) return;
        s.ready = true;
        const n = Math.round(v.duration * FPS); if (isFinite(n) && n !== o.len(name)) o.onlength && o.onlength(name, n);
        if (s.at) { v.currentTime = (s.at + 0.1) / FPS; v.addEventListener('seeked', () => { if (mine()) { s.seeking = false; painted(s, false); } }, { once: true }); return; }
        if (!hasRV) { painted(s, true); return; }
        // Some Safaris paint nothing before the first play or seek: a tiny seek helps
        setTimeout(() => {
          if (!mine() || s.painted || s === front || !v.paused) return;
          v.addEventListener('seeked', () => { if (mine()) painted(s, false); }, { once: true });
          v.currentTime = 0.001;
        }, 200);
      };
      v.addEventListener('loadeddata', data, { once: true });
      // ... and some do not even decode before a play()
      setTimeout(() => {
        if (!mine() || s.ready || !v.paused || (commit && commit.slot === s)) return;
        const p = v.play();
        p && p.then(() => { if (mine() && s !== front && !(commit && commit.slot === s)) { v.pause(); v.currentTime = s.at ? (s.at + 0.1) / FPS : 0; if (!s.at) painted(s, false); } }, () => {});
      }, 1200);
    });
  }

  function prepare(keys) {
    wanted = keys.slice(0, slots.length - 1);
    for (const key of wanted) {
      if (slots.some(s => isFree(s) && is(s, key))) continue;
      const s = slots.find(x => isFree(x) && !wanted.includes(keyOf(x))) || slots.find(x => isFree(x) && slots.some(y => y !== x && isFree(y) && keyOf(y) === keyOf(x)));
      if (s) { const k = Shell.split(key); load(s, k.clip, k.at); }
    }
  }

  function play(s) {
    s.disp = 0;
    s.v.playbackRate = rate;
    const p = s.v.play();
    p && p.catch(e => {
      if (e && e.name === 'NotAllowedError') { blocked = true; o.onblocked && o.onblocked(); }
    });
  }

  function endOf(s) { // of the one in front: when the time of its last picture is up
    if (s.v.ended) return Math.min(s.disp ? s.disp + PIC / rate : 0, performance.now());
    if (s.pic < 0 || !s.disp || paused) return Infinity;
    return s.disp + (stopAt() - s.pic) * PIC / rate;
  }

  function show(s, end) {
    const old = front, now = performance.now();
    front = s;
    s.v.classList.add('is-front');
    if (old) { old.v.classList.remove('is-front'); old.leaving = true; }
    const log = { from: old && old.clip, lastPic: old && old.pic, lastAt: old && Math.round(old.disp * 10) / 10, to: s.clip, at: s.at, rate, end: Math.round(end * 10) / 10, swap: Math.round(now * 10) / 10, sure: s.sure, first: [] };
    s.log = log.first; if (s.pic >= 0) log.first.push([s.pic, Math.round(s.disp * 10) / 10]);
    s.learn = { end, log, steady: !!old && end > 0 && now - end < 30 };
    joins.push(log); if (joins.length > 60) joins.shift();
    commit = cut = null; ended = false; waiting = 0; nudged = now;
    if (old) { const run = old.run; const free = () => { if (old.run !== run || !old.leaving) return; if (front && (front.count < 3 && front.pic < front.at + 2)) { setTimeout(free, 60); return; } old.v.pause(); old.leaving = false; old.clip = null; prepare(wanted); }; setTimeout(free, 60); }
    o.onwait && o.onwait(null);
    o.onshow(s.clip, old && old.clip);
    if (s.pic >= 0) o.onpic(s.clip, s.pic);
  }

  function start(now) { // the end is near: decide what comes next, start it `lead` ms before the end
    const name = o.pick(), stop = stopAt();
    if (name === null) { if (!ended) { ended = true; o.onend(front.clip); } return; }
    let s = slots.find(x => x !== front && !x.leaving && is(x, name));
    if (!s) { prepare([name]); s = slots.find(x => x !== front && !x.leaving && is(x, name)); if (!s) return; }
    if (!s.ready || s.seeking) { stall(name, now); return; } // (not readyState: until the new clip is here the element still holds the old one)
    commit = { slot: s, stop }; hold(front);
    s.count = 0; s.disp = 0; // picture 0 was decoded long ago: when it is over is known from its next picture on
    const run = s.run, go = () => { if (s.run === run && !paused) play(s); }, wait = endOf(front) - lead - now;
    if (wait > 2) setTimeout(go, wait); else go();
  }
  // the clip beside the film does not start: the piece plays on
  function drop() { const s = commit.slot; commit = null; s.run++; s.v.pause(); s.clip = null; play(front); }
  function stall(name, now) {
    if (endOf(front) > now) return;
    if (!waiting) waiting = now;
    if (now - waiting > 350) o.onwait && o.onwait(Shell.split(name).clip);
  }

  function tick(now) {
    if (lastTick) { const d = now - lastTick; if (d > 4 && d < 40) frame += (d - frame) * 0.05; }
    lastTick = now;
    if (rate !== target && now - rateAt > 95) { // softly: 0.3 s between 1x and 0.4x
      const step = rate > 1 || target > 1 ? 0.5 : 0.2;
      rateAt = now; rate = Math.round((rate + Math.max(-step, Math.min(step, target - rate))) * 100) / 100;
      if (front) front.v.playbackRate = rate;
      if (commit) commit.slot.v.playbackRate = rate;
    }
    if (!hasRV) for (const s of slots) if (s.ready && !s.v.paused) { const p = Math.floor(s.v.currentTime * FPS + 0.01); if (p !== s.pic) { s.pic = Math.min(p, o.len(s.clip) - 1); s.disp = now; s.count++; if (s === front) { hold(s); o.onpic(s.clip, s.pic); } } }

    if (cut && cut.slot.painted && !paused) {
      if (!cut.played) { cut.played = now; play(cut.slot); }
      show(cut.slot, 0);
    } else if (cut) {
      if (!waiting) waiting = now;
      if (now - waiting > 350) o.onwait && o.onwait(cut.slot.clip);
    } else if (front && !paused && !ended) {
      const end = endOf(front);
      if (!commit && now >= end - Math.max(lead, 3 * frame) - frame) start(now);
      if (commit && !cut) {
        const s = commit.slot, over = front.v.ended || front.pic >= commit.stop - (now - rateAt > 300 ? 2 : 1) || now > end + 100; // the pace has just changed: `end` is a guess, the last picture must have been there
        const ready = s.sure ? true : hasRV ? s.count > 0 : s.v.currentTime > 0;
        // what is changed now is on the screen two refreshes later (measured), a video picture is not held up like that
        if (over && ready && now + 2 * frame >= end - frame / 2) show(s, end);
        else if (!ready && now > end + 350) { if (commit.stop < o.len(front.clip)) drop(); else o.onwait && o.onwait(s.clip); }
      }
    }
    // the system has stopped the film (a call, power saving): go on
    if (front && !paused && !blocked && !ended && !cut && !commit && front.v.paused && !front.v.ended && now - nudged > 700) { nudged = now; play(front); }
    o.ontick && o.ontick(now);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  return {
    slots, joins, prepare,
    holds: name => slots.some(s => s !== front && !s.leaving && is(s, name) && s.painted), // decoded and waiting
    // the way was chosen a moment ago and is another one now: both are held ready, take the other
    redecide() {
      if (!commit || keyOf(commit.slot) === o.pick()) return;
      const s = commit.slot; commit = null; s.run++; s.v.pause(); s.clip = null;
      start(performance.now());
    },
    get next() { return commit && keyOf(commit.slot); },
    // straight to a clip (the beginning, home button, tester): the old picture stays until the new one is there
    cut(name, at = 0) {
      if (commit) { commit.slot.v.pause(); commit.slot.run++; commit.slot.clip = null; commit = null; }
      if (cut) { cut.slot.run++; cut.slot.clip = null; cut = null; }
      const s = slots.find(x => isFree(x) && x.clip === name && x.at === at) || slots.find(isFree) || slots.find(x => x !== front);
      s.leaving = false; ended = false; waiting = 0;
      if (s.clip !== name || s.at !== at) load(s, name, at);
      cut = { slot: s };
    },
    rate(r, now) { target = r; if (now) { rate = r; if (front) front.v.playbackRate = r; } },
    pause(p) {
      if (p === paused) return;
      paused = p;
      for (const s of slots) if (s === front || (commit && commit.slot === s)) { if (p) s.v.pause(); else { if (!s.v.ended) play(s); } }
    },
    // from a real tap: Safari in low power mode plays nothing before one
    unlock() {
      if (!blocked) return;
      blocked = false;
      for (const s of slots) {
        if (s === front || (commit && commit.slot === s) || (cut && cut.slot === s)) play(s);
        else if (s.ready) { const run = s.run, p = s.v.play(); p && p.then(() => { if (s.run === run && s !== front && !(commit && commit.slot === s)) { s.v.pause(); s.v.currentTime = s.at ? (s.at + 0.1) / FPS : 0; } }, () => {}); }
      }
    },
    using: () => slots.map(s => s.clip).filter(Boolean),
    get clip() { return front && front.clip; }, get pic() { return front ? Math.max(0, front.pic) : 0; }, get run() { return front ? front.i + ':' + front.run : ''; },
    get now() { return rate; }, get aim() { return target; }, get paused() { return paused; }, get blocked() { return blocked; }, get lead() { return lead; }, get ended() { return ended; },
    // seconds into the clip that are on the screen now
    seconds() {
      if (!front || front.pic < 0) return 0;
      const more = front.v.paused || !front.disp ? 0 : Math.max(0, Math.min(120, performance.now() - front.disp)) * rate;
      return front.pic / FPS + more / 1000;
    }
  };
};
