// Plays the whole stage in real time like a person, without #debug:  node tools/game/test_real.mjs <size> <out> [script]
// script: one word per flight: h = tap at once, m = miss, w = wrong taps first then right, e = tap very late, f = with Faster.  default "h m w h h"
import fs from 'node:fs'; import { open, serve, S, at, middle } from './test_lib.mjs';
const [, , size = 'p390', out = '.', script = 'h,m,wf,hf,m,hf,hf'] = process.argv; fs.mkdirSync(out, { recursive: true });
const s = await serve(), g = await open({ size, url: `http://127.0.0.1:${s.port}/` }), say = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1), ...a), t0 = Date.now();
let k = 0; const shot = async n => { await g.p.screenshot({ path: `${out}/${size}_${String(k++).padStart(2, '0')}_${n}.png` }); };
await g.p.waitForTimeout(1500); await shot('start'); say('start', await g.press('.btn.start'));
let round = 0, tries = 0;
for (const what of script.split(',')) {
  const r = S.rounds[round];
  await g.until(() => REC.now && REC.now.clip === 'flight_1' && REC.now.pic >= 12, null, 90000); say(r.id, what, 'flight begins');
  await g.p.waitForTimeout(1200); await shot(r.id + '_card');
  if (what !== 'm') { await g.p.waitForTimeout(2500); say('ok button', await g.press('.btn.ok')); }
  if (/f/.test(what)) { await g.p.waitForTimeout(700); say('faster', await g.press('.btn.fast'), await g.ui()); }
  await g.untilV(r.from + 30); await shot(r.id + '_first'); 
  if (/w/.test(what)) for (const q of [[.1, .15], [.9, .2], [.5, .5]]) { say('wrong tap lands on', await g.tap(...q)); await g.p.waitForTimeout(500); if (q[0] === .1) await shot('wrongtap'); }
  if (/[hwfe]/.test(what)) {
    await g.untilV(Math.round(r.from + (r.B - r.from) * .45)); const n = await g.now(), m = middle(at(r.id, n.V)); say('tap', r.id, 'V', n.V, m, 'lands on', await g.tap(m.x, m.y)); await g.p.waitForTimeout(250); await shot(r.id + '_right'); say(await g.ui());
  } else { await g.untilV(r.B - 40); await shot(r.id + '_missing'); }
  await g.until(B => REC.now.V < 0 || REC.now.V >= B, r.B, 60000); await g.p.waitForTimeout(900); await shot(r.id + '_after'); say('after B', await g.ui(), JSON.stringify(await g.now()));
  if (what !== 'm') round++;
  if (round > 4) break;
}
for (const V of [4700, 5000, 5300, 5500]) { await g.untilV(V); await shot('finale' + V); }
await g.until(() => document.querySelector('.game').dataset.state === 'done', null, 60000); say('done'); await g.p.waitForTimeout(3000); await shot('done'); say(await g.ui());
const R = await g.rec(); await g.press('.btn.replay'); await g.p.waitForTimeout(2500); await shot('again'); say('again', await g.ui());
fs.writeFileSync(`${out}/${size}_rec.json`, JSON.stringify({ ...R, thumbs: 0 }));
for (const [c, n, t, d] of R.thumbs) fs.writeFileSync(`${out}/${size}_j_${String(t).padStart(7, '0')}_${c}_${n}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
console.log('errors', g.errs.concat(R.errs)); console.log('stalls', JSON.stringify(R.stalls)); await g.close(); s.close(); process.exit(0);
