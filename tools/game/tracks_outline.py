# tracks_outline.py <folder of tracks_mask.cjs, FINE=3> <folder of video pictures %05d.jpg> <game/play/tracks> [id ...]: the exact outlines of the five things, added to <id>.json as "poly" (the ellipses in "shapes" stay as they are).
# poly: for the pictures from, from+step, ... a list of closed outlines, each [x, y, x, y, ...]: x / 10000 is the share of the width, y / 10000 the share of the height. A tap wins if it is inside of one of them.
# The masks come from the film's own drawing of the thing, so nothing beside it counts. What she, the cat and the broom cover does not count. Holes in the thing are filled (windows, gaps between wheels); slits up to 5 px (of 960) are closed. Flowers: the pink band (tracks_hem.py).
import sys, os, re, json, base64, numpy as np, cv2
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tracks_pan import THING
from tracks_more import MORE, mask, pick
EPS = 1.1                                        # an outline may leave the edge of the thing by so many px of 960
def masks(f, w0=960):
    r = json.load(open(f)); a = np.frombuffer(base64.b64decode(r['scene']), np.uint8); h = int(round((len(a) * 9 / 16) ** .5)); w = len(a) // h
    z = lambda m: m if w >= w0 else cv2.resize(m, (960, 540), interpolation=cv2.INTER_NEAREST)
    return r, z(a.reshape(h, w)), z(np.frombuffer(base64.b64decode(r['rider']), np.uint8).reshape(h, w))
def outline(m, girl, eps=EPS):
    h, w = m.shape; z = w / 960; e = lambda n: cv2.getStructuringElement(2, (max(1, int(round(n * z)) | 1),) * 2); P = 12
    m = cv2.copyMakeBorder(m.astype(np.uint8), P, P, P, P, cv2.BORDER_REPLICATE); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, e(5))
    c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); f = np.zeros_like(m); cv2.drawContours(f, c, -1, 1, -1); f = f[P:-P, P:-P]; f[girl > 0] = 0
    U = 4; f = cv2.resize(f, None, fx=U, fy=U, interpolation=cv2.INTER_NEAREST); c, _ = cv2.findContours(f, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); a = [cv2.contourArea(q) / U / U / z / z for q in c]; top = max(a, default=0); out = []   # finer grid: the outline runs along the edges of the pixels
    for q, s in sorted(zip(c, a), key=lambda t: -t[1]):
        if s < 12 or s < .012 * top: continue
        q = cv2.approxPolyDP(q, eps * z * U, True)[:, 0].astype(float)
        if len(q) < 3: continue
        q[:, 0] = np.where(q[:, 0] >= w * U - 1, w * U, q[:, 0]); q[:, 1] = np.where(q[:, 1] >= h * U - 1, h * U, q[:, 1]); out.append([int(round(v)) for x, y in q for v in (x / w / U * 1e4, y / h / U * 1e4)])
    return out
CLIP = {'plane': {3105: 750, 3106: 760, 3107: 771, 3108: 781, 3109: 792, 3110: 802}}   # where a cloud still hides the rest (the masks know no clouds): nothing to the right of this column of 960
hid = lambda id, v: id == 'moon' and 3860 <= v <= 3992   # behind the houses: these pictures need no masks
def one(a):
    id, v, f, V = a
    if hid(id, v): return []
    r, s, d = masks(f)
    if id in MORE: return outline(mask(id, v, r, s, d, cv2.imread(f'{V}/{v:05d}.jpg') if id in ('glow', 'wave') else None), d, 1.6 if id in ('glow', 'wave') else EPS)
    m = np.isin(s, [int(i) for i, k in r['keys'].items() if k.startswith(THING[id][2]) and 'mirror' not in k]) & (d == 0); m[:, CLIP.get(id, {}).get(v, 960):] = 0; return outline(m, d)
def ellipses(p, K=5):   # the same place in a few ellipses, for the middle and as a fallback: the largest pieces, a long one is cut along its length
    from tracks_fit import em, start, ell
    m = cv2.resize(fill(p), (320, 180), interpolation=cv2.INTER_AREA) if p else np.zeros((180, 320), np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(m); o = []; top = max(st[1:, 4], default=0)
    if p and not top: q = np.array(p[0]).reshape(-1, 2) / 1e4; return [[round(float(v), 4) for v in (*q.mean(0), max(.002, np.ptp(q[:, 0]) / 2), max(.003, np.ptp(q[:, 1]) / 2), 0)]]
    for i in sorted(range(1, n), key=lambda i: -st[i, 4])[:K]:
        if st[i, 4] < .06 * top: continue
        y, x = np.nonzero(lab == i); P = np.stack([x + .5, y + .5], 1).astype(float); k = min(4 if n < 4 else 2, max(1, len(P) // 60)); P = P[::max(1, len(P) // 1500)]
        w, mu, C = em(P, *start(P, k), 12) if k > 1 else (np.ones(1), P.mean(0)[None], (np.cov(P.T) if len(P) > 2 else np.eye(2))[None])
        for a, b, c in zip(w, mu, C):
            if a > .02: e = ell(b, c, 1.8); o.append([round(float(v), 4) for v in (e[0] / 320, e[1] / 180, e[2] / 320, e[3] / 180)] + [round(float(e[4]), 1)])
    return o
def fill(p, w=960, h=540):   # a list of outlines as a mask, for looking and measuring
    m = np.zeros((h, w), np.uint8)
    for q in p: cv2.fillPoly(m, [np.round(np.array(q).reshape(-1, 2) * [w / 1e4, h / 1e4] * 16).astype(np.int32)], 1, shift=4)
    return m
def put(T, id, a, step, P):
    f = f'{T}/{id}.json'
    with Pool(2) as p: E = p.map(ellipses, P)
    json.dump({'id': id, 'from': a, 'to': a + step * (len(P) - 1) + step - 1, 'step': step, 'shapes': E, 'poly': {'from': a, 'step': step, 'list': P}}, open(f, 'w'), separators=(',', ':')); n = [len(q) // 2 for p in P for q in p]
    print(id, a, 'to', a + step * (len(P) - 1), 'step', step, 'corners a picture', round(sum(n) / len(P), 1), 'without outline', [a + step * i for i, p in enumerate(P) if not p], os.path.getsize(f) // 1024, 'KB')
if __name__ == '__main__':
    D, V, T = sys.argv[1:4]
    for id in sys.argv[4:] or [*THING, 'flowers', *MORE]:
        a, b = MORE[id] if id in MORE else THING[id][:2] if id in THING else (1242, 1439); F = lambda v: f'{D}w/{v}.json' if id == 'washing' else f'{D}/{v}.json'; vs = [v for v in range(a, b + 1) if os.path.exists(F(v)) or hid(id, v)]; step = next((n for n in (1, 2, 4) if set(range(-(-a // n) * n, b - n + 1, n)) <= set(vs)), 2); a = next((v for v in vs if v % step == 0), a) if step > 1 else a; vs = [v for v in vs if (v - a) % step == 0]
        if not vs or vs != list(range(a, vs[-1] + 1, step)) or vs[-1] < b - 4: print(id, 'masks missing'); continue
        if id == 'flowers':
            from tracks_hem import hem, W, H
            im = {}; mk = {}
            for v in vs:
                r, s, d = masks(F(v)); im[v] = cv2.imread(f'{V}/{v:05d}.jpg'); z = lambda m: cv2.resize((m > 0).astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST); mk[v] = (cv2.morphologyEx(z(s), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)), z(d))
            o = hem(im, mk); P = [outline(o[v], mk[v][1], 1.6) for v in vs]
        else:
            with Pool(2) as p: P = p.map(one, [(id, v, F(v), V) for v in vs])
        put(T, id, a, step, P)
