#!/usr/bin/env python3
"""Where may a slip of paper lie? Measures rectangles over the picture against the click tracks of the five things.
python3 tools/game/look_place.py            map of the picture: share of the time a thing lies there (all rounds together, the worst one), in per cent
python3 tools/game/look_place.py x y w h    one rectangle (shares of width and height): per round the largest share of the thing under it / share of the time more than half of it is"""
import json, math, os, sys, numpy as np
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../game/play/'); NX, NY = 96, 54
X, Y = np.meshgrid((np.arange(NX) + .5) / NX, (np.arange(NY) + .5) / NY); M = {}
for r in json.load(open(P + 'stage1.json'))['rounds']:
    d = json.load(open(P + f"tracks/{r['id']}.json")); L = []
    for k, l in enumerate(d['shapes']):
        if not r['from'] <= d['from'] + k * d['step'] < r['B']: continue
        m = np.zeros((NY, NX), bool)
        for x, y, rx, ry, g in l:
            t = math.radians(g); p = (X - x) * 16; q = (Y - y) * 9
            m |= ((p * math.cos(t) + q * math.sin(t)) / (rx * 16)) ** 2 + ((-p * math.sin(t) + q * math.cos(t)) / (ry * 9)) ** 2 <= 1
        if m.any(): L.append(m)
    M[r['id']] = np.array(L)
if len(sys.argv) > 4:
    x, y, w, h = map(float, sys.argv[1:5]); a = (X > x) & (X < x + w) & (Y > y) & (Y < y + h)
    for k, m in M.items(): s = (m & a).sum((1, 2)) / m.sum((1, 2)); print(f'{k:8} {s.max():5.0%} {(s > .5).mean():5.0%}')
else:
    H = np.max([m.mean(0) for m in M.values()], 0).reshape(18, 3, 32, 3).max((1, 3))
    print('\n'.join(' '.join(f'{v * 100:2.0f}' if v else ' .' for v in r) for r in np.minimum(H, .99)))
