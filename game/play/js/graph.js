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
  // the things whose B lies in this piece after its picture `pic`; the last possible B is the end of the piece
  const inside = (c, pic = -1) => isFlight(c) ? rounds.filter(r => r.B > clips[c].from + pic && r.B > clips[c].from && r.B <= end(c)) : [];
  // the clip beside the film that is played at B if the thing was tapped (or not); null: nothing but the film
  function act(r, tapped) {
    const n = tapped ? r === last ? null : 'do_' + r.id : r === last ? 'pass_' + r.id : null;
    return n && side(n) && pieceAt(r.B - 1) ? n : null;
  }
  // Where clip c, now at picture `pic`, is left and what comes then: {n: pictures of it that are played, to: the place, null = the flight is over}.
  // At the first B ahead with an act, in the middle of the piece or at its end; else it plays to its end.
  // hit(r): was it tapped in this flight? playable: may this side clip be taken now? (a flight does not wait for one)
  function exit(c, pic = 0, hit = () => false, playable = () => true) {
    for (const r of inside(c, pic)) { const a = act(r, hit(r)); if (a && playable(a)) return { n: r.B - clips[c].from, to: a, round: r }; }
    return { n: len(c), to: c === finale ? null : c === 'start_loop' ? has('start_go') ? 'start_go' : flights[0] : isFlight(c) ? from(end(c)) : clips[c].join ? from(clips[c].join) : flights[0] /* home, start_go */ };
  }
  const film = c => exit(c, 0, undefined, () => false).to; // what comes after c in any case
  // The clips that will be needed from here on, the nearest first; the film before what may lie beside it. open(r): may this thing still be delivered?
  // roomy(acts, film): in the piece that runs now, do these acts and then the film after it all come in time? Only then an act goes before the film,
  // also one that is sure to be played. acts: [{clip, r, sure}], in the order of their B
  function ahead(c, pic, hit, open, again, roomy = () => false) {
    const list = [], add = x => { if (x && !list.includes(x)) list.push(x); };
    if (again) add(c); // the loop comes again until Start
    for (let k = 0; k < 30 && c; k++) {
      const next = film(c), clip = next && Shell.split(next).clip, acts = [];
      for (const r of inside(c, pic)) for (const sure of [true, false]) { const a = act(r, sure ? hit(r) : true); if (a && (sure || (!hit(r) && open(r)))) acts.push({ clip: a, r, sure }); }
      let n = 0; while (!k && n < acts.length && roomy(acts.slice(0, n + 1), clip)) add(acts[n++].clip);
      add(clip); for (const sure of [true, false]) for (const a of acts) if (a.sure === sure) add(a.clip);
      c = clip; pic = next ? Shell.split(next).at : 0;
    }
    return list;
  }
  // after the flight: she comes out of the portal to the beginning. Not with a stand-in
  const again = () => has('home') && !clips.home.standin ? 'home' : has('start_go') ? 'start_go' : flights[0];
  return { clips, rounds, flights, finale, fit, has, isFlight, len, end, pieceAt, from, side, act, until, inside, exit, film, ahead, again, miss: c => missing.add(c) };
};
