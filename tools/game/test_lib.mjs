// Common parts of the tester's tools: browser, a recorder inside the page (works without #debug), real taps.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { serve } from './shell_serve.mjs';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const here = path.dirname(fileURLToPath(import.meta.url)), play = path.resolve(here, '../../game/play');
export const S = JSON.parse(fs.readFileSync(play + '/stage1.json')), T = Object.fromEntries(S.rounds.map(r => [r.id, JSON.parse(fs.readFileSync(`${play}/tracks/${r.id}.json`))]));
export const SIZES = { p390: [390, 844, 1], p360: [360, 640, 1], l844: [844, 390, 1], t820: [820, 1180, 1], d1440: [1440, 900, 0], d1920: [1920, 1080, 0] };
export { serve };
export const at = (id, V) => { const t = T[id]; return V < t.from || V > t.to + 1 ? [] : t.shapes[Math.min(t.shapes.length - 1, Math.round((V - t.from) / t.step))] || []; };
export const middle = l => { const b = l.slice().sort((a, b) => b[2] * b[3] - a[2] * a[3])[0]; return b && { x: b[0], y: b[1] }; }; // middle of the largest ellipse: where one taps

const recorder = S => {
  const N = Object.entries(S.clips), R = window.REC = { pics: [], ui: [], stalls: [], thumbs: [], errs: [], keepThumbs: true };
  const name = v => { const d = v.duration * 30; let b = '?', e = 1.6; for (const [n, c] of N) if (Math.abs(c.n - d) < e) { b = n; e = Math.abs(c.n - d); } return b; };
  addEventListener('error', e => R.errs.push(e.message)); addEventListener('unhandledrejection', e => R.errs.push('promise ' + (e.reason && e.reason.message || e.reason)));
  document.addEventListener('DOMContentLoaded', () => {
    const vs = [...document.querySelectorAll('video')], last = new Map(), small = document.createElement('canvas'); small.width = 64; small.height = 36;
    const sc = small.getContext('2d', { willReadFrequently: true }), big = document.createElement('canvas'); big.width = 480; big.height = 270; const bc = big.getContext('2d');
    for (const v of vs) { const f = (n, m) => { last.set(v, { pic: Math.floor(m.mediaTime * 30 + .5), clip: name(v) }); v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); }
    let prev = null, since = 0, said = false, sig = '', old = null; const $ = s => document.querySelector(s), vis = s => { const e = $(s); return !!e && !e.hidden && e.getClientRects().length > 0; };
    const loop = now => {
      const f = $('video.is-front'), l = f && last.get(f);
      R.now = l ? { clip: l.clip, pic: l.pic, V: S.clips[l.clip] && S.clips[l.clip].from != null ? S.clips[l.clip].from + l.pic : -1, rate: f.playbackRate } : null;
      if (l && (!prev || prev.clip !== l.clip || prev.pic !== l.pic)) {
        sc.drawImage(f, 0, 0, 64, 36); const d = sc.getImageData(0, 0, 64, 36).data; let lum = 0, diff = 0; for (let i = 0; i < d.length; i += 4) { lum += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; if (old) diff += Math.abs(d[i] - old[i]) + Math.abs(d[i + 1] - old[i + 1]) + Math.abs(d[i + 2] - old[i + 2]); }
        old = d; const n = S.clips[l.clip] ? S.clips[l.clip].n : 0;
        R.pics.push([+now.toFixed(0), l.clip, l.pic, +(lum / 2304).toFixed(1), +(diff / 6912).toFixed(1), f.playbackRate]);
        if (R.keepThumbs && (l.pic < 3 || l.pic > n - 4)) { bc.drawImage(f, 0, 0, 480, 270); R.thumbs.push([l.clip, l.pic, +now.toFixed(0), big.toDataURL('image/jpeg', .8)]); }
        prev = l; since = now; said = false;
      } else if (l && now - since > 150 && !said) { said = true; R.stalls.push({ t: +now.toFixed(0), clip: l.clip, pic: l.pic }); } 
      if (l && said) R.stalls[R.stalls.length - 1].ms = +(now - since).toFixed(0);
      const c = $('.game>.clue'), num = q => { const e = $(q + ' .num'); return e ? e.textContent : '?'; };
      const s = [$('.game').dataset.state, vis('.game>.clue') ? 'clue:' + c.dataset.text + (c.classList.contains('is-leaving') ? ' (sinks)' : '') : '', 'tries ' + num('.tries'), 'slow ' + num('.btn.slow') + ($('.btn.slow').classList.contains('is-on') ? '!' : '') + ($('.btn.slow').disabled ? ' off' : ''), vis('.loading') ? 'loading:' + $('.loading .label').textContent.replace(/[\d.]+ (%|MB)/, '') : '', vis('.screen.start') ? 'startscreen:' + $('.btn.start').textContent.trim() + ' purse ' + num('.shop .purse') : '', vis('.screen.done') ? 'donescreen:' + $('.screen.done .title').textContent + ' won ' + num('.won') : ''].filter(Boolean).join(' | ');
      if (s !== sig) { sig = s; R.ui.push([+now.toFixed(0), l ? l.clip + ':' + l.pic : '-', s]); }
      requestAnimationFrame(loop);
    }; requestAnimationFrame(loop);
  });
};
export async function open({ size = 'd1440', url, hash = '', browser, ctx = {}, init, wait = true }) {
  const [w, h, touch] = Array.isArray(size) ? size : SIZES[size], own = !browser; browser ||= await pw.chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
  const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch, ...ctx }), p = await c.newPage(), errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && errs.push('console ' + m.text()));
  if (init) await p.addInitScript(init); await p.addInitScript(recorder, S);
  await p.goto(url + hash); if (wait) await p.waitForFunction(() => document.querySelector('.game').dataset.state === 'start', null, { timeout: 60000 });
  const o = { p, c, browser, errs, touch: !!touch, w, h };
  o.now = () => p.evaluate(() => REC.now);
  o.click = async (x, y) => touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  o.press = async s => { const b = await p.locator(s).boundingBox(); if (!b) return false; await o.click(b.x + b.width / 2, b.y + b.height / 2); return true; };
  o.box = () => p.evaluate(() => { const b = document.querySelector('.pic').getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
  o.tap = async (x, y) => { const b = await o.box(), X = b.x + x * b.w, Y = b.y + y * b.h, on = await p.evaluate(([X, Y]) => { const e = document.elementFromPoint(X, Y); return e && (e.closest('button,.clue,.stage') || e).className; }, [X, Y]); await o.click(X, Y); return on; };
  o.until = (f, a, t = 60000) => p.waitForFunction(f, a, { timeout: t, polling: 'raf' });
  o.untilV = (V, t = 240000) => o.until(V => REC.now && REC.now.V >= V, V, t);
  o.rec = () => p.evaluate(() => ({ ...REC }));
  o.ui = () => p.evaluate(() => REC.ui[REC.ui.length - 1][2]);
  o.close = async () => { await c.close(); if (own) await browser.close(); };
  return o;
}
