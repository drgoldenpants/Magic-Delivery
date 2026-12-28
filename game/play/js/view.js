// The picture is 16:9 and covers the window in every shape; where it is larger than the window, the window moves softly along it.
// At the end (graph.js: fit) the film is black round the cat that writes the title: there the view goes softly
// from covering the window to showing the whole picture, so that the title fits an upright phone.
// Where to: tracks/pan.json {step, clips: {<clip>: [middle of the window, share of the width, ...]}}; without it after the thing of the round.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.View = function ({ stage, pic, graph: G, tracks, url }) {
  const START = 0.47; // girl and cat of the start page
  let W = 1, H = 1, PW = 1, PH = 1, pan = null, way = null, clip = null, n = 0, at = null, off = null, since = 0, glide = 700;
  let hold = null, held = false, freed = 0; // the player has drawn the window aside: its middle; is the finger still down; when it was let go
  const STAY = 3000, HOME = 1400;       // ms the window stays there after that, ms it takes to glide back to its way
  fetch(url).then(r => r.ok ? r.json() : null).then(p => { if (p && p.clips && p.step > 0) pan = p; }).catch(() => {});

  // A way over the whole film out of the tracks: at the thing while it may be tapped, else in the middle; blurred over 1.5 s to both sides
  const soft = t => t * t * (3 - 2 * t), STEP = 3, WIDE = 45 / STEP;
  tracks.loaded.then(() => {
    const N = Math.ceil(G.end(G.finale) / STEP) + 1, x = new Array(N).fill(0.5), y = new Array(N).fill(0.5);
    for (const r of G.rounds) for (let i = Math.ceil(r.from / STEP); i * STEP < G.until(r); i++) { const m = tracks.middle(tracks.of(r.id, i * STEP)); if (m) { x[i] = m.x; y[i] = m.y; } }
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
  const fit = G.fit;
  function zoom() { // 1 = covers the window
    if (!fit || !G.isFlight(clip)) return 1;
    const t = soft(Math.max(0, Math.min(1, (G.clips[clip].from + n - fit[0]) / (fit[1] - fit[0]))));
    return Math.pow(Math.min(W / PW, H / PH), t);
  }
  function place() {
    const z = zoom(), w = PW * z, h = PH * z, half = (win, size) => Math.min(0.5, win / 2 / size);
    const lx = half(W, w), ly = half(H, h), c = { x: Math.max(lx, Math.min(1 - lx, middle('x', clip, n))), y: Math.max(ly, Math.min(1 - ly, middle('y', clip, n))) };
    if (hold && !held && (z < 1 || performance.now() - freed > STAY)) { off = { x: hold.x - c.x, y: hold.y - c.y }; since = performance.now(); glide = HOME; hold = null; }
    if (hold) { c.x = hold.x = Math.max(lx, Math.min(1 - lx, hold.x)); c.y = hold.y = Math.max(ly, Math.min(1 - ly, hold.y)); }
    else if (off) { const t = Math.min(1, (performance.now() - since) / glide), k = 1 - soft(t); c.x += off.x * k; c.y += off.y * k; if (t >= 1) off = null; }
    const edge = (win, size, m) => size <= win ? (win - size) / 2 : Math.max(win - size, Math.min(0, win / 2 - m * size)), X = edge(W, w, c.x), Y = edge(H, h, c.y);
    at = { x: (W / 2 - X) / w, y: (H / 2 - Y) / h, z };
    stage.classList.toggle('is-fit', z < 1);
    pic.style.transform = `translate3d(${X.toFixed(2)}px,${Y.toFixed(2)}px,0)` + (z < 1 ? ` scale(${z.toFixed(4)})` : '');
  }
  return {
    size() {
      W = stage.clientWidth || 1; H = stage.clientHeight || 1; PW = Math.max(W, H * 16 / 9); PH = PW * 9 / 16;
      pic.style.width = PW.toFixed(2) + 'px'; pic.style.height = PH.toFixed(2) + 'px'; place();
    },
    // picture i of a clip is on the screen; the first of another clip: no jump of the window, it glides over
    to(c, i) {
      if (c !== clip && clip && at) { const was = at; off = null; if (!held && !G.isFlight(c)) hold = null; clip = c; n = i; place(); if (Math.abs(was.x - at.x) + Math.abs(was.y - at.y) > 0.002) { off = { x: was.x - at.x, y: was.y - at.y }; since = performance.now(); glide = 700; } }
      clip = c; n = i; place();
    },
    // the player looks round: is there anything beyond the window; from here on by so many px; let go
    get wide() { return zoom() === 1 && (PW > W * 1.08 || PH > H * 1.08); },
    grab() { held = true; hold = { x: at.x, y: at.y }; off = null; },
    drag(dx, dy) { if (!hold) return; hold.x -= dx / PW; hold.y -= dy / PH; place(); },
    free(now) { if (!held) return; held = false; freed = now ? -1e9 : performance.now(); },
    forget() { hold = off = null; held = false; },
    middle, get at() { return at; }, get width() { return PW; }, get height() { return PH; }, get panned() { return !!pan; },
    // px of the picture -> px of the window, and back
    // (back: with the place of the window at another moment)
    back(X, Y, a = at) { return [((X - W / 2) / PW / a.z + a.x) * PW, ((Y - H / 2) / PH / a.z + a.y) * PH]; },
    window(x, y) { const z = at.z; return [W / 2 + (x / PW - at.x) * PW * z, H / 2 + (y / PH - at.y) * PH * z]; },
    point(cx, cy) { const b = pic.getBoundingClientRect(); return [(cx - b.left) / b.width * PW, (cy - b.top) / b.height * PH]; }
  };
};
