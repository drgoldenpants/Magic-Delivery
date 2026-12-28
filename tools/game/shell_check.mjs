// node tools/game/shell_check.mjs <folder of shell_join.py> [part of a name, or 1/2, 2/2 for the halves]: what the page does round the picture, on the tiny stage and the real one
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
const tests = {
  async 'missed, hint, second try, reload'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    await p.evaluate(() => MD.to(540)); await until(p, () => MD.V > 545); assert(await p.locator('.glimmer').isHidden(), 'no glimmer yet');
    await until(p, () => MD.V > 570); assert(!await p.locator('.glimmer').evaluate(e => e.hidden), 'glimmer in the last two seconds');
    await until(p, () => MD.clip === 'home'); assert.equal(await p.evaluate(() => MD.tries), 1); assert.match(await p.locator('.toast').textContent(), /flew past/);
    await until(p, () => MD.clip === 'flight_1' && MD.V > 14); assert(await p.locator('.card .hint').isVisible(), 'hint on the card');
    await p.evaluate(() => MD.to(350)); await until(p, () => MD.V > 355); assert(!await p.locator('.glimmer').evaluate(e => e.hidden), 'glimmer at once at the second try');
    await p.reload(); await up(); assert.equal(await p.locator('.btn.start').textContent(), 'Fly on'); assert.equal(await p.evaluate(() => MD.tries), 1); await end();
  },
  async 'mouse: right, wrong, named'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    await p.evaluate(() => MD.jump('flight_1', 30)); await until(p, () => MD.V > 32); await p.mouse.click(.655 * 960, .34 * 540);
    assert.match(await p.locator('.toast').textContent(), /mill/); assert.equal(await p.locator('.tapmark.is-wrong').count(), 1);
    await p.evaluate(() => MD.to(500)); await until(p, () => MD.V > 505); await p.mouse.click(.1 * 960, .85 * 540); assert.equal(await p.evaluate(() => MD.tapped), false);
    const m = await p.evaluate(() => { const [x, y, rx] = MD.track[0]; return [x, y]; }); await p.mouse.click(m[0] * 960, m[1] * 540);
    assert.equal(await p.evaluate(() => MD.tapped), true); assert.equal(await p.locator('.tapmark.is-right').count(), 1);
    await until(p, () => MD.rate === 2); await until(p, () => MD.clip === 'home'); assert.equal(await p.evaluate(() => MD.rate), 1); assert.equal(await p.evaluate(() => MD.round), 1);
    await p.evaluate(() => MD.to(700)); await until(p, () => MD.V > 702); await end();
  },
  async 'finger: tap, card, strip'() {
    const { p, up, end } = await page({}, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await up(); await p.tap('.btn.start');
    await until(p, () => MD.clip === 'flight_1' && MD.V > 14); assert(await p.locator('.card').isVisible()); assert(await p.locator('.strip').isHidden());
    await p.tap('.btn.ok'); assert(await p.locator('.card').isHidden()); assert(await p.locator('.strip').isVisible());
    await p.tap('.strip'); assert(await p.locator('.card').isVisible()); await p.tap('.card .text'); assert(await p.locator('.card').isHidden());
    await p.evaluate(() => MD.to(560)); await until(p, () => MD.V > 565); const bx = await p.locator('.stage').boundingBox();
    const m = await p.evaluate(() => MD.track[0]); await p.touchscreen.tap(bx.x + m[0] * bx.width, bx.y + m[1] * bx.height); assert.equal(await p.evaluate(() => MD.tapped), true);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390); await end();
  },
  async 'a tap just below the picture; the system stops the film'() {
    const { p, up, end } = await page({}, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await up(); await p.tap('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    await p.evaluate(() => { MD.setRound(4); MD.to(4360); }); await until(p, () => MD.V > 4372); const bx = await p.locator('.stage').boundingBox(), m = await p.evaluate(() => MD.track[0]);
    await p.touchscreen.tap(bx.x + m[0] * bx.width, bx.y + bx.height + 12); assert.deepEqual(await p.evaluate(() => [MD.tapped, MD.round, document.querySelectorAll('.tapmark').length]), [true, 4, 1]);
    const v = await p.evaluate(() => { document.querySelector('video.is-front').pause(); return MD.V; }); await until(p, v => MD.V > v + 20, v); await end();
  },
  async 'the end: reload in the finale, reload after it, home in it'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    const finale = async () => { await p.evaluate(() => { MD.setRound(4); MD.to(4440); }); await until(p, () => MD.V > 4442); assert.equal(await p.evaluate(() => MD.tapThing()), 'right'); await until(p, () => MD.clip === 'flight_6' && MD.pic > 5); };
    const anew = async why => { await up(); assert.equal(await p.locator('.btn.start').textContent(), 'Start', why); assert.deepEqual(await p.evaluate(() => [MD.round, MD.found.length]), [0, 0], why); };
    await finale(); await p.reload(); await anew('reload in the finale');
    await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1'); await finale(); await p.click('.btn.home'); await until(p, () => MD.state === 'start'); await anew('home in the finale');
    await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1'); await finale(); await p.evaluate(() => MD.jump('flight_6', 1050)); await until(p, () => MD.state === 'done'); await p.reload(); await anew('reload after the end'); await end();
  },
  async 'letter at once with Start; the loop goes on until the flight is there'() {
    const { p, up, end } = await page({ extra: dir, tracks: false }); await p.route('**/flight_1.mp4', async r => { await new Promise(z => setTimeout(z, 6000)); await r.continue(); }); await p.reload(); await up(); await p.click('.btn.start'); assert(await p.locator('.card').isVisible()); const t = Date.now();
    const still = await p.evaluate(async () => { let a = -1, since = performance.now(), worst = 0; while (MD.clip === 'start_loop') { if (MD.pic !== a) { a = MD.pic; since = performance.now(); } worst = Math.max(worst, performance.now() - since); await new Promise(requestAnimationFrame); } return worst; });
    assert(Date.now() - t > 2500, 'not slow enough to test'); assert(still < 250, 'stood still for ' + still); await until(p, () => MD.V > 3); assert(await p.locator('.card').isVisible() || await p.locator('.strip').isVisible(), 'the clue can be read'); await end();
  },
  async 'line gone for long, back by itself'() {
    const { p, up, end } = await page({ extra: dir, tracks: false }); await p.addInitScript(() => { const f = fetch; window.gone = true; window.fetch = (u, o) => window.gone && /flight_1/.test(u) ? Promise.reject(new TypeError('no line')) : f(u, o); });
    await p.reload(); await up(); await p.click('.btn.start'); await until(p, () => /connection is gone/.test(document.querySelector('.loading .label').textContent)); await p.waitForTimeout(6000); await p.evaluate(() => { window.gone = false; });
    await until(p, () => MD.clip === 'flight_1' && MD.V > 3); assert(await p.locator('.loading').isHidden()); await end();
  },
  async 'letter: its time with Faster, closes when the thing comes; a tap on it only closes'() {
    const { p, up, end } = await page({}, { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }); await up(); await p.tap('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    await p.evaluate(() => MD.to(590)); await until(p, () => MD.clip === 'home'); await until(p, () => !document.querySelector('.card').hidden); const t = Date.now();
    assert(await p.locator('.btn.fast').isHidden(), 'Faster too early'); await until(p, () => !document.querySelector('.btn.fast').hidden); assert(Date.now() - t > 3500, 'Faster after ' + (Date.now() - t)); await p.tap('.btn.fast');
    await until(p, () => document.querySelector('.card').hidden); const [ms, v] = [Date.now() - t, await p.evaluate(() => MD.V)]; assert(ms > 5000 && v >= 270 && v < 296, 'closed after ' + ms + ' ms at V ' + v);
    await p.evaluate(() => MD.to(560)); await until(p, () => MD.V > 565); await p.keyboard.press('c'); assert(await p.locator('.card').isVisible()); await until(p, () => MD.V >= 602);
    const q = await p.evaluate(() => { const c = document.querySelector('.card').getBoundingClientRect(), s = document.querySelector('.stage').getBoundingClientRect(); // a place on both, now
      for (let x = c.left + 4; x < c.right - 4; x += 4) for (let y = c.top + 4; y < c.bottom - 4; y += 4) { const el = document.elementFromPoint(x, y); if (!el || el.closest('.btn') || !el.closest('.card')) continue;
        if (MD.trackData.inside(MD.track, x - s.left, y - s.top, s.width, s.height, -4)) return [x, y]; } return null; });
    assert(q, 'the letter lies nowhere on the train: not tested'); await p.touchscreen.tap(...q); assert.deepEqual(await p.evaluate(() => [MD.tapped, document.querySelector('.card').hidden]), [false, true], 'a tap on the letter only closes it'); await end();
  },
  async 'strip on the train, phone lying: folds, the train can be tapped there'() {
    const { p, up, end } = await page({}, { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }); await up(); await p.tap('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    await p.evaluate(() => MD.to(300)); await until(p, () => MD.V > 303); const r = await p.locator('.strip').boundingBox(); await p.evaluate(() => MD.to(425)); await until(p, () => MD.V >= 446);
    const s = await p.evaluate(r => { const b = document.querySelector('.stage').getBoundingClientRect(), k = document.querySelector('.strip').getBoundingClientRect(); let at = null, on = 0;
      for (let x = r.x + 2; x < r.x + r.width; x += 4) for (let y = r.y + 2; y < r.y + r.height; y += 4) if (MD.trackData.inside(MD.track, x - b.left, y - b.top, b.width, b.height, 0)) { on++; if (x > k.right + 6 && !at) at = [x, y]; } return { V: MD.V, folded: document.querySelector('.strip').className, w: k.width, h: k.height, at, on }; }, r);
    assert(/is-folded/.test(s.folded) && s.w === 48 && s.h === 48 && s.at, JSON.stringify(s)); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '.fold.png' });
    await p.touchscreen.tap(...s.at); assert.equal(await p.evaluate(() => MD.tapped), true); await until(p, () => MD.clip === 'do_train'); await p.evaluate(() => MD.to(700)); await until(p, () => MD.V > 712); assert(!/is-folded/.test(await p.getAttribute('.strip', 'class')), 'open again'); await end();
  },
  async 'clip comes late: runs at once; the gold edge waits for the stamp'() {
    const { p, up, end } = await page({ extra: dir, tracks: false }); let free; const wait = new Promise(z => { free = z; }); await p.route('**/do_train.mp4', async r => { await wait; await r.continue(); }); await p.reload(); await up(); await p.click('.btn.start');
    await until(p, () => MD.V > 70); await p.evaluate(() => MD.tap(.5, .5)); await until(p, () => MD.V === 119); await p.waitForTimeout(1500); assert(await p.locator('.loading').isVisible()); free();
    const t = await p.evaluate(async () => { while (MD.clip !== 'do_train') await new Promise(requestAnimationFrame); const a = performance.now(); while (MD.pic < 3) await new Promise(requestAnimationFrame); return performance.now() - a; }); assert(t < 250, 'stood ' + t.toFixed(0) + ' ms'); console.log('      after a wait picture 3 came ' + t.toFixed(0) + ' ms after the clip was shown (100 at normal speed)');
    const mark = () => p.evaluate(() => [...document.querySelectorAll('.item')].map(e => e.classList.contains('is-found') ? 'F' : e.classList.contains('is-now') ? 'n' : '-').join('')); assert.equal(await mark(), 'n----'); await until(p, () => MD.clip === 'home' && MD.pic > 2); assert.equal(await mark(), 'Fn---'); await end();
  },
  async 'line back without a signal: goes on within seconds'() {
    const { p, up, end } = await page({ extra: dir, tracks: false }); await p.addInitScript(() => { const f = fetch; window.gone = false; window.fetch = (u, o) => window.gone || (/do_train/.test(u) && !window.back) ? Promise.reject(new TypeError('no line')) : f(u, o); });
    await p.reload(); await up(); await p.click('.btn.start'); await until(p, () => MD.V > 70); await p.evaluate(() => { window.gone = true; MD.tap(.5, .5); }); await until(p, () => MD.V === 119); await p.waitForTimeout(11000);
    const t = Date.now(); await p.evaluate(() => { window.gone = false; window.back = true; }); await until(p, () => MD.clip === 'do_train'); const ms = Date.now() - t; console.log('      went on ' + ms + ' ms after the line was back'); assert(ms < 4000, 'after ' + ms); await end();
  },
  async 'phone: small set, one at a time, the other set where a file is missing'() {
    const small = ['start_loop', 'start_go', 'flight_1', 'do_train', 'home', 'flight_2']; let now = 0, most = 0; const got = [];
    const { p, up, end } = await page({ extra: dir, tracks: false }, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const url = p.url(); await p.goto('about:blank'); // nothing of the first loading may be counted
    await p.route(/media(_s)?\//, async r => { const [, s, n] = r.request().url().match(/media(_s)?\/(\w+)/); if (s && !small.includes(n)) return r.fulfill({ status: 404, body: 'no' }); now++; most = Math.max(most, now); got.push((s ? 's ' : 'b ') + n); await new Promise(z => setTimeout(z, 120)); now--; await r.fulfill({ response: await r.fetch({ url: r.request().url().replace('media_s', 'media') }) }); });
    await p.goto(url); await up(); await until(p, () => MD.loaded.filter(x => x.state === 'ready').length === 17).catch(async () => assert.fail(JSON.stringify([await p.evaluate(() => MD.loaded.map(x => x.name + ' ' + x.state).join()), got]))); assert.deepEqual(got.slice(0, 3), ['s start_loop', 's start_go', 's flight_1']); assert.equal(most, 1); assert(got.includes('b flight_3') && got.includes('s flight_2'), got.join()); await p.tap('.btn.start'); await until(p, () => MD.V > 5); await end();
  },
  async 'computer: small set on a slow line, large one on a fast'() {
    for (const [rate, want] of [[900, 'media_s'], [0, 'media/']]) { const { p, up, end } = await page({ rate }); const asked = []; p.on('request', r => { const m = r.url().match(/media(_s)?\/flight_1/); if (m) asked.push(r.url()); }); await p.reload(); await up(); await p.waitForTimeout(rate ? 1500 : 300); assert(asked.length && asked[0].includes(want), rate + ': ' + asked); await end(); }
  },
  async 'letter opened just before the thing: four seconds, then away'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1'); await p.evaluate(() => MD.to(262)); await until(p, () => MD.V > 264);
    await p.keyboard.press('c'); const t = Date.now(); assert(await p.locator('.card').isVisible()); await until(p, () => document.querySelector('.card').hidden); const ms = Date.now() - t; assert(ms > 3700 && ms < 5500, 'closed after ' + ms); await end();
  },
  async 'right tap after the way was chosen shows do_'() {
    const { p, up, end } = await page({ extra: dir, tracks: false }); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1');
    const at = await p.evaluate(async () => { while (MD.next !== 'miss_train') await new Promise(requestAnimationFrame); return [MD.V, MD.tap(.5, .5)]; }); assert.equal(at[1], 'right');
    await until(p, () => MD.clip !== 'flight_1'); assert.equal(await p.evaluate(() => MD.clip), 'do_train'); assert.equal(await p.evaluate(() => MD.round), 1);
    await until(p, () => MD.pic > 8); const j = await p.evaluate(() => MD.joins[MD.joins.length - 1]); console.log('      tap at V ' + at[0] + ' of 119; do_train began ' + j.off + ' ms late, pictures ' + j.first.map(x => x[0])); await until(p, () => MD.clip === 'home'); await end();
  },
  async 'wrong n is told, stamps are there without a line'() {
    const { p, up, end, c } = await page({ extra: dir, tracks: false }); await p.route('**/stage1.json', async r => { const j = await (await r.fetch()).json(); j.clips.start_go.n = 50; await r.fulfill({ json: j }); }); await p.reload(); await up(); await p.click('.btn.start');
    await until(p, () => MD.clip === 'flight_1' && MD.V > 70); assert.deepEqual(await p.evaluate(() => MD.wrongLengths), { start_go: { file: 45, stage1: 50 } });
    const asked = []; p.on('request', r => asked.push(r.url())); await c.setOffline(true); await p.evaluate(() => MD.tap(.5, .5)); await until(p, () => document.querySelector('.item.is-found')); await p.waitForTimeout(300); const shot = await p.locator('.item.is-found').screenshot({ path: process.env.SHOT }); assert(shot.length > 1500, 'the stamp looks empty: ' + shot.length); await end();
  },
  async 'keyboard'() {
    const { p, up, end } = await page(); await up(); await p.keyboard.press('Enter'); await until(p, () => MD.clip === 'flight_1' && MD.V > 14);
    await p.keyboard.press('Enter'); assert(await p.locator('.card').isHidden()); await p.keyboard.press('c'); assert(await p.locator('.card').isVisible()); await p.keyboard.press('Escape');
    await p.keyboard.press('m'); assert.equal(await p.getAttribute('.btn.sound', 'aria-pressed'), 'false');
    await p.evaluate(() => MD.to(560)); await until(p, () => MD.V > 565); for (let i = 0; i < 6; i++) await p.keyboard.press('ArrowRight');
    assert(!await p.locator('.reticle').evaluate(e => e.hidden)); await p.keyboard.press('Enter'); assert.equal(await p.evaluate(() => MD.tapped), true); await end();
  },
  async 'faster only where seen, stops before the thing'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 20); assert(await p.locator('.btn.fast').isHidden(), 'nothing seen yet');
    await p.evaluate(() => MD.to(590)); await until(p, () => MD.clip === 'home'); await p.evaluate(() => MD.jump('flight_1', 200)); await until(p, () => MD.V > 205);
    await p.click('.btn.fast'); await until(p, () => MD.rate === 3); await until(p, () => MD.V > 306); await p.waitForTimeout(450);
    const v = await p.evaluate(() => [MD.V, MD.rate]); assert(v[0] < 345 && v[1] === 1, 'back to 1x at ' + v); assert(await p.locator('.btn.fast').isHidden()); await end();
  },
  async 'hidden tab: picture and sound rest'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 20); await until(p, () => MD.sound.running);
    const hide = v => p.evaluate(v => { Object.defineProperty(document, 'visibilityState', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, v);
    await hide('hidden'); await p.waitForTimeout(200); const a = await p.evaluate(() => [MD.V, MD.sound.running]); await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => MD.V), a[0]); assert.equal(a[1], false);
    await hide('visible'); await until(p, v => MD.V > v + 15, a[0]); await p.waitForTimeout(500); const s = await p.evaluate(() => MD.sound); assert(s.running && Math.abs(s.off) < .1, 'sound in step ' + s.off); await end();
  },
  async 'home button, then on'() {
    const { p, up, end } = await page(); await up(); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 20); await p.click('.btn.home');
    await until(p, () => MD.state === 'start' && MD.clip === 'start_loop' && MD.pic > 5); assert(await p.locator('.screen.start').isVisible());
    await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); await end();
  },
  async 'slow line without sizes: honest words, goes on by itself'() {
    const { p, up, end } = await page({ extra: dir, rate: 60, length: false, tracks: false }); await until(p, () => /MB/.test(document.querySelector('.loading .label').textContent)); await up(); await p.evaluate(() => MD.start()); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); await end();
  },
  async 'no sound files, a clip gone, storage forbidden'() {
    const { p, end } = await page({ extra: dir, gone: ['.mp3', 'do_train', 'start_go'], tracks: false }); await p.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('no'); } })); await p.reload();
    await until(p, () => window.MD && MD.state === 'start'); await p.click('.btn.start'); await until(p, () => MD.V > 70); assert.equal(await p.evaluate(() => MD.tap(.5, .5)), 'right'); await until(p, () => MD.clip === 'home'); await until(p, () => MD.clip === 'flight_1' && MD.V > 20); await end();
  },
  async 'no autoplay (low power mode): still picture, Start works'() {
    const { p, end } = await page(); await p.addInitScript(() => { let ok = false; addEventListener('pointerdown', () => { ok = true; }, true); const f = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { return ok ? f.call(this) : Promise.reject(new DOMException('no', 'NotAllowedError')); }; });
    await p.reload(); await until(p, () => window.MD && MD.state === 'start'); await p.waitForTimeout(500); await p.click('.btn.start'); await until(p, () => MD.clip === 'flight_1' && MD.V > 5); await end();
  }
};
let bad = 0; const list = Object.keys(tests).filter((n, i) => half ? i % 2 === half - 1 : n.includes(only));
await Promise.all([0, 1, 2].map(async () => { for (let n; (n = list.shift());) { const t = Date.now(); try { await tests[n](); console.log('ok  ', n, ((Date.now() - t) / 1000).toFixed(1) + ' s'); } catch (e) { bad++; console.log('FAIL', n, '\n     ', e.message.split('\n').slice(0, 14).join('\n      ')); } } }));
await b.close(); process.exit(bad ? 1 : 0);
