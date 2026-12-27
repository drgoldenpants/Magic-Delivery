// sound/<clip>.mp3 in step with the picture, through WebAudio. No sound, no error.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Sound = function (url) {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  const files = new Map(), buffers = new Map();
  let ctx = null, master, music, soft, on = true, voice = null, want = [], bad = 0;

  function file(name) {
    if (!files.has(name)) files.set(name, fetch(url(name)).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null));
    return files.get(name);
  }
  function decode(name) {
    if (!ctx || buffers.has(name)) return;
    buffers.set(name, null);
    file(name).then(a => a && new Promise((ok, no) => { const p = ctx.decodeAudioData(a.slice(0), ok, no); p && p.catch && p.catch(no); }))
      .then(b => { if (b && buffers.has(name)) buffers.set(name, b); }).catch(() => {});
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
          soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 20000; soft.connect(master);
          music = ctx.createGain(); music.connect(soft);
          want.forEach(decode);
        }
        if (ctx.state !== 'running') { const p = ctx.resume(); p && p.catch(() => {}); }
      } catch (e) { ctx = null; }
    },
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
      if (voice && voice.key === key) {
        if (voice.rate !== rate) {
          voice.pos = placeOf(voice); voice.t = t; voice.rate = rate;
          voice.src.playbackRate.setTargetAtTime(rate, t, 0.03);
          const fast = Math.max(0, Math.min(1, rate - 1)); // while hurrying it is far away and dull
          music.gain.setTargetAtTime(1 - 0.7 * fast, t, 0.12); soft.frequency.setTargetAtTime(fast ? 1400 : 20000, t, 0.12);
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
    // small sounds of the page itself
    ding(kind) {
      if (!ctx || ctx.state !== 'running' || !on) return;
      const t = ctx.currentTime;
      const notes = kind === 'right' ? [[1318.5, 0, .16], [1760, .09, .14], [2637, .18, .1]] : [[392, 0, .07], [349.2, .07, .05]];
      for (const [f, at, g] of notes) {
        const s = ctx.createOscillator(), a = ctx.createGain(), len = kind === 'right' ? 1.1 : 0.22;
        s.type = 'sine'; s.frequency.value = f; s.connect(a); a.connect(master);
        a.gain.setValueAtTime(0, t + at); a.gain.linearRampToValueAtTime(g, t + at + 0.008); a.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
        s.start(t + at); s.stop(t + at + len + 0.05);
      }
    }
  };
};
