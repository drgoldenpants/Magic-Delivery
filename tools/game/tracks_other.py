# tracks_other.py <folder of tracks_mask.cjs, every 4th picture> <out.json>: the things that may be tapped by mistake (stage1.json: others). Every entry of the flight 0-4479 in steps of 4; one track for each name, empty where it is not in sight.
import sys, json, base64, os, numpy as np, cv2
sys.argv, A = [sys.argv[0], sys.argv[1], ''], sys.argv
import tracks_fit as T
from tracks_fit import W, H, em, start, ell, paint
D, OUT, END, ST = A[1], A[2], 4479, 4
Y = 2.16; cot = lambda x, y, z: (-4.9 + np.cos(Y) * x + np.sin(Y) * z, y, -9.6 - np.sin(Y) * x + np.cos(Y) * z)   # the cottage of 38f_farm.js
HOUSE = [cot(x, y, z) for x in (-1.45, 1.45) for z in (-1.8, 1.8) for y in (-.1, 2.3)] + [cot(0, 3.2, z) for z in (-1.8, 1.8)]
MILL = [(3.9 + 1.8 * np.cos(a), y, -41 + 1.8 * np.sin(a)) for a in np.linspace(0, 6.3, 9) for y in (0, 8.7)] + [(3.9 + 3.6 * np.cos(a), 6.85 + 3.6 * np.sin(a), -39.6) for a in np.linspace(0, 6.3, 16)]
def hull(vp, P):
    M = np.array(vp).reshape(4, 4).T; q = np.array([M @ np.array([*p, 1.]) for p in P]); m = np.zeros((H, W), np.uint8)
    if (q[:, 3] < .3).any(): return m
    p = np.stack([(q[:, 0] / q[:, 3] * .5 + .5) * W, (.5 - q[:, 1] / q[:, 3] * .5) * H], 1).clip(-3000, 3000); cv2.fillConvexPoly(m, cv2.convexHull(p.astype(np.int32)), 1); return m
def moon(r, sky):   # a circle in the plane of the picture round uMd.xy with the radius 1/uMd.z; houses hide it
    x, y, k, on, F = r['moon'][:5]; m = np.zeros((H, W), np.uint8)
    if on > .5: cv2.circle(m, (int((x * F / T.AS * .5 + .5) * W * 16), int((.5 - y * F * .5) * H * 16)), int(F / k * .5 * H * 16), 1, -1, 8, 4)
    return m & sky
CATS = ('R rcat', 'R catg')
# name: (programs, how many ellipses, smallest number of points of the 320x180 that counts)
KIND = {'girl': (lambda k: k.startswith('R ') and not k.startswith(CATS) and k != 'R air', 3, 10), 'cat': (lambda k: k.startswith(CATS), 2, 12), 'house': (None, 2, 20), 'windmill': (None, 2, 15), 'waterfall': (lambda k: k.startswith('cfall'), 3, 15),
 'boxship': (lambda k: k.startswith('fleet L200') and 'mirror' not in k, 3, 15), 'tanker': (lambda k: k.startswith('fleet L166') and 'mirror' not in k, 3, 12), 'balloons': (lambda k: k in ('life balloon', 'life hot'), 4, 6), 'gull': (lambda k: k.startswith(('life gull', 'bird')), 4, 5), 'moon': (None, 1, 25)}
def masks():
    M = {n: [] for n in KIND}
    for v in range(0, END + 1, ST):
        f = f'{D}/{v}.json'; r = json.load(open(f)) if os.path.exists(f) else None
        if r is None: print('missing', v); [M[n].append(None) for n in KIND]; continue
        g = lambda w: np.frombuffer(base64.b64decode(r[w]), np.uint8).reshape(H, W)
        sc, rd = g('scene'), g('rider'); farm = np.isin(sc, [int(i) for i, k in r['keys'].items() if k == 'farm']).astype(np.uint8)
        for n, (sel, _, least) in KIND.items():
            if n in ('house', 'windmill'): m = farm & hull(r['vp'], HOUSE if n == 'house' else MILL) if r.get('vp') and farm.any() else np.zeros((H, W), np.uint8)
            elif n == 'moon': m = moon(r, (sc == 0).astype(np.uint8)) if r.get('moon') else np.zeros((H, W), np.uint8)
            else: m = np.isin(rd if n in ('girl', 'cat') else sc, [int(i) for i, k in r['keys'].items() if sel(k)]).astype(np.uint8)
            if n not in ('girl', 'cat'): m[rd > 0] = 0
            M[n].append(m if m.sum() >= least else None)
    return M
def follow(M, K):
    out = []; last = None; S = []
    for m in M:
        if m is None: last = None; S.append(None); continue
        y, x = np.nonzero(m); P = np.stack([x + .5, y + .5], 1).astype(float); k = min(K, max(1, len(P) // 6))
        if last is not None and (len(last[0]) != k or np.linalg.norm(last[1].mean(0) - P.mean(0)) > 25): last = None
        if last is None: last = em(P, *start(P, k), 25) if k > 1 else (np.ones(1), P.mean(0)[None], np.cov(P.T)[None])
        else: w, mu, C = last; last = em(P, np.maximum(w, .05) / np.maximum(w, .05).sum(), mu, C + np.eye(2) * .5, 8)
        S.append(last)
    for s, m in zip(S, M): out.append([] if s is None else T.trim([ell(s[1][k], s[2][k]) for k in range(len(s[0])) if s[0][k] > .02], m))
    return out
if __name__ == '__main__':
    M = masks(); R = {}
    for n, (_, K, _) in KIND.items():
        E = follow(M[n], K); on = [i for i, e in enumerate(E) if e]
        if not on: print(n, 'never in sight'); continue
        a, b = on[0], on[-1]; cov = [(paint(E[i]) & M[n][i]).sum() / M[n][i].sum() for i in on]; ov = [(paint(E[i]) & (1 - M[n][i])).sum() / max(1, paint(E[i]).sum()) for i in on]
        run = []; s = on[0]
        for i, j in zip(on, on[1:] + [10 ** 9]):
            if j - i > 5: run.append(f'{s * ST}-{i * ST}'); s = j
        R[n] = {'id': n, 'from': a * ST, 'to': min(b * ST + ST // 2, END), 'step': ST, 'shapes': [[[round(e[0] / W, 3), round(e[1] / H, 3), round(max(e[2], 1) / W, 3), round(max(e[3], 1) / H, 3), round(e[4])] for e in q] for q in E[a:b + 1]]}
        print(n, 'in sight', ' '.join(run), '| covered min %.2f mean %.2f, outside mean %.2f' % (min(cov), np.mean(cov), np.mean(ov)))
    json.dump(R, open(OUT, 'w'), separators=(',', ':')); print(os.path.getsize(OUT), 'bytes')
