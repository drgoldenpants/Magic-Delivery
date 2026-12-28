// Fetches clips whole as blobs, the most urgent first, tells how far it is, lets go of what is far away.
// One at a time, so that the next one needed has the whole line; two only where `narrow` is false and the line was measured fast.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Loader = function ({ url, budget, narrow = true, small = () => false, size = () => 0, probe = '', onchange, onmissing }) {
  const FAST = 2.5e6; // bytes a second (20 Mbit/s)
  const all = new Map(); // name -> {state: wait|load|ready|missing|failed, got, total, src, little}
  const known = new Map(), notSmall = new Set(); // true sizes seen; names that are not in the small set
  let wish = [], busy = 0, held = () => [], speed = 0, bytes = 0, since = 0, looking = 0;

  const entry = name => {
    let e = all.get(name);
    if (!e) {
      e = { name, state: 'wait', got: 0, total: 0, src: '', tries: 0 };
      e.promise = new Promise(r => { e.done = r; });
      all.set(name, e);
    }
    return e;
  };
  const isSmall = name => small() && !notSmall.has(name);
  const key = (name, s) => name + (s ? ':s' : '');
  const weight = e => e.state === 'ready' ? e.got : e.total || known.get(key(e.name, isSmall(e.name))) || size(e.name, isSmall(e.name)) || 16e6;
  // what is here and what is on its way, with its whole size
  const used = () => { let s = 0; for (const e of all.values()) if (e.state === 'ready' || e.state === 'load') s += weight(e); return s; };
  const rank = name => { const k = wish.indexOf(name); return k < 0 ? 1e9 : k; };

  function measure(n, end) {
    const now = Date.now(); bytes += n;
    if (now - since < (end ? 100 : 500)) return;
    const r = bytes / (now - since) * 1000; speed = speed ? speed * 0.6 + r * 0.4 : r; bytes = 0; since = now;
  }

  async function run(e) {
    const s = isSmall(e.name);
    if (!busy) { bytes = 0; since = Date.now(); }
    e.state = 'load'; e.got = 0; e.total = 0; e.tries++; busy++; clearTimeout(e.again);
    e.stop = typeof AbortController === 'function' ? new AbortController() : null;
    let quiet; const alive = () => { clearTimeout(quiet); quiet = setTimeout(() => e.stop && e.stop.abort(), 12000); }; // no byte for 12 s: begin again
    try {
      alive();
      const r = await fetch(url(e.name, s), e.stop ? { signal: e.stop.signal } : undefined);
      const none = r.status === 404 || r.status === 410 || /text\/html/.test(r.headers.get('content-type') || '');
      if (none && s) { notSmall.add(e.name); e.state = 'wait'; e.tries = 0; return; } // take it from the other set
      if (none) { e.state = 'missing'; onmissing && onmissing(e.name); e.done(null); return; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      e.total = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0;
      let blob;
      if (r.body && r.body.getReader) {
        const rd = r.body.getReader(), parts = [];
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          parts.push(value); e.got += value.length; measure(value.length); alive(); onchange && onchange(e);
        }
        blob = new Blob(parts, { type: 'video/mp4' });
      } else { const b = await r.arrayBuffer(); measure(b.byteLength); blob = new Blob([b], { type: 'video/mp4' }); }
      e.got = e.total = blob.size; e.little = s; known.set(key(e.name, s), blob.size); measure(0, true);
      e.src = URL.createObjectURL(blob);
      e.state = 'ready'; e.tries = 0; e.done(e.src);
    } catch (err) {
      e.state = 'failed'; e.error = String(err);
      // again and again, the pauses grow to a quarter of a minute; look() is quicker for what is waited for
      e.again = setTimeout(() => { if (e.state === 'failed') { e.state = 'wait'; pump(); } }, Math.min(15000, 600 * 2 ** e.tries));
      look();
    } finally { clearTimeout(quiet); busy--; onchange && onchange(e); pump(); }
  }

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
    const inUse = new Set(held()), need = weight(e);
    const can = [...all.values()].filter(x => x.state === 'ready' && !inUse.has(x.name) && rank(x.name) > rank(e.name)).sort((a, b) => rank(b.name) - rank(a.name));
    while (used() + need > budget && can.length) drop(can.shift());
    return used() + need <= budget;
  }
  function pump() {
    for (const name of wish) {
      const e = entry(name), lanes = !narrow && speed > FAST ? 2 : 1;
      if (e.state !== 'wait') continue;
      if (busy >= lanes) { // one more only if what is running is less urgent than what is needed right now
        const running = [...all.values()].filter(x => x.state === 'load').map(x => rank(x.name));
        if (busy > lanes || rank(name) > 2 || running.some(k => k <= rank(name))) return;
      }
      // the first three are needed whatever they weigh
      if (!makeRoom(e) && rank(name) > 2) return;
      run(e);
    }
  }
  function retry() { for (const e of all.values()) if (e.state === 'failed') { clearTimeout(e.again); e.state = 'wait'; } pump(); }
  if (globalThis.addEventListener) addEventListener('online', retry);
  return {
    order(names) { wish = names.slice(); pump(); look(); },
    hold(f) { held = f; },
    get: name => all.get(name),
    source(name) { const e = entry(name); if (!wish.includes(name)) wish.unshift(name); pump(); return e.promise; },
    ready: name => !!all.get(name) && all.get(name).state === 'ready',
    retry,
    // 0..1 over some clips, null if nobody tells the sizes
    progress(names) {
      let got = 0, total = 0, sure = true, failed = false;
      for (const n of names) {
        const e = all.get(n), t = (e && e.total) || known.get(key(n, isSmall(n))) || size(n, isSmall(n), true);
        if (e && e.state === 'missing') continue;
        if (e) { got += e.got; if (e.state !== 'ready' && e.tries >= 3 && !e.got) failed = true; }
        if (t) total += t; else sure = false;
      }
      return { got, total, part: sure && total ? Math.min(1, got / total) : null, failed };
    },
    list: () => [...all.values()].map(e => ({ name: e.name, state: e.state, got: e.got, total: e.total, small: !!e.little })),
    used, get speed() { return speed; }
  };
};
