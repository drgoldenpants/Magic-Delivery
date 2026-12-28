# way.py: makes l2/src/10_way.js, the course of level 2. Change the keys here, then: python3 l2/tools/way.py && node l2/tools/way_check.mjs
# How: the eye's course is given by points in the world with the picture at which it is there (about) and how exactly (tol, metres). One smooth curve goes through them: a quintic B-spline (a knot every 15 pictures) with
# the least jerk that still keeps the points. Turn, pitch and roll of the eye come from the course itself (where it goes a moment later, how hard it turns), then get their own smooth curves.
# Metres, x east, y up, z south, water at y 0, 30 pictures a second.
import json, math, os, sys, numpy as np
from scipy.interpolate import BSpline, CubicSpline, PchipInterpolator
from scipy.ndimage import gaussian_filter1d
HERE = os.path.dirname(os.path.abspath(__file__)); N = 5400; KN = 15; DEG = 5
S = [0, 600, 1270, 1980, 2730, 3370, 3980, 4650, 5400]
exec(open(os.path.join(HERE, 'way_keys.py')).read())   # WAY, LOOK, HER, FOC
n = np.arange(N, dtype=float); PAD = 150              # the curves go on a little before and after, so the ends are quiet
t = np.arange(-PAD - DEG * KN, N + PAD + (DEG + 1) * KN, KN).astype(float); K = len(t) - DEG - 1
des = lambda x, d=0: np.stack([BSpline(t, np.eye(K)[i], DEG, extrapolate=False).derivative(d)(x) if d else BSpline(t, np.eye(K)[i], DEG, extrapolate=False)(x) for i in range(K)], 1)
g = np.arange(-PAD, N + PAD, 5.); clean = lambda A: np.nan_to_num(A)
D3, D2, D1 = clean(des(g, 3)) * 27000, clean(des(g, 2)) * 900, clean(des(g, 1)) * 30   # by the second
def fit(at, val, w, jerk, acc=0.):   # least squares with the jerk (and a little the acceleration) as price
    A = clean(des(np.asarray(at, float))); w = np.asarray(w, float)[:, None]; val = np.asarray(val, float)
    L = (A * w).T @ (A * w) + (jerk * D3.T @ D3 + acc * D2.T @ D2) * 5 / 30 + 1e-9 * np.eye(K); return np.linalg.solve(L, (A * w).T @ (val.reshape(len(at), -1) * w))
ev = lambda c, x, d=0: clean(des(np.asarray(x, float), d)) @ c * 30. ** d
def course(off):   # off(n): from the eye to her, as the last round had it. Where HER course is given (HERWAY) the eye follows from it
    K = sorted([k if len(k) > 4 else (*k, 1.5) for k in WAY] + ([(k[0], *(np.array(k[1:4]) - off(k[0])), .22 if 2240 < k[0] < 2330 or k[0] < 1990 else .7) for k in HERWAY]))
    W = np.array([k[:4] for k in K], float); tol = np.array([k[4] for k in K], float)
    # still before the start and after the end
    at = np.concatenate([[-140, -90, -40], W[:, 0], [N + 40, N + 90, N + 140]]); P = np.concatenate([np.repeat(W[:1, 1:], 3, 0), W[:, 1:], np.repeat(W[-1:, 1:], 3, 0)]); w = 1 / np.concatenate([[.5] * 3, tol, [.5] * 3])
    return fit(at, P, w, JERK)
def main(off=None, last=True):
    E = course(off or (lambda n: np.array([0, -.9, 0]))); x = np.arange(-PAD, N + PAD, 1.); p, v, a = ev(E, x), ev(E, x, 1), ev(E, x, 2); G = lambda q, s: gaussian_filter1d(q, s, axis=0, mode='nearest')
    # direction: the course a moment later, seen from here; where she is slow the keys of LOOK say it
    AH = 24; ip = lambda q, y: np.stack([np.interp(q, x, y[:, i]) for i in range(y.shape[1])], 1)
    d = ip(x + AH, p) - p; sp = np.linalg.norm(d, axis=1); hv = np.linalg.norm(d[:, [0, 2]], axis=1); slow = np.clip((sp - 1.5) / 5, 0, 1)
    yaw = np.unwrap(np.arctan2(d[:, 0], -d[:, 2])); climb = np.arctan2(d[:, 1], np.maximum(hv, 1e-3))       # yaw 0: north, + to the right (east)
    base = np.clip(climb * CLIMB, math.radians(-26), math.radians(15)) + math.radians(LEVEL)
    W = np.zeros(len(x)); Y = yaw.copy(); Q = base.copy()
    for k in LOOK:   # (from, to, ramp, target, share[, 1: however far to the side])  target: a point, or a name of WHERE with a function of n
        a0, b0, r, tg, sh = k[:5]; u = np.clip(np.minimum((x - a0) / r + 1, (b0 - x) / r + 1), 0, 1); u = u * u * u * (u * (6 * u - 15) + 10) * sh
        if callable(tg): D8 = np.stack([G(v[:, i], 30) for i in range(3)], 1); q = np.array([tg(m, p[i], D8[i]) for i, m in enumerate(x)])
        elif tg[0] == 'dir': q = p + 1000 * np.array([math.sin(tg[1]), math.tan(tg[2]), -math.cos(tg[1])])
        else: q = np.broadcast_to(np.array(tg, float), p.shape)
        e = q - p
        ty = np.arctan2(e[:, 0], -e[:, 2]); dy = np.arctan2(np.sin(ty - Y), np.cos(ty - Y)); tp = np.arctan2(e[:, 1], np.hypot(e[:, 0], e[:, 2])); u = u * (np.exp(-(dy / 1.15) ** 4) if len(k) < 6 else 1); Y = Y + dy * u; Q = Q + (tp - Q) * u   # a thing beside or behind her does not pull
    Y = np.unwrap(Y)
    lat = (a[:, 0] * np.cos(Y) + a[:, 2] * np.sin(Y)); roll = -np.arctan(G(lat, 9) / 9.81)      # + left side up? see rot(): roll > 0 turns the eye to the left
    s = 1 / np.full(len(x), 1.); ang = fit(x[::3], np.stack([G(Y, 6), G(Q, 6), math.radians(ROLL) * np.tanh(G(roll, 14) / math.radians(20))], 1)[::3], s[::3], 2e-4)
    # her place before the eye, in the eye's frame turned upright: right, up, ahead; and how she lies in the turn (from her own course)
    H = np.array(HER, float); hr = PchipInterpolator(H[:, 0], H[:, 1:3]); at = np.arange(-PAD, N + PAD, 10.); hc = fit(at, hr(np.clip(at, H[0, 0], H[-1, 0])), np.ones(len(at)), 4e-3)
    F = np.array(FOC, float); fc = fit(at, PchipInterpolator(F[:, 0], F[:, 1])(np.clip(at, F[0, 0], F[-1, 0])), np.ones(len(at)), 4e-3)
    A, h0 = ev(ang, x), ev(hc, x); cy, sy = np.cos(A[:, 0]), np.sin(A[:, 0]); u = h0[:, 1] * np.tan(np.clip(-A[:, 1] + math.radians(SEAT), 0, .6)); u = np.maximum(u, UP[0]); u = UP[1] - np.log1p(np.exp((UP[1] - u) * 8)) / 8 + 0; u = np.where(u < UP[0], UP[0], u)
    hc = fit(x[::3], np.stack([h0[:, 0], -G(u, 14), h0[:, 1]], 1)[::3], np.ones(len(x[::3])), 2e-4); h = ev(hc, x)   # the eye looks down on her as much as it looks down at all, but is always above her
    b = p + np.stack([cy * h[:, 0] + sy * h[:, 2], h[:, 1], sy * h[:, 0] - cy * h[:, 2]], 1)
    if not last: return lambda n: (b - p)[int(round(n)) + PAD]
    bv = np.gradient(b, axis=0) * 30; ba = np.gradient(bv, axis=0) * 30; hs = np.hypot(bv[:, 0], bv[:, 2]); k = np.clip((hs - 1.5) / 5, 0, 1); k = k * k * (3 - 2 * k); u = np.clip((x - FACE[0]) / (FACE[1] - FACE[0]), 0, 1); k = k * (1 - u * u * u * (u * (6 * u - 15) + 10))
    by = np.unwrap(np.arctan2(bv[:, 0], -bv[:, 2])); by = A[:, 0] + np.arctan2(np.sin(by - A[:, 0]), np.cos(by - A[:, 0])) * k; bp = np.arctan2(bv[:, 1], np.maximum(hs, 4.)) * .65 * k
    bl = ba[:, 0] * np.cos(by) + ba[:, 2] * np.sin(by); br = -HROLL * np.arctan(G(bl, 6) / 9.81)
    own = fit(x[::3], np.stack([G(by, 5), G(np.clip(bp, -.75, .55), 7), br], 1)[::3], np.ones(len(x[::3])), 2e-4)
    C = np.concatenate([E, ang, hc, fc, own], 1); names = ['x', 'y', 'z', 'yaw', 'pitch', 'roll', 'right', 'up', 'ahead', 'F', 'hyaw', 'hpitch', 'hroll']; dig = [3, 3, 3, 5, 5, 5, 4, 4, 4, 5, 5, 5, 5]
    rows = ',\n'.join('[' + ','.join(repr(round(float(q), r)) for q in C[:, i]) + ']' for i, r in enumerate(dig))
    js = open(os.path.join(HERE, 'way_head.js')).read().replace('/*T0*/', str(int(t[0]))).replace('/*KN*/', str(KN)).replace('/*S*/', json.dumps(S)).replace('/*NAMES*/', ', '.join(names)).replace('/*TABLE*/', rows)
    open(os.path.join(HERE, '../src/10_way.js'), 'w').write(js); print('10_way.js', len(js), 'bytes;', K, 'knots')
if __name__ == '__main__':
    off = None
    for i in range(5): off = main(off, False)
    main(off)
