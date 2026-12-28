// node tools/game/shell_graph.mjs: the order of the clips, with and without the ones that are still missing
import fs from 'node:fs'; import assert from 'node:assert/strict';
await import('../../game/play/js/graph.js');
const S = JSON.parse(fs.readFileSync(new URL('../../game/play/stage1.json', import.meta.url)));
const run = (stage, hits, can = () => true) => { // hits: the things that are tapped
  const G = Shell.Graph(stage), open = r => !hits.includes(r.id) || true; let c = 'start_loop', way = [], V = 0;
  for (let k = 0; k < 40 && c; k++) {
    const r = G.roundAt(c), t = !!r && hits.includes(r.id), key = G.next(c, t, can);
    if (key) {
      const n = Shell.split(key); assert(G.ahead(c, false, open, false).slice(0, 3).includes(n.clip), key + ' is on the list after ' + c);
      if (G.isFlight(n.clip)) { const v = G.clips[n.clip].from + n.at; assert(v >= V, 'never back: ' + key); V = v; }
      way.push(key); c = n.clip;
    } else c = null;
  }
  return way.join(' ').replace(/flight_/g, 'f');
};
const only = structuredClone(S); for (const c in only.clips) if (!/^(flight|start_loop)/.test(c)) delete only.clips[c]; only.clips.do_train = { n: 184 }; // of the old kind, no `join`: not played
const all = structuredClone(S); Object.assign(all.clips, { start_go: { n: 150 }, home: { n: 190 }, do_train: { n: 184, join: 780 }, do_flowers: { n: 156, join: 1542 }, do_liner: { n: 202, join: 2300 }, do_plane: { n: 200, join: 3400 }, pass_driver: { n: 254, join: 4734 } });
const five = S.rounds.map(r => r.id), F = 'f1 f2 f3 f4 f5 f6';
assert.equal(run(only, five), F); assert.equal(run(only, []), F);
assert.equal(run(all, five), 'start_go f1 do_train f2@156 do_flowers f3@102 do_liner f4@177 do_plane f5@138 f6');
assert.equal(run(all, []), 'start_go f1 f2 f3 f4 f5 pass_driver f6@254');
assert.equal(run(all, ['train', 'liner', 'driver']), 'start_go f1 do_train f2@156 f3 do_liner f4@177 f5 f6');
assert.equal(run(all, five, () => false), 'start_go ' + F); // side clips that are not here in time
for (const st of [only, all]) { const G = Shell.Graph(st), list = G.ahead('start_loop', false, () => true, true), want = Object.keys(st.clips).filter(c => c !== 'home' && (G.isFlight(c) || /^start/.test(c) || G.side(c)));
  assert.deepEqual(want.filter(c => !list.includes(c)), []); assert(!list.includes('do_train') === !G.side('do_train'));
  assert(!G.ahead('flight_1', false, () => false, false).some(c => /^do_/.test(c)), 'no tries left: no acts to load'); }
assert.equal(Shell.Graph(all).again(), 'home'); assert.equal(Shell.Graph(only).again(), 'flight_1');
{ const G = Shell.Graph(S), r = { B: 624 }; assert.deepEqual([G.until(r), G.until({ B: 624, until: 690 }), G.until({ B: 624, until: 600 })], [624, 690, 624]); }
console.log('graph ok; today:', run(S, five), '|', run(S, []));
