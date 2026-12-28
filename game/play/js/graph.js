// Which clip follows which (game/PLAN2.md, "One flight, always whole"). No DOM in here: tools/game/shell_graph.mjs tests it in node.
// A place on the way is a clip, or a clip from one of its pictures on: "flight_3", "flight_3@102".
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.split = key => { const [clip, at] = key.split('@'); return { clip, at: +at || 0 }; };

Shell.Graph = function (stage) {
  const clips = stage.clips, rounds = stage.rounds, missing = new Set();
  const flights = Object.keys(clips).filter(c => /^flight_/.test(c)).sort((a, b) => clips[a].from - clips[b].from);
  const has = c => !!clips[c] && !missing.has(c);
  const isFlight = c => flights.includes(c);
  const len = c => clips[c].n;
  const end = c => clips[c].from + clips[c].n;
  const finale = flights.find(c => clips[c].from === stage.finale.from);
  const pieceAt = V => flights.find(c => V >= clips[c].from && V < end(c));
  // the last 172 pictures: black round the cat, who writes the title. Over 55 of them the view goes from covering the window to the whole picture (view.js)
  const E = stage.finale.to, fit = E - stage.finale.from > 600 ? [E - 172, E - 117] : null;
  const last = rounds[rounds.length - 1];
  // the flight from film picture V on
  const from = V => { const c = pieceAt(V); return c ? c + (V > clips[c].from ? '@' + (V - clips[c].from) : '') : null; };
  // a clip beside the film that leads back into it; one without `join` is of the old kind and is not played
  const side = c => has(c) && clips[c].join > 0 && !!pieceAt(clips[c].join);
  // B: end of the time in which a right tap leads to the act; until (optional, not before B): end of the time in which the thing counts at all
  const until = r => Math.max(r.B, r.until || 0);
  // the thing whose B is the end of this clip
  const roundAt = c => isFlight(c) ? rounds.find(r => r.B === end(c)) : undefined;
  // what is played after c if its thing was tapped (or not); null: nothing but the film
  function act(c, tapped) {
    const r = roundAt(c); if (!r) return null;
    const n = tapped ? r === last ? null : 'do_' + r.id : r === last ? 'pass_' + r.id : null;
    return n && side(n) ? n : null;
  }
  // The place after c, null = the flight is over. playable: may this side clip be taken now? (a flight does not wait for one)
  function next(c, tapped, playable = () => true) {
    if (c === finale) return null;
    if (c === 'start_loop') return has('start_go') ? 'start_go' : flights[0];
    if (isFlight(c)) { const a = act(c, tapped); return a && playable(a) ? a : from(end(c)); }
    if (clips[c] && clips[c].join) return from(clips[c].join);
    return flights[0]; // home, start_go
  }
  // The clips that will be needed from here on, the nearest first; the film before what may lie beside it. open(r): may this thing still be delivered?
  function ahead(c, tapped, open, again) {
    const list = [], add = x => { if (x && !list.includes(x)) list.push(x); };
    if (again) add(c); // the loop comes again until Start
    for (let k = 0; k < 30 && c; k++) {
      const r = roundAt(c), yes = act(c, true), no = act(c, false), film = next(c, false, () => false);
      if (yes && tapped) add(yes);
      if (no && !tapped) add(no);
      if (film) add(Shell.split(film).clip);
      if (yes && !tapped && open(r)) add(yes);
      c = film && Shell.split(film).clip; tapped = false;
    }
    return list;
  }
  // after the flight: she comes out of the portal to the beginning. Not with a stand-in
  const again = () => has('home') && !clips.home.standin ? 'home' : has('start_go') ? 'start_go' : flights[0];
  return { clips, rounds, flights, finale, fit, has, isFlight, len, end, pieceAt, from, side, act, until, roundAt, next, ahead, again, miss: c => missing.add(c) };
};
