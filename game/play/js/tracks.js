// Where the things are: tracks/<id>.json and tracks/other.json. No DOM in here. Ellipses (`shapes`, format in game/PLAN.md) and, for what counts as hit,
// exact outlines: "poly": {from, step, list: [outlines of a picture: [[x,y,x,y,...] in ten-thousandths of the picture, ...], ...]}
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Tracks = function (url, ids) {
  const own = {}, other = {}, coarse = {};
  const get = name => fetch(url(name)).then(r => r.ok ? r.json() : null).catch(() => null);
  const good = t => t && Array.isArray(t.shapes) && t.step > 0;
  const loaded = Promise.all([
    ...ids.map(id => get(id).then(t => { if (good(t)) own[id] = t; })),
    get('coarse').then(o => { for (const n in o || {}) if (good(o[n])) coarse[n] = o[n]; }), // by eye, until the real one is there
    get('other').then(o => { for (const n in o || {}) { const list = [].concat(o[n]).filter(good); if (list.length) other[n] = list; } })
  ]);

  const at = (t, V) => { // the ellipses at film picture V
    if (!t || V < t.from || V > t.to + t.step / 2) return [];
    return t.shapes[Math.min(t.shapes.length - 1, Math.round((V - t.from) / t.step))] || [];
  };
  // is the point x,y (px) on one of them, each grown by g px, on a picture of W x H px?
  const inside = (list, x, y, W, H, g) => list.some(([ex, ey, rx, ry, deg]) => {
    const a = (deg || 0) * Math.PI / 180, dx = x - ex * W, dy = y - ey * H;
    const u = dx * Math.cos(a) + dy * Math.sin(a), v = -dx * Math.sin(a) + dy * Math.cos(a);
    return (u / (rx * W + g)) ** 2 + (v / (ry * H + g)) ** 2 <= 1;
  });
  // the outlines at film picture V; null = there are none for this thing, the ellipses count
  const outline = (t, V) => { const p = t && t.poly; return p && Array.isArray(p.list) && p.step > 0 ? p.list[Math.round((V - p.from) / p.step)] || [] : null; };
  const inPoly = (q, x, y) => { let c = false; for (let i = 0, j = q.length - 2; i < q.length; j = i, i += 2) { const yi = q[i + 1], yj = q[j + 1]; if ((yi > y) !== (yj > y) && x < (q[j] - q[i]) * (y - yi) / (yj - yi) + q[i]) c = !c; } return c; };
  const toEdge = (q, x, y, W, H) => { // px to the nearest edge
    let best = 1e9;
    for (let i = 0, j = q.length - 2; i < q.length; j = i, i += 2) {
      const ax = q[j] / 1e4 * W, ay = q[j + 1] / 1e4 * H, dx = q[i] / 1e4 * W - ax, dy = q[i + 1] / 1e4 * H - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
      best = Math.min(best, Math.hypot(ax + k * dx - x, ay + k * dy - y));
    }
    return best;
  };
  const inOutline = (list, x, y, W, H, g) => list.some(q => inPoly(q, x / W * 1e4, y / H * 1e4) || (g > 0 && toEdge(q, x, y, W, H) <= g));
  // one middle and one size for the way of the window: the ellipses weighed by their area, kept in the picture
  const middle = list => {
    let s = 0, x = 0, y = 0, w = 0, h = 0;
    for (const [ex, ey, rx, ry] of list) { const a = rx * ry + 1e-9; s += a; x += a * ex; y += a * ey; w += a * rx; h += a * ry; }
    if (!s) return null;
    return { x: Math.max(.06, Math.min(.94, x / s)), y: Math.max(.1, Math.min(.9, y / s)), w: 2 * w / s, h: 2 * h / s };
  };
  // the track of a thing: its own, a coarse one, or the one it has among the other things; at(V) of that
  const of = (id, V) => own[id] ? at(own[id], V) : coarse[id] ? at(coarse[id], V) : (other[id] || []).flatMap(t => at(t, V));
  const area = list => list.reduce((s, e) => s + e[2] * e[3], 0);
  return {
    loaded, own, other, coarse, at, of, inside, middle,
    has: id => !!(own[id] || coarse[id] || other[id]),
    outline: (id, V) => outline(own[id], V),
    hit(id, V, x, y, W, H, g) { const l = outline(own[id], V); return l ? inOutline(l, x, y, W, H, g) : inside(of(id, V), x, y, W, H, g); },
    // for tests: the place in the box [x0, x1, y0, y1] (shares) that lies deepest inside the thing, {x, y, deep: px}, or null
    spot(id, V, W, H, [x0, x1, y0, y1] = [0, 1, 0, 1]) {
      let best = null; const l = outline(own[id], V);
      for (let i = 0; i <= 64; i++) for (let j = 0; j <= 48; j++) {
        const x = x0 + (x1 - x0) * i / 64, y = y0 + (y1 - y0) * j / 48; if (!this.hit(id, V, x * W, y * H, W, H, 0)) continue;
        const deep = l ? Math.min(...l.map(q => toEdge(q, x * W, y * H, W, H))) : [16, 8, 4, 2, 1].find(k => [[k, 0], [-k, 0], [0, k], [0, -k]].every(([a, b]) => this.hit(id, V, x * W + a, y * H + b, W, H, 0))) || 0;
        if (!best || deep > best.deep) best = { x, y, deep };
      }
      return best;
    },
    // the name of another thing at this place, the smallest first
    who(V, x, y, W, H, g) {
      let best = null, size = 1e9;
      for (const n in other) for (const t of other[n]) { const l = at(t, V); if (l.length && inside(l, x, y, W, H, g) && area(l) < size) { best = n; size = area(l); } }
      return best;
    }
  };
};
