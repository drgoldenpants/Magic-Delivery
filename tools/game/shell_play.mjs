// node tools/game/shell_play.mjs <plan> [out folder]: plays the whole stage in Chromium. plan: one letter per flight, h = hit, m = miss; default hhhhh
// Skips the long ways with MD.to (everything from 40 pictures before the thing on is really played). Prints the way, the joins and page errors.
import { createRequire } from 'node:module'; import { serve } from './shell_serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const plan = (process.argv[2] || 'hhhhh').split(''), out = process.argv[3];
const s = await serve(), b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const bad = [], way = [];
p.on('pageerror', e => bad.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) bad.push(m.text()); });
await p.goto(`http://127.0.0.1:${s.port}/#debug`); await p.waitForFunction(() => window.MD && MD.state === 'start');
await p.click('.btn.start');
await p.waitForFunction(() => MD.clip === 'flight_1', null, { timeout: 20000 });
const at = () => p.evaluate(() => ({ state: MD.state, clip: MD.clip, round: MD.round, tries: MD.tries, found: MD.found.join(), toast: document.querySelector('.toast').textContent, faster: !document.querySelector('.btn.fast').hidden }));
for (const what of plan) {
  await p.waitForFunction(() => MD.clip === 'flight_1' && MD.pic > 3, null, { timeout: 60000 });
  const r = await p.evaluate(() => { const r = MD.graph.rounds[MD.round]; MD.to(Math.max(r.from - 40, r.B - 130)); return r; });
  await p.waitForFunction(V => MD.V >= V, Math.max(r.from + 8, r.B - 90), { timeout: 20000 });
  if (what === 'h') { const g = await p.evaluate(() => MD.tapThing()); if (g !== 'right') bad.push('tap on ' + r.id + ' was ' + g); }
  await p.waitForFunction(B => MD.V < 0 || MD.V >= B, r.B, { timeout: 20000 });
  await p.waitForTimeout(500);
  way.push(r.id + ' ' + what + ' -> ' + JSON.stringify(await at()));
}
if ((await at()).clip === 'flight_6') {
  await p.evaluate(() => MD.jump('flight_6', 1000)); await p.waitForFunction(() => MD.state === 'done', null, { timeout: 20000 });
  way.push('end ' + JSON.stringify(await at()));
  if (out) await p.screenshot({ path: out + '/done.png' });
  await p.click('.btn.replay'); await p.waitForFunction(() => MD.clip === 'flight_1' && MD.pic > 20, null, { timeout: 20000 });
  way.push('again ' + JSON.stringify(await at()));
}
console.log(way.join('\n'));
const j = (await p.evaluate(() => MD.joins)).filter(x => x.end);
for (const x of j) { const f = x.first.filter(y => y[1] > x.lastAt); console.log(`${x.from}:${x.lastPic} -> ${x.to}  picture 1 begins ${(x.off).toFixed(1)} ms off, next pictures ${x.first.map(y => y[0]).join()}`); }
console.log(bad.length ? 'ERRORS ' + bad.join(' | ') : 'no page errors');
await b.close(); s.close(); process.exit(bad.length ? 1 : 0);
