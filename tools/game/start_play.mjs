// Plays the beginning of the game like a person: start page over the seam of the loop, Start with a real tap, the way onto the broom, into the flight.
//   node tools/game/start_play.mjs <size> <out folder> [seconds on the start page, default 17]     needs test_lib.mjs and the clips in game/play/media
// Writes stills, and says: pictures left out or held too long, difference over the joins against the neighbours, the wait from the tap to the film.
import fs from 'node:fs'; import { open, serve, S } from './test_lib.mjs';
const [, , size = 'd1440', out = '.', secs = '17'] = process.argv; fs.mkdirSync(out, { recursive: true });
const s = await serve(), g = await open({ size, url: `http://127.0.0.1:${s.port}/` }), shot = n => g.p.screenshot({ path: `${out}/${size}_${n}.png` });
await g.p.waitForTimeout(700); await shot('1_start'); await g.p.waitForTimeout(secs * 1000);
const before = await g.now(), t0 = await g.p.evaluate(() => performance.now()); const ok = await g.press('.btn.start'); console.log(size, 'Start pressed', ok, 'at loop picture', before.pic);
await g.p.waitForTimeout(600); await shot('2_tapped');
await g.until(() => REC.now && REC.now.clip === 'start_go'); const t1 = await g.p.evaluate(() => performance.now()); console.log('start_go begins', Math.round(t1 - t0), 'ms after the tap');
for (const n of [25, 60, 110]) { await g.until(n => REC.now.clip !== 'start_go' || REC.now.pic >= n, n); await shot('3_go' + n); }
await g.until(() => REC.now.clip === 'flight_1' && REC.now.pic >= 5); console.log('film begins', Math.round(await g.p.evaluate(() => performance.now()) - t0), 'ms after the tap'); await shot('4_flight'); await g.until(() => REC.now.pic >= 60); await shot('5_flight60');
const R = await g.rec(), P = R.pics;
for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (a[1] !== b[1] || b[2] < a[2]) { const d = q => q.map(x => x[4]).join(' '); console.log(`join ${a[1]}:${a[2]} -> ${b[1]}:${b[2]}  ${b[0] - a[0]} ms  difference ${b[4]}  before: ${d(P.slice(i - 5, i))}  after: ${d(P.slice(i + 1, i + 6))}  speed ${a[5]}`); } }
const n1 = P.filter((p, i) => i && P[i - 1][1] === p[1] && p[5] === 1), skip = P.filter((p, i) => i && P[i - 1][1] === p[1] && p[5] === 1 && p[2] - P[i - 1][2] > 1).length, slow = P.filter((p, i) => i && p[0] - P[i - 1][0] > 70).length;
console.log('pictures', n1.length, 'left out in', skip, 'places; held over 70 ms:', slow, '; stalls', JSON.stringify(R.stalls), '; errors', JSON.stringify(g.errs.concat(R.errs)));
for (const [c, n, t, d] of R.thumbs) if (/start|flight_1/.test(c)) fs.writeFileSync(`${out}/${size}_j_${String(t).padStart(7, '0')}_${c}_${n}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
await g.close(); s.close(); process.exit(0);
