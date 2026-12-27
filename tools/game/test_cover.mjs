// What lies over the thing? Puts up strip, letter (first try, second try), toast and Faster on every size and measures them against the click tracks:
// node tools/game/test_cover.mjs [out.json] [sizes]. Share of the thing's area under each, per picture; and how long. About a minute
import fs from 'node:fs'; import { open, serve, S, T, SIZES, at } from './test_lib.mjs';
const out = process.argv[2], sizes = (process.argv[3] || Object.keys(SIZES).join()).split(','), s = await serve(), res = [];
const share = (l, b, W, H) => { let a = 0, u = 0; for (let i = 0; i < 48; i++) for (let j = 0; j < 27; j++) { const x = (i + .5) / 48 * W, y = (j + .5) / 27 * H; if (l.some(([ex, ey, rx, ry, d]) => { const t = d * Math.PI / 180, p = x - ex * W, q = y - ey * H, m = p * Math.cos(t) + q * Math.sin(t), n = -p * Math.sin(t) + q * Math.cos(t); return (m / (rx * W)) ** 2 + (n / (ry * H)) ** 2 <= 1; })) { a++; if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) u++; } } return a ? u / a : 0; };
await Promise.all([0, 1].map(async lane => { for (const size of sizes.filter((_, i) => i % 2 === lane)) {
  const g = await open({ size, url: `http://127.0.0.1:${s.port}/`, hash: '#debug' }), p = g.p; await p.evaluate(() => MD.start()); await g.until(() => MD.clip === 'flight_1');
  for (let i = 0; i < 5; i++) for (const tries of [0, 1]) {
    const r = S.rounds[i];
    const m = await p.evaluate(async ([i, tries, V, wrong]) => {
      const z = ms => new Promise(r => setTimeout(r, ms)), $ = q => document.querySelector(q), st = $('.stage').getBoundingClientRect();
      const b = q => { const e = $(q); if (!e || e.hidden || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return { x: r.x - st.x, y: r.y - st.y, w: r.width, h: r.height }; };
      MD.setRound(i); MD.to(V); await z(500); while (MD.V < V) await z(50); MD.player.pause(true); await z(60);
      const o = { stage: { w: st.width, h: st.height } }; for (const e of document.querySelectorAll('.card,.strip,.toast')) e.style.animation = 'none';
      o.strip = b('.strip'); o.stamps = b('.found'); o.fast = (() => { $('.btn.fast').hidden = false; const q = b('.btn.fast'); $('.btn.fast').hidden = true; return q; })();
      for (const q of ['.btn.sound', '.btn.full', '.btn.home']) o[q.slice(5)] = b(q);
      $('.strip').click(); await z(30); if (tries) { $('.card .hint').hidden = false; $('.card .hint').textContent = MD.graph.rounds[i].hint; } await z(80); o.card = b('.card');
      const c = $('.card'); o.cardcut = c.scrollHeight > c.clientHeight + 1; const cr = c.getBoundingClientRect(); o.cardout = cr.top < 0 || cr.bottom > innerHeight || cr.right > innerWidth;
      c.click(); const t = $('.toast'); t.textContent = wrong; t.hidden = false; await z(30); o.toast = b('.toast'); t.hidden = true; MD.player.pause(false); return o;
    }, [i, tries, r.from - 6, S.wrong.concat(Object.values(S.others)).sort((a, b) => b.length - a.length)[0]]);
    const W = m.stage.w, H = m.stage.h;
    for (const what of ['strip', 'stamps', 'fast', 'sound', 'full', 'home', 'card', 'toast']) { if (!m[what] || (tries && what !== 'card')) continue; let max = 0, sum = 0, n = 0, half = 0, most = 0; for (let V = r.from; V < r.B; V += 4) { const l = at(r.id, V); if (!l.length) continue; const q = share(l, m[what], W, H); n++; sum += q; if (q > max) { max = q; most = V; } if (q > .5) half++; } if (max > .02) res.push({ size, id: r.id, what: what + (what === 'card' && tries ? '+hint' : ''), max: +max.toFixed(2), atV: most, mean: +(sum / n).toFixed(2), halfTime: +(half / n).toFixed(2) }); }
    if (m.cardcut || m.cardout) res.push({ size, id: r.id, what: 'card' + (tries ? '+hint' : '') + (m.cardcut ? ' text cut' : '') + (m.cardout ? ' outside window' : '') });
  }
  await g.close(); } }));
for (const r of res) console.log(Object.values(r).join('  ')); if (out) fs.writeFileSync(out, JSON.stringify(res)); s.close(); process.exit(0);
