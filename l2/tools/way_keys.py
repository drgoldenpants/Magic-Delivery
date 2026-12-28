# The keys of the course. A leg: from picture a to picture b through points (x, y, z, speed there, tol): the pictures between are shared out by the speeds.
# The course is that of the EYE; she is always 2.7 to 2.9 m before it and .55 to 1.2 m below.
import json, math, os
JERK = 6e-3               # price of a jerk
CLIMB, LEVEL = .60, -11.  # how much the eye looks up and down with the course; degrees it looks down on the flat
ROLL, HROLL = 5., .95     # the eye leans at most so many degrees; how much of the turn's lean she takes
WAY = []
def leg(a, b, P):
    D = [0.]
    for p, q in zip(P, P[1:]): D.append(D[-1] + math.dist(p[:3], q[:3]) / max(.3, (p[3] + q[3]) / 2))
    print(f'leg {a}-{b}: {sum(math.dist(p[:3], q[:3]) for p, q in zip(P, P[1:])):.0f} m, asks {D[-1]:.1f} s, has {(b - a) / 30:.1f} s')
    for p, d in zip(P, D):
        m = a + (b - a) * d / D[-1]
        if not WAY or m > WAY[-1][0] + 1: WAY.append((m, *p[:3], p[4] if len(p) > 4 else 1.2))
# the three great blocks: their own metres (-z the way she flies in) into the world
PLACE = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'way_place.json')))
def into(k):
    q = PLACE[k]; o = q.get('O') or q['C']; P = q.get('P', [0, 0, 0]); c, s = math.cos(math.radians(q['yaw'])), math.sin(math.radians(q['yaw']))
    def f(x, y, z, *r): x, y, z = x - P[0], y - P[1], z - P[2]; return (o[0] + c * x + s * z, o[1] + y, o[2] - s * x + c * z, *r)
    return f
FND, ENG, HAR = into('foundry'), into('engine'), into('harbour')
def hall(l, u, y, v, tol=.9): return FND(u, y, -l, v, tol)      # foundry: metres from the gate, to the right, over its floor
def round_(cx, cz, r, a0, a1, y0, y1, v, k, r1=None, v1=None):  # round a middle; degrees, 0 = east, 90 = north, + = to the left (seen from above)
    o = []
    for i in range(k + 1):
        u = i / k; w = math.radians(a0 + (a1 - a0) * u); q = r + ((r1 or r) - r) * u; o.append((cx + q * math.cos(w), y0 + (y1 - y0) * u, cz - q * math.sin(w), v + ((v1 or v) - v) * u, 1.))
    return o
# S1 the roofs: from rest on the terrace, over her own ridge, down into the steep street
leg(40, 600, [(-1, 62, 6, .6, .4), (-.6, 62.5, 2, 4), (0, 65.5, -8, 8), (1, 69.5, -24, 12), (-1, 67, -48, 14), (-6, 55, -78, 15.5), (-8, 44, -106, 16.5), (-2, 34, -134, 16.5), (8, 24.5, -164, 16), (15, 18.5, -192, 15.5), (21, 15.5, -220, 15.5), (31, 13.5, -247, 17)])
# S2 the canal
leg(600, 1270, [(31, 13.5, -247, 17), (45, 10, -280, 20), (63, 7.2, -318, 23), (79, 6.2, -358, 24.5), (94, 6.6, -402, 25), (108, 7.4, -448, 25), (119, 7.4, -496, 25), (126, 7, -545, 25), (130, 6.8, -595, 25), (135, 6.8, -645, 24), (147, 7.6, -697, 23), (164, 9.5, -748, 21), (184, 11, -789, 19)])
# S3 the foundry: along the river of iron, left past the ladle, between the hammers, up through the open roof
leg(1270, 1960, [hall(0, -.5, 8, 19), hall(45, -3.6, 6.8, 17), hall(95, 2.4, 6.6, 15), hall(140, -.6, 7.2, 13.5), hall(170, -3.4, 7.8, 13.5), hall(190, -3.4, 8, 14.5), hall(215, -1.6, 8.4, 17.5), hall(250, 1.2, 9, 20.5), hall(285, 1, 10.5, 21.5), hall(318, 0, 15.5, 22.5), hall(350, 0, 24, 23.5), hall(384, 0, 33.5, 24), hall(415, 0, 38, 24), ENG(0, 41.5, 262, 23.5)])
# S4 the great engine: through the nave and the great wheel, once round the main shaft, rising, out ahead
E4 = [ENG(0, 41.5, 262, 23.5), ENG(0, 41.6, 220, 23), ENG(0, 41.6, 180, 22, 1.), ENG(-1, 42, 145, 21, .8), ENG(-4, 43, 110, 20, .8), ENG(-9, 44.6, 76, 18.5, .8), ENG(-14, 46.6, 46, 17.5, .8), ENG(-17, 48.2, 30, 16.5, .6), ENG(-21.5, 50.6, 13, 16, .8)]
for g in range(8, 345, 21): t = math.radians(g); E4.append(ENG(-24.5 * math.cos(t), 52 + 94 * g / 360, -24.5 * math.sin(t), 15.3, .9))
E4 += [ENG(-22.8, 148.5, -13, 16, .9), ENG(-17, 151, -33, 17.5, .9), ENG(-10, 152.3, -50, 19, .8)]
leg(1960, 2710, E4)
# S5 the sky harbour, in its helper's own course: along the striped airship (it on her right, between her and the sun), under the freighter's belly, up between two that cast off
H5 = [(2860, 660, 236, -1592), (2920, 661, 250, -1652), (2980, 658, 257, -1712), (3040, 648, 268, -1776), (3100, 630, 285, -1842), (3160, 613, 300, -1905), (3220, 601, 316, -1965), (3280, 583, 344, -2020), (3340, 553, 380, -2072), (3400, 524, 404, -2114), (3450, 500, 420, -2150)]
a, b = ENG(-10, 152.3, -50), HAR(*H5[0][1:]); WAY += [(n, *HAR(x, y + .5, z), 1.6) for n, x, y, z in H5]
# S6 the high air: a great bow to the left, down to the garden
c = HAR(*H5[-1][1:])
leg(3450, 4172, [(*c, 30), (c[0] - 50, c[1] + 12, c[2] - 55, 33), (330, 405, -2172, 35), (246, 407, -2232, 37), (152, 396, -2266, 38), (58, 373, -2275, 39), (-30, 341, -2259, 39), (-94, 305, -2224, 37), (-129, 268, -2183, 35), (-144, 231, -2145, 31), (-149, 198, -2110, 26), (-149.5, 173.5, -2078, 20), (-150, 159.5, -2046, 15.5)])
# S7 the glass garden: the palm house from (-152,-2034) to (-200,-1881)
leg(4172, 4600, [(-150, 159.5, -2046, 15), (-155, 149.5, -2018, 13), (-168, 146.5, -1984, 12.3), (-176, 146.5, -1950, 12.3), (-190, 148, -1914, 12.8), (-205, 148.5, -1880, 14.5), (-219, 150, -1850, 16)])
# S8 the clock tower, middle (-312,-1672): straight towards the north face while it gets twelve, round the tower to the left, over the south-west, and still
leg(4600, 4985, [(-219, 150, -1850, 16), (-236, 156, -1818, 16.5), (-254, 166, -1784, 16), (-272, 180, -1752, 14.5), (-288, 194, -1727, 12.5), (-306, 205, -1715.5, 13)])
leg(4985, 5330, [(-306, 205, -1715.5, 13)] + [(*q[:4], 2.5) for q in round_(-312, -1672, 42, 98, 216, 208, 250, 14, 8, 61, 3.5)] + [(-359, 252, -1633, 2)])
leg(5330, 5399, [(-359, 252, -1633, 1.2), (-357.8, 252.4, -1631, .4)])
WAY[-1] = (5420, *WAY[-1][1:4], .4)
def whale(m, p, d):   # about where the whale of 36z_high_scene.js is: left, up, back in her frame
    K = [(3400, 235, -90, -60), (3560, 120, -56, -70), (3640, 60, -15, -66), (3700, 31, .5, -50), (3760, 20.5, 3, -26), (3820, 18.5, 1.5, -2), (3875, 24, -14, 8), (3930, 44, -52, 6), (4000, 78, -84, -14)]
    q = [np.interp(m, [k[0] for k in K], [k[i] for k in K]) for i in (1, 2, 3)]; h = math.hypot(d[0], d[2]); f = (d[0] / h, d[2] / h)
    return (p[0] + f[1] * q[0] - f[0] * q[2], p[1] + q[1], p[2] - f[0] * q[0] - f[1] * q[2])
def look(yaw, pitch): return ('dir', math.radians(yaw), math.radians(pitch))   # degrees right of north, up
# (from, to, ramp, target, share[, 1: however far to the side])
LOOK = [(-100, 60, 70, (-30, 50, -120), 1., 1),
        (1040, 1100, 70, (158, 6, -688), .4),
        (1460, 1590, 70, FND(5.0, 7.5, -187), .55),
        (2215, 2332, 62, ENG(-10, 77, -37), .40),
        (2398, 2490, 62, ENG(33.5, 94, 0), .42),
        (2760, 3010, 90, look(18, 3), .5),
        (3110, 3290, 70, look(-14, 9), .5),
        (3330, 3440, 60, look(-18, 0), .4),
        (3660, 3812, 80, whale, .43, 1),
        (4760, 5010, 110, (-312, 203, -1672), .45, 1),
        (5010, 5180, 110, (-312, 215, -1672), .15, 1),
        (5330, 5700, 320, (240, 60, -1700), 1., 1)]
FACE = (5030, 5250)   # from here she turns with the eye, for she hovers
# her place before the eye: picture, metres to the right, metres ahead. She swings slowly from side to side
HER = [(0, .5, 2.75), (100, -.3, 2.75), (300, -.75, 2.85), (560, .5, 2.75), (720, .6, 2.85), (1010, -.45, 2.85), (1270, .5, 2.8), (1530, -.5, 2.8), (1800, .7, 2.85), (2210, .7, 2.8), (2520, -.5, 2.8), (2820, -.35, 2.85), (3130, -.75, 2.8), (3440, .5, 2.8), (3740, -.4, 2.9), (4060, .6, 2.8), (4300, -.75, 2.75), (4600, .6, 2.8), (4930, .75, 2.8), (5200, -.55, 2.85), (5399, -.8, 2.9)]
SEAT = 3.5            # degrees her seat is below the middle of the picture
UP = (.56, 1.9)      # the eye is at least and at most so much over her
FOC = [(0, 2.0), (300, 1.85), (640, 1.8), (1270, 1.75), (1600, 1.7), (2000, 1.65), (2240, 1.45), (2500, 1.45), (2720, 1.6), (3000, 1.6), (3300, 1.6), (3700, 1.65), (4100, 1.75), (4300, 1.85), (4650, 1.75), (4960, 1.6), (5399, 1.5)]
