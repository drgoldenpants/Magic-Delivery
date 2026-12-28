// Which clip follows which (game/PLAN.md, "The game"). No DOM in here: tools/game/shell_graph.mjs tests it in node.
var Shell = globalThis.Shell || (globalThis.Shell = {});

Shell.Graph = function (stage) {
  const clips = stage.clips, rounds = stage.rounds, missing = new Set();
  const flights = Object.keys(clips).filter(c => /^flight_/.test(c)).sort((a, b) => clips[a].from - clips[b].from);
  const has = c => !!clips[c] && !missing.has(c);
  const isFlight = c => flights.includes(c);
  const len = c => clips[c].n;
  const end = c => clips[c].from + clips[c].n;
  const finale = flights.find(c => clips[c].from === stage.finale.from);
  const pieceAt = V => flights.find(c => V >= clips[c].from && V < end(c));

  // Does the way part at the end of this clip, in this round?
  const isBranch = (c, round) => isFlight(c) && !!rounds[round] && end(c) === rounds[round].B;

  // The clip after c, whether we have it or not; null = the stage is over.
  function plain(c, round, tapped) {
    if (c === 'start_loop') return 'start_go';
    if (c === finale) return null;
    if (isBranch(c, round)) {
      if (!tapped) return 'miss_' + rounds[round].id;
      return round === rounds.length - 1 ? finale : 'do_' + rounds[round].id;
    }
    if (isFlight(c)) return pieceAt(end(c)) || 'home';
    if (/^(do|miss)_/.test(c)) return 'home';
    return flights[0]; // home, start_go
  }
  // The same with everything left out that is not there.
  function next(c, round, tapped) {
    for (let k = 0; k < 9; k++) {
      c = plain(c, round, tapped);
      if (c === null || has(c)) return c;
    }
    return null;
  }
  // What will be needed from here on, the nearest first: at a parting both ways.
  function ahead(c, round, tapped, waiting) {
    const list = [], add = x => { if (x && !list.includes(x)) list.push(x); };
    if (waiting) add(c); // the loop comes again until Start
    for (let k = 0; k < 60 && c; k++) {
      const part = isBranch(c, round);
      if (part && !tapped) {
        const m = next(c, round, false), t = next(c, round, true);
        add(m); add(t); add(next(t || m, round + 1, false));
        if (t === finale) { // missed here: the same way once more, all of it
          for (let x = m; x && !isBranch(x, round); x = next(x, round, false)) add(x);
        }
        c = t; round++;
      } else {
        c = next(c, round, tapped);
        if (part) round++;
        add(c);
      }
      tapped = false;
      if (round > rounds.length) break;
    }
    return list;
  }
  return { clips, rounds, flights, finale, has, isFlight, len, end, pieceAt, isBranch, next, ahead, miss: c => missing.add(c) };
};
