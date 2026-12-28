// node tools/game/shell_graph.mjs: the order of the clips, with and without the ones that are still missing
import fs from 'node:fs'; import assert from 'node:assert/strict';
await import('../../game/play/js/graph.js');
const S = JSON.parse(fs.readFileSync(new URL('../../game/play/stage1.json', import.meta.url)));
const run = (stage, hits, can = () => true) => { // hits: the things that are tapped
  const G = Shell.Graph(stage), hit = r => hits.includes(r.id), open = r => !hit(r); let c = 'start_loop', way = [], V = 0, pic = 0;
  for (let k = 0; k < 60 && c; k++) {
    const x = G.exit(c, pic, hit, can), key = x.to; assert(x.n > pic && x.n <= G.len(c), c + ' is left at ' + x.n);
    if (key) {
      const n = Shell.split(key); assert(G.ahead(c, pic, hit, open, false).slice(0, 4).includes(n.clip), key + ' is on the list after ' + c);
      if (G.isFlight(n.clip)) { const v = G.clips[n.clip].from + n.at; assert(v >= V, 'never back: ' + key); V = v; }
      way.push(x.n < G.len(c) ? '-' + x.n + '>' : '', key); c = n.clip; pic = n.at;
    } else c = null;
  }
  return way.filter(Boolean).join(' ').replace(/flight_/g, 'f');
};
// the tests have their own acts and places, whatever stage1.json has today; `today` at the end is the real one
const T = structuredClone(S), ENDS = { washing: 205, train: 624, glow: 1113, flowers: 1440, liner: 2123, wave: 2475, plane: 3262, balloons: 3749, moon: 4130, driver: 4480 }; for (const r of T.rounds) r.B = ENDS[r.id]; for (const c in T.clips) if (/^(do|pass)_/.test(c)) delete T.clips[c];
const only = structuredClone(T); for (const c in only.clips) if (!/^(flight|start_loop)/.test(c)) delete only.clips[c]; only.clips.do_train = { n: 184 }; // of the old kind, no `join`: not played
const all = structuredClone(T); Object.assign(all.clips, { start_go: { n: 150 }, home: { n: 190 }, do_train: { n: 184, join: 780 }, do_flowers: { n: 156, join: 1542 }, do_liner: { n: 202, join: 2300 }, do_plane: { n: 200, join: 3400 }, pass_driver: { n: 254, join: 4734 } });
const five = S.rounds.map(r => r.id), F = 'f1 f2 f3 f4 f5 f6';
assert.equal(run(only, five), F); assert.equal(run(only, []), F);
assert.equal(run(all, five), 'start_go f1 do_train f2@156 do_flowers f3@102 do_liner f4@177 do_plane f5@138 f6');
assert.equal(run(all, []), 'start_go f1 f2 f3 f4 f5 pass_driver f6@254');
assert.equal(run(all, ['train', 'liner', 'driver']), 'start_go f1 do_train f2@156 f3 do_liner f4@177 f5 f6');
assert.equal(run(all, five, () => false), 'start_go ' + F); // side clips that are not here in time
// in the middle of a piece: left at B, back into the same piece; not tapped: no join at all
const mid = structuredClone(all), B = { washing: 205, glow: 1095, wave: 2420, balloons: 3734, moon: 4046 }; for (const r of mid.rounds) if (B[r.id]) { r.B = B[r.id]; mid.clips['do_' + r.id] = { n: 144, join: r.B + 60 }; }
assert.equal(run(mid, five), 'start_go f1 -205> do_washing f1@265 do_train f2@156 -471> do_glow f2@531 do_flowers f3@102 do_liner f4@177 -297> do_wave f4@357 do_plane f5@138 -472> do_balloons f5@532 -784> do_moon f5@844 f6');
assert.equal(run(mid, ['glow', 'driver']), 'start_go f1 f2 -471> do_glow f2@531 f3 f4 f5 f6'); assert.equal(run(mid, five, c => /^start/.test(c)), 'start_go ' + F); assert.equal(run(mid, []), run(all, []));
{ const G = Shell.Graph(mid), no = () => false, yes = () => true; assert.equal(G.exit('flight_2', 470, r => r.id === 'glow').n, 471); assert.equal(G.exit('flight_2', 471, r => r.id === 'glow').n, 816, 'gone by');
  assert.deepEqual(G.ahead('flight_1', 0, no, yes, false).slice(0, 4), ['flight_2', 'do_washing', 'do_train', 'flight_3'], 'the film first'); assert.deepEqual(G.ahead('flight_1', 0, no, yes, false, a => a.length < 2).slice(0, 3), ['do_washing', 'flight_2', 'do_train'], 'the act first where there is time');
  assert.deepEqual(G.ahead('flight_1', 100, r => r.id === 'washing', yes, false).slice(0, 3), ['flight_2', 'do_washing', 'do_train'], 'tapped, but no time for it'); assert.deepEqual(G.ahead('flight_5', 1000, no, yes, false, a => a[0].sure).slice(0, 2), ['pass_driver', 'flight_6']); }
for (const st of [only, all, mid]) { const G = Shell.Graph(st), list = G.ahead('start_loop', 0, () => false, () => true, true), want = Object.keys(st.clips).filter(c => c !== 'home' && (G.isFlight(c) || /^start/.test(c) || G.side(c)));
  assert.deepEqual(want.filter(c => !list.includes(c)), []); assert(!list.includes('do_train') === !G.side('do_train'));
  assert(!G.ahead('flight_1', 0, () => false, () => false, false).some(c => /^do_/.test(c)), 'no tries left: no acts to load'); }
assert.equal(Shell.Graph(all).again(), 'home'); assert.equal(Shell.Graph(only).again(), 'flight_1');
{ const G = Shell.Graph(S), r = { B: 624 }; assert.deepEqual([G.until(r), G.until({ B: 624, until: 690 }), G.until({ B: 624, until: 600 })], [624, 690, 624]); }
console.log('graph ok; today:', run(S, five), '|', run(S, []));
