# tracks_hem.py: the clear part of the flowers that counts: the pink band that runs along the far edge of the bed across the hill, right behind her. Flowers fill the whole picture; so a tap anywhere must not win.
# hem(pictures {v: 960x540 BGR}, masks {v: (near hill, girl)} in 640x360) -> {v: mask 640x360}. The upper edge of the band is the smooth line across the picture with the most blossoms right below it and the fewest right above it
# (dynamic programme over the columns, the line of the picture before pulls a little; behind her the line just runs on); the band is what lies up to THICK below it, without her.
import numpy as np, cv2
W, H, THICK = 640, 360, 34
def hem(im, mk, first=None):
    vs = sorted(im); C = {}; s = 4; w, h = W // s, H // s
    for v in vs:
        a = cv2.resize(im[v], (W, H), interpolation=cv2.INTER_AREA).astype(np.float32); b, g, r = a[..., 0], a[..., 1], a[..., 2]; hill, girl = mk[v]; free = (cv2.dilate(girl, np.ones((7, 7), np.uint8)) == 0).astype(np.float32)
        q = np.clip((np.minimum(r, b + 25) - g + 6) / 24, 0, 1) * ((r > g - 2) & (r > 80)) * hill   # blossoms, pale to deep pink
        f = lambda m: cv2.resize(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 7, None, 1.5), (w, h), interpolation=cv2.INTER_AREA); Q, F, L = f(q * free), f(free), f(hill * free)
        cu = lambda m: np.vstack([np.zeros((1, w)), np.cumsum(m, 0)]); q_, f_, l_ = cu(Q), cu(F), cu(L); y = np.arange(h); y1 = np.minimum(h, y + THICK // s); y0 = np.maximum(0, y - 6)
        below = (q_[y1] - q_[y]) / np.maximum(f_[y1] - f_[y], .5); above = (q_[y] - q_[y0]) / np.maximum(f_[y] - f_[y0], .5); land = (l_[y1] - l_[y]) / np.maximum(f_[y1] - f_[y], .5); part = np.minimum(1, (f_[y1] - f_[y]) / (THICK / s))
        C[v] = (np.minimum(below, .55) * 1.8 - above * 2.2 - (1 - land) * 1.5) * part, below
    out = {}; last = None; info = {}
    for i, v in enumerate(vs):
        near = [(np.exp(-.5 * ((u - v) / 3) ** 2), C[u][0]) for u in vs if abs(u - v) <= 6]; S = -sum(a * b for a, b in near) / sum(a for a, _ in near)
        if last is not None: S = S + .004 * np.minimum(np.abs(np.arange(h)[:, None] - last[None]), 12) ** 1.0
        D = S[:, 0].copy(); B = []; st = np.arange(-4, 5); pen = .035 * np.abs(st) ** 1.3 + .0
        for x in range(1, w):
            P = np.full((9, h), 1e9)
            for j, d in enumerate(st):
                if d >= 0: P[j, d:] = D[:h - d] + pen[j]
                else: P[j, :d] = D[-d:] + pen[j]
            b = P.argmin(0); B.append(b); D = P[b, np.arange(h)] + S[:, x]
        k = int(D.argmin()); o = [k]
        for b in reversed(B): k = k - st[b[k]]; o.append(k)
        last = np.array(o[::-1], float); f = np.interp(np.arange(W), np.arange(w) * s + s / 2, last * s); f = cv2.GaussianBlur(cv2.copyMakeBorder(f[None].astype(np.float32), 0, 0, 60, 60, cv2.BORDER_REFLECT_101), (0, 0), 12)[0, 60:-60]
        dens = np.interp(np.arange(W), np.arange(w) * s + s / 2, cv2.GaussianBlur(np.array([C[v][1][int(last[x]), x] for x in range(w)], np.float32)[None], (0, 0), 6)[0]); info[v] = (f, dens)
    for i, v in enumerate(vs):
        N = [u for u in vs if abs(u - v) <= 6]; f = np.mean([info[u][0] for u in N], 0); d = np.mean([info[u][1] for u in N], 0); th = THICK * np.sqrt(1 + np.gradient(f) ** 2); yy = np.arange(H)[:, None]; hill, girl = mk[v]
        k = ((yy >= f) & (yy < f + th) & (d > .16)[None]).astype(np.uint8) & (hill > 0).astype(np.uint8); k[girl > 0] = 0; n, lab, st_, _ = cv2.connectedComponentsWithStats(k)
        for j in range(1, n):
            if st_[j, 4] < 200: k[lab == j] = 0
        out[v] = k
    return out
