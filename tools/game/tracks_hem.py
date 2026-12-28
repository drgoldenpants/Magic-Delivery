# tracks_hem.py: the part of the flowers that counts: where the bed is really pink. Flowers fill the whole picture, so the green and yellow ground between them, the streaks close to the eye and the far hills do not count.
# hem(pictures {v: 960x540 BGR}, masks {v: (near hill, girl)} in 640x360) -> {v: mask 640x360}: the share of pink around each place (near the far edge a flat look, below a rounder one), calmed over neighbouring pictures, above the limit; small pieces dropped, small gaps closed.
import numpy as np, cv2
W, H, LIMIT, DEEP = 640, 360, .42, 125       # DEEP: so far below the far edge of the bed at most (of 360), nearer to the eye it is streaks
def hem(im, mk):
    vs = sorted(im); S = {}; out = {}
    for v in vs:
        a = cv2.resize(im[v], (W, H), interpolation=cv2.INTER_AREA).astype(np.float32); b, g, r = a[..., 0], a[..., 1], a[..., 2]; hill, girl = mk[v]; f = ((hill > 0) & (cv2.dilate(girl, np.ones((7, 7), np.uint8)) == 0)).astype(np.float32)
        q = np.clip((np.minimum(r, b + 25) - g + 4) / 22, 0, 1) * ((r > g - 2) & (r > 80) & (b > .62 * g)) * f; G = lambda m, x, y: cv2.GaussianBlur(m, (0, 0), x, None, y); d = lambda x, y: G(q, x, y) / np.maximum(G(f, x, y), .12)
        S[v] = (np.maximum(np.maximum(d(9, 3), d(9, 7)), 1.05 * d(16, 1.6)) if v < 1390 else d(9, 6)) * (cv2.GaussianBlur(f, (0, 0), 2) > .3)
    step = min(np.diff(vs)) if len(vs) > 1 else 1
    for v in vs:
        near = [(np.exp(-.5 * ((u - v) / 3.) ** 2), S[u]) for u in vs if abs(u - v) <= max(4, step)]; s = sum(a * b for a, b in near) / sum(a for a, _ in near); hill, girl = mk[v]
        k = ((s > LIMIT) & (hill > 0)).astype(np.uint8); e = lambda n: cv2.getStructuringElement(2, (n, n)); k = cv2.morphologyEx(cv2.copyMakeBorder(k, 30, 30, 30, 30, cv2.BORDER_REPLICATE), cv2.MORPH_CLOSE, e(21))[30:-30, 30:-30]; k = cv2.morphologyEx(k, cv2.MORPH_OPEN, e(7)) & (hill > 0).astype(np.uint8)
        c = np.where(k.any(0), k.argmax(0), H).astype(np.float32); c = cv2.blur(cv2.erode(c[None], np.ones((1, 121))), (61, 1))[0]; k &= (np.arange(H)[:, None] < c + DEEP).astype(np.uint8); k = cv2.morphologyEx(k, cv2.MORPH_OPEN, e(9)); k[girl > 0] = 0
        n, lab, st, _ = cv2.connectedComponentsWithStats(k); top = max(st[1:, 4], default=0); far = min(st[1:, 1], default=0)
        for j in range(1, n):
            if st[j, 4] < max(500, .13 * top) or v < 1390 and st[j, 1] > far + 70: k[lab == j] = 0   # small, or a streak close to the eye
        out[v] = k
    return out
