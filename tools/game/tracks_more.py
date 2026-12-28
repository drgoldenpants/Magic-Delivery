# tracks_more.py: masks (960x540, 0/1) of the five later things of the game (PLAN2.md, "Ten things"), for tracks_outline.py. mask(id, v, r, scene, rider, picture BGR 960x540); r, scene, rider: tracks_mask.cjs with FINE=3.
# washing: only the cloths (masks of a page whose farm draws nothing else, see game/notes/tracks.md). glow: the violet shining flowers, by their colour (nothing else in the blue wood is so violet and bright).
# wave: of the great wave ("barrel") only what is white or lit through: from outside the breaking crest, from inside the curtain that falls over her; not the dark water. balloons: the bunch. moon: the circle where the film draws it, without what stands in front.
import numpy as np, cv2
MORE = {'washing': (12, 204), 'glow': (880, 1112), 'wave': (2350, 2474), 'balloons': (3656, 3748), 'moon': (3752, 4130)}
def big(m, k=1, least=0):   # the k largest pieces, close ones taken together
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    keep = [i for i in sorted(range(1, n), key=lambda i: -st[i, 4])[:k] if st[i, 4] >= least]; return np.isin(lab, keep).astype(np.uint8) if keep else m * 0
def pick(r, s, *names): return np.isin(s, [int(i) for i, k in r['keys'].items() if k.startswith(names)]).astype(np.uint8)
def mask(id, v, r, s, d, im):
    h, w = s.shape
    if id == 'washing': m = pick(r, s, 'farm')
    elif id == 'glow':
        a = cv2.GaussianBlur(im, (0, 0), 1.).astype(np.float32); b, g, q = a[..., 0], a[..., 1], a[..., 2]; D = (cv2.dilate((d > 0).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0); c = np.minimum(q, b) - g; f = (~D).astype(np.float32)
        c = c - cv2.GaussianBlur(np.minimum(c, 25) * f, (0, 0), 30) / np.maximum(cv2.GaussianBlur(f, (0, 0), 30), .05)   # more violet than its surroundings: the violet shine on trunks and mist does not count
        e = lambda n: cv2.getStructuringElement(2, (n, n)); far = v < 905; w = im.min(2).astype(np.float32); w -= cv2.GaussianBlur(w, (0, 0), 40); white = (w > 45) & (q > 135) & (904 < v < 944) & (np.arange(h)[:, None] > .3 * h)   # small pale ones far off; the big white ones by the rocks
        k = (((c > (12 if far else 24)) & (q > (80 if far else 92)) & (b > 125) | white) & ~D).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(k, e(9))); m = k * 0; core = white | far & (c > 18) & (q > 95) | (c > 40) & (q > 115) & (q > g + 28) & (b > .85 * q)
        for i in range(1, n):   # one flower: its petals and the bright heart between them
            u = (k * (lab == i)).astype(np.uint8); y, x = np.nonzero(u)
            if len(y) < (7 if far else 14) or not (core & (u > 0)).any(): continue
            if v >= 1096 and (np.minimum(q, b) - g)[u > 0].max() < 68: continue   # at the edge of the wood the bark is violet too, but never so strongly
            if far and not (b[u > 0].mean() > 200 and (np.minimum(q, b) - g)[u > 0].max() > -25 and .35 * h < y.mean() < .8 * h): continue   # pale leaves
            z = int(np.clip(.45 * min(x.max() - x.min(), y.max() - y.min()), 3, 41)) | 1; u = cv2.copyMakeBorder(u, 50, 50, 50, 50, cv2.BORDER_CONSTANT); m |= cv2.morphologyEx(u, cv2.MORPH_CLOSE, e(z))[50:-50, 50:-50]
    elif id == 'wave':
        b = pick(r, s, 'barrel'); y = im.max(2).astype(np.float32); f = b.astype(np.float32); g = cv2.GaussianBlur(y * f, (0, 0), 9) / np.maximum(cv2.GaussianBlur(f, (0, 0), 9), .05); q = g[b > 0]
        if len(q) < 60: return b * 0
        t, _ = cv2.threshold(q.astype(np.uint8), 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU); m = ((g > t) & (b > 0)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(2, (9, 9))); n, lab, st, _ = cv2.connectedComponentsWithStats(m)
        if v > 2456 and n > 1: m = (lab == 1 + min(range(n - 1), key=lambda i: st[i + 1, 1] + (1e3 if st[i + 1, 4] < 2200 else 0))).astype(np.uint8)   # behind her the crest falls on, high up on the left
        elif v < 2380: m = (g > max(t, 100 if v < 2364 else 0)) & (b > 0); m = big(m.astype(np.uint8), 1)
        else: m = big(m, 2, .15 * m.sum()); m = cv2.morphologyEx(cv2.copyMakeBorder(m, 60, 60, 60, 60, cv2.BORDER_REPLICATE), cv2.MORPH_CLOSE, cv2.getStructuringElement(2, (61, 61)))[60:-60, 60:-60] & b
        t = b.copy(); t[int((.5 if v < 2472 else .55) * h):] = 0; m = ((m if v < 2473 else m & (np.arange(h)[:, None] < .55 * h)) | (cv2.morphologyEx(t, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) if v > 2356 else 0)).astype(np.uint8)   # also the dark wall where it stands above the horizon
    elif id == 'balloons': m = cv2.morphologyEx(pick(r, s, 'life balloon'), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)); n = cv2.dilate(m, np.ones((15, 15), np.uint8)); m = m & big(n, 1) | pick(r, s, 'life hot')
    elif id == 'moon':
        m = np.zeros((h, w), np.uint8)
        if r.get('moon') and r['moon'][3] > .5: x, y, k, on, F = r['moon'][:5]; cv2.circle(m, (int((x * F * 9 / 16 * .5 + .5) * w * 16), int((.5 - y * F * .5) * h * 16)), int(F / k * .5 * h * 16), 1, -1, 8, 4)
        m &= (s == 0).astype(np.uint8)
    if id == 'balloons' and v > 3600:   # sky lanterns: only light, no mesh
        y = im.astype(int); g = ((s == 0) & (y[..., 2] > 170) & (y[..., 2] - y[..., 0] > 45)).astype(np.uint8); g[250:] = 0; m = m | cv2.dilate(g, np.ones((3, 3), np.uint8))
    m[d > 0] = 0; return m
