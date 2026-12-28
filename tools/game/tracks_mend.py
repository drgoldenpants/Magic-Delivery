# python3 tools/game/tracks_mend.py <folder of masks> ...: now and then (above all in the first picture of a job of tracks_mask.cjs) the scene gets into the mask of the rider; it would cut holes into the outlines.
# Such a picture is known by its area (far larger than in both neighbours). There only what lies near the rider of a neighbour stays. Changes the files.
import sys, os, glob, re, json, base64, numpy as np, cv2
from multiprocessing import Pool
def rider(p): r = json.load(open(p)); d = np.frombuffer(base64.b64decode(r['rider']), np.uint8); h = int(round((len(d) * 9 / 16) ** .5)); return r, d.reshape(h, -1)
def share(p): return float((rider(p)[1] > 0).mean())
if __name__ == '__main__':
    for D in sys.argv[1:]:
        G = {}
        for p in glob.glob(f'{D}/*.json'):
            if m := re.match(r'(?:(.*)_)?(\d+)$', os.path.basename(p)[:-5]): G.setdefault(m[1] or '', []).append((int(m[2]), p))
        for g, L in G.items():
            L.sort()
            with Pool(3) as P: a = P.map(share, [p for _, p in L], chunksize=8)
            bad = {i: [j for j in (i - 1, i + 1) if 0 <= j < len(L) and abs(L[j][0] - L[i][0]) <= 6] for i in range(len(L))}; bad = {i: n for i, n in bad.items() if n and all(a[i] - a[j] > max(.03, .6 * a[j]) for j in n)}
            for i, n in bad.items():
                r, d = rider(L[i][1]); h, w = d.shape; k = int(w * .035) | 1; near = np.zeros((h, w), np.uint8)
                for j in n: near |= cv2.resize((rider(L[j][1])[1] > 0).astype(np.uint8), (w, h), interpolation=cv2.INTER_NEAREST)
                e = np.where(cv2.dilate(near, cv2.getStructuringElement(2, (k, k))) > 0, d, 0).astype(np.uint8); r['rider'] = base64.b64encode(e.tobytes()).decode(); json.dump(r, open(L[i][1], 'w')); print(D, g, L[i][0], 'rider %.3f -> %.3f, neighbours' % (a[i], (e > 0).mean()), [round(a[j], 3) for j in n])
