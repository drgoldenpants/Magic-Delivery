# tracks_pan.py <folder of tracks_mask.cjs with 0-5561:4> <folder with the branch clips> <out pan.json>: the way of the window for phones held upright (game/PLAN2.md, "Full screen").
# The picture is as high as the screen, so only a window of it is seen (share of the width .26 on 390x844, .32 on 9:16). Written: for every clip the middle of the window, one number for every 3rd picture; between two numbers goes a straight line.
# How: for every picture each place of the window has a cost (her head cut: very dear; body, cat and broom cut; she far from the middle; while the thing of the round may be tapped: how much of it is not seen). The cheapest way through all pictures
# is found by dynamic programming with a cost for every movement, then smoothed (quadratic programme) with a limit for speed and change of speed and her head kept inside. Joins: the flight is one piece, a branch begins and ends with place and speed of its neighbour.
import sys, json, base64, os, re, numpy as np, scipy.sparse as sp, osqp
W, H, WIN = 320, 180, .255                       # a little narrower than the narrowest phone
PULL = float(os.environ.get('PULL', 5)); VMAX, AMAX = .30, .55                            # shares of the width a second, and a second squared
G = np.arange(.13, .8701, .005)                  # places of the middle that are tried
HEAD, FACE = ('R gface', 'R rhead', 'R rbow'), ('R gface', 'R rhead')
BROOM = ('R gstraw', 'R rstraw', 'R rstr'); OFF = ('R air', 'R gloose', 'R rloose')
CAT = ('R rcat', 'R catg')
THING = {'train': ('itnj', 'zzz'), 'liner': ('fleet L176',), 'plane': ('plbody',), 'driver': ('rcar',)}   # programs that draw the thing
MPULL = float(os.environ.get('MPULL', 15)); MOON = tuple(map(int, os.environ.get('MOON', '3964,4040').split(',')))   # only taps before 4046 bring her act
LEAVE = {'washing': (56, 156), 'moon': MOON, **({'moon1': tuple(map(int, os.environ['MOON1'].split(',')))} if os.environ.get('MOON1') else {})}   # girl and thing are too far apart for the narrow window, and the thing comes nowhere nearer: here the window may leave her for a while
# what the act is about: pictures a to b, and from where to where (shares of the width) the window should show
SHOW = {'do_wave': [(22, 34, .19, .45), (38, 78, .222, .478)], 'do_washing': [(40, 66, .41, .66), (72, 78, .40, .68), (90, 115, .335, .58)], 'do_glow': [(38, 80, .535, .785)], 'do_moon': [(46, 91, .365, .555), (105, 113, .50, .69)], 'do_balloons': [(58, 96, .41, .66)], 'do_train': [(28, 86, .335, .54)], 'do_flowers': [(66, 112, .315, .50)], 'do_liner': [(76, 140, .37, .63)], 'do_plane': [(36, 100, .385, .65)]}
TR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../game/play/tracks')
BODY = float(os.environ.get('BODY', 3.2))   # how dear it is to cut her while a thing is there
WHOLE = float(os.environ.get('WHOLE', 14))
FIRST = ('balloons', 'moon')     # where two may be asked for at the same time the window looks for this one
ENOUGH = .10                     # so much of the window filled by the thing is enough: the window need not go nearer to it
def things():   # {picture: share of the thing in each of the 320 columns}, from the exact outlines of the ten things
    from tracks_outline import fill
    o = {}
    for f in sorted(os.listdir(TR)):
        j = json.load(open(f'{TR}/{f}')); p = j.get('poly') if isinstance(j, dict) else None
        if p:
            for i, L in enumerate(p['list']):
                c = fill(L, 320, 180).sum(0).astype(float)
                for k in range(p['step']):
                    v = p['from'] + i * p['step'] + k; o[v] = o[v] if v in o and o[v][1] in FIRST else (c, j['id'])
    return o
def cols(f, thing=None):
    r = json.load(open(f)); g = lambda w: np.frombuffer(base64.b64decode(r[w]), np.uint8).reshape(H, W); s, d = g('scene'), g('rider')
    pick = lambda im, p: np.isin(im, [int(i) for i, k in r['keys'].items() if k.startswith(p) and 'mirror' not in k])
    m = {'head': pick(d, HEAD), 'broom': pick(d, BROOM), 'all': (d > 0) & ~pick(d, OFF)}
    v = r['v']
    if isinstance(v, int) and 3936 <= v <= 4020 and m['all'].any():   # her image in the glass front: only she herself, on the right
        import cv2
        _, lab = cv2.connectedComponents(cv2.dilate(m['all'].astype(np.uint8), np.ones((3, 3), np.uint8))); x = np.nonzero(m['all'])[1].max(); keep = lab == lab[:, x].max(); m = {k: q & keep for k, q in m.items()}
    if m['head'].any():   # one head: spots far from it (sparks that carry its number) do not count
        import cv2
        _, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(m['head'].astype(np.uint8), np.ones((5, 5), np.uint8))); m['head'] = m['head'] & (lab == 1 + st[1:, 4].argmax())
    m['body'] = m['all'] & ~m['broom']; o = {k: q.sum(0).astype(float) for k, q in m.items()}
    if thing: o['thing'] = (pick(s, thing) & (d == 0)).sum(0).astype(float)
    o['portal'] = r.get('portal'); return o
def inside(c, mid, w):   # share of the columns' content inside the window, for all places mid
    a = np.concatenate([[0], np.cumsum(c)]); x = np.clip(np.stack([mid - w / 2, mid + w / 2]) * W, 0, W); f = np.interp(x, np.arange(W + 1), a); return f[1] - f[0]
def ends(c, q=.0):
    i = np.nonzero(c > 0)[0]; return (i[0] / W, (i[-1] + 1) / W) if len(i) else None
def cost(o, act, leave=False, body=None, pull=PULL):   # cost of each place in G
    J = np.zeros(len(G)); w = WIN; g_ = .06 if leave else 1; tot = o['all'].sum(); p = o.get('portal'); k = 0
    if p: k = np.clip((p[2] - 5060) / 40, 0, 1); k = k * k * (3 - 2 * k); J += 14 * k * ((G - p[0]) / w) ** 2
    if tot > 25:
        h = ends(o['head']); b = o['body'].sum()
        if h:
            cut = np.maximum(0, np.maximum((G - w / 2 + .012) - h[0], h[1] - (G + w / 2 - .012))); J += g_ * (1 - k) * (cut > 1e-6) * (4 + 200 * cut * (not leave))
        if b > 0:
            J += g_ * (1 - k) * ((body or BODY) if act else 3.5) * (1 - inside(o['body'], G, w) / b); m = (o['body'] * (np.arange(W) + .5)).sum() / b / W; J += g_ * (1 - k) * (.25 if act else 1.1) * ((G - m) / w) ** 2 * 2
        if o['broom'].sum() > 0: J += (1 - k) * .35 * (1 - inside(o['broom'], G, w) / o['broom'].sum())
        J += g_ * (1 - k) * WHOLE * np.maximum(0, .68 - inside(o['all'], G, w) / tot)   # girl, cat and broom together: two thirds of them
    else: J += .3 * ((G - .5) / w) ** 2
    if act and 'thing' in o and o['thing'].sum() > 6:
        a = inside(o['thing'], G, w); hb = None if leave else headbox(o); top = a[(G >= hb[0]) & (G <= hb[1])].max(initial=0) if hb else a.max(); J += pull * min(1, max(top / a.max() / .25, top / (.05 * w * W * H))) * (1 - np.minimum(1, a / max(min(top, ENOUGH * w * W * H), .04 * a.max(), 1e-6)))   # measured by the best place that leaves her head whole; where next to nothing of it can be had the window stays with her
    return J
def way(J, dt, c0=None, c1=None, lam=26., vmax=VMAX):   # dynamic programme; J: pictures x places, dt: seconds between them
    N, K = J.shape; r = int(np.ceil(vmax * dt / .005)); D = np.arange(-r, r + 1); mv = lam * (D * .005 / dt) ** 2 * dt; S = J[0] * dt
    if c0 is not None: S = np.where(np.abs(G - c0) < .006, S, 1e9)
    B = []
    for n in range(1, N):
        P = np.full((len(D), K), 1e9)
        for i, d in enumerate(D):
            if d >= 0: P[i, d:] = S[:K - d] + mv[i]
            else: P[i, :d] = S[-d:] + mv[i]
        b = P.argmin(0); B.append(b); S = P[b, np.arange(K)] + J[n] * dt
    if c1 is not None: S = np.where(np.abs(G - c1) < .006, S, 1e9)
    k = int(S.argmin()); o = [k]
    for b in reversed(B): k = k - D[b[k]]; o.append(k)
    return G[o[::-1]]
def smooth(t, c, box, n0, n1, pre=None, post=None, v=VMAX, a=AMAX):
    # one value a picture from n0 to n1; t, c: the way at some pictures; box: {picture: (lo, hi)}; pre, post: two values before n0 and after n1 that stand
    N = n1 - n0 + 1; g = np.interp(np.arange(n0, n1 + 1), t, c); I = sp.identity(N, format='csc'); D = lambda M: M[1:] - M[:-1]
    fps = 30.; P0 = np.array(pre if pre else []); P1 = np.array(post if post else []); M = N + len(P0) + len(P1); A = sp.identity(M, format='csc'); d1 = D(A) * fps; d2 = D(d1) * fps; d3 = D(d2) * fps
    full = np.concatenate([P0, g, P1]); sl = sp.csc_matrix((M, M)); w = np.ones(M)
    # variables: places, slack of the box
    Q = sp.block_diag([2 * (sp.diags(w) + 6e-4 * d2.T @ d2 + 6e-5 * d3.T @ d3), 2 * 4000 * sp.identity(M)], format='csc'); q = np.concatenate([-2 * w * full, np.full(M, 0.)])
    lo, hi = np.full(M, .128), np.full(M, .872)
    for n, (x, y) in box.items():
        if n0 <= n <= n1: i = n - n0 + len(P0); lo[i], hi[i] = (x, y) if x <= y else ((x + y) / 2,) * 2
    fix = np.zeros(M, bool); fix[:len(P0)] = True; fix[M - len(P1):] = len(P1) > 0; lf, hf = np.where(fix, full, -9), np.where(fix, full, 9)
    C = sp.vstack([sp.hstack([A, A]), sp.hstack([A, sl]), sp.hstack([d1, sp.csc_matrix(d1.shape)]), sp.hstack([d2, sp.csc_matrix(d2.shape)])], format='csc')
    L = np.concatenate([lo, lf, np.full(M - 1, -v), np.full(M - 2, -a)]); U = np.concatenate([hi, hf, np.full(M - 1, v), np.full(M - 2, a)])
    s = osqp.OSQP(); s.setup(Q, q, C, L, U, verbose=False, eps_abs=1e-6, eps_rel=1e-6, max_iter=400000, polishing=True); r = s.solve()
    if 'solved' not in r.info.status: print('  not solved:', r.info.status)
    x = r.x[:M]; return x[len(P0):M - len(P1)]
def headbox(o, w=WIN, m=.008):
    p = o.get('portal'); h = ends(o['head'])
    if h is None or o['all'].sum() < 25 or p and p[2] > 5074: return None
    return h[1] + m - w / 2, h[0] - m + w / 2

FL = [('flight_1', 0, 624), ('flight_2', 624, 816), ('flight_3', 1440, 683), ('flight_4', 2123, 1139), ('flight_5', 3262, 1218), ('flight_6', 4480, 1082)]
B = {'wave': 2420, 'washing': 165, 'glow': 1095, 'balloons': 3734, 'moon': 4046, 'train': 624, 'flowers': 1440, 'liner': 2123, 'plane': 3262, 'driver': 4480}
N = {'home': 190, 'start_go': 150, 'start_loop': 240}
ACT = {'do_wave': {'n': 150, 'join': 2509}, 'do_washing': {'n': 182, 'join': 253}, 'do_glow': {'n': 150, 'join': 1138}, 'do_balloons': {'n': 150, 'join': 3797}, 'do_moon': {'n': 140, 'join': 4122}, 'do_train': {'n': 204, 'join': 788}, 'do_liner': {'n': 270, 'join': 2262}, 'do_flowers': {'n': 144, 'join': 1542}, 'do_plane': {'n': 189, 'join': 3398}, 'pass_driver': {'n': 254, 'join': 4734}}; ACT |= {k: v for k, v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../game/play/stage1.json')))['clips'].items() if 'join' in v or k not in ACT}   # do_<id>, pass_driver: {n, join}: begins at B, and the flight goes on at picture join
HAND = ('pass_driver',)   # windows made by hand (tools/game/pan_act.py): never drawn over here
QUICK = {'do_wave': (10, .31, 1.1)}   # she swings fast here: dearness of moving, speed, change of speed
HOLD = [(2412, 2424, .45, 200)]   # the flight: pictures a to b, the middle no further right than this, how dear: so an act that goes left at once begins well
AIM = [tuple(map(float, os.environ.get('AIM', '3774,3804,.60,150').split(',')))]   # the flight: pictures a to b, the middle no further left than this (as far as her head allows), how dear
def left(v): return next((True for a, b in LEAVE.values() if a <= v <= b), False)
def thin(x, n): return [round(float(x[min(k, len(x) - 1)]), 4) for k in range(0, (n - 1 + 2) // 3 * 3 + 1, 3)]
def read(D, names):
    from multiprocessing import Pool
    with Pool(2) as p: return dict(zip([n for n, _ in names], p.starmap(cols, [(f'{D}/{f}.json', th) for _, (f, th) in names])))
if __name__ == '__main__':
    D, BR, OUT = sys.argv[1:4]; clips = {}; say = []
    vs = [v for v in range(0, 5562) if os.path.exists(f'{D}/{v}.json')]; O = read(D, [(v, (v, None)) for v in vs]); t = np.array(vs); T = things(); act = {}
    for v in vs:
        if v in T:
            O[v]['thing'] = T[v][0]; act[v] = T[v][1]
    J = np.array([cost(O[v], v in act, left(v), *((.5, MPULL) if act.get(v) == 'moon' else (None, PULL))) for v in vs]); hb = {v: headbox(O[v], *((.26, .0) if any(a <= v <= b for a, b, *_ in AIM) else ())) for v in vs if not left(v)}
    for a, b, m, q in HOLD: J = J + q * (np.clip(np.minimum((t - a + 12) / 12, (b + 12 - t) / 12), 0, 1))[:, None] * (np.maximum(0, G - m) / WIN)[None]
    for a, b, m, q in AIM:
        for i, v in enumerate(vs):
            if a - 12 < v < b + 12: J[i] += q * min(1, (v - a + 12) / 12, (b + 12 - v) / 12) * np.maximum(0, min(m, (hb.get(v) or (0, 1))[1]) - G) / WIN
    x = smooth(t, way(J, (t[1] - t[0]) / 30), {v: b for v, b in hb.items() if b}, 0, 5561, v=np.where((np.arange(5561) > 3734) & (np.arange(5561) < 4060), .284, VMAX)); X = {'flight': x}
    for n, a, k in FL: clips[n] = thin(np.concatenate([x, [x[-1]] * 4])[a:a + k + 4], k)
    def branch(id, pre, post, c0, c1, still=False):
        n = N.get(id) or ACT[id]['n']; ks = sorted(int(m[1]) for f in os.listdir(BR) if (m := re.fullmatch(id + r'_(\d+)\.json', f)))
        if not ks or ks[-1] != n - 1: print(id, 'not yet:', len(ks), 'masks'); return
        o = read(BR, [(k, (f'{id}_{k}', None)) for k in ks]); g = np.arange(0, n - 1, 3).tolist() + [n - 1]; J0 = np.array([cost(o[k], False) for k in ks]); J = np.stack([np.interp(g, ks, J0[:, i]) for i in range(len(G))], 1)
        for a, b, lo, hi in SHOW.get(id, []):
            q = np.array([min(1, (k - a + 12) / 12, (b + 12 - k) / 12) for k in g]).clip(0)[:, None]; J = J + q * 60 * ((np.maximum(0, G - WIN / 2 - lo) + np.maximum(0, hi - G - WIN / 2)) / WIN)[None]
        if still: c = np.full(n, G[J0.sum(0).argmin()])
        else: lam, v, a = QUICK.get(id, (26., VMAX, AMAX)); c = smooth(np.array(g), way(J, 3 / 30, c0, c1, lam, v), {k: b for k, b in ((k, headbox(o[k])) for k in ks) if b}, 0, n - 1, pre, post, v, a)
        X[id] = c; O[id] = o; clips[id] = thin(np.concatenate([c, post or [c[-1]] * 2]), n)
    for k, b in B.items():
        for id in ('do_' + k, 'pass_' + k):
            if id not in HAND and (j := ACT.get(id, {}).get('join')): branch(id, [x[b - 2], x[b - 1]], [x[j], x[j + 1]], x[b], x[j])
    branch('home', [.5, .5], [x[0], x[1]], .5, x[0]); branch('start_loop', None, None, None, None, True)
    if 'start_loop' in X: s0 = X['start_loop'][0]; branch('start_go', [s0, s0], [x[0], x[1]], s0, x[0])
    seen = [(v, inside(O[v]['all'] - O[v]['broom'], np.array([x[v]]), .26)[0] / max(1, (O[v]['all'] - O[v]['broom']).sum())) for v in vs if O[v]['all'].sum() > 25]; bad = [v for v, q in seen if q < .6]; g = []
    for v in bad:
        if g and v - g[-1][1] <= 8: g[-1][1] = v
        else: g.append([v, v])
    print('less than 60 % of her (without broom) in the window:', [(a, b, round(min(q for v, q in seen if a <= v <= b), 2)) for a, b in g])
    old = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../game/play/tracks/pan.json')))['clips']; kept = [k for k in old if k not in clips]; clips |= {k: old[k] for k in kept}; print('kept as they were:', kept)
    for id in kept:   # only their ends are laid on the film's window again, over 24 pictures, where that has changed
        b = B.get(id.split('_', 1)[1]); j = ACT.get(id, {}).get('join')
        if b and j:
            y = np.array(old[id]); k = np.arange(len(y)); e = lambda q: (lambda u: u * u * (3 - 2 * u))(np.clip(1 - q / 8, 0, 1)); y = y + (x[b - 1] - y[0]) * e(k) + (x[j] - y[-1]) * e(len(y) - 1 - k); clips[id] = [round(float(v), 4) for v in y]; print(id, 'moved at its ends by at most', round(float(np.abs(y - old[id]).max()), 4))
    json.dump({'step': 3, 'clips': clips}, open(OUT, 'w'), separators=(',', ':')); np.save(OUT + '.npy', X, allow_pickle=True)
    for id in sorted(set(act.values()), key=lambda i: min(v for v in act if act[v] == i)):   # what of the thing is seen in a window of .26
        r = [v for v in vs if act.get(v) == id]; n = [min(1, max(a / max(O[v]['thing'].sum(), 1) / .5, a / (.10 * .26 * W * H))) for v in r for a in [inside(O[v]['thing'], np.array([x[v]]), .26)[0]]]; ok = [k > .99 for k in n]; run = best = 0
        for k in ok: run = run + 1 if k else 0; best = max(best, run)
        print(f'  {id}: {r[0]}-{r[-1]}, half of it or a tenth of the window: {4 * sum(ok)} pictures, longest run {4 * best}; at least a sliver: {4 * sum(k > .02 for k in n)}; there at all: {4 * sum(O[v]["thing"].sum() > 0 for v in r)}')
    for id, c in X.items():
        d = np.diff(c) * 30; o = {v: O[v] for v in vs} if id == 'flight' else O[id]; cut = lambda w: [k for k in o if (h := ends(o[k]['head'])) and o[k]['all'].sum() > 25 and not (id == 'flight' and left(k)) and not (o[k].get('portal') and o[k]['portal'][2] > 5074) and (h[0] < c[k] - w / 2 - 1e-3 or h[1] > c[k] + w / 2 + 1e-3)]
        print(f'{id}: {len(c)} pictures, {c.min():.3f}-{c.max():.3f}, speed up to {abs(d).max():.2f}, change of speed up to {abs(np.diff(d) * 30).max():.2f}; her head cut at', cut(.26))
