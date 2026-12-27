# tracks_sheet.py <folder of pictures %05d.jpg> <track.json[:name]> <sheet.jpg> <v,v,... or number of pictures> [columns] [width]: the shapes of a click track laid over stills of the video
import sys, json, numpy as np, cv2
D, T, O, V = sys.argv[1:5]; C = int(sys.argv[5]) if len(sys.argv) > 5 else 4; WD = int(sys.argv[6]) if len(sys.argv) > 6 else 480
f, _, nm = T.partition(':'); t = json.load(open(f)); t = t[nm] if nm else t; a, b, st = t['from'], t['to'], t['step']
V = [int(x) for x in V.split(',')] if ',' in V else [int(round(a + (b - a) * i / (int(V) - 1))) for i in range(int(V))]
P = []
for v in V:
    m = cv2.imread(f'{D}/{v:05d}.jpg'); m = cv2.resize(m, (WD, WD * 9 // 16), interpolation=cv2.INTER_AREA); h, w = m.shape[:2]; k = min(max(int(round((v - a) / st)), 0), len(t['shapes']) - 1); q = m.copy(); E = t['shapes'][k] if a - 1 <= v <= b + 1 else []
    for fill in (1, 0):
        for x, y, rx, ry, g in E: cv2.ellipse(q if fill else m, (int(x * w * 16), int(y * h * 16)), (int(rx * w * 16), int(ry * h * 16)), g, 0, 360, (0, 255, 255) if fill else (0, 0, 255), -1 if fill else 1, cv2.LINE_AA, 4)
        if fill: m = cv2.addWeighted(q, .28, m, .72, 0)
    cv2.putText(m, str(v), (6, 18), 0, .55, (0, 0, 0), 3, cv2.LINE_AA); cv2.putText(m, str(v), (6, 18), 0, .55, (255, 255, 255), 1, cv2.LINE_AA); P.append(m)
while len(P) % C: P.append(np.zeros_like(P[0]))
cv2.imwrite(O, np.vstack([np.hstack(P[i:i + C]) for i in range(0, len(P), C)]), [cv2.IMWRITE_JPEG_QUALITY, 82])
