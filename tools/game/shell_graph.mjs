// node tools/game/shell_graph.mjs: the order of the clips, with and without the ones that are still missing
import fs from 'node:fs'; import assert from 'node:assert/strict';
await import('../../game/play/js/graph.js');
const S = JSON.parse(fs.readFileSync(new URL('../../game/play/stage1.json', import.meta.url)));
const run = (stage, hits) => { // hits: per time a parting comes, was it tapped?
  const G = Shell.Graph(stage); let c = 'start_loop', round = 0; const way = [];
  for (let k = 0; k < 90 && c; k++) {
    const part = G.isBranch(c, round), t = part ? hits.shift() : false;
    const n = G.next(c, round, t);
    if (part && n) assert(G.ahead(c, round, false, false).slice(0, 2).includes(n));
    if (part && t) round++;
    c = n; way.push(c);
  }
  return way.join(' ').replace(/flight_/g, 'f');
};
const only = structuredClone(S); for (const c in only.clips) if (!/^(flight|home|start_loop)/.test(c)) delete only.clips[c];
const all = structuredClone(S); for (const c of ['start_go', ...S.rounds.slice(0, 4).map(r => 'do_' + r.id), ...S.rounds.map(r => 'miss_' + r.id)]) all.clips[c] = { n: 180 };
assert.equal(run(only, [1, 1, 1, 1, 1]), 'f1 home f1 f2 home f1 f2 f3 home f1 f2 f3 f4 home f1 f2 f3 f4 f5 f6 ');
assert.equal(run(only, [0, 1, 0, 1, 1, 1, 0, 1]), 'f1 home f1 home f1 f2 home f1 f2 home f1 f2 f3 home f1 f2 f3 f4 home f1 f2 f3 f4 f5 home f1 f2 f3 f4 f5 f6 ');
assert.equal(run(all, [0, 1, 1, 1, 1, 1]), 'start_go f1 miss_train home f1 do_train home f1 f2 do_flowers home f1 f2 f3 do_liner home f1 f2 f3 f4 do_plane home f1 f2 f3 f4 f5 f6 ');
for (const st of [only, all]) { const G = Shell.Graph(st), every = Object.keys(st.clips); // everything that may still come is on the list, also after a miss in the last round
  assert.deepEqual(every.filter(c => !G.ahead('start_loop', 0, false, true).includes(c)), []);
  for (const c of [...G.flights.slice(0, 5), 'home', 'flight_6']) assert(G.ahead('flight_1', 4, false, false).includes(c), c); }
console.log('graph ok;', run(structuredClone(S), [0, 1, 1, 1, 1, 1]));
