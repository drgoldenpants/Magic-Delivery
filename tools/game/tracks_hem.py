# tracks_hem.py: the part of the flowers that counts: the bed wherever pink flowers stand in it, far band and foreground alike (what is right by eye must count); bare green or yellow ground and the far hills do not.
# hem(pictures {v: 960x540 BGR}, masks {v: (near hill, girl)} in 640x360) -> {v: mask 640x360}: the share of pink around each place, calmed over neighbouring pictures, above the limit; specks dropped, gaps closed.
import numpy as np, cv2
W, H, LIMIT, NEAR = 640, 360, .11, .07       # LIMIT: share of pink in a wide look; NEAR: in a narrow one, so that the outline does not leave the bed at its far edge
def hem(im, mk):
    vs = sorted(im); S = {}; out = {}
    for v in vs:
        a = cv2.resize(im[v], (W, H), interpolation=cv2.INTER_AREA).astype(np.float32); b, g, r = a[..., 0], a[..., 1], a[..., 2]; hill, girl = mk[v]; f = ((hill > 0) & (cv2.dilate(girl, np.ones((7, 7), np.uint8)) == 0)).astype(np.float32)
        q = np.clip((np.minimum(r, b + 25) - g + 4) / 22, 0, 1) * ((r > g - 2) & (r > 80) & (b > .62 * g)) * f; G = lambda m, x, y: cv2.GaussianBlur(m, (0, 0), x, None, y); d = lambda x, y: G(q, x, y) / np.maximum(G(f, x, y), .12)
        S[v] = np.stack([d(16, 14), d(10, 3.5)])
    step = min(np.diff(vs)) if len(vs) > 1 else 1
    for v in vs:
        near = [(np.exp(-.5 * ((u - v) / 2.5) ** 2), S[u]) for u in vs if abs(u - v) <= max(4, step)]; s = sum(a * b for a, b in near) / sum(a for a, _ in near); hill, girl = mk[v]
        k = ((s[0] > LIMIT) & (s[1] > NEAR) & (hill > 0)).astype(np.uint8); e = lambda n: cv2.getStructuringElement(2, (n, n)); k = cv2.morphologyEx(cv2.copyMakeBorder(k, 40, 40, 40, 40, cv2.BORDER_REPLICATE), cv2.MORPH_CLOSE, e(35))[40:-40, 40:-40]; k = cv2.morphologyEx(k, cv2.MORPH_OPEN, e(9)) & (hill > 0).astype(np.uint8); k[girl > 0] = 0
        n, lab, st, _ = cv2.connectedComponentsWithStats(k)
        for j in range(1, n):
            if st[j, 4] < 350: k[lab == j] = 0
        out[v] = k
    return out
