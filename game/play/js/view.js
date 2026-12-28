// The picture is 16:9 and covers the window in every shape; where it is larger than the window, the window moves softly along it.
// Where to: tracks/pan.json {step, clips: {<clip>: [middle of the window, share of the width, ...]}}; without it after the thing of the round.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.View = function ({ stage, pic, graph: G, tracks, url }) {
  const START = 0.47; // girl and cat of the start page
  let W = 1, H = 1, PW = 1, PH = 1, pan = null, way = null, clip = null, n = 0, at = null, off = null, since = 0;
  fetch(url).then(r => r.ok ? r.json() : null).then(p => { if (p && p.clips && p.step > 0) pan = p; }).catch(() => {});

  // A way over the whole film out of the tracks: at the thing while it may be tapped, else in the middle; blurred over 1.5 s to both sides
  const soft = t => t * t * (3 - 2 * t), STEP = 3, WIDE = 45 / STEP;
  tracks.loaded.then(() => {
    const N = Math.ceil(G.end(G.finale) / STEP) + 1, x = new Array(N).fill(0.5), y = new Array(N).fill(0.5);
    for (const r of G.rounds) for (let i = Math.ceil(r.from / STEP); i * STEP < r.B; i++) { const m = tracks.middle(tracks.at(tracks.own[r.id], i * STEP)); if (m) { x[i] = m.x; y[i] = m.y; } }
    const blur = a => a.map((_, i) => { let s = 0, w = 0; for (let k = -WIDE; k <= WIDE; k++) { const g = 1 + Math.cos(Math.PI * k / (WIDE + 1)); s += g * a[Math.max(0, Math.min(N - 1, i + k))]; w += g; } return s / w; });
    way = { x: blur(x), y: blur(y) };
  });
  const read = (a, i) => { const k = Math.max(0, Math.min(a.length - 1, i)), f = Math.floor(k); return a[f] + ((a[f + 1] ?? a[f]) - a[f]) * (k - f); };
  const film = (axis, V) => {
    if (axis === 'x' && pan) { const c = G.pieceAt(Math.min(V, G.end(G.finale) - 1)); if (c && pan.clips[c]) return read(pan.clips[c], (V - G.clips[c].from) / pan.step); }
    return way ? read(way[axis], V / STEP) : 0.5;
  };
  function middle(axis, c, i) { // of the window at picture i of clip c
    if (!c) return 0.5;
    if (axis === 'x' && pan && pan.clips[c]) return read(pan.clips[c], i / pan.step);
    const k = G.clips[c]; if (!k) return 0.5;
    if (G.isFlight(c)) return film(axis, k.from + i);
    if (c === 'start_loop') return axis === 'x' ? START : 0.5;
    const t = soft(Math.min(1, i / k.n)), r = G.rounds.find(r => c === 'do_' + r.id || c === 'pass_' + r.id); // beside the film: from where it left to where it comes back
    const a = r ? film(axis, r.B) : c === 'start_go' && axis === 'x' ? START : 0.5, b = film(axis, k.join || 0);
    return a + (b - a) * t;
  }
  function place() {
    const lx = W / 2 / PW, ly = H / 2 / PH, c = { x: Math.max(lx, Math.min(1 - lx, middle('x', clip, n))), y: Math.max(ly, Math.min(1 - ly, middle('y', clip, n))) };
    if (off) { const t = Math.min(1, (performance.now() - since) / 700), k = 1 - soft(t); c.x += off.x * k; c.y += off.y * k; if (t >= 1) off = null; }
    const X = Math.max(W - PW, Math.min(0, W / 2 - c.x * PW)), Y = Math.max(H - PH, Math.min(0, H / 2 - c.y * PH));
    at = { x: (W / 2 - X) / PW, y: (H / 2 - Y) / PH };
    pic.style.transform = `translate3d(${X.toFixed(2)}px,${Y.toFixed(2)}px,0)`;
  }
  return {
    size() {
      W = stage.clientWidth || 1; H = stage.clientHeight || 1; PW = Math.max(W, H * 16 / 9); PH = PW * 9 / 16;
      pic.style.width = PW.toFixed(2) + 'px'; pic.style.height = PH.toFixed(2) + 'px'; place();
    },
    // picture i of a clip is on the screen; the first of another clip: no jump of the window, it glides over
    to(c, i) {
      if (c !== clip && clip && at) { const was = at; off = null; clip = c; n = i; place(); if (Math.abs(was.x - at.x) + Math.abs(was.y - at.y) > 0.002) { off = { x: was.x - at.x, y: was.y - at.y }; since = performance.now(); } }
      clip = c; n = i; place();
    },
    middle, get at() { return at; }, get width() { return PW; }, get height() { return PH; }, get panned() { return !!pan; },
    // a point of the window -> px of the picture
    point(cx, cy) { const b = pic.getBoundingClientRect(); return [(cx - b.left) / b.width * PW, (cy - b.top) / b.height * PH]; }
  };
};
