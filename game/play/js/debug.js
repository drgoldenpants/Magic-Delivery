// Only with #debug: the state and a way to jump, for the tester. window.MD, see game/notes/shell.md
var Shell = globalThis.Shell || (globalThis.Shell = {});
Shell.debug = function (g) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 1600 900'); svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none';
  const text = document.createElement('pre'); text.style.cssText = 'position:absolute;left:4px;top:30%;z-index:4;margin:0;font:11px monospace;color:#fff;text-shadow:0 0 3px #000;pointer-events:none';
  g.pic.append(svg); document.querySelector('.stage').append(text);
  let layer = false;
  const draw = () => {
    const w = Object.entries(g.wrongLength).map(([n, x]) => `${n}: the file has ${x.file} pictures, stage1.json says ${x.stage1}\n`).join('');
    text.textContent = w + (layer ? `${MD.clip} ${MD.pic}  V ${MD.V}  x${MD.rate}\nasked ${MD.id} hit ${MD.hit} left ${MD.left}` : '');
    let h = '';
    if (layer) {
      const v = g.V(), one = (l, c) => l.map(([x, y, rx, ry, a]) => `<ellipse cx="${+x * 1600}" cy="${+y * 900}" rx="${+rx * 1600}" ry="${+ry * 900}" transform="rotate(${+a || 0} ${+x * 1600} ${+y * 900})" fill="none" stroke="${c}" stroke-width="3"/>`).join('');
      for (const id in g.tracks.own) h += one(g.tracks.at(g.tracks.own[id], v), '#ff0');
      for (const n in g.tracks.other) for (const t of g.tracks.other[n]) h += one(g.tracks.at(t, v), '#0ff');
    }
    svg.innerHTML = h; requestAnimationFrame(draw);
  };
  const MD = window.MD = {
    get state() { return g.state; }, get clip() { return g.P.clip; }, get pic() { return g.P.pic; }, get V() { return g.V(); }, get rate() { return g.P.now; },
    get id() { const r = g.asked(); return r && r.id; }, get hit() { return g.hit; }, get left() { return g.left; }, get won() { return g.won; }, get found() { return g.save.found.slice(); },
    get stars() { return g.save.stars; }, get slows() { return g.save.slow; }, get slow() { return g.slow && { ...g.slow }; }, get view() { return { ...g.view.at, w: g.view.width, h: g.view.height, panned: g.view.panned }; },
    get track() { const id = MD.id; return g.tracks.at(g.tracks.own[id], g.V()); }, get tracks() { return Object.keys(g.tracks.own); },
    get joins() { return g.P.joins; }, get loaded() { return g.loader.list(); }, get sound() { return { running: g.sound.running, off: g.sound.off }; },
    get next() { return g.P.next; }, get wrongLengths() { return g.wrongLength; },
    get speed() { return g.loader.speed; }, get memory() { return g.loader.used(); },
    start: g.begin, jump: (clip, n) => g.jump(clip, n), set: o => g.set(o), slowTime: g.startSlow, // set({found, left, stars, slow})
    to(V) { const c = g.G.pieceAt(V); g.jump(c, V - g.S.clips[c].from); }, // a film picture
    tap: (x, y, reach) => g.tap(x * g.view.width, y * g.view.height, reach),                                 // shares of the picture
    // in the middle of the largest ellipse of the thing; the point as shares of the picture
    get thing() { const l = MD.track.slice().sort((a, b) => b[2] * b[3] - a[2] * a[3])[0]; return l ? { x: l[0], y: l[1] } : null; },
    tapThing() { const m = MD.thing; return m ? MD.tap(m.x, m.y) : 'none'; },
    ellipses(on = !layer) { layer = on; }, player: g.P, graph: g.G, trackData: g.tracks
  };
  if (/ellipses/.test(location.hash)) layer = true;
  requestAnimationFrame(draw);
};
