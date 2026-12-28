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
# S3 the foundry: along the river of iron, left past the ladle, between the hammers, up through the open roof, round to the north into the nave
leg(1270, 1950, [hall(0, -.5, 8, 19), hall(45, -3.6, 6.8, 17), hall(95, 2.4, 6.6, 15), hall(140, -.6, 7.2, 13.5), hall(170, -3.4, 7.8, 13.5), hall(190, -3.4, 8, 14.5), hall(215, -1.6, 8.4, 17.5), hall(250, 1.2, 9, 20.5), hall(285, 1, 10.5, 22), hall(318, 0, 15.5, 22.5), hall(350, 0, 24.5, 23.5), hall(374, 0, 31.5, 23.5), hall(397, -3.6, 36.5, 22.5), ENG(0, 41.8, 266.3, 20.5, .4)])
# S4 the great engine: HER course, exactly as its helper gives it (l2/notes/engine_way.csv, one row every 10 pictures in the engine's own metres)
HERWAY = [(int(r[0]), *ENG(*map(float, r[1:4]))) for r in (l.split(',') for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../notes/engine_way.csv')) if l[0].isdigit())]
# from here to the north all lies NORTH.by further than first planned
NX, NZ = PLACE['north']['by']
def no(P, dy=0): return [(q[0] + NX, q[1] + dy, q[2] + NZ, *q[3:]) for q in P]
# S5 the sky harbour: along the striped airship (it on her right, between her and the sun), under the freighter, up between two that cast off
leg(2786, 3370, no([(526, 188, -1410, 26), (525, 203, -1465, 28), (519, 222, -1520, 30), (512, 238, -1572, 30), (507, 246, -1622, 30), (499, 243, -1672, 30), (482, 236, -1722, 31), (462, 240, -1772, 32), (451, 258, -1822, 33), (450, 283, -1876, 34), (452, 306, -1934, 35), (450, 324, -1990, 36)], -17))
# S6 the high air: a great bow to the left, sinking towards its end
leg(3370, 3980, no([(450, 307, -1990, 36), (440, 325, -2055, 38), (418, 344, -2125, 40), (380, 363, -2195, 41), (326, 378, -2255, 42), (258, 387, -2300, 42), (182, 388, -2325, 42), (104, 379, -2328, 42), (28, 359, -2308, 42), (-38, 330, -2270, 42), (-90, 296, -2220, 41), (-123, 261, -2170, 38)]))
# S7 the glass garden: the palm house from GARDEN.o on, 160 m, then over the terraces
leg(3980, 4455, no([(-123, 261, -2170, 38), (-139, 230, -2136, 34), (-146, 200, -2106, 29), (-148.5, 175, -2077, 22), (-150, 159, -2046, 16.5), (-155, 149.5, -2018, 14.5), (-168, 146.5, -1984, 14), (-176, 146.5, -1950, 14), (-190, 148, -1914, 14.5), (-205, 148.5, -1880, 16.5)]))
# S8 the clock tower: past its east side, a wide bow round to the south, and to the face that lies in the sun; then slowly up and away to the south-west
leg(4455, 4990, no([(-205, 148.5, -1880, 16.5), (-222, 150, -1846, 20), (-236, 154, -1808, 23), (-243, 160, -1764, 24.5), (-245, 167, -1718, 24.5), (-245, 175, -1672, 24), (-251, 183, -1630, 23), (-271, 191, -1597, 20), (-302, 198, -1581, 16.5), (-331, 203, -1584, 12.5), (-346, 206.5, -1600, 9.5), (-353.5, 209, -1612, 8)]))
leg(4990, 5330, no([(-353.5, 209, -1612, 8), (-361, 213, -1621, 7), (-371, 222, -1628, 6.5), (-382, 234, -1632, 6.5), (-392, 246, -1635, 6), (-399, 255, -1637, 4), (-402, 259, -1638, 2)]))
leg(5330, 5399, no([(-402, 259, -1638, 1.), (-403, 260, -1638.4, .3)]))
WAY[-1] = (5420, *WAY[-1][1:4], .4)
def whale(m, p, d):   # about where the whale of 36z_high_scene.js is: left, up, back in her frame
    K = [(3400, 235, -90, -60), (3560, 120, -56, -70), (3640, 60, -15, -66), (3700, 31, .5, -50), (3760, 20.5, 3, -26), (3820, 18.5, 1.5, -2), (3875, 24, -14, 8), (3930, 44, -52, 6), (4000, 78, -84, -14)]
    q = [np.interp(m, [k[0] for k in K], [k[i] for k in K]) for i in (1, 2, 3)]; h = math.hypot(d[0], d[2]); f = (d[0] / h, d[2] / h)
    return (p[0] + f[1] * q[0] - f[0] * q[2], p[1] + q[1], p[2] - f[0] * q[0] - f[1] * q[2])
def look(yaw, pitch): return ('dir', math.radians(yaw), math.radians(pitch))   # degrees right of north, up
# (from, to, ramp, target, share[, 1: however far to the side])
CL = (-312 + NX, -1672 + NZ)   # middle of the clock tower
def clock(m, p, d):   # beside the clock, so that its face stands right of the middle
    e = (CL[0] - .34 * 19 - p[0], CL[1] + .94 * 19 - p[2]); w = math.atan2(e[0], -e[1]) - math.radians(np.interp(m, [4900, 5000, 5150, 5400], [19, 18, 6, -4])); h = math.hypot(*e)
    return (p[0] + h * math.sin(w), np.interp(m, [4900, 5000, 5120, 5400], [203, 205, 211, 226]), p[2] - h * math.cos(w))
LOOK = [(-100, 60, 70, (-30, 50, -120), 1., 1),
        (1040, 1100, 70, (158, 6, -688), .4),
        (1460, 1590, 70, FND(5.0, 7.5, -187), .55),
        (2250, 2340, 80, ENG(-10, 77, -37), .34),
        (2430, 2505, 85, ENG(33.5, 94, 0), .36),
        (2800, 3010, 90, look(18, 3), .5),
        (3110, 3290, 70, look(-6, 9), .4),
        (3660, 3812, 80, whale, .43, 1),
        (4935, 5800, 150, clock, 1., 1)]
FACE = (4985, 5120)   # from here she turns with the eye, for she hovers
# her place before the eye: picture, metres to the right, metres ahead. She swings slowly from side to side
HER = [(0, .5, 2.75), (100, -.3, 2.75), (300, -.75, 2.85), (560, .5, 2.75), (720, .6, 2.85), (1010, -.45, 2.85), (1270, .5, 2.8), (1530, -.5, 2.8), (1800, .7, 2.85), (2060, .3, 3.1), (2280, -.7, 3.4), (2420, -.4, 2.8), (2620, -.4, 2.75), (2820, -.35, 2.85), (3130, -.75, 2.8), (3440, .5, 2.8), (3740, -.4, 2.9), (4060, .6, 2.8), (4300, -.75, 2.75), (4600, .6, 2.8), (4780, .3, 2.8), (4950, -.55, 2.8), (5150, -.6, 2.85), (5399, -.85, 2.9)]
SEAT = 3.5            # degrees her seat is below the middle of the picture
UP = (.56, 1.9)      # the eye is at least and at most so much over her
FOC = [(0, 2.0), (300, 1.85), (640, 1.8), (1270, 1.75), (1600, 1.7), (2000, 1.65), (2240, 1.45), (2500, 1.45), (2720, 1.55), (3000, 1.6), (3300, 1.6), (3700, 1.65), (4100, 1.75), (4300, 1.85), (4650, 1.75), (4960, 1.5), (5399, 1.45)]
