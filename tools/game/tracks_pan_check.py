# tracks_pan_check.py: can each of the ten things be pressed on a phone held upright (390x844)? For every picture: the widest circle that fits into the visible part of the outline, in points. Longest time without a break in which it is at least 20 / 30 points wide.
import json, os, numpy as np, cv2
from tracks_outline import fill, SEEN
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../game/play/tracks'); pan = json.load(open(os.environ.get('PAN', T + '/pan.json'))); st = json.load(open(T + '/../stage1.json')); W, H = 390, 844; PW = H * 16 / 9; w = W / PW
F = {k: v['from'] for k, v in st['clips'].items() if k.startswith('flight_')}
def middle(v):
    k = max((k for k in F if F[k] <= v), key=lambda k: F[k]); a = pan['clips'][k]; return float(np.interp((v - F[k]) / 3, np.arange(len(a)), a))
def runs(v, n, s):
    best = (0, 0); a = None
    for i, k in enumerate(list(n) + [False]):
        if k and a is None: a = i
        if not k and a is not None: best = max(best, ((i - a) * s, v[a])); a = None
    return f'{best[0] / 30:4.1f} s from {best[1]}'
for id in ['washing', 'train', 'glow', 'flowers', 'liner', 'wave', 'plane', 'balloons', 'moon', 'driver']:
    p = json.load(open(f'{T}/{id}.json'))['poly']; V = [p['from'] + i * p['step'] for i in range(len(p['list']))]; R = []
    for v, L in zip(V, p['list']):
        m = fill(L, int(PW), H); x = int((middle(v) - w / 2) * PW); m = m[:, max(0, x):x + W]; R.append(2 * cv2.distanceTransform(cv2.copyMakeBorder(m, 1, 1, 1, 1, cv2.BORDER_CONSTANT), 2, 5).max())
    R = np.array(R); b = [v < SEEN[id][1] for v in V]; print(f'{id:9s} widest {R.max():4.0f}; 20 points: {runs(V, R >= 20, p["step"])}, in all {(R >= 20).sum() * p["step"] / 30:.1f} s; 30 points: {runs(V, R >= 30, p["step"])}, in all {(R >= 30).sum() * p["step"] / 30:.1f} s; before B 20 points: {runs(V, (R >= 20) & b, p["step"])}, in all {((R >= 20) & b).sum() * p["step"] / 30:.1f} s')
