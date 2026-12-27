// node tools/game/shell_join.mjs <folder of shell_join.py> <plan, h = hit, m = miss> [fast] [slow <kB/s>]
// Plays the tiny stage in Chromium, takes every picture the browser really puts on the screen (CDP screencast) and reads from its blocks which
// picture of which clip it was: at a join the last picture must be followed by picture 0, nothing black, nothing else, and each for its time.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import { serve } from './shell_serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [dir, plan = 'hhhhh', ...more] = process.argv.slice(2), fast = more.includes('fast'), slow = more.includes('slow') ? +more[more.indexOf('slow') + 1] : 0;
const names = JSON.parse(fs.readFileSync(dir + '/names.json')), S = JSON.parse(fs.readFileSync(dir + '/stage1.json'));
const s = await serve({ extra: dir, rate: slow, tracks: false }), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 360 } });
const bad = []; p.on('pageerror', e => bad.push(e.message));
await p.goto(`http://127.0.0.1:${s.port}/#debug`);
await p.addStyleTag({ content: '.game>*:not(.stage),.over{visibility:hidden!important}' });
const cdp = await p.context().newCDPSession(p), shots = [];
cdp.on('Page.screencastFrame', f => { shots.push([f.metadata.timestamp * 1000, f.data]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
await p.waitForFunction(() => window.MD && MD.state === 'start');
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 60, maxWidth: 640, maxHeight: 360, everyNthFrame: 1 });
await p.evaluate(([plan, fast]) => { // the player: taps right (or not at all) and hurries where that is allowed
  let i = 0, was = null; MD.start();
  setInterval(() => {
    const r = MD.graph.rounds[MD.round], f = document.querySelector('.btn.fast');
    if (MD.clip !== was) { if (was && MD.graph.isFlight(was) && !MD.graph.isFlight(MD.clip)) i++; was = MD.clip; }
    if (fast && !f.hidden && !f.classList.contains('is-on')) f.click();
    if (plan[i] === 'h' && !MD.tapped && MD.V > r.from + 8 && MD.V < r.B) MD.tap(.5, .5);
  }, 15);
}, [plan, fast]);
await p.waitForFunction(() => MD.state === 'done', null, { timeout: 85000 }).catch(async () => bad.push('not at the end: ' + await p.evaluate(() => MD.clip + ' ' + MD.pic + ' round ' + MD.round)));
await cdp.send('Page.stopScreencast');
const joins = await p.evaluate(() => MD.joins.map(j => ({ f: j.from, t: j.to, off: j.off, rate: j.rate })));
const q = await b.newPage(), seen = [];
for (let i = 0; i < shots.length; i += 60) seen.push(...await q.evaluate(async list => {
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), out = [];
  for (const d of list) {
    const im = await createImageBitmap(await (await fetch('data:image/jpeg;base64,' + d)).blob());
    c.width = im.width; c.height = im.height; x.drawImage(im, 0, 0);
    const v = []; for (let j = 0; j < 16; j++) v.push(x.getImageData(Math.round((j + .5) * im.width / 16), im.height >> 1, 1, 1).data[1]);
    out.push(v);
  }
  return out;
}, shots.slice(i, i + 60).map(z => z[1])));
await b.close(); s.close();
const line = []; let odd = 0;
seen.forEach((v, i) => {
  const c = v.map(x => x > 128 ? 1 : 0), clear = v.every(x => x > 180 || x < 75), sum = c.slice(0, 15).reduce((a, z) => a + z, 0) & 1;
  const ok = clear && c[0] === 1 && c[1] === 0 && c[15] === sum;
  if (!ok) { odd++; if (odd < 6) bad.push('unreadable picture on the screen at ' + shots[i][0].toFixed(0) + ': ' + v.join()); return; }
  const k = c.slice(2, 7).reduce((a, z, j) => a + (z << j), 0), n = c.slice(7, 15).reduce((a, z, j) => a + (z << j), 0), l = line[line.length - 1];
  if (l && l.k === k && l.n === n) l.end = shots[i][0]; else line.push({ k, n, at: shots[i][0], end: shots[i][0] });
});
line.forEach((l, i) => { l.for = i + 1 < line.length ? line[i + 1].at - l.at : 0; });
let missing = 0, back = 0; const rows = [];
for (let i = 1; i < line.length; i++) {
  const a = line[i - 1], z = line[i];
  if (a.k === z.k && z.n > a.n) { missing += z.n - a.n - 1; continue; }
  while (joins.length && !(joins[0].f === names[a.k] && joins[0].t === names[z.k])) joins.shift(); const j = [joins.shift()];
  const N = S.clips[names[a.k]].n, first = z.n, ok = a.n >= N - 1 - (j[0] && j[0].rate > 1 ? 3 : 0) && first <= (j[0] && j[0].rate > 1 ? 3 : 0);
  if (a.k === z.k && !(names[z.k] === 'start_loop' && a.n > z.n)) back++;
  rows.push(`${ok ? 'ok ' : 'BAD'} ${names[a.k]} ${a.n}/${N - 1} (${a.for.toFixed(0)} ms) -> ${names[z.k]} ${first} (${z.for.toFixed(0)} ms), ${line.slice(i + 1, i + 4).map(l => l.n + ' (' + l.for.toFixed(0) + ')').join(' ')}${j[0] ? '  x' + j[0].rate : ''}`);
  if (!ok) bad.push('join ' + names[a.k] + ' -> ' + names[z.k]);
}
console.log(`plan ${plan}${fast ? ' fast' : ''}${slow ? ' slow ' + slow : ''}: ${shots.length} screen pictures, ${odd} unreadable, ${line.length} different clip pictures, ${missing} skipped inside clips, ${back} times backwards`);
console.log(rows.join('\n')); console.log(bad.length ? 'PROBLEMS\n' + bad.join('\n') : 'no problems'); process.exit(bad.length ? 1 : 0);
