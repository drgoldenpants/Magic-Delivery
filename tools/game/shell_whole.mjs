// node tools/game/shell_whole.mjs [Mbit/s, 0 = no limit] [upright | pc]: one whole flight in real time, nothing skipped, a finger on every second thing (4 min).
// Told: how long until the flight begins, every wait, what is loaded twice, most in memory, joins, how far the sound is from the picture.
import { createRequire } from 'node:module'; import { serve } from './shell_serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const mbit = +process.argv[2] || 0, up = process.argv[3] !== 'pc', s = await serve({ rate: mbit * 125 }), b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
const p = await (await b.newContext(up ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 720 } })).newPage(), bad = [], got = {};
p.on('pageerror', e => bad.push(e.message)); p.on('requestfinished', r => { const m = r.url().match(/(media(?:_s)?\/\w+)\.mp4/); if (m) got[m[1]] = (got[m[1]] || 0) + 1; });
const t0 = Date.now(); await p.goto(`http://127.0.0.1:${s.port}/#debug`); await p.waitForFunction(() => window.MD && MD.state === 'start', null, { timeout: 120000 });
const t1 = Date.now(); await (up ? p.tap('.btn.start') : p.click('.btn.start')); await p.waitForFunction(() => MD.clip === 'flight_1', null, { timeout: 180000 }); const t2 = Date.now();
await p.evaluate(() => { const L = window.LOG = { waits: [], mem: 0, off: 0, still: 0, clips: [] }; let wait = 0, v = -1, at = performance.now(), n = 0;
  const f = () => { const now = performance.now(), w = !document.querySelector('.loading').hidden && MD.state === 'play'; if (w && !wait) wait = now; if (!w && wait) { L.waits.push([MD.clip, Math.round(now - wait)]); wait = 0; }
    L.mem = Math.max(L.mem, MD.memory); if (MD.pic !== v) { v = MD.pic; at = now; } else if (MD.state === 'play') L.still = Math.max(L.still, now - at); if (MD.clip !== L.clips[L.clips.length - 1]) { L.clips.push(MD.clip); n = 0; } if (++n > 60 && MD.state === 'play' && MD.sound.off !== null) L.off = Math.max(L.off, Math.abs(MD.sound.off)); requestAnimationFrame(f); }; f(); });
const ids = await p.evaluate(() => MD.graph.rounds.map(r => r.id)), hits = [];
for (let i = 0; i < ids.length; i += 2) { // press where it lies deepest, as soon as it is well to be seen
  const at = await p.waitForFunction(id => { if (MD.id !== id) return MD.graph.rounds.find(r => r.id === id).B <= MD.V ? 'gone' : false; const t = MD.thing, w = MD.view; return t && t.deep >= 8 && { X: (t.x - w.x) * w.w + innerWidth / 2, Y: (t.y - w.y) * w.h + innerHeight / 2 }; }, ids[i], { timeout: 240000, polling: 100 }).then(h => h.jsonValue());
  if (at !== 'gone') await (up ? p.touchscreen.tap(at.X, at.Y) : p.mouse.click(at.X, at.Y)); hits.push(ids[i] + (at === 'gone' ? ' gone by' : (await p.evaluate(() => MD.found)).includes(ids[i]) ? ' hit' : ' missed') + ' at V ' + await p.evaluate(() => MD.V));
}
await p.waitForFunction(() => MD.state === 'done', null, { timeout: 240000 }); const r = await p.evaluate(() => ({ ...LOG, joins: MD.joins.filter(j => j.end).map(j => `${j.from}:${j.lastPic}>${j.to} ${j.off}`), won: MD.won, left: MD.left }));
console.log(`${mbit || 'no limit'} Mbit/s, ${up ? 'upright phone' : 'computer'}: title page after ${((t1 - t0) / 1000).toFixed(1)} s, flight ${((t2 - t1) / 1000).toFixed(1)} s after Start, whole flight ${((Date.now() - t2) / 1000).toFixed(1)} s (the film: 185.4)`);
console.log('waits:', JSON.stringify(r.waits), '| longest stand of a picture', r.still.toFixed(0), 'ms | most in memory', (r.mem / 1e6).toFixed(0), 'MB | twice loaded:', Object.entries(got).filter(x => x[1] > 1).map(x => x[0]).join() || 'nothing', '| sound off at most', r.off.toFixed(3), 's');
console.log('joins (ms off):', r.joins.join(' | ')); console.log(hits.join(', '), `| Jiji Chow ${r.won}, ${r.left} tries left |`, bad.length ? 'ERRORS ' + bad.join(' | ') : 'no page errors'); await b.close(); s.close(); process.exit(bad.length ? 1 : 0);
