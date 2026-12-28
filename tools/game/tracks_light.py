# python3 tools/game/tracks_light.py <in: other.json> <out>: makes other.json lighter. It only names the thing that was hit by a wrong press (tracks.who), so every 8th picture and the larger ellipses are enough.
import sys, json
j = json.load(open(sys.argv[1])); n = 0
for t in (t for v in j.values() for t in (v if isinstance(v, list) else [v])):
    k = max(1, 8 // t['step']); t['shapes'] = t['shapes'][::k]; t['step'] *= k
    for i, l in enumerate(t['shapes']):
        l = sorted(l, key=lambda e: -e[2] * e[3]); top = l[0][2] * l[0][3] if l else 0
        l = [e for e in l if e[2] * e[3] > .12 * top][:4]; t['shapes'][i] = [[round(v, 3) for v in e[:4]] + [round(e[4])] for e in l]
json.dump(j, open(sys.argv[2], 'w'), separators=(',', ':'))
