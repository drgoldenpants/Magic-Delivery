// sound_decode.mjs <folder with mp3> <out folder> [name ...]: what decodeAudioData in Chromium really gives of each mp3 (context 48 kHz), as <name>.f32 (left, then right). Prints rate, channels, samples.
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire('/')('playwright');
const [dir, out, ...names] = process.argv.slice(2);
const list = names.length ? names : fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4));
const b = await chromium.launch(), p = await b.newPage(); fs.mkdirSync(out, { recursive: true });
for (const n of list) {
  const r = await p.evaluate(async s => {
    const a = Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, d = await new OfflineAudioContext(2, 1, 48000).decodeAudioData(a);
    const f = new Uint8Array(new Float32Array([...Array(d.numberOfChannels).keys()].flatMap(c => [...d.getChannelData(c)])).buffer); let t = ''; for (let i = 0; i < f.length; i += 32768) t += String.fromCharCode(...f.subarray(i, i + 32768));
    return { rate: d.sampleRate, ch: d.numberOfChannels, n: d.length, data: btoa(t) };
  }, fs.readFileSync(path.join(dir, n + '.mp3')).toString('base64'));
  fs.writeFileSync(path.join(out, n + '.f32'), Buffer.from(r.data, 'base64')); console.log(n, r.rate, r.ch, r.n, (r.n / r.rate).toFixed(5));
}
await b.close();
