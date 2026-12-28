# tracks_outline.py <folder of tracks_mask.cjs, FINE=3> <folder of video pictures %05d.jpg> <game/play/tracks> [id ...]: the exact outlines of the five things, added to <id>.json as "poly" (the ellipses in "shapes" stay as they are).
# poly: for the pictures from, from+step, ... a list of closed outlines, each [x, y, x, y, ...]: x / 10000 is the share of the width, y / 10000 the share of the height. A tap wins if it is inside of one of them.
# The masks come from the film's own drawing of the thing, so nothing beside it counts. What she, the cat and the broom cover does not count. Holes in the thing are filled (windows, gaps between wheels); slits up to 5 px (of 960) are closed. Flowers: the pink band (tracks_hem.py).
import sys, os, re, json, base64, numpy as np, cv2
from multiprocessing import Pool
from tracks_pan import THING
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
EPS = 1.1                                        # an outline may leave the edge of the thing by so many px of 960
def masks(f):
    r = json.load(open(f)); a = np.frombuffer(base64.b64decode(r['scene']), np.uint8); h = int(round((len(a) * 9 / 16) ** .5)); w = len(a) // h
    return r, a.reshape(h, w), np.frombuffer(base64.b64decode(r['rider']), np.uint8).reshape(h, w)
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
def one(a):
    f, th = a; r, s, d = masks(f); m = np.isin(s, [int(i) for i, k in r['keys'].items() if k.startswith(th) and 'mirror' not in k]) & (d == 0); return outline(m, d), int(m.sum())
def fill(p, w=960, h=540):   # a list of outlines as a mask, for looking and measuring
    m = np.zeros((h, w), np.uint8)
    for q in p: cv2.fillPoly(m, [np.round(np.array(q).reshape(-1, 2) * [w / 1e4, h / 1e4] * 16).astype(np.int32)], 1, shift=4)
    return m
def put(T, id, a, step, P):
    f = f'{T}/{id}.json'; j = json.load(open(f)); j['poly'] = {'from': a, 'step': step, 'list': P}; json.dump(j, open(f, 'w'), separators=(',', ':')); n = [len(q) // 2 for p in P for q in p]
    print(id, a, 'to', a + step * (len(P) - 1), 'step', step, 'corners a picture', round(sum(n) / len(P), 1), 'without outline', [a + step * i for i, p in enumerate(P) if not p], os.path.getsize(f) // 1024, 'KB')
if __name__ == '__main__':
    D, V, T = sys.argv[1:4]; ids = sys.argv[4:] or [*THING, 'flowers']
    for id in ids:
        a, b = THING[id][:2] if id in THING else (1242, 1439); vs = [v for v in range(a, b + 1) if os.path.exists(f'{D}/{v}.json')]; step = 1 if all(v in vs for v in range(a, b)) else 2; vs = [v for v in vs if (v - a) % step == 0]
        if vs != list(range(a, vs[-1] + 1, step)): print(id, 'masks missing'); continue
        if id == 'flowers':
            from tracks_hem import hem, W, H
            im = {}; mk = {}
            for v in vs:
                r, s, d = masks(f'{D}/{v}.json'); im[v] = cv2.imread(f'{V}/{v:05d}.jpg'); z = lambda m: cv2.resize((m > 0).astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST); mk[v] = (cv2.morphologyEx(z(s), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)), z(d))
            o = hem(im, mk); P = [outline(o[v], mk[v][1], 1.6) for v in vs]
        else:
            with Pool(2) as p: P = [q for q, _ in p.map(one, [(f'{D}/{v}.json', THING[id][2]) for v in vs])]
        put(T, id, a, step, P)
