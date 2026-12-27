# tracks_phone.py <folder of tracks> [width of the picture on the phone, 390] [margin, 24] [ids]: how large the targets are under a finger. The picture lies across the phone, 390 x 219 points; the page adds 24 round every ellipse.
# For each picture: widest circle that lies wholly inside the target (that is what a finger has to meet), its share of the picture, how fast it runs (points a second, over 6 pictures).
import sys, json, numpy as np, cv2
D = sys.argv[1]; W = int(sys.argv[2]) if len(sys.argv) > 2 else 390; P = int(sys.argv[3]) if len(sys.argv) > 3 else 24; H = W * 9 // 16
for id in sys.argv[4:] or ['train', 'flowers', 'liner', 'plane', 'driver']:
    t = json.load(open(f'{D}/{id}.json')); R = []
    for k, E in enumerate(t['shapes']):
        m = np.zeros((H + 2, W + 2), np.uint8); q = m.copy()
        for x, y, rx, ry, g in E:
            c = (int(x * W * 16) + 16, int(y * H * 16) + 16); cv2.ellipse(m, c, (int((rx * W + P) * 16), int((ry * H + P) * 16)), g, 0, 360, 1, -1, 8, 4); cv2.ellipse(q, c, (int(rx * W * 16), int(ry * H * 16)), g, 0, 360, 1, -1, 8, 4)
        for a in (m, q): a[0] = a[-1] = 0; a[:, 0] = a[:, -1] = 0
        d = cv2.distanceTransform(m, cv2.DIST_L2, 5); ys, xs = np.nonzero(m); y2, x2 = np.nonzero(q); R.append((t['from'] + k * t['step'], 2 * d.max(), m.sum() / W / H, xs.mean() if len(xs) else np.nan, ys.mean() if len(xs) else np.nan, (np.ptp(x2) + 1 if len(x2) else 0), (np.ptp(y2) + 1 if len(y2) else 0)))
    R = np.array(R); n = 3; v = np.full(len(R), 0.); v[n:-n] = np.hypot(R[2 * n:, 3] - R[:-2 * n, 3], R[2 * n:, 4] - R[:-2 * n, 4]) / (2 * n * t['step'] / 30)
    def runs(c):
        o = []; i = 0
        while i < len(c):
            if c[i]:
                j = i
                while j + 1 < len(c) and c[j + 1]: j += 1
                o.append(f'{int(R[i, 0])}-{int(R[j, 0])}'); i = j
            i += 1
        return ' '.join(o) or 'none'
    i = R[:, 1].argmin(); print(f"{id}: {t['from']}-{t['to']}, {len(R)} entries, ellipses {min(map(len, t['shapes']))}-{max(map(len, t['shapes']))}; circle in the target {R[:,1].min():.0f} (at {int(R[i,0])}) to {R[:,1].max():.0f}, target {100*R[:,2].min():.0f}-{100*R[:,2].max():.0f} % of the picture; thing itself at its smallest {R[R[:,5].argmin(),5]:.0f} x {R[R[:,6].argmin(),6]:.0f}; faster than 100 points/s: {runs(v > 100)}; circle under 44: {runs(R[:, 1] < 44)}; empty: {runs(np.isnan(R[:, 3]))}")
