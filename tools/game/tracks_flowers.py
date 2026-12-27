# tracks_flowers.py <folder of video pictures %05d.jpg> <out folder>: masks of the flower bed from the colours of the video (960x540), as <v>.npy (180x320).
# A place belongs to the bed where pink, white or violet blossoms stand close together on green ground. Sky, clouds and the far hills are kept out: only what lies under the edge of the near hill counts, that is
# the part of the picture that hangs together with the bottom edge and has blossoms in it. Girl, cat and broom do not count as blossoms.
import sys, os, numpy as np, cv2
D, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True)
DN = {}; NR = {}; LAND = {}
for v in range(1200, 1440, 2):
    m = cv2.imread(f'{D}/{v:05d}.jpg').astype(np.float32); b, g, r = m[..., 0], m[..., 1], m[..., 2]; h, w = g.shape
    pink = (r > g + 14) & (b > g + 4)                                  # cosmos, from pale to deep, and violet ones
    white = (np.minimum(np.minimum(r, g), b) > 135) & (r > g - 8) & (b > g - 22)
    # sky: blue or cloud, hanging together with the top edge
    sky = (cv2.blur(((b >= r - 4) & (b >= g - 6)).astype(np.float32), (9, 9)) > .5).astype(np.uint8); n, lab = cv2.connectedComponents(sky); land = ~np.isin(lab, [i for i in np.unique(lab[0]) if i and sky[0][lab[0] == i].any()]); land = cv2.erode(land.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    LAND[v] = land; q = ((pink | white) & land).astype(np.float32); s = 22; DN[v] = cv2.GaussianBlur(q, (0, 0), s) / np.maximum(cv2.GaussianBlur(land.astype(np.float32), (0, 0), s), .25); NR[v] = cv2.GaussianBlur(q, (0, 0), 7)
# the blossoms rush by in streaks: the mean of eleven pictures shows where the bed is; its upper edge is sharp, so there a narrower look decides
for v in DN:
    W = [(np.exp(-.5 * ((u - v) / 5) ** 2), u) for u in DN if abs(u - v) <= 10]; d = sum(a * DN[u] for a, u in W) / sum(a for a, _ in W); e = sum(a * NR[u] for a, u in W) / sum(a for a, _ in W)
    k = ((d > .055) & LAND[v]).astype(np.uint8); k = cv2.morphologyEx(cv2.copyMakeBorder(k, 60, 60, 60, 60, cv2.BORDER_REPLICATE), cv2.MORPH_CLOSE, cv2.getStructuringElement(2, (91, 91)))[60:-60, 60:-60] & (LAND[v] & (e > .022)).astype(np.uint8); k = cv2.morphologyEx(k, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); n, lab, st, _ = cv2.connectedComponentsWithStats(k)
    for i in range(1, n):
        if st[i, 4] < .10 * max(st[1:, 4]): k[lab == i] = 0
    np.save(f'{O}/{v}.npy', cv2.resize(k, (320, 180), interpolation=cv2.INTER_AREA))
