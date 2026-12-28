// node tools/game/shell_check.mjs <folder of shell_join.py, with a folder inner/ of shell_join.py ... inner> [part of a name, or 1/2, 2/2 for the halves]: what the page does round the picture, on the tiny stage and the real one
import { createRequire } from 'node:module'; import assert from 'node:assert/strict'; import { serve } from './shell_serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const dir = process.argv[2], only = process.argv[3] || '', half = /^[12]\/2$/.test(only) ? +only[0] : 0, b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
async function page(opt = {}, view = {}) {
  const s = await serve(opt), c = await b.newContext({ viewport: { width: 960, height: 540 }, ...view }), p = await c.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.message));
  const url = `http://127.0.0.1:${s.port}/#debug`; await p.goto(url);
  const up = () => p.waitForFunction(() => window.MD && MD.state === 'start', null, { timeout: 15000 });
  return { p, c, up, errors, url, end: async () => { await c.close(); s.close(); assert.deepEqual(errors, []); } };
}
const until = (p, f, a) => p.waitForFunction(f, a, { timeout: 25000 });
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, small = { extra: dir, tracks: false }, inner = { extra: dir + '/inner', tracks: false }; // inner: of shell_join.py <folder>/inner inner
const go = async (p, up) => { await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1'); };
const counts = p => p.evaluate(() => [MD.left, MD.found.length, document.querySelectorAll('.tapmark').length]);
const tests = {
  async 'exactly on the thing: mouse no pixel beside it, finger 6; no margin elsewhere'() {
    for (const [view, near, far] of [[{}, 0, 2], [PHONE, 4, 9]]) {
      const { p, up, end } = await page({}, view); await go(p, up); await p.evaluate(() => MD.to(500)); await until(p, () => MD.clip === 'flight_1' && MD.V >= 503); await p.evaluate(() => MD.player.pause(true));
      // beside the edge of the train, by so many px of the window: the first place that is outside, and the last inside, along a line through the deepest place
      const at = await p.evaluate(([near, far]) => { const t = MD.thing, w = MD.view, V = MD.V, hit = (x, y, g) => MD.trackData.hit('train', V, x, y, w.w, w.h, g), left = (w.x * w.w - innerWidth / 2), top = (w.y * w.h - innerHeight / 2);
        for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1]]) { let x = t.x * w.w, y = t.y * w.h, k = 0; while (hit(x, y, 0) && k++ < 2000) { x += dx / 2; y += dy / 2; }
          const n = Math.hypot(dx, dy), P = d => [x + dx / n * d - left, y + dy / n * d - top], A = P(near ? near : -3), B = P(far), clear = hit(x + dx / n * far, y + dy / n * far, near ? 6 : 0);
          if (!clear && [A, B].every(([X, Y]) => X > 3 && X < innerWidth - 60 && Y > 3 && Y < innerHeight - 3)) return { A, B, V, w }; } return null; }, [near, far]);
      assert(at, 'no edge in the window');
      const r = await p.evaluate(({ A, B, V, w, g }) => [A, B].map(([X, Y]) => MD.trackData.hit('train', V, X + w.x * w.w - innerWidth / 2, Y + w.y * w.h - innerHeight / 2, w.w, w.h, g)), { ...at, g: near ? 6 : 0 }); // at the very picture the edge was sought in
      assert.deepEqual(r, [true, false], JSON.stringify({ at, near })); await end();
    }
  },
  async 'a press counts for the last six pictures, not for older ones; in slow time for the same time'() {
    for (const view of [PHONE, {}]) for (const slow of [false, true]) {
      const { p, up, end } = await page({ gone: ['do_washing', 'do_train', 'do_glow'] }, view); await go(p, up); const g = view === PHONE ? 6 : 0;
      // own list of what was on the screen; then a place of the window that lay on the glow only a while ago
      const r = await p.evaluate(async ({ g, slow }) => { const frame = () => new Promise(requestAnimationFrame), out = {}, all = MD.graph.rounds.map(r => r.id).filter(x => x !== 'glow');
        for (const want of ['late', 'old']) for (let turn = 0; turn < 6 && !out[want]; turn++) {
          MD.set({ found: [...all], left: 10, slow: 1 }); const V0 = slow ? 1005 : 960; MD.to(V0); while (!(MD.clip === 'flight_2' && MD.V >= V0 + 5 && MD.V < V0 + 40)) await frame(); while (slow && MD.rate !== .4 && MD.V < 1100) { MD.slowTime(); await frame(); }
          const seen = []; while (MD.V < 1105 && !out[want]) { await frame(); const now = performance.now(), V = MD.V, w = MD.view; if (!seen.length || seen[0].V !== V) seen.unshift({ V, w, t: now }); if (seen.length < 12 || MD.rest > 0 || (slow && MD.rate !== .4)) continue;
            const on = (s, X, Y) => MD.trackData.hit('glow', s.V, X + s.w.x * s.w.w - innerWidth / 2, Y + s.w.y * s.w.h - innerHeight / 2, s.w.w, s.w.h, g), gone = i => i ? now - seen[i - 1].t : 0; // ms since it left the screen
            const counts = i => i >= (slow ? 1 : 3) && i < 6 && gone(i) < 140, never = i => i > 6 || gone(i) > 200; // between the two: too near to the limit for a test
            for (let n = 0; n < 150 && !out[want]; n++) { const X = Math.random() * innerWidth, Y = Math.random() * innerHeight, i = seen.slice(0, 12).findIndex(s => on(s, X, Y)); if (i < 1 || !(want === 'late' ? counts(i) : never(i))) continue;
              const k = w.w, x = (X + w.x * w.w - innerWidth / 2) / k, y = (Y + w.y * w.h - innerHeight / 2) / w.h; out[want] = { got: MD.tap(x, y, g), back: i, ms: Math.round(gone(i)), V, now: MD.V }; break; } } }
        return out; }, { g, slow });
      assert(r.late && r.old, 'no such place found ' + JSON.stringify(r)); assert.equal(r.late.got, 'right', JSON.stringify(r)); assert(['wrong', 'nothing'].includes(r.old.got), JSON.stringify(r));
      console.log(`      ${g ? 'finger' : 'mouse'}${slow ? ', slow time' : ''}: right ${r.late.back} pictures late (${r.late.ms} ms), not right ${r.old.back} pictures late (${r.old.ms} ms)`); await end();
    }
  },
  async 'a press that arrives just after the thing has gone by, over a join, still delivers it; a later one does not'() {
    for (const [wait, want] of [[0, 'right'], [70, 'right'], [350, 'not']]) { const { p, up, end } = await page(); await p.route('**/stage1.json', async r => { const j = await (await r.fetch()).json(); delete j.rounds[1].until; await r.fulfill({ json: j }); }); await p.reload(); await go(p, up); await p.evaluate(() => MD.to(590)); // its time ends at the join, whatever `until` says today
      const r = await p.evaluate(async wait => { const frame = () => new Promise(requestAnimationFrame); let at = null; while (MD.clip !== 'flight_1' || MD.V < 594) await frame(); while (MD.clip === 'flight_1') { const V = MD.V; if (V >= 621) { const w = MD.view, t = MD.thing; if (t) at = { X: (t.x - w.x) * w.w, Y: (t.y - w.y) * w.h }; } // the place on the screen: the window moves over the join
          await frame(); }
        if (wait) await new Promise(z => setTimeout(z, wait)); const V = MD.V, w = MD.view, got = MD.tap(at.X / w.w + w.x, at.Y / w.h + w.y, 0); return { got, V, found: MD.found, left: MD.left, clip: MD.clip }; }, wait);
      assert(want === 'right' ? r.got === 'right' && r.found[0] === 'train' : r.got !== 'right' && !r.found.length, JSON.stringify(r)); assert.equal(r.left, 9); assert.equal(r.clip, 'flight_2'); await until(p, () => MD.clip === 'flight_2' && MD.V > 700); await end(); }
  },
  async 'a press: circle at the place, number, only one double tap free; nothing over the flight but three things'() {
    const { p, up, end } = await page({ gone: ['do_washing', 'do_train', 'do_glow'] }, PHONE); await go(p, up); await until(p, () => MD.V > 14); await p.waitForTimeout(1300);
    const seen = await p.evaluate(() => [...document.querySelectorAll('.game>*')].filter(e => { const b = e.getBoundingClientRect(), c = getComputedStyle(e); return b.width > 0 && c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0 && e.className !== 'stage'; }).map(e => e.className)); assert.deepEqual(seen.sort(), ['btn slow', 'clue', 'tries']);
    const c = await p.locator('.game>.clue').boundingBox(); await p.touchscreen.tap(c.x + c.width / 2, c.y + c.height / 2); // through the words onto the picture
    assert.deepEqual(await counts(p), [9, 0, 1]); const m = await p.evaluate(() => { const b = document.querySelector('.tapmark').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }); assert(Math.abs(m[0] - c.x - c.width / 2) < 2 && Math.abs(m[1] - c.y - c.height / 2) < 2, 'circle at ' + m);
    await p.waitForTimeout(650); assert.equal((await counts(p))[2], 0, 'gone after half a second');
    await p.evaluate(() => MD.to(500)); await until(p, () => MD.V > 503); const t = await p.evaluate(() => { const w = MD.view, t = MD.thing; return [(t.x - w.x) * w.w + innerWidth / 2, (t.y - w.y) * w.h + innerHeight / 2]; });
    await p.touchscreen.tap(...t); await p.touchscreen.tap(...t); assert.deepEqual((await counts(p)).slice(0, 2), [8, 1], 'the second tap is free'); assert.equal(await p.locator('.tapmark.is-right').count(), 1); await p.waitForTimeout(1500); await p.touchscreen.tap(200, 700); assert.equal((await counts(p))[0], 7);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390); await end();
  },
  async 'the clue: one in a flight, at its beginning, for a thing that comes later; it sinks by itself or when its thing is delivered; things without a clue count too'() {
    const { p, up, end } = await page({ gone: ['do_washing', 'do_train', 'do_glow'] }), text = () => p.evaluate(() => { const c = document.querySelector('.game>.clue'); return c.hidden ? null : c.textContent + (c.classList.contains('is-leaving') ? ' (sinks)' : ''); });
    await go(p, up); await until(p, () => !document.querySelector('.game>.clue').hidden); assert(await p.evaluate(() => MD.V) < 30); assert.match(await text(), /dragon\.$/, 'not the washing, which is there at once'); assert.equal(await p.locator('.game>.clue .w').count(), 7); await until(p, () => MD.V > 40);
    assert.equal(await p.evaluate(() => MD.tapThing()), 'right'); assert.deepEqual(await p.evaluate(() => MD.found), ['washing'], 'delivered without a clue'); await p.waitForTimeout(300); assert.match(await text(), /dragon\.$/, 'the clue stays');
    await until(p, () => document.querySelector('.game>.clue').hidden); const V = await p.evaluate(() => MD.V); assert(V > 240 && V < 340, 'gone at V ' + V);
    await p.evaluate(() => { window.again = 0; new MutationObserver(() => again++).observe(document.querySelector('.game>.clue'), { attributes: true, childList: true }); MD.to(500); }); await until(p, () => MD.V > 505); assert.equal(await p.evaluate(() => MD.tapThing()), 'right'); await p.evaluate(() => MD.to(860)); await until(p, () => MD.V > 900); assert.equal(await p.evaluate(() => again), 0, 'no second clue');
    const flight = async (found, want) => { await p.keyboard.press('Escape'); await until(p, () => MD.state === 'start'); await p.evaluate(f => MD.set({ found: f }), found); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && !document.querySelector('.game>.clue').hidden); assert.match(await text(), want); };
    await flight(['washing', 'train'], /shines/); const all = await p.evaluate(() => MD.graph.rounds.map(r => r.id)); await flight(all.filter(x => x !== 'washing' && x !== 'moon'), /borrowed/); await flight(all.slice(1), /line to dry/);
    await flight([], /dragon/); await p.evaluate(() => MD.to(400)); await until(p, () => MD.V > 405); const r = await p.evaluate(async () => { const t = performance.now(), c = document.querySelector('.game>.clue'); const got = MD.tapThing(); while (!c.hidden) await new Promise(requestAnimationFrame); return [got, performance.now() - t]; }); assert.equal(r[0], 'right'); assert(r[1] > 750 && r[1] < 1000, 'sunk after ' + r[1]); await end();
  },
  async 'drag: draws the window along the picture, costs no click, glides back; a press that stays is a click; on the title page it does not start'() {
    const { p, c, up, end } = await page({ gone: ['do_washing', 'do_train', 'do_glow'] }, PHONE); await up(); const cdp = await p.context().newCDPSession(p), touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    const drag = async (x, y, dx) => { await touch('touchStart', x, y); for (let i = 1; i <= 8; i++) { await touch('touchMove', x + dx * i / 8, y); await p.waitForTimeout(16); } await touch('touchEnd'); };
    const x0 = await p.evaluate(() => TitlePic.view.x); await drag(200, 420, 130); await p.waitForTimeout(100); assert.equal(await p.evaluate(() => MD.state), 'start', 'a drag that begins on her'); const x1 = await p.evaluate(() => TitlePic.view.x); assert(x1 - x0 > 100 && x1 - x0 < 140, 'title picture moved ' + (x1 - x0)); await p.waitForTimeout(4900); assert(Math.abs(await p.evaluate(() => TitlePic.view.x) - x0) < 1, 'title picture back');
    await p.tap('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 14); const at = () => p.evaluate(() => MD.view.x), mid = await at(); await drag(300, 420, -160); const w = await p.evaluate(() => MD.view.w), far = await at(); assert(Math.abs(far - (mid + 160 / w)) < .04, `window ${mid} > ${far}`);
    assert.deepEqual(await counts(p), [10, 0, 0], 'no click'); await p.waitForTimeout(1500); assert(Math.abs(await at() - far) < .001, 'it stays'); await p.waitForTimeout(3300); const home = await p.evaluate(() => [MD.view.x, MD.V]); assert(Math.abs(home[0] - far) > .02, 'and glides back');
    await touch('touchStart', 60, 420); await p.waitForTimeout(90); assert.equal((await counts(p))[0], 10, 'not before the finger is up'); await touch('touchEnd'); await p.waitForTimeout(50); assert.equal((await counts(p))[0], 9); await end();
  },
  async 'acts: no new clue, taps are free from the right tap until the flight is back, back into the middle of the film'() {
    const { p, up, end } = await page(small); await go(p, up); await until(p, () => MD.id === 'train' && MD.V > 70); await p.evaluate(() => MD.tap(.5, .5)); const left = (await counts(p))[0];
    const r = await p.evaluate(async () => { const texts = new Set(), c = document.querySelector('.game>.clue'), ids = new Set(); let free; while (MD.clip !== 'flight_2') { if (!c.hidden) texts.add(c.textContent); if (MD.id) ids.add(MD.id); if (MD.clip === 'do_train' && MD.pic > 10 && !free) free = MD.tap(.5, .5); await new Promise(requestAnimationFrame); } return { texts: [...texts], ids: [...ids], free, V: MD.V }; });
    assert(r.texts.length < 2, r.texts.join()); assert.deepEqual([r.ids, r.free], [[], 'free']); assert(r.V >= 130 && r.V < 134, 'back at V ' + r.V); assert.equal((await counts(p))[0], left); await end();
  },
  async 'an act in the middle of a piece: tapped at the last moment, a moment too late, not at all, its clip does not come, in slow time'() {
    // flight_1 has 150 pictures, B of the washing is 60, back at 67
    const watch = p => p.evaluate(() => { window.W = { pics: [], still: 0 }; let v = -1, t = performance.now(); const f = () => { const n = performance.now(); if (MD.pic !== v) { v = MD.pic; t = n; if (W.pics.length < 400) W.pics.push(MD.clip + ' ' + v); } else W.still = Math.max(W.still, n - t); requestAnimationFrame(f); }; f(); });
    for (const how of ['last', 'late', 'not', 'gone', 'slow', 'slow', 'slow']) { const { p, up, end } = await page(inner); if (how === 'gone') await p.route('**/do_washing.mp4', () => {}); await p.reload(); await up(); await p.evaluate(() => MD.set({ slow: 1 })); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.pic > 3); await watch(p);
      const got = await p.evaluate(async how => { const at = { last: 58, late: 61, not: 999, gone: 45, slow: 54 }[how], frame = () => new Promise(requestAnimationFrame); if (how === 'not') return 'not'; while (MD.pic < at) { if (how === 'slow' && MD.pic >= 12) MD.slowTime(); await frame(); } return [MD.pic, MD.rate, MD.tap(.5, .5)]; }, how);
      if (how !== 'not') assert.equal(got[2], 'right', how + ' ' + got); if (how === 'slow') assert.equal(got[1], .4, 'slow at the tap');
      await until(p, () => MD.clip === 'flight_2' || (MD.clip === 'flight_1' && MD.pic > 120)); const r = await p.evaluate(() => ({ ...W, joins: MD.joins.map(j => [j.from, j.lastPic, j.to, j.off, j.rate]).filter(j => /washing/.test(j.join())) })), act = r.pics.filter(x => /^do_/.test(x)).length;
      if (how === 'last' || how === 'slow') { assert.equal(r.joins[0][1], 59, how + ' left after ' + r.joins[0][1]); assert(act > 33 /* of 45; a busy machine shows fewer */, 'pictures of the act ' + act); assert(!r.pics.some(x => /^flight_1 6[0-6]$/.test(x)), 'pictures after B were shown'); assert.equal(r.joins[1][2], 'flight_1'); console.log(`      ${how}: tapped at ${got[0]} of 59, act ${r.joins[0][3]} ms late, x${r.joins[0][4]}, longest stand ${r.still.toFixed(0)} ms`); }
      else { assert.deepEqual([r.joins, act], [[], 0], how); assert(r.pics.some(x => /^flight_1 6[0-6]$/.test(x)), 'the film goes on'); }
      assert(r.still < 160, how + ' stood ' + r.still); await end(); }
  },
  async 'until: the thing counts beyond B, over the join, without an act; a from before that is allowed'() {
    for (const when of ['before B', 'after B', 'never']) { const { p, up, end } = await page(small); await p.route('**/stage1.json', async r => { const j = await (await r.fetch()).json(), [, t, g] = j.rounds; t.until = 150; g.from = 110; g.B = 190; await r.fulfill({ json: j }); }); await p.reload(); await go(p, up); await until(p, () => MD.id === 'train' && MD.V > 70);
      if (when === 'before B') { assert.equal(await p.evaluate(() => MD.tap(.5, .5)), 'right'); await until(p, () => MD.clip === 'do_train'); }
      else { await until(p, () => MD.clip === 'flight_2' && MD.V >= 128); assert.equal(await p.evaluate(() => MD.id), 'train');
        if (when === 'after B') { assert.deepEqual(await p.evaluate(() => [MD.tap(.5, .5), document.querySelectorAll('.tapmark.is-right').length, MD.found.join()]), ['right', 1, 'train']); assert.equal(await p.evaluate(() => MD.clip), 'flight_2'); }
        else { await until(p, () => MD.V >= 151); assert.equal(await p.evaluate(() => MD.id), 'glow'); }
        await until(p, () => MD.clip === 'flight_3'); assert(!(await p.evaluate(() => MD.joins.map(j => j.to))).includes('do_train'), 'no act'); }
      await end(); }
  },
  async 'an act that is not here in time is left out, the flight does not wait'() {
    const { p, up, end } = await page(small); await p.route('**/do_train.mp4', () => {}); await p.reload(); await go(p, up); await until(p, () => MD.id === 'train' && MD.V > 70); await p.evaluate(() => MD.tap(.5, .5));
    await until(p, () => MD.clip !== 'flight_1'); const j = await p.evaluate(() => [MD.clip, MD.pic < 6]); assert.deepEqual(j, ['flight_2', true]); await until(p, () => MD.pic > 5); const l = await p.evaluate(() => MD.joins[MD.joins.length - 1]); assert(Math.abs(l.off) < 60, 'join off by ' + l.off); await end();
  },
  async 'right tap after the way was chosen shows do_'() {
    const { p, up, end } = await page(small); await go(p, up); await until(p, () => MD.V > 100);
    const at = await p.evaluate(async () => { while (MD.next !== 'flight_2') await new Promise(requestAnimationFrame); return [MD.V, MD.tap(.5, .5)]; }); assert.equal(at[1], 'right'); await until(p, () => MD.clip !== 'flight_1'); assert.equal(await p.evaluate(() => MD.clip), 'do_train');
    await until(p, () => MD.pic > 8); const j = await p.evaluate(() => MD.joins[MD.joins.length - 1]); console.log('      tap at V ' + at[0] + ' of 119; do_train began ' + j.off + ' ms late, pictures ' + j.first.map(x => x[0])); await end();
  },
  async 'clip comes late: runs at once'() {
    const { p, up, end } = await page(small); let free; const wait = new Promise(z => { free = z; }); await p.route('**/flight_2.mp4', async r => { await wait; await r.continue(); }); await p.reload(); await go(p, up);
    await until(p, () => MD.V === 119); await p.waitForTimeout(1500); assert(await p.locator('.loading').isVisible()); free();
    const t = await p.evaluate(async () => { while (MD.clip !== 'flight_2') await new Promise(requestAnimationFrame); const a = performance.now(); while (MD.pic < 3) await new Promise(requestAnimationFrame); return performance.now() - a; }); assert(t < 250, 'stood ' + t.toFixed(0) + ' ms'); console.log('      after a wait picture 3 came ' + t.toFixed(0) + ' ms after the clip was shown (100 at normal speed)'); await end();
  },
  async 'line back without a signal: goes on within seconds'() {
    const { p, up, end } = await page(small); await p.addInitScript(() => { const f = fetch; window.gone = false; window.fetch = (u, o) => window.gone || (/flight_2/.test(u) && !window.back) ? Promise.reject(new TypeError('no line')) : f(u, o); });
    await p.reload(); await go(p, up); await until(p, () => MD.V > 70); await p.evaluate(() => { window.gone = true; }); await until(p, () => MD.V === 119); await p.waitForTimeout(11000);
    const t = Date.now(); await p.evaluate(() => { window.gone = false; window.back = true; }); await until(p, () => MD.clip === 'flight_2'); const ms = Date.now() - t; console.log('      went on ' + ms + ' ms after the line was back'); assert(ms < 4000, 'after ' + ms); await end();
  },
  async 'start_go begins while the flight is on its way; if the line drops then, a stand and on by itself'() {
    for (const drop of [false, true]) { const o = { rate: 1100, shared: true }, { p, up, end } = await page(o, PHONE); await up(); await p.tap('.btn.start'); await until(p, () => MD.clip === 'start_go'); const here = await p.evaluate(() => MD.loaded.find(x => x.name === 'flight_1')); assert.equal(here.state, 'load', 'not begun before the flight was here');
      if (drop) { o.dead = 'silent'; await until(p, () => MD.clip === 'start_go' && MD.pic >= 149); await p.waitForTimeout(1500); assert.equal(await p.evaluate(() => MD.clip), 'start_go'); assert(await p.locator('.loading').isVisible()); o.dead = ''; }
      await until(p, () => MD.clip === 'flight_1' && MD.pic > 5); const j = await p.evaluate(() => MD.joins.find(j => j.to === 'flight_1')); assert.equal(j.lastPic, 149); if (!drop) assert(Math.abs(j.off) < 60, 'stood ' + j.off); console.log(`      ${(here.got / here.total * 100).toFixed(0)} % of flight_1 were here when start_go began; into the flight ${j.off} ms late${drop ? ', line dropped' : ''}`); await end(); }
  },
  async 'the loop goes on until the flight is there'() {
    const { p, up, end } = await page(small); await p.route('**/flight_1.mp4', async r => { await new Promise(z => setTimeout(z, 6000)); await r.continue(); }); await p.reload(); await up(); await p.click('.btn.start'); const t = Date.now();
    const still = await p.evaluate(async () => { let a = -1, since = performance.now(), worst = 0; while (MD.clip === 'start_loop') { if (MD.pic !== a) { a = MD.pic; since = performance.now(); } worst = Math.max(worst, performance.now() - since); await new Promise(requestAnimationFrame); } return worst; });
    assert(Date.now() - t > 2500, 'not slow enough to test'); assert(still < 250, 'stood still for ' + still); await until(p, () => MD.V > 3); await end();
  },
  async 'saved games: reload in the flight, old kind, broken, all ten'() {
    const { p, up, end } = await page(); await go(p, up); await until(p, () => MD.V > 30); await p.evaluate(() => MD.tapThing()); await p.reload(); await up(); assert.equal(await p.locator('.btn.start').textContent(), 'Fly'); assert.deepEqual(await p.evaluate(() => [MD.found, MD.chow, MD.left]), [['washing'], 10, 10], 'delivered stays, nothing earned before the end');
    const load = async (k, v) => { const q = await (await b.newContext()).newPage(); pages.push(q); await q.addInitScript(([k, v]) => { if (!localStorage.length) localStorage.setItem(k, v); }, [k, v]); await q.goto(p.url()); await until(q, () => window.MD && MD.state === 'start'); last = q; return q.evaluate(() => [MD.found, MD.chow, MD.slows]); }; const pages = []; let last;
    assert.deepEqual(await load('magic-delivery-1', '{"round":2,"tries":1,"found":["train","flowers"],"seen":2000,"clips":[],"sound":false}'), [['train', 'flowers'], 10, 0]); assert.equal(await last.getAttribute('.btn.sound', 'aria-pressed'), 'false');
    assert.deepEqual(await load('magic-delivery-2', '{"found":["moon","nobody","train"],"chow":-5,"slow":99}'), [['train', 'moon'], 0, 3]); assert.deepEqual(await load('magic-delivery-2', '{nonsense'), [[], 10, 0]);
    assert.deepEqual((await load('magic-delivery-2', JSON.stringify({ found: await p.evaluate(() => MD.graph.rounds.map(r => r.id)), chow: 40, slow: 1 }))).slice(1), [40, 1]); assert.equal(await last.locator('.screen.start .item.is-found').count(), 10); await last.click('.btn.start'); await until(last, () => MD.clip === 'flight_1'); assert.deepEqual(await last.evaluate(() => [MD.found.length, MD.chow, MD.slows]), [0, 40, 1], 'all ten are asked again'); for (const q of pages) await q.context().close(); await end();
  },
  async 'shop: price, three at most, what is missing is told'() {
    const { p, up, end } = await page(); await up(); await p.waitForTimeout(1300); assert(await p.locator('.shop').isHidden()); await p.click('.btn.store'); await p.waitForTimeout(400); assert(await p.locator('.need').isHidden()); await p.evaluate(() => MD.set({ chow: 45 })); for (let i = 0; i < 3; i++) await p.click('.btn.buy'); assert.deepEqual(await p.evaluate(() => [MD.chow, MD.slows, document.querySelector('.btn.buy').disabled]), [15, 3, true]);
    await p.evaluate(() => MD.set({ chow: 9, slow: 0 })); assert(await p.locator('.btn.buy').isDisabled()); assert(await p.locator('.need').isVisible()); await p.evaluate(() => document.querySelector('.btn.buy').click()); assert.deepEqual(await p.evaluate(() => [MD.chow, MD.slows]), [9, 0]); await p.keyboard.press('Escape'); assert(await p.locator('.shop').isHidden()); await p.click('.btn.store'); await p.click('.btn.shut'); assert(await p.locator('.shop').isHidden()); await end();
  },
  async 'the picture covers every window, turning the phone, hits after it; the window glides'() {
    const { p, up, end } = await page({}, PHONE); await p.addInitScript(() => { for (const n of ['fullscreenEnabled', 'webkitFullscreenEnabled']) Object.defineProperty(Document.prototype, n, { get: () => false }); }); await p.reload(); await go(p, up); const cover = () => p.evaluate(() => { const b = document.querySelector('.pic').getBoundingClientRect(); return b.left <= .5 && b.top <= .5 && b.right >= innerWidth - .5 && b.bottom >= innerHeight - .5 && Math.abs(b.width / b.height - 16 / 9) < .01; });
    for (const [w, h] of [[844, 390], [360, 640], [820, 1180], [2560, 1080], [1024, 768], [390, 844]]) { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(120); assert(await cover(), w + 'x' + h); }
    await p.evaluate(() => MD.to(440)); await until(p, () => MD.clip === 'flight_1' && MD.V >= 446); await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(150); assert.equal(await p.evaluate(() => MD.tapThing()), 'right'); await p.setViewportSize({ width: 390, height: 844 });
    const v = await p.evaluate(async () => { const a = []; MD.to(596); while (!(MD.clip === 'flight_1' && MD.V > 597)) await new Promise(requestAnimationFrame); let x = MD.view.x, t = performance.now(); while (MD.V < 700) { await new Promise(requestAnimationFrame); const y = MD.view.x, n = performance.now(); a.push(Math.abs(y - x)); x = y; } return Math.max(...a); }); assert(v < .03, 'largest step of the window ' + v); console.log('      largest step of the window over a join: ' + (v * 100).toFixed(2) + ' % of the width'); await end();
  },
  async 'keyboard'() {
    const { p, up, end } = await page(); await up(); await p.keyboard.press('Enter'); await until(p, () => MD.clip === 'flight_1' && MD.V > 14); await p.keyboard.press('Enter'); assert.equal((await counts(p))[0], 10, 'no mark, no tap');
    await p.keyboard.press('ArrowRight'); assert(!await p.locator('.reticle').evaluate(e => e.hidden)); await p.keyboard.press('Enter'); assert.equal((await counts(p))[0], 9); await p.evaluate(() => MD.set({ slow: 1 })); await p.keyboard.press('s'); await until(p, () => MD.rate === .4);
    await p.keyboard.press('Escape'); await until(p, () => MD.state === 'start' && MD.clip === 'start_loop' && MD.pic > 5 && MD.rate === 1); await p.keyboard.press('m'); assert.equal(await p.getAttribute('.btn.sound', 'aria-pressed'), 'false'); await p.keyboard.press('Enter'); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); assert.equal((await counts(p))[0], 10); await end();
  },
  async 'hidden tab: picture, sound and slow time rest; the system stops the film'() {
    const { p, up, end } = await page(); await go(p, up); await until(p, () => MD.V > 20); await until(p, () => MD.sound.running); await p.evaluate(() => { MD.set({ slow: 1 }); MD.slowTime(); }); await p.waitForTimeout(600);
    const hide = v => p.evaluate(v => { Object.defineProperty(document, 'visibilityState', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, v);
    await hide('hidden'); await p.waitForTimeout(200); const a = await p.evaluate(() => [MD.V, MD.slow.ms, MD.sound.running]); await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => [MD.V, MD.slow.ms]), a.slice(0, 2)); assert.equal(a[2], false);
    await hide('visible'); await until(p, () => !MD.slow); await until(p, v => MD.V > v + 15, a[0]); await p.waitForTimeout(500); const s = await p.evaluate(() => MD.sound); assert(s.running && Math.abs(s.off) < .1, 'sound in step ' + s.off);
    const v = await p.evaluate(() => { document.querySelector('video.is-front').pause(); return MD.V; }); await until(p, v => MD.V > v + 20, v); await end();
  },
  async 'wrong n is told; the stamps are there without a line'() {
    const { p, up, end, c } = await page(small); await p.route('**/stage1.json', async r => { const j = await (await r.fetch()).json(); j.clips.start_go.n = 50; await r.fulfill({ json: j }); }); await p.reload(); await go(p, up); await until(p, () => MD.V > 70); assert.deepEqual(await p.evaluate(() => MD.wrongLengths), { start_go: { file: 45, stage1: 50 } });
    await until(p, () => MD.loaded.some(x => x.name === 'flight_6' && x.state === 'ready')); await c.setOffline(true); await p.evaluate(() => { MD.set({ found: ['train', 'moon'] }); MD.jump('flight_6', 70); }); await until(p, () => MD.state === 'done'); await p.waitForTimeout(1200); const shot = await p.locator('.screen.done .item.is-found').first().screenshot({ path: process.env.SHOT }); assert(shot.length > 1500, 'the stamp looks empty: ' + shot.length); await end();
  },
  async 'slow time: the film sound does not clip, and is thinner below'() {
    const { p, up, end } = await page(); await up(); // the same chain of filters as in the game, reckoned offline at 0.4x and at 1x
    const r = await p.evaluate(async () => { const out = []; for (const n of [1, 2, 3, 4, 5, 6]) { const file = await (await fetch(`sound/flight_${n}.mp3`)).arrayBuffer(); const row = []; for (const rate of [1, .4]) { const b = await new OfflineAudioContext(2, 44100, 44100).decodeAudioData(file.slice(0)), x = new OfflineAudioContext(2, Math.ceil(b.duration / rate * 44100), 44100), s = x.createBufferSource(), c = Shell.slowChain(x, x.destination); s.buffer = b; s.playbackRate.value = rate; s.connect(c.music); Shell.slowSet(c, rate, 0); s.start(0); const o = await x.startRendering(); let peak = 0; for (let k = 0; k < 2; k++) for (const v of o.getChannelData(k)) peak = Math.max(peak, Math.abs(v)); row.push(+peak.toFixed(2)); } out.push(row); } return out; });
    console.log('      peaks of flight_1..6, 1x and 0.4x: ' + r.map(x => x.join('/')).join(' ')); assert(r.every(x => x[1] <= 1), 'clips'); await end();
  },
  async 'line gone for long, back by itself'() {
    const { p, up, end } = await page({ extra: dir, tracks: false }); await p.addInitScript(() => { const f = fetch; window.gone = true; window.fetch = (u, o) => window.gone && /flight_1/.test(u) ? Promise.reject(new TypeError('no line')) : f(u, o); });
    await p.reload(); await up(); await p.click('.btn.start'); await until(p, () => /connection is gone/.test(document.querySelector('.loading .label').textContent)); await p.waitForTimeout(6000); await p.evaluate(() => { window.gone = false; });
    await until(p, () => MD.clip === 'flight_1' && MD.V > 3); assert(await p.locator('.loading').isHidden()); await end();
  },
  async 'phone: small set, one at a time, the other set where a file is missing'() {
    const small = ['start_loop', 'start_go', 'flight_1', 'do_train', 'home', 'flight_2']; let now = 0, most = 0; const got = [];
    const { p, up, end } = await page({ extra: dir, tracks: false }, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const url = p.url(); await p.goto('about:blank'); // nothing of the first loading may be counted
    await p.route(/media(_s)?\//, async r => { const [, s, n] = r.request().url().match(/media(_s)?\/(\w+)/); if (s && !small.includes(n)) return r.fulfill({ status: 404, body: 'no' }); now++; most = Math.max(most, now); got.push((s ? 's ' : 'b ') + n); await new Promise(z => setTimeout(z, 120)); now--; await r.fulfill({ response: await r.fetch({ url: r.request().url().replace('media_s', 'media') }) }); });
    await p.goto(url); await up(); await until(p, () => MD.loaded.filter(x => x.state === 'ready').length === 13).catch(async () => assert.fail(JSON.stringify([await p.evaluate(() => MD.loaded.map(x => x.name + ' ' + x.state).join()), got]))); assert.deepEqual(got.slice(0, 3), ['s start_loop', 's start_go', 's flight_1']); assert.equal(most, 1); assert(got.includes('b flight_3') && got.includes('s flight_2'), got.join()); await p.tap('.btn.start'); await until(p, () => MD.V > 5); await end();
  },
  async 'computer: small set on a slow line, large one on a fast'() {
    for (const [rate, want] of [[900, 'media_s'], [0, 'media/']]) { const { p, up, end } = await page({ rate }); const asked = []; p.on('request', r => { const m = r.url().match(/media(_s)?\/flight_1/); if (m) asked.push(r.url()); }); await p.reload(); await up(); for (let i = 0; i < 60 && !asked.length; i++) await p.waitForTimeout(200); assert(asked.length && asked[0].includes(want), rate + ': ' + asked); await end(); }
  },
  async 'slow line without sizes: honest words, goes on by itself'() {
    const { p, up, end } = await page({ extra: dir, rate: 60, length: false, tracks: false }); await until(p, () => /MB/.test(document.querySelector('.loading .label').textContent)); await up(); await p.evaluate(() => MD.start()); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); await end();
  },
  async 'no sound files, clips gone, storage forbidden'() {
    const { p, end } = await page({ ...small, gone: ['.mp3', 'do_train', 'start_go', 'home'] }); await p.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('no'); } })); await p.reload();
    await until(p, () => window.MD && MD.state === 'start'); await p.click('.btn.start'); await until(p, () => MD.id === 'train' && MD.V > 70); assert.equal(await p.evaluate(() => MD.tap(.5, .5)), 'right'); await until(p, () => MD.clip === 'flight_2' && MD.pic < 20); await p.evaluate(() => MD.jump('flight_6', 70)); await until(p, () => MD.state === 'done'); await p.click('.btn.replay'); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); await end();
  },
  async 'no autoplay (low power mode): still picture, Start works'() {
    const { p, end } = await page(); await p.addInitScript(() => { let ok = false; addEventListener('pointerdown', () => { ok = true; }, true); const f = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { return ok ? f.call(this) : Promise.reject(new DOMException('no', 'NotAllowedError')); }; });
    await p.reload(); await until(p, () => window.MD && MD.state === 'start'); await p.waitForTimeout(500); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); await end();
  }
};
let bad = 0; const list = Object.keys(tests).filter((n, i) => half ? i % 2 === half - 1 : n.includes(only));
const alone = list.filter(n => /^an act in the middle/.test(n)); // counts single pictures: nothing may run beside it
const lane = async list => { for (let n; (n = list.shift());) { const t = Date.now(); try { await tests[n](); console.log('ok  ', n, ((Date.now() - t) / 1000).toFixed(1) + ' s'); } catch (e) { bad++; console.log('FAIL', n, '\n     ', e.message.split('\n').slice(0, 14).join('\n      ')); } } };
const rest = list.filter(n => !alone.includes(n)); await Promise.all([0, 1, 2].map(() => lane(rest))); await lane(alone);
await b.close(); process.exit(bad ? 1 : 0);
