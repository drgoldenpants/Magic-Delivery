# tracks_fit.py <folder of tracks_mask.cjs> <out folder> [id ...]: ellipses for the click tracks out of the masks (what they are: game/PLAN.md, "Click tracks").
# For every picture the visible part of the thing (scene mask, a few specks thrown away) is covered with K ellipses: a mixture of K gaussians, begun with the ones of the neighbouring picture so that each ellipse stays on its part of the thing,
# then smoothed over time. An even ellipse has half widths of twice its standard deviation, that is where the sizes come from.
import sys, json, base64, os, numpy as np, cv2
W, H, AS = 320, 180, 16 / 9
D, OUT, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
# id: from, to, programs that belong to it, how many ellipses, width of the smoothing in entries, direction in which the pictures are gone through (-1: from the end, where the thing is large)
THINGS = {
 'train': (296, 623, lambda k: k.startswith('itnj') or k.startswith('zzz'), 4, 1.2, -1),
 'flowers': (1242, 1439, None, 4, 1.8, -1),   # out of the colours of the video: tracks_flowers.py writes <folder>/fl
 'liner': (1942, 2122, lambda k: k.startswith('fleet L176') and 'mirror' not in k, 3, 1.2, -1),
 'plane': (3105, 3261, lambda k: k.startswith('plbody'), 6, 1.2, -1),
 'driver': (4184, 4479, lambda k: k.startswith('rcar no0'), 3, 1.0, 1),
}
# where a cloud still hides the rest (seen in the video; the masks know no clouds): nothing to the right of this column of the 320
CLIP = {'plane': {3105: 250, 3107: 257, 3109: 264}}
def load(v):
    f = f'{D}/{v}.json'
    if not os.path.exists(f): return None
    r = json.load(open(f)); g = lambda w: np.frombuffer(base64.b64decode(r[w]), np.uint8).reshape(H, W)
    return r['keys'], g('scene'), g('rider')
def mask(v, sel, id=''):
    if id == 'flowers': f = f'{D}/fl/{v}.npy'; return np.load(f) if os.path.exists(f) else None
    q = load(v)
    if q is None: return None
    keys, sc, _ = q; ids_ = [int(i) for i, k in keys.items() if sel(k)]; m = np.isin(sc, ids_).astype(np.uint8); m[:, CLIP.get(id, {}).get(v, W):] = 0
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(m, np.ones((3, 3), np.uint8)), connectivity=8)
    if n > 1:
        big = st[1:, 4].max()
        for i in range(1, n):
            if st[i, 4] < .03 * big: m[lab == i] = 0
    return m
def em(P, w0, mu, C, it):
    K = len(w0); eps = np.eye(2) * .3
    for _ in range(it):
        L = []
        for k in range(K):
            c = C[k] + eps; d = P - mu[k]; L.append(np.log(w0[k] + 1e-9) - .5 * np.log(np.linalg.det(c)) - .5 * np.einsum('ij,jk,ik->i', d, np.linalg.inv(c), d))
        L = np.array(L); L -= L.max(0); R = np.exp(L); R /= R.sum(0); n = R.sum(1) + 1e-6
        w0 = n / n.sum(); mu = (R @ P) / n[:, None]; C = np.array([(R[k][:, None] * (P - mu[k])).T @ (P - mu[k]) / n[k] for k in range(K)])
    return w0, mu, C
def start(P, K):
    c = np.cov(P.T) + np.eye(2) * .1; w, V = np.linalg.eigh(c); t = (P - P.mean(0)) @ V[:, 1]; q = np.quantile(t, (np.arange(K) + .5) / K); a = np.abs(t[:, None] - q).argmin(1)
    return np.array([(a == k).mean() for k in range(K)]), np.array([P[a == k].mean(0) for k in range(K)]), np.array([np.cov(P[a == k].T) + np.eye(2) * .2 for k in range(K)])
def ell(mu, C, s=2.0):   # points of the mask -> x, y, rx, ry, deg. The picture is 16:9, so the shape is measured in pixels of equal size; x, rx as shares of the width, y, ry of the height
    w, V = np.linalg.eigh(C); a, b = s * np.sqrt(max(w[1], .05)), s * np.sqrt(max(w[0], .05)); g = np.degrees(np.arctan2(V[1, 1], V[0, 1])); g = (g + 90) % 180 - 90
    return [mu[0], mu[1], a, b, g]
def paint(E, k=1, pad=0):
    m = np.zeros((H * k, W * k), np.uint8)
    for x, y, a, b, g in E: cv2.ellipse(m, (int(x * k * 16), int(y * k * 16)), (int((a + pad) * k * 16), int((b + pad) * k * 16)), g, 0, 360, 1, -1, cv2.LINE_AA, 4)
    return m
def fit(masks, K, sm, dr):
    N = len(masks); S = [None] * N; order = range(N) if dr > 0 else range(N - 1, -1, -1); last = None; r = np.random.default_rng(1)
    for i in order:
        m = masks[i]
        if m is None or m.sum() < 12: last = None; continue
        y, x = np.nonzero(m); P = np.stack([x + .5, y + .5], 1).astype(float)
        if len(P) > 2500: P = P[r.choice(len(P), 2500, replace=False)]
        if last is None: last = start(P, K); last = em(P, *last, 25)
        else: w, mu, C = last; last = em(P, np.maximum(w, .04) / np.maximum(w, .04).sum(), mu, C + np.eye(2) * .5, 6)
        S[i] = last
    out = []
    for i in range(N):
        if S[i] is None: out.append([]); continue
        q = [];
        for j in range(max(0, i - 4), min(N, i + 5)):
            if S[j] is not None and all(S[t] is not None for t in range(min(i, j), max(i, j) + 1)): q.append((np.exp(-.5 * ((j - i) / sm) ** 2), S[j], j))
        g = np.array([a[0] for a in q]); t = np.array([a[2] - i for a in q], float)
        # straight line through the neighbours, so that an even motion is not dragged behind at the ends
        def lin(f):
            Y = np.array([f(a[1]) for a in q]); s = Y.shape; Y = Y.reshape(len(q), -1); g0 = g.sum(); tm = (g * t).sum() / g0; ym = (g[:, None] * Y).sum(0) / g0; v = (g * (t - tm) ** 2).sum(); b = (g[:, None] * (t - tm)[:, None] * (Y - ym)).sum(0) / v if v > 1e-6 else 0
            return (ym - b * tm).reshape(s[1:])
        mu, w = lin(lambda s: s[1]), lin(lambda s: s[0]); C = (g[:, None, None, None] * np.array([a[1][2] for a in q])).sum(0) / g.sum()
        out.append([ell(mu[k], C[k]) for k in range(K) if w[k] > .015])
    return out
def trim(E, m):   # no ellipse that lies outside the picture or on nothing of the thing
    o = []; m = cv2.dilate(m, np.ones((3, 3), np.uint8))
    for e in E:
        p = paint([e]); 
        if p.sum() and (p & m).sum() >= .25 * p.sum(): o.append(e)
    return o or ([max(E, key=lambda e: e[2] * e[3])] if E and m.sum() > 12 else [])
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for id in ids or THINGS:
        a, b, sel, K, sm, dr = THINGS[id]; a = int(os.environ.get('FROM', a)); V = list(range(a, b + 1, 2)); M = [mask(v, sel, id) for v in V]
        E = [trim(e, m) if m is not None else [] for e, m in zip(fit(M, K, sm, dr), M)]
        cov = [(paint(e) & m).sum() / max(1, m.sum()) for e, m in zip(E, M) if m is not None and m.sum() > 12]; ov = [(paint(e) & (1 - m)).sum() / max(1, paint(e).sum()) for e, m in zip(E, M) if e and m is not None]
        S = [[[round(e[0] / W, 4), round(e[1] / H, 4), round(e[2] / W, 4), round(e[3] / H, 4), round(e[4], 1)] for e in q] for q in E]
        json.dump({'id': id, 'from': a, 'to': b, 'step': 2, 'shapes': S}, open(f'{OUT}/{id}.json', 'w'), separators=(',', ':'))
        print(id, len(S), 'entries, empty', sum(not s for s in S), 'missing masks', sum(m is None for m in M), 'cover min %.2f mean %.2f' % (min(cov or [0]), np.mean(cov)), 'outside max %.2f mean %.2f' % (max(ov or [0]), np.mean(ov)))
