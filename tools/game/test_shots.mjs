// Pictures of the worst coverings (numbers: test_cover.mjs):  node tools/game/test_shots.mjs <out>
import fs from 'node:fs'; import { open, serve, S } from './test_lib.mjs'; const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const L = [['p390', 0, 360, 'toast'], ['p390', 2, 1960, 'toast'], ['p360', 4, 4360, 'card'], ['p360', 0, 40, 'card'], ['l844', 0, 604, 'card'], ['l844', 0, 448, 'strip'], ['l844', 1, 1400, 'strip'], ['d1440', 0, 604, 'card'], ['p390', 4, 4400, 'strip'], ['t820', 0, 468, 'toast'], ['p390', 3, 3220, 'none']];
const s = await serve(); await Promise.all([0, 1].map(async k => { for (const [size, i, V, what] of L.filter((_, j) => j % 2 === k)) {
  const g = await open({ size, url: `http://127.0.0.1:${s.port}/`, hash: '#debug' }), p = g.p; await p.evaluate(() => MD.start()); await g.until(() => MD.clip === 'flight_1');
  await p.evaluate(([i, V]) => { MD.setRound(i); MD.to(V - 24); MD.ellipses(true); }, [i, V]); await g.until(V => MD.V >= V - 20, V);
  if (what === 'toast') { const r = await p.evaluate(() => MD.tap(.02, .98)); if (r !== 'wrong') console.log(size, i, 'tap was', r); }
  if (what === 'card') { await g.press('.strip'); await p.evaluate(h => { const e = document.querySelector('.card .hint'); e.textContent = h; e.hidden = false; }, S.rounds[i].hint); }
  await g.until(V => MD.V >= V, V); await p.evaluate(() => MD.player.pause(true)); await p.waitForTimeout(500);
  const tops = await p.evaluate(() => { const m = MD.trackData.middle(MD.track), b = document.querySelector('.stage').getBoundingClientRect(), e = m && document.elementFromPoint(b.x + m.x * b.width, b.y + m.y * b.height); return e && (e.closest('.card,.strip,.stage,button') || e).className; });
  await p.screenshot({ path: `${out}/${size}_${S.rounds[i].id}_${V}_${what}.png` }); console.log(size, S.rounds[i].id, V, what, 'tap on its middle lands on', tops); await g.close(); } })); s.close(); process.exit(0);
