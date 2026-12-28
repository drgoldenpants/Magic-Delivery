// Where the things are: tracks/<id>.json and tracks/other.json (format in game/PLAN.md). No DOM in here.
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
  // one middle and one size for the glimmer: the ellipses weighed by their area, kept in the picture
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
    hit: (id, V, x, y, W, H, g) => inside(of(id, V), x, y, W, H, g),
    // the name of another thing at this place, the smallest first
    who(V, x, y, W, H, g) {
      let best = null, size = 1e9;
      for (const n in other) for (const t of other[n]) { const l = at(t, V); if (l.length && inside(l, x, y, W, H, g) && area(l) < size) { best = n; size = area(l); } }
      return best;
    }
  };
};
