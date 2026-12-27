// node tools/game/shell_check.mjs <folder of shell_join.py> [name of one check]: what the page does round the picture, on the tiny stage and the real one
import { createRequire } from 'node:module'; import assert from 'node:assert/strict'; import { serve } from './shell_serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const dir = process.argv[2], only = process.argv[3], b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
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
let bad = 0; const list = Object.keys(tests).filter(n => !only || n.includes(only));
await Promise.all([0, 1, 2].map(async () => { for (let n; (n = list.shift());) { const t = Date.now(); try { await tests[n](); console.log('ok  ', n, ((Date.now() - t) / 1000).toFixed(1) + ' s'); } catch (e) { bad++; console.log('FAIL', n, '\n     ', e.message.split('\n').slice(0, 14).join('\n      ')); } } }));
await b.close(); process.exit(bad ? 1 : 0);
