# tracks_outline.py <folder of tracks_mask.cjs, FINE=3> <folder of video pictures %05d.jpg> <game/play/tracks> [id ...]: the exact outlines of the five things, added to <id>.json as "poly" (the ellipses in "shapes" stay as they are).
# poly: for the pictures from, from+step, ... a list of closed outlines, each [x, y, x, y, ...]: x / 10000 is the share of the width, y / 10000 the share of the height. A tap wins if it is inside of one of them.
# The masks come from the film's own drawing of the thing, so nothing beside it counts. What she, the cat and the broom cover does not count. Holes in the thing are filled (windows, gaps between wheels); slits up to 5 px (of 960) are closed. Flowers: the pink band (tracks_hem.py).
import sys, os, re, json, base64, numpy as np, cv2
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
cv2.setNumThreads(1)                             # a second thread of cv2 here would hang the processes started below
from tracks_pan import THING
from tracks_more import MORE, mask, pick
EPS = 1.4                                        # an outline may leave the edge of the thing by so many px of 960
SMALL = 260                                      # px of 960x540: a piece smaller than this (a car far off) becomes a leaning box
def masks(f, w0=960):
    if not os.path.exists(f) and int(os.path.basename(f)[:-5]) % 2:   # an odd picture of the glow, found by its colour: only the rider is asked for, and that is where she was a picture before or is a picture later
        p, v = os.path.split(f); r, s, d = masks(f'{p}/{int(v[:-5]) - 1}.json'); return r, s, np.maximum(d, masks(f'{p}/{min(int(v[:-5]) + 1, 1126)}.json')[2])
    r = json.load(open(f)); a = np.frombuffer(base64.b64decode(r['scene']), np.uint8); h = int(round((len(a) * 9 / 16) ** .5)); w = len(a) // h
    z = lambda m: m if w >= w0 else cv2.resize(m, (960, 540), interpolation=cv2.INTER_NEAREST)
    return r, z(a.reshape(h, w)), z(np.frombuffer(base64.b64decode(r['rider']), np.uint8).reshape(h, w))
def outline(m, girl, eps=EPS, share=.012):
    h, w = m.shape; z = w / 960; e = lambda n: cv2.getStructuringElement(2, (max(1, int(round(n * z)) | 1),) * 2); P = 12
    m = cv2.copyMakeBorder(m.astype(np.uint8), P, P, P, P, cv2.BORDER_REPLICATE); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, e(5))
    c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); f = np.zeros_like(m); cv2.drawContours(f, c, -1, 1, -1); f = f[P:-P, P:-P]; f[girl > 0] = 0
    U = 4; f = cv2.resize(f, None, fx=U, fy=U, interpolation=cv2.INTER_NEAREST); c, _ = cv2.findContours(f, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); a = [cv2.contourArea(q) / U / U / z / z for q in c]; top = max(a, default=0); out = []   # finer grid: the outline runs along the edges of the pixels
    for q, s in sorted(zip(c, a), key=lambda t: -t[1]):
        if s < (12 if share else 30) or s < share * top: continue
        B = cv2.minAreaRect(q)
        if s < SMALL and B[1][0] * B[1][1] < 1.6 * s * (U * z) ** 2: q = np.clip(cv2.boxPoints(B), 0, [w * U, h * U])   # so small, and a box fits it: four corners
        else: q = cv2.approxPolyDP(q, eps * z * U, True)[:, 0].astype(float)
        if len(q) < 3: continue
        q[:, 0] = np.where(q[:, 0] >= w * U - 1, w * U, q[:, 0]); q[:, 1] = np.where(q[:, 1] >= h * U - 1, h * U, q[:, 1]); out.append([int(round(v)) for x, y in q for v in (x / w / U * 1e4, y / h / U * 1e4)])
    return out
CLIP = {'plane': {3105: 750, 3106: 760, 3107: 771, 3108: 781, 3109: 792, 3110: 802}}   # where a cloud still hides the rest (the masks know no clouds): nothing to the right of this column of 960
hid = lambda id, v: id == 'moon' and 3860 <= v <= 3992 or id == 'liner' and 1888 <= v <= 1930   # behind the houses; between the ship below the cliff and the great one: these pictures need no masks
def one(a):
    id, v, f, V = a
    if hid(id, v): return []
    r, s, d = masks(f)
    if id in MORE: return outline(mask(id, v, r, s, d, cv2.imread(f'{V}/{v:05d}.jpg') if id in ('glow', 'wave', 'balloons') else None), d, 1.6 if id in ('glow', 'wave') else EPS, 0 if id == 'balloons' else .012)
    m = np.isin(s, [int(i) for i, k in r['keys'].items() if k.startswith(THING[id]) and 'mirror' not in k]) & (d == 0); m[:, CLIP.get(id, {}).get(v, 960):] = 0
    if id == 'liner' and v > 2180: _, l = cv2.connectedComponents(m.astype(np.uint8)); m = m & np.isin(l, np.unique(l[:, -1]))   # the last of her at the right edge, not the specks in the sea
    if id == 'train' and v <= 348:   # far off she is a thin line behind trees: here the white steam over her counts too
        im = cv2.imread(f'{V}/{v:05d}.jpg'); w = np.zeros_like(m); w[195:243, 590:] = (im.min(2) > 178)[195:243, 590:]; w = cv2.morphologyEx(w.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); m = (m | cv2.morphologyEx(w, cv2.MORPH_CLOSE, np.ones((5, 15), np.uint8)) > 0) & (d == 0)
    return outline(m, d, EPS, 0 if id == 'driver' else .012)
def ellipses(p, K=3):   # the same place in a few ellipses, for the middle and as a fallback: the largest pieces, a long one is cut along its length
    from tracks_fit import em, start, ell
    m = cv2.resize(fill(p), (320, 180), interpolation=cv2.INTER_AREA) if p else np.zeros((180, 320), np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(m); o = []; top = max(st[1:, 4], default=0)
    if p and not top: q = np.array(p[0]).reshape(-1, 2) / 1e4; return [[round(float(v), 4) for v in (*q.mean(0), max(.002, np.ptp(q[:, 0]) / 2), max(.003, np.ptp(q[:, 1]) / 2), 0)]]
    for i in sorted(range(1, n), key=lambda i: -st[i, 4])[:K]:
        if st[i, 4] < .06 * top: continue
        y, x = np.nonzero(lab == i); P = np.stack([x + .5, y + .5], 1).astype(float); k = min(3 if n < 3 else 1, max(1, len(P) // 60)); P = P[::max(1, len(P) // 1500)]
        w, mu, C = em(P, *start(P, k), 12) if k > 1 else (np.ones(1), P.mean(0)[None], (np.cov(P.T) if len(P) > 2 else np.eye(2))[None])
        for a, b, c in zip(w, mu, C):
            if a > .02: e = ell(b, c, 1.8); o.append([round(float(v), 3) for v in (e[0] / 320, e[1] / 180, e[2] / 320, e[3] / 180)] + [round(float(e[4]))])
    return o
def fill(p, w=960, h=540):   # a list of outlines as a mask, for looking and measuring
    m = np.zeros((h, w), np.uint8)
    for q in p: cv2.fillPoly(m, [np.round(np.array(q).reshape(-1, 2) * [w / 1e4, h / 1e4] * 16).astype(np.int32)], 1, shift=4)
    return m
def put(T, id, a, step, P):
    f = f'{T}/{id}.json'
    j = 8 // step   # the ellipses (only for the middle, and where the outlines are missing) every 8th picture
    with Pool(2) as p: E = p.map(ellipses, P[::j])
    json.dump({'id': id, 'from': a, 'to': a + step * (len(P) - 1) + step - 1, 'step': step * j, 'shapes': E, 'poly': {'from': a, 'step': step, 'list': P}}, open(f, 'w'), separators=(',', ':')); n = [len(q) // 2 for p in P for q in p]
    print(id, a, 'to', a + step * (len(P) - 1), 'step', step, 'corners a picture', round(sum(n) / len(P), 1), 'without outline', [a + step * i for i, p in enumerate(P) if not p], os.path.getsize(f) // 1024, 'KB')
# from and until (first picture in which it no longer counts): as long as the eye can find the thing, also after the end of its clip. Same kind counts too: the white ship below the cliff, every racing car, hot-air balloons and sky lanterns.
SEEN = {'washing': (12, 205, 210), 'train': (228, 624, 692), 'glow': (856, 1095, 1128), 'flowers': (1244, 1440, 1562), 'liner': (1592, 2123, 2190), 'wave': (2348, 2420, 2480), 'plane': (3108, 3262, 3376), 'balloons': (3500, 3734, 3750), 'moon': (3656, 4046, 4131), 'driver': (4060, 4480, 4480)}   # from, B (the act begins), until
FAST = ('glow', 'liner', 'wave', 'balloons', 'driver')    # every 2nd picture, the glow every one (she flies past the flowers by more than their size in two); the others every 4th. Phones load all outlines at the start: the folder may hold 1.2 MB
OWN = {'washing': 'w', 'liner': 'l'}             # own folders of masks: <folder>w (farm that draws only the cloths), <folder>l (with the sea, from 2116 on without the storm sea)
if __name__ == '__main__':                       # STEP: see FAST; COARSE=<folder of masks 320x180, every 4th picture>: for every 4th picture, where the fine ones are not there yet
    D, V, T = sys.argv[1:4]; C = os.environ.get('COARSE')
    def F(id, v):
        p = f'{D}{OWN.get(id, "")}/{v}.json'; return p if os.path.exists(p) or not C else f'{C}/{v}.json'
    for id in sys.argv[4:] or SEEN:
        a, _, b = SEEN[id]; step = int(os.environ.get('STEP', 1 if id == 'glow' else 2 if id in FAST else 4)); a = -(-a // step) * step; vs = list(range(a, b, step)); no = [v for v in vs if not os.path.exists(F(id, v)) and not hid(id, v) and not (id == 'glow' and v % 2)]
        if no: print(id, 'masks missing', len(no), no[:4], no[-1]); continue
        if id == 'flowers':
            from tracks_hem import hem, W, H
            im = {}; mk = {}
            for v in vs:
                r, s, d = masks(F(id, v)); im[v] = cv2.imread(f'{V}/{v:05d}.jpg'); z = lambda m: cv2.resize((m > 0).astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST); mk[v] = (cv2.morphologyEx(z(s), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)), z(d))
            o = hem(im, mk); P = [outline(o[v], mk[v][1], 1.6) for v in vs]
        else:
            with Pool(2) as p: P = p.map(one, [(id, v, F(id, v), V) for v in vs])
        put(T, id, a, step, P)
