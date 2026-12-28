// sound/<clip>.mp3 in step with the picture, through WebAudio. No sound, no error.
var Shell = globalThis.Shell || (globalThis.Shell = {});

// Slow time makes everything deeper: without this the film only booms (values: game/notes/sound.md; but gain 0.62, not 0.75: with that flight_1, 3 and 6 went up to 1.14 and clipped)
Shell.slowChain = (ctx, out) => {
  const low = ctx.createBiquadFilter(), shelf = ctx.createBiquadFilter(), music = ctx.createGain();
  low.type = 'highpass'; low.frequency.value = 10; shelf.type = 'highshelf'; shelf.frequency.value = 900; shelf.gain.value = 0;
  music.connect(low); low.connect(shelf); shelf.connect(out);
  return { low, shelf, music };
};
Shell.slowSet = ({ low, shelf, music }, rate, t) => {
  const k = Math.max(0, Math.min(1, (1 - rate) / 0.6)), hurry = Math.max(0, Math.min(1, rate - 1)); // 0 at 1x, 1 at 0.4x
  low.frequency.setTargetAtTime(10 + 60 * k, t, 0.06); shelf.gain.setTargetAtTime(9 * k, t, 0.06); music.gain.setTargetAtTime((1 - 0.38 * Math.min(1, 1.5 * k)) * (1 - 0.7 * hurry), t, 0.06);
};

Shell.Sound = function (url) {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  const files = new Map(), buffers = new Map();
  const small = new Map(), UI = ['start', 'right', 'wrong', 'nothing', 'empty', 'clue', 'chow', 'chow_2', 'chow_3', 'done', 'buy', 'slow_in', 'slow_out'];
  let paced = 1, ctx = null, master, music, low, shelf, on = true, voice = null, want = [], bad = 0;

  function file(name) {
    if (!files.has(name)) files.set(name, fetch(url(name)).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
    return files.get(name);
  }
  const open = name => file(name).then(a => a && new Promise((ok, no) => { const p = ctx.decodeAudioData(a.slice(0), ok, no); p && p.catch && p.catch(no); }));
  function decode(name) {
    if (!ctx || buffers.has(name)) return;
    buffers.set(name, null);
    open(name).then(b => { if (b && buffers.has(name)) buffers.set(name, b); }).catch(() => {});
  }
  function stop(v, sec) {
    if (!v) return;
    const t = ctx.currentTime;
    v.gain.gain.cancelScheduledValues(t); v.gain.gain.setValueAtTime(v.gain.gain.value, t); v.gain.gain.linearRampToValueAtTime(0, t + sec);
    try { v.src.stop(t + sec + 0.02); } catch (e) {}
  }
  const placeOf = v => v.pos + (ctx.currentTime - v.t) * v.rate;
  return {
    get on() { return on; }, get running() { return !!ctx && ctx.state === 'running'; }, get off() { return voice && ctx ? voice.off : null; },
    // only from a tap
    unlock() {
      if (!AC) return;
      try {
        if (!ctx) {
          // iPhone: play like a video does, also with the ring switch on silent
          try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
          ctx = new AC();
          master = ctx.createGain(); master.gain.value = on ? 1 : 0; master.connect(ctx.destination);
          ({ low, shelf, music } = Shell.slowChain(ctx, master));
          want.forEach(decode);
          UI.forEach(n => open('ui_' + n).then(b => b && small.set(n, b)).catch(() => {}));
        }
        if (ctx.state !== 'running') { const p = ctx.resume(); p && p.catch(() => {}); }
      } catch (e) { ctx = null; }
    },
    has: n => small.has(n),
    preload() { UI.forEach(n => file('ui_' + n)); },
    set(v) { on = v; if (ctx) master.gain.setTargetAtTime(v ? 1 : 0, ctx.currentTime, 0.03); },
    sleep(s) { if (ctx) { const p = s ? ctx.suspend() : ctx.resume(); p && p.catch(() => {}); } },
    // the sounds of the next clips; the others are let go (a decoded minute is 23 MB)
    prepare(names) {
      want = names; names.forEach(file);
      for (const n of [...buffers.keys()]) if (!names.includes(n)) buffers.delete(n);
      names.forEach(decode);
    },
    // called all the time: what is on the screen, where, how fast. key changes with every start of a clip
    follow(key, name, sec, rate, moving) {
      if (!ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime, b = buffers.get(name), late = Math.min(0.3, ctx.outputLatency || ctx.baseLatency || 0);
      if (!moving) { if (voice) { stop(voice, 0.08); voice = null; } return; }
      if (paced !== rate) { paced = rate; Shell.slowSet({ low, shelf, music }, rate, t); }   // here and not below: a voice may be born at another pace
      if (voice && voice.key === key) {
        if (voice.rate !== rate) {
          voice.pos = placeOf(voice); voice.t = t; voice.rate = rate;
          voice.src.playbackRate.setTargetAtTime(rate, t, 0.03);
        }
        voice.off = placeOf(voice) - late - sec;
        bad = Math.abs(voice.off) > 0.09 ? bad + 1 : 0;
        if (bad < 12) return; // a fifth of a second long out of step: begin anew at the right place
      }
      bad = 0;
      if (voice) { stop(voice, 0.06); voice = null; }
      if (!b || sec + late >= b.duration - 0.02) return;
      const src = ctx.createBufferSource(), gain = ctx.createGain();
      src.buffer = b; src.playbackRate.value = rate; src.connect(gain); gain.connect(music);
      gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(1, t + 0.03);
      src.start(t, Math.max(0, sec + late));
      voice = { key, src, gain, pos: sec + late, t, rate, off: 0 };
    },
    // the sounds of the page itself, sound/ui_<name>.mp3: beside the film, not slowed
    ui(name) {
      if (!ctx || ctx.state !== 'running' || !on) return;
      const b = small.get(name);
      if (!b) return;
      const s = ctx.createBufferSource(); s.buffer = b; s.connect(master); s.start();
    }
  };
};
