// Fetches clips whole as blobs, the most urgent first, tells how far it is, lets go of what is far away.
// One at a time, so that the next one needed has the whole line; two only where `narrow` is false and the line was measured fast.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Loader = function ({ url, budget, narrow = true, small = () => false, size = () => 0, probe = '', onchange, onmissing }) {
  const FAST = 2.5e6; // bytes a second (20 Mbit/s)
  const all = new Map(); // name -> {state: wait|load|ready|missing|failed, got, total, parts, src, little}
  const known = new Map(), notSmall = new Set(); // true sizes seen; names that are not in the small set
  let wish = [], first = null, busy = 0, held = () => [], speed = 0, bytes = 0, since = 0, looking = 0, canParts = false; // canParts: this host has sent the rest of a file

  const entry = name => {
    let e = all.get(name);
    if (!e) {
      e = { name, state: 'wait', got: 0, total: 0, parts: [], mark: '', fresh: 0, src: '', tries: 0 };
      e.promise = new Promise(r => { e.done = r; });
      all.set(name, e);
    }
    return e;
  };
  const isSmall = name => small() && !notSmall.has(name);
  const key = (name, s) => name + (s ? ':s' : '');
  const weight = e => e.state === 'ready' ? e.got : e.total || known.get(key(e.name, isSmall(e.name))) || size(e.name, isSmall(e.name)) || 16e6;
  // what is here and what is on its way, with its whole size; of what is stopped the part that is here
  const used = () => { let s = 0; for (const e of all.values()) s += e.state === 'ready' || e.state === 'load' ? weight(e) : e.got; return s; };
  const rank = name => { const k = wish.indexOf(name); return k < 0 ? 1e9 : k; };

  function measure(n, end) {
    const now = Date.now(); bytes += n;
    if (now - since < (end ? 100 : 500)) return;
    const r = bytes / (now - since) * 1000; speed = speed ? speed * 0.6 + r * 0.4 : r; bytes = 0; since = now;
  }

  // What came before a load broke off is kept in e.parts and counted in e.got; the next try asks for the rest. Not every host can do that.
  const clear = e => { e.parts = []; e.got = e.total = 0; e.mark = ''; };
  const mark = r => r.headers.get('etag') || r.headers.get('last-modified') || ''; // is it still the same file?
  // is this answer the rest of what we have, and nothing else?
  function fits(r, e) {
    const m = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(r.headers.get('content-range') || ''), now = mark(r);
    if (!m || r.headers.get('content-encoding') || +m[1] !== e.got || +m[2] !== m[3] - 1 || (e.total && +m[3] !== e.total) || (e.mark && now && now !== e.mark)) return false;
    e.total = +m[3]; canParts = true; return true;
  }
  // The set of clips to take it from: what is begun goes on in its own set, if less is missing than a small one weighs
  function set(e) {
    const s = isSmall(e.name);
    if (e.got && e.little !== s && !(e.total && e.total - e.got <= (known.get(key(e.name, s)) || size(e.name, s)))) clear(e);
    return e.got ? e.little : s;
  }

  async function run(e) {
    const s = e.little = set(e), stop = e.stop = typeof AbortController === 'function' ? new AbortController() : null;
    if (e.whole) clear(e);
    const from = e.got;
    if (!busy) { bytes = 0; since = Date.now(); }
    e.state = 'load'; e.fresh = 0; e.halt = false; e.tries++; busy++; clearTimeout(e.again);
    let quiet; const alive = () => { clearTimeout(quiet); quiet = setTimeout(() => stop && stop.abort(), 12000); }; // no byte for 12 s: ask again
    const anew = () => { e.whole = true; e.tries--; e.state = 'wait'; stop && stop.abort(); }; // in doubt from the first byte on, without asking for a part
    try {
      alive();
      const r = await fetch(url(e.name, s), { ...(stop && { signal: stop.signal }), ...(from && { headers: { Range: `bytes=${from}-` } }) });
      const none = r.status === 404 || r.status === 410 || /text\/html/.test(r.headers.get('content-type') || '');
      if (none && s) { notSmall.add(e.name); clear(e); e.state = 'wait'; e.tries = 0; return; } // take it from the other set
      if (none) { clear(e); e.state = 'missing'; onmissing && onmissing(e.name); e.done(null); return; }
      if (from && (r.status === 416 || (r.status === 206 && !fits(r, e)))) return anew();
      if (r.status === 206) aside(e);
      if (!r.ok || (!from && r.status === 206)) throw new Error('HTTP ' + r.status);
      let keeps = true;
      if (r.status !== 206) { // the whole file, also where only the rest was asked for
        clear(e); keeps = !r.headers.get('content-encoding'); e.mark = mark(r);
        e.total = keeps ? +r.headers.get('content-length') || 0 : 0;
      }
      e.whole = !keeps; // packed on the way: its bytes cannot be counted, so no parts of it
      const take = v => { e.parts.push(v); e.got += v.length; e.fresh += v.length; e.last = Date.now(); measure(v.length); };
      if (r.body && r.body.getReader) {
        const rd = r.body.getReader();
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          take(value); alive(); onchange && onchange(e);
        }
      } else take(new Uint8Array(await r.arrayBuffer()));
      if (e.total && e.got > e.total) { e.whole = true; clear(e); throw new Error('longer than told'); }
      if (!e.got || e.got < e.total) throw new Error('only ' + e.got + ' of ' + e.total); // the rest with the next try
      const blob = new Blob(e.parts, { type: 'video/mp4' });
      e.parts = []; e.got = e.total = blob.size; known.set(key(e.name, s), blob.size); measure(0, true);
      e.src = URL.createObjectURL(blob);
      e.state = 'ready'; e.tries = 0; e.done(e.src);
    } catch (err) {
      if (e.halt) { e.state = 'wait'; e.tries--; return; } // stopped for something more urgent
      e.state = 'failed'; e.error = String(err);
      if (e.fresh) e.tries = 1; // it did get on
      // again and again, the pauses grow to a quarter of a minute; look() is quicker for what is waited for
      e.again = setTimeout(() => { if (e.state === 'failed') { e.state = 'wait'; pump(); } }, Math.min(15000, 600 * 2 ** e.tries));
      look();
    } finally { clearTimeout(quiet); busy--; onchange && onchange(e); pump(); }
  }

  const halt = f => { for (const e of all.values()) if (e.state === 'load' && !e.halt && e.stop && f(e)) { e.halt = true; e.stop.abort(); } };
  // One lane, and nothing is lost by stopping: what is needed later stops for what is needed sooner
  const aside = e => { if (narrow && canParts) halt(x => rank(x.name) > rank(e.name)); };
  // The flight waits for this one: it gets the whole line, everything else stops until it is here
  function urgent(name) {
    if (name === first) return;
    first = name;
    if (alone()) halt(e => e.name !== first);
    pump();
  }
  const alone = () => !!first && ['wait', 'load', 'failed'].includes(entry(first).state);

  // A clip that is needed next could not be had: ask for something small every 2.5 s, and begin again as soon as there is an answer
  function look() {
    const needed = () => wish.slice(0, 3).some(n => all.has(n) && all.get(n).state === 'failed');
    if (looking || !probe || !needed()) return;
    looking = setTimeout(async () => {
      const stop = typeof AbortController === 'function' ? new AbortController() : null, t = setTimeout(() => stop && stop.abort(), 4000);
      let back = false;
      try { await fetch(probe, { method: 'HEAD', cache: 'no-store', signal: stop ? stop.signal : undefined }); back = true; } catch (e) {}
      clearTimeout(t); looking = 0;
      if (back && needed()) retry();
      look();
    }, 2500);
  }

  function drop(e) {
    if (e.src) URL.revokeObjectURL(e.src);
    all.delete(e.name);
  }
  // Room for this one: what is not wished for goes first, then the last of the wish list; never what is needed sooner.
  function makeRoom(e) {
    const inUse = new Set(held()), need = weight(e) - e.got;
    const can = [...all.values()].filter(x => (x.state === 'ready' || (x.state !== 'load' && x.got)) && !inUse.has(x.name) && rank(x.name) > rank(e.name)).sort((a, b) => rank(b.name) - rank(a.name));
    while (used() + need > budget && can.length) { const x = can.shift(); if (x.state === 'ready') drop(x); else clear(x); }
    return used() + need <= budget;
  }
  function pump() {
    for (const name of alone() ? [first] : wish) {
      const e = entry(name), lanes = !narrow && speed > FAST ? 2 : 1, now = [...all.values()].filter(x => x.state === 'load' && !x.halt);
      if (e.state !== 'wait') continue;
      if (now.length >= lanes) { // one more only if what is running is less urgent than what is needed right now
        if (now.length > lanes || rank(name) > 2 || now.some(x => rank(x.name) <= rank(name))) return;
      }
      // the first three are needed whatever they weigh
      if (!makeRoom(e) && rank(name) > 2 && name !== first) return;
      aside(e); run(e);
    }
  }
  function retry() { for (const e of all.values()) if (e.state === 'failed') { clearTimeout(e.again); e.state = 'wait'; } pump(); }
  if (globalThis.addEventListener) addEventListener('online', retry);
  return {
    order(names) { wish = names.slice(); pump(); look(); },
    hold(f) { held = f; }, urgent,
    get: name => all.get(name),
    source(name) { const e = entry(name); if (!wish.includes(name)) wish.unshift(name); pump(); return e.promise; },
    lacks(name) { const e = entry(name); return e.state === 'ready' || e.state === 'missing' ? 0 : Math.max(1, weight(e) - e.got); }, // bytes still to come
    // seconds until it is here, as fast as the line was measured; no promise while its size is unknown or no byte of it has come for a second
    eta(name) {
      const e = all.get(name); if (e && e.state === 'ready') return 0;
      return e && e.state === 'load' && !e.halt && e.fresh && e.total && speed && Date.now() - e.last < 1000 ? (e.total - e.got) / speed : Infinity;
    },
    ready: name => !!all.get(name) && all.get(name).state === 'ready',
    retry,
    // 0..1 over some clips, null if nobody tells the sizes
    progress(names) {
      let got = 0, total = 0, sure = true, failed = false;
      for (const n of names) {
        const e = all.get(n), t = (e && e.total) || known.get(key(n, isSmall(n))) || size(n, isSmall(n), true);
        if (e && e.state === 'missing') continue;
        if (e) { got += e.got; if (e.state !== 'ready' && e.tries >= 3 && !e.fresh) failed = true; }
        if (t) total += t; else sure = false;
      }
      return { got, total, part: sure && total ? Math.min(1, got / total) : null, failed };
    },
    list: () => [...all.values()].map(e => ({ name: e.name, state: e.state, got: e.got, total: e.total, small: !!e.little })),
    used, get speed() { return speed; }
  };
};
