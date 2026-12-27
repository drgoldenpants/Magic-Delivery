// Fetches clips whole as blobs, the most urgent first, tells how far it is, lets go of what is far away.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Loader = function ({ url, budget, lanes = 2, onchange, onmissing }) {
  const all = new Map(); // name -> {state: wait|load|ready|missing|failed, got, total, blob, src}
  let wish = [], busy = 0, held = () => [];

  const entry = name => {
    let e = all.get(name);
    if (!e) {
      e = { name, state: 'wait', got: 0, total: 0, src: '', tries: 0 };
      e.promise = new Promise(r => { e.done = r; });
      all.set(name, e);
    }
    return e;
  };
  const used = () => { let s = 0; for (const e of all.values()) if (e.state === 'ready') s += e.got; return s; };

  async function run(e) {
    e.state = 'load'; e.got = 0; e.tries++; busy++; clearTimeout(e.again);
    e.stop = typeof AbortController === 'function' ? new AbortController() : null;
    let quiet; const alive = () => { clearTimeout(quiet); quiet = setTimeout(() => e.stop && e.stop.abort(), 20000); }; // no byte for 20 s: begin again
    try {
      alive();
      const r = await fetch(url(e.name), e.stop ? { signal: e.stop.signal } : undefined);
      if (r.status === 404 || r.status === 410) { e.state = 'missing'; onmissing && onmissing(e.name); e.done(null); return; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      e.total = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0;
      let blob;
      if (r.body && r.body.getReader) {
        const rd = r.body.getReader(), parts = [];
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          parts.push(value); e.got += value.length; alive(); onchange && onchange(e);
        }
        blob = new Blob(parts, { type: 'video/mp4' });
      } else blob = new Blob([await r.arrayBuffer()], { type: 'video/mp4' });
      e.got = e.total = blob.size;
      e.src = URL.createObjectURL(blob);
      e.state = 'ready'; e.tries = 0; e.done(e.src);
    } catch (err) {
      if (e.dropped) return;
      e.state = 'failed'; e.error = String(err);
      // again and again, the pauses grow to a quarter of a minute
      e.again = setTimeout(() => { if (e.state === 'failed') { e.state = 'wait'; pump(); } }, Math.min(15000, 600 * 2 ** e.tries));
    } finally { clearTimeout(quiet); busy--; onchange && onchange(e); pump(); }
  }

  function drop(e) {
    if (e.src) URL.revokeObjectURL(e.src);
    e.dropped = true; all.delete(e.name);
  }
  // Room for `need` bytes: what is not wished for goes first, then the last of the wish list.
  function makeRoom(need, name) {
    const mine = wish.indexOf(name), inUse = new Set(held());
    const rank = e => { const k = wish.indexOf(e.name); return k < 0 ? 1e9 : k; };
    const can = [...all.values()].filter(e => e.state === 'ready' && !inUse.has(e.name) && rank(e) > mine).sort((a, b) => rank(b) - rank(a));
    while (used() + need > budget && can.length) drop(can.shift());
    return used() + need <= budget;
  }
  function pump() {
    for (const name of wish) {
      if (busy >= lanes) return;
      const e = entry(name);
      if (e.state !== 'wait') continue;
      // the first three are needed whatever they weigh
      if (!makeRoom(e.total || 16e6, name) && wish.indexOf(name) > 2) return;
      run(e);
    }
  }
  function retry() { for (const e of all.values()) if (e.state === 'failed') { clearTimeout(e.again); e.state = 'wait'; } pump(); }
  if (globalThis.addEventListener) addEventListener('online', retry);
  return {
    order(names) { wish = names.slice(); pump(); },
    hold(f) { held = f; },
    get: name => all.get(name),
    source(name) { const e = entry(name); if (!wish.includes(name)) wish.unshift(name); pump(); return e.promise; },
    ready: name => !!all.get(name) && all.get(name).state === 'ready',
    retry,
    // 0..1 over some clips, null if the host does not tell the sizes
    progress(names) {
      let got = 0, total = 0, known = true, failed = false;
      for (const n of names) {
        const e = all.get(n);
        if (e && e.state === 'missing') continue;
        if (e) { got += e.got; total += e.total; if (e.state !== 'ready' && e.tries >= 3 && !e.got) failed = true; }
        if (!e || !e.total) known = false;
      }
      return { got, total, part: known && total ? got / total : null, failed };
    },
    list: () => [...all.values()].map(e => ({ name: e.name, state: e.state, got: e.got })),
    used
  };
};
