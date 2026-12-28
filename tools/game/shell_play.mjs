// node tools/game/shell_play.mjs [all | ten | miss | spam | slow] [out folder for pictures] [folder laid over game/play/]
// Plays the real stage in Chromium. The long ways are skipped with MD.to, everything round the things is really played, taps are real ones (mouse or finger).
//   ten: all ten in one flight, Fly again (ten tries for ten things: not one press may miss)   miss: some missed, then a second flight for them   spam: ten wrong taps   slow: buy slow time, use it, see it end in time
import { createRequire } from 'node:module'; import assert from 'node:assert/strict'; import { serve } from './shell_serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const which = process.argv[2] || 'all', out = process.argv[3], s = await serve({ extra: process.argv[4] || '' }), b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
const PC = { viewport: { width: 1280, height: 720 } }, UP = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, LOW = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true };
const logs = [];
async function page(view, save) {
  const c = await b.newContext(view), p = await c.newPage(), bad = [], say = []; logs.push(say);
  p.on('pageerror', e => bad.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) bad.push(m.text()); });
  await p.addInitScript(x => { if (x && !localStorage.length) localStorage.setItem(x[0], JSON.stringify(x[1])); }, save);
  await p.goto(`http://127.0.0.1:${s.port}/#debug`);
  const until = (f, a, t = 20000) => p.waitForFunction(f, a, { timeout: t, polling: 'raf' }), get = f => p.evaluate(f), touch = !!view.hasTouch;
  const start = async () => { await until(() => window.MD && MD.state === 'start'); await (touch ? p.tap('.btn.start') : p.click('.btn.start')); await until(() => MD.clip === 'flight_1'); };
  const press = async (x, y) => touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  // to the thing, and when it is well in the window a real tap on it. The tap falls a little later than reckoned: tried again with what it costs
  const take = async id => {
    const r = await p.evaluate(id => { const r = MD.graph.rounds.find(r => r.id === id); MD.to(Math.max(r.from, r.B - 110)); return r; }, id);
    await until(r => MD.V >= Math.max(r.from + 6, r.B - 104) && MD.V < r.B && MD.id === r.id, r);
    let lost = '';
    await p.waitForFunction(id => MD.id !== id || MD.V >= MD.graph.rounds.find(r => r.id === id).B - 6 || MD.thing && MD.thing.deep >= 4, id, { timeout: 20000, polling: 'raf' });   // it may be hidden for a while (the moon behind the houses)
    for (let k = 0; k < 9; k++) {
      const at = await p.evaluate(() => { const w = MD.view, t = MD.thing; return t && { deep: t.deep, V: MD.V, X: (t.x - w.x) * w.w + innerWidth / 2, Y: (t.y - w.y) * w.h + innerHeight / 2 }; });
      if (at && at.deep >= 4) { await press(at.X, at.Y); await p.waitForTimeout(40); if ((await get(() => MD.found)).includes(id)) { if (out) await p.screenshot({ path: `${out}/${say.name}_${id}.png` }); say.push(`${id} at V ${await get(() => MD.V)}, ${await get(() => MD.left)} left${lost}`); return true; }
        lost += ` (missed at ${await get(() => MD.V)}: aimed ${at.X.toFixed()} ${at.Y.toFixed()}, ${at.deep.toFixed()} px deep, V ${at.V})`; } else lost += ' (not to be seen well)';
      await p.waitForTimeout(150);
    }
    say.push(id + ' NOT HIT' + lost); bad.push(id + ' not hit'); return false;
  };
  const end = async () => { await p.evaluate(() => MD.to(5545)); await until(() => MD.state === 'done'); if (out) { await p.waitForTimeout(2600); await p.screenshot({ path: `${out}/${say.name}_done.png` }); } return p.evaluate(() => ({ title: document.querySelector('.screen.done .title').textContent, won: MD.won, chow: MD.chow, found: MD.found, left: MD.left, bowl: document.querySelectorAll('.bowl i').length })); };
  return { p, c, bad, say, until, get, start, press, take, end, touch };
}
const IDS = ['washing', 'train', 'glow', 'flowers', 'liner', 'wave', 'plane', 'balloons', 'moon', 'driver'];
const joins = async g => (await g.get(() => MD.joins)).filter(x => x.end).map(x => `${x.from}:${x.lastPic} > ${x.to} ${x.first.map(y => y[0]).join()} (${x.off} ms)`);
const plans = {
  async ten(name, view) {
    const g = await page(view); g.say.name = name; await g.start(); const way = [];
    for (const id of IDS) await g.take(id);
    const r = await g.end(); g.say.push(JSON.stringify(r));
    if (!g.bad.length) { assert.equal(r.title, 'Stage complete'); assert.equal(r.won, 25); assert.equal(r.bowl, 25); assert.equal(r.chow, 35); }
    await (g.touch ? g.p.tap('.btn.replay') : g.p.click('.btn.replay')); await g.until(() => MD.clip === 'home'); await g.until(() => MD.clip === 'flight_1' && MD.pic > 14, null, 15000);
    assert.deepEqual(await g.get(() => [MD.found.length, MD.left, MD.chow]), [0, 10, 35]); g.say.push(...await joins(g)); return g;
  },
  async miss(name, view) {
    const g = await page(view, ['magic-delivery-1', { round: 1, tries: 0, found: ['train'], seen: 900, clips: [], sound: false }]); g.say.name = name; await g.start(); // an old game: the train is delivered
    assert.deepEqual(await g.get(() => [MD.found, MD.chow]), [['train'], 10]);
    for (const id of ['washing', 'glow']) await g.take(id);
    await g.p.evaluate(() => MD.to(1425)); await g.until(() => MD.clip === 'flight_3' && MD.pic > 2); assert.equal(await g.get(() => MD.id), 'flowers', 'over the join, nothing tapped: still seen, so still asked for');
    await g.p.evaluate(() => MD.to(MD.graph.rounds.find(r => r.id === 'flowers').until - 8)); await g.until(() => MD.V > MD.graph.rounds.find(r => r.id === 'flowers').until && MD.V < 1700); assert.equal(await g.get(() => MD.id), 'liner', 'flowers gone by: the next one is asked for');
    await g.take('wave'); let r = await g.end(); g.say.push(JSON.stringify(r));
    assert.equal(r.title, '4 of 10 delivered'); assert.equal(r.won, 5 + 3 * 2);
    await (g.touch ? g.p.tap('.btn.replay') : g.p.click('.btn.replay')); await g.until(() => MD.clip === 'flight_1' && MD.pic > 14, null, 15000); assert.equal(await g.get(() => MD.id), 'flowers', 'the second flight asks only for what is missing');
    await g.take('flowers'); r = await g.end(); g.say.push(JSON.stringify(r)); assert.equal(r.won, 7); assert.equal(r.title, '5 of 10 delivered');
    await (g.touch ? g.p.tap('.btn.toshop') : g.p.click('.btn.toshop')); await g.until(() => MD.state === 'start'); return g;
  },
  async spam(name, view) {
    const g = await page(view); g.say.name = name; await g.start(); await g.until(() => MD.V > 20);
    const w = view.viewport; for (let i = 0; i < 12; i++) { await g.press(30 + 3 * i, w.height * .8); await g.p.waitForTimeout(60); if (i === 9) assert.equal(await g.get(() => MD.left), 0); }
    assert.equal(await g.get(() => document.querySelectorAll('.tapmark').length) <= 10, true); await g.p.waitForTimeout(900);
    assert.deepEqual(await g.get(() => [MD.left, MD.id, document.querySelector('.game>.clue').hidden, document.querySelectorAll('.tapmark').length]), [0, null, true, 0]);
    await g.press(100, 100); assert.equal(await g.get(() => document.querySelectorAll('.tapmark').length), 0, 'no circle without tries');
    await g.p.evaluate(() => MD.to(560)); await g.until(() => MD.V > 565); assert.equal(await g.get(() => MD.tapThing()), 'none');
    await g.until(() => MD.clip === 'flight_2' && MD.pic > 4, null, 9000); const r = await g.end(); g.say.push(JSON.stringify(r)); assert.equal(r.won, 5); assert.equal(r.title, '0 of 10 delivered'); return g;
  },
  async slow(name, view) {
    const g = await page(view); g.say.name = name; await g.until(() => window.MD && MD.state === 'start'); const hit = s => g.touch ? g.p.tap(s) : g.p.click(s);
    await hit('.btn.store'); await g.p.waitForTimeout(400); await hit('.btn.buy'); assert.deepEqual(await g.get(() => [MD.chow, MD.slows, document.querySelector('.btn.buy').disabled]), [0, 1, true]); if (out) await g.p.screenshot({ path: `${out}/${name}_shop.png` }); await hit('.btn.shut');
    await g.start(); await g.p.evaluate(() => MD.to(440)); await g.until(() => MD.V > 450);
    const t = await g.p.evaluate(async () => { const a = [], t0 = performance.now(), V0 = MD.V; document.querySelector('.btn.slow').click(); while (MD.slow && performance.now() - t0 < 7000) { a.push([performance.now() - t0, MD.rate, MD.V, MD.sound.off]); await new Promise(requestAnimationFrame); } return { ms: performance.now() - t0, V: MD.V - V0, slowest: Math.min(...a.map(x => x[1])), full: a.filter(x => x[1] === .4).length / a.length, off: Math.max(...a.slice(60).map(x => Math.abs(x[3] || 0))) }; });
    g.say.push('slow time ' + JSON.stringify(t)); assert(t.ms > 4900 && t.ms < 5500, 'lasts ' + t.ms); assert(t.V > 55 && t.V < 80, 'pictures ' + t.V); assert.equal(t.slowest, .4); assert.deepEqual(await g.get(() => [MD.slows, document.querySelector('.btn.slow').disabled]), [0, true]);
    // near a join: it ends before it, the join itself is at normal speed
    await g.p.evaluate(() => { MD.set({ slow: 2 }); MD.to(560); }); await g.until(() => MD.clip === 'flight_1' && MD.V >= 566 && MD.V < 580); await g.p.keyboard.press('s'); assert(await g.get(() => !!MD.slow));
    await g.until(() => MD.clip === 'flight_2' && MD.pic > 6); const j = await g.get(() => MD.joins[MD.joins.length - 1]); assert.equal(j.rate, 1); assert.equal(j.lastPic, 623); assert(Math.abs(j.off) < 60 /* the first join of a visit: the delay is not learned yet */, 'join off by ' + j.off); g.say.push(`join after slow time: x${j.rate}, ${j.off} ms off`);
    await g.p.evaluate(() => MD.to(600)); await g.until(() => MD.clip === 'flight_1' && MD.V > 602); assert.equal(await g.get(() => document.querySelector('.btn.slow').disabled), true, 'too near to the join');
    return g;
  }
};
let failed = 0; const jobs = [['ten', 'pc', PC], ['ten', 'upright', UP], ['miss', 'pc', PC], ['miss', 'low', LOW], ['spam', 'upright', UP], ['slow', 'pc', PC], ['slow', 'upright', UP]].filter(j => which === 'all' || j[0] === which);
await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift());) {
  const n = j[0] + '_' + j[1]; try { const g = await plans[j[0]](n, j[2]); console.log((g.bad.length ? 'FAIL ' : 'ok   ') + n + '\n     ' + [...g.say, ...g.bad].join('\n     ')); if (g.bad.length) failed++; await g.c.close(); } catch (e) { failed++; console.log('FAIL ' + n + '\n     ' + [...(logs.find(l => l.name === n) || []), ...String(e.message).split('\n').slice(0, 12)].join('\n     ')); }
} }));
await b.close(); s.close(); process.exit(failed ? 1 : 0);
