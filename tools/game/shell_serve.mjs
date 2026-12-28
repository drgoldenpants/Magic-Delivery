// node tools/game/shell_serve.mjs [port 8123] [--rate <kB/s>] [--no-length] [--no-tracks]
// Serves game/play/ for tests like a plain host: no range requests unless `range` says so; where a track is missing the stand-ins of shell_standins.json.
import http from 'node:http'; import zlib from 'node:zlib'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../game/play');
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

export function standin(keys, step = 2) { // key pictures -> the format of the plan
  const from = keys[0][0], to = keys[keys.length - 1][0], shapes = [];
  for (let V = from; V <= to; V += step) {
    let i = 0; while (i < keys.length - 2 && keys[i + 1][0] <= V) i++;
    const [a, ...A] = keys[i], [b, ...B] = keys[i + 1], t = Math.min(1, (V - a) / (b - a));
    shapes.push(A.map((e, k) => e.map((x, j) => +(x + (B[k][j] - x) * t).toFixed(4))));
  }
  return { from, to, step, shapes };
}
// The options are read anew with every request, so a test may change them on the way:
//   range: 'ok' | 'wrong' (a part from another place) | 'refused' (416) | 'other' (the part of a changed file); shared: all loads share the rate
//   cut: {part of a name: bytes after which the connection breaks, once}; pack: gzip; dead: 'silent' (nothing comes, connections stay) | 'ends' (they break, no new ones); log: gets [name, Range, status, bytes sent] of every request
export function serve(o = {}) {
  const { port = 0, tracks = true, extra = '' } = o; let running = 0;
  const S = JSON.parse(fs.readFileSync(path.join(here, 'shell_standins.json')));
  const srv = http.createServer(async (q, r) => {
    const { rate = 0, length = true, gone = [] } = o, still = async () => { while (o.dead === 'silent') await new Promise(z => setTimeout(z, 50)); if (o.dead) r.destroy(); };
    await still(); if (r.destroyed) return;
    const p = path.normalize(decodeURIComponent(q.url.split(/[?#]/)[0])).replace(/^\/+/, '') || 'index.html';
    let f = path.join(root, p);
    if (extra && (fs.existsSync(path.join(extra, p)) || /^media_s\//.test(p) && fs.existsSync(path.join(extra, 'media')))) f = path.join(extra, p); // own clips: never the real small set beside them
    const id = (p.match(/^tracks\/(\w+)\.json$/) || [])[1];
    if (id && tracks && S[id] && !fs.existsSync(f)) {
      const j = id === 'other' ? Object.fromEntries(Object.entries(S.other).map(([n, k]) => [n, standin(k)])) : { id, ...standin(S[id]) };
      r.writeHead(200, { 'content-type': 'application/json' }); return r.end(JSON.stringify(j));
    }
    if (id && !tracks) { r.writeHead(404); return r.end(); }
    if (!f.startsWith(root) && !(extra && f.startsWith(extra)) || gone.some(g => p.includes(g)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('not here'); }
    let b = fs.readFileSync(f), status = 200; const h = { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store', etag: '"1"' }, m = o.range && /^bytes=(\d+)-$/.exec(q.headers.range || '');
    if (o.pack && /mp4$/.test(f)) { b = zlib.gzipSync(b); h['content-encoding'] = 'gzip'; }
    if (m && o.range === 'refused') { status = 416; b = Buffer.alloc(0); }
    else if (m) { const from = o.range === 'wrong' ? 0 : +m[1]; status = 206; h['content-range'] = `bytes ${from}-${b.length - 1}/${b.length}`; if (o.range === 'other') h.etag = '"2"'; b = b.subarray(from); }
    if (length) h['content-length'] = b.length;
    const line = [p, q.headers.range || '', status, 0], cut = Object.keys(o.cut || {}).find(k => p.includes(k)); o.log && o.log.push(line);
    r.writeHead(status, h);
    if (!rate && !cut) { line[3] = b.length; return r.end(b); }
    running++; const end = cut ? o.cut[cut] : Infinity; if (cut) delete o.cut[cut];
    for (let i = 0; i < b.length && !r.destroyed;) {
      const n = Math.min(Math.max(1024, Math.round((rate || 20000) * 50 / (o.shared ? running : 1))), end - i);
      r.write(b.subarray(i, i + n)); i += n; line[3] = Math.min(i, b.length); await new Promise(z => setTimeout(z, 50)); await still();
      if (i >= end) r.destroy();
    }
    running--; r.destroyed || r.end();
  });
  return new Promise(ok => srv.listen(port, '127.0.0.1', () => ok({ port: srv.address().port, close: () => { srv.closeAllConnections(); srv.close(); } })));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), i = a.indexOf('--rate');
  const s = await serve({ port: +a.find(x => /^\d+$/.test(x) && a[a.indexOf(x) - 1] !== '--rate') || 8123, rate: i < 0 ? 0 : +a[i + 1], length: !a.includes('--no-length'), tracks: !a.includes('--no-tracks') });
  console.log(`http://127.0.0.1:${s.port}/#debug`);
}
