// The same join many times, for faults that come and go:  node tools/game/test_often.mjs <finale|plain|home> <times> [size]
// finale: does "Stage complete" come at the beginning of flight_6?  plain/home: does the clip after the next one start to run far too early?
import { open, serve } from './test_lib.mjs'; const [, , kind = 'finale', times = 12, size = 'd1440'] = process.argv;
const s = await serve(), g = await open({ size, url: `http://127.0.0.1:${s.port}/`, hash: '#debug', init: () => { // who called? the player's own timer or its picture loop
  const st = window.setTimeout; window.TIMER = 0; window.LATE = []; window.setTimeout = (f, ms, ...a) => st(() => { window.TIMER++; const c = document.querySelector('video.is-front'), d = document.querySelector('.game') && document.querySelector('.game').dataset.state; f(...a); const e = document.querySelector('.game') && document.querySelector('.game').dataset.state; if (d === 'play' && e === 'done') window.LATE.push('done came out of a setTimeout of ' + (+ms).toFixed(1) + ' ms'); window.TIMER--; }, ms); } });
const p = g.p; await p.evaluate(() => MD.start()); await g.until(() => MD.clip === 'flight_1'); let bad = 0; const lines = [];
for (let k = 0; k < +times; k++) {
  const r = await p.evaluate(async kind => { const raf = () => new Promise(r => requestAnimationFrame(r)); const [a, at, b, round] = kind === 'finale' ? ['flight_5', 1165, 'flight_6', 4] : kind === 'home' ? ['flight_1', 580, 'home', 0] : ['flight_1', 580, 'flight_2', 4];
    LATE.length = 0; MD.setRound(round); MD.jump(a, at + Math.floor(Math.random() * 8)); while (MD.clip !== a || MD.pic < at) await raf(); if (kind === 'finale') MD.tapThing();
    while (MD.clip === a) await raf(); const t = performance.now(); let early = null; while (performance.now() - t < 700) { await raf(); for (const v of document.querySelectorAll('video:not(.is-front)')) if (!v.paused && v.currentTime > .1 && performance.now() - t > 400) early = +v.currentTime.toFixed(2); if (MD.state === 'done' && MD.pic < 900) { early = 'STAGE COMPLETE at picture ' + MD.pic; break; } } return { clip: MD.clip, early, late: LATE.slice() }; }, kind);
  if (r.early !== null) { bad++; lines.push(`${k}: ${r.clip} ${r.early} ${r.late}`); }
}
console.log(`${kind} ${size}: ${bad} of ${times} wrong\n  ${lines.slice(0, 6).join('\n  ')}`, g.errs); await g.close(); s.close(); process.exit(0);
