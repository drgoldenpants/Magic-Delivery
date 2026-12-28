// node tools/game/shell_loader.mjs: loader.js alone in node, against a host that breaks off, that can send parts of a file, cannot, or does it wrongly
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import assert from 'node:assert/strict'; import { resolveObjectURL } from 'node:buffer'; import { randomBytes } from 'node:crypto'; import { serve } from './shell_serve.mjs';
await import('../../game/play/js/loader.js');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'loader-')), MB = 1e6, file = {}; fs.mkdirSync(dir + '/media');
for (const [n, mb] of [['a', 2], ['b', 2], ['c', 2], ['d', 2]]) fs.writeFileSync(`${dir}/media/${n}.mp4`, file[n] = randomBytes(mb * MB));
const wait = ms => new Promise(z => setTimeout(z, ms)), until = async (f, why, ms = 20000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) assert.fail('never: ' + why); await wait(10); } return Date.now() - t; };
async function host(o, l = {}) { // a loader and its host
  const opt = { extra: dir, log: [], ...o }, s = await serve(opt), L = Shell.Loader({ url: n => `http://127.0.0.1:${s.port}/media/${n}.mp4`, budget: 100 * MB, ...l });
  const whole = async n => { assert(Buffer.from(await resolveObjectURL(L.get(n).src).arrayBuffer()).equals(file[n]), n + ' is not the file'); };
  return { L, opt, log: opt.log, sent: n => opt.log.filter(x => x[0].includes(`/${n}.`)).reduce((a, x) => a + x[3], 0), asked: n => opt.log.filter(x => x[0].includes(`/${n}.`)).map(x => x[1] + ' ' + x[2]), whole, end: () => s.close() };
}
const tests = {
  async 'broken twice, goes on where it broke'() {
    const h = await host({ range: 'ok', cut: { a: 1.2 * MB } }); h.L.order(['a']); await until(() => h.L.get('a').state === 'failed', 'broken'); const got = h.L.get('a').got; assert(got > .5 * MB && got <= 1.2 * MB, 'kept ' + got); assert.equal(h.L.used(), got);
    h.opt.cut = { a: .3 * MB }; await until(() => h.L.ready('a'), 'here'); await h.whole('a'); assert.equal(h.log.length, 3); assert.equal(h.log[1][1], `bytes=${got}-`); assert(h.sent('a') < 2.2 * MB, 'sent ' + h.sent('a')); h.end();
  },
  async 'a host that cannot send parts, sends wrong ones, refuses, has another file by now: anew, always the right file'() {
    for (const [range, want] of [['', ['200', '200']], ['wrong', ['200', '206', '200']], ['refused', ['200', '416', '200']], ['other', ['200', '206', '200']]]) {
      const h = await host({ range, cut: { a: 1.2 * MB } }); h.L.order(['a']); await until(() => h.L.ready('a'), 'here ' + range); await h.whole('a'); assert.deepEqual(h.log.map(x => '' + x[2]), want, range); assert.equal(h.L.get('a').got, 2 * MB); h.end(); }
  },
  async 'without sizes; packed on the way: no parts of that'() {
    let h = await host({ range: 'ok', length: false, cut: { a: 1.2 * MB } }); h.L.order(['a']); await until(() => h.L.ready('a'), 'here'); await h.whole('a'); assert.equal(h.log[1][2], 206); h.end();
    h = await host({ range: 'ok', pack: true, cut: { a: 1.2 * MB } }); h.L.order(['a']); await until(() => h.L.ready('a'), 'here'); await h.whole('a'); assert.deepEqual(h.asked('a'), [' 200', ' 200']); h.end();
  },
  async 'waited for: the whole line; what was stopped goes on afterwards'() {
    for (const range of ['ok', '']) { const h = await host({ range, rate: 2000, shared: true }); h.L.order(['a', 'b', 'c']); await until(() => h.L.get('a').got > MB, 'a runs'); assert.equal(h.L.get('b').state, 'wait');
      h.L.urgent('b'); await until(() => h.L.get('a').state === 'wait' && h.L.get('b').state === 'load', 'a stopped', 200); const kept = h.L.get('a').got; let beside = 0; const ms = await until(() => { if (h.L.get('a').state === 'load' && h.L.get('b').state === 'load') beside++; return h.L.ready('b'); }, 'b here');
      assert.equal(beside, 0); assert(ms < 1500, 'b took ' + ms); assert.equal(h.L.get('c') ? h.L.get('c').got : 0, 0); await until(() => h.L.ready('a') && h.L.ready('c'), 'the rest here'); for (const n of 'abc') await h.whole(n); assert.equal(h.L.get('a').tries, 0);
      assert.deepEqual(h.asked('a'), range ? [' 200', `bytes=${kept}- 206`] : [' 200', `bytes=${kept}- 200`]); h.L.urgent(null); h.end(); console.log(`      ${range ? 'with' : 'without'} parts: b here ${ms} ms after it was waited for (alone 1000), a sent ${(h.sent('a') / MB).toFixed(1)} of 2 MB`); }
  },
  async 'one lane: once parts are known to come, the nearer one pushes the farther one aside; with two lanes not'() {
    for (const narrow of [true, false]) { const h = await host({ range: 'ok', rate: 1000, shared: true, cut: { a: .5 * MB } }, { narrow }); h.L.order(['a', 'b']); await until(() => h.L.get('b') && h.L.get('b').got > .2 * MB, 'b in its place'); assert.equal(h.L.get('a').state, 'failed');
      await until(() => h.L.get('a').state === 'load' && h.L.get('a').fresh, 'a again'); await wait(60); assert.equal(h.L.get('b').state, narrow ? 'wait' : 'load'); const kept = h.L.get('b').got; await until(() => h.L.ready('a'), 'a'); if (narrow) assert(h.L.get('b').got - kept < .2 * MB); await until(() => h.L.ready('b'), 'b'); await h.whole('a'); await h.whole('b'); assert(h.sent('b') < 2.4 * MB, 'b sent ' + h.sent('b')); h.end(); }
  },
  async 'waited for and broken: the others keep still, a missing one holds nobody up'() {
    const h = await host({ range: 'ok', rate: 4000, cut: { b: .5 * MB } }); h.L.order(['b', 'a']); h.L.urgent('b'); await until(() => h.L.get('b').state === 'failed', 'b broken'); await wait(300); assert(!h.sent('a'), 'a keeps still'); await until(() => h.L.ready('b') && h.L.ready('a'), 'both'); await h.whole('b'); h.end();
    const g = await host({ range: 'ok' }); g.L.order(['nobody', 'a']); g.L.urgent('nobody'); await until(() => g.L.ready('a'), 'a'); assert.equal(g.L.get('nobody').state, 'missing'); g.end();
  },
  async 'parts count as memory and are given up for what is nearer'() {
    const h = await host({ range: 'ok', rate: 4000 }, { budget: 4.5 * MB, size: () => 2 * MB }); h.L.order(['a', 'b', 'c']); await until(() => h.L.ready('a') && h.L.get('b').got > MB, 'b runs'); h.L.order(['a', 'c', 'd', 'b']); h.L.urgent('c'); await until(() => h.L.ready('c'), 'c'); assert.equal(h.L.get('b').got, 0, 'the part of b is gone'); let most = 0; for (let i = 0; i < 40; i++) { most = Math.max(most, h.L.used()); await wait(20); } assert(most <= 6.1 * MB, 'memory ' + most); await h.whole('c'); h.end();
  },
  async 'eta: right while it runs, no promise without bytes or size'() {
    const h = await host({ rate: 1000 }); assert.equal(h.L.eta('a'), Infinity); h.L.order(['a']); await until(() => h.L.get('a').got > MB, 'half'); const x = h.L.eta('a'); assert(x > .7 && x < 1.3, 'eta ' + x); h.opt.dead = 'silent'; await wait(1200); assert.equal(h.L.eta('a'), Infinity); h.opt.dead = ''; await until(() => h.L.ready('a'), 'a'); assert.equal(h.L.eta('a'), 0); h.end();
    const g = await host({ rate: 2000, length: false }); g.L.order(['a']); await until(() => g.L.get('a').got > MB, 'half'); assert.equal(g.L.eta('a'), Infinity); g.end();
  },
  async 'told as gone after three tries without a byte, not while it gets on'() {
    const h = await host({ range: 'ok', cut: { a: 1.2 * MB } }), f = fetch; h.L.order(['a']); await until(() => h.L.get('a').state === 'failed', 'broken'); globalThis.fetch = () => Promise.reject(new TypeError('no line')); try { assert.equal(h.L.progress(['a']).failed, false); await until(() => h.L.progress(['a']).failed, 'told'); assert(h.L.progress(['a']).part > .2, 'still shows how far it is'); } finally { globalThis.fetch = f; } h.L.retry(); await until(() => h.L.ready('a'), 'here'); await h.whole('a'); assert.equal(h.L.progress(['a']).failed, false); h.end();
  }
};
let bad = 0; for (const n in tests) { const t = Date.now(); try { await tests[n](); console.log('ok  ', n, ((Date.now() - t) / 1000).toFixed(1) + ' s'); } catch (e) { bad++; console.log('FAIL', n, '\n     ', e.stack.split('\n').slice(0, 14).join('\n      ')); } }
fs.rmSync(dir, { recursive: true }); process.exit(bad ? 1 : 0);
