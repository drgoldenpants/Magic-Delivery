#!/usr/bin/env python3
"""shell_join.py <out folder> [eleven | inner]: a tiny stage for tests: short clips with every kind of join, each picture carrying its clip and number as
black and white blocks that can be read off a screen shot (shell_join.mjs). `eleven`: the flight cut at
the B of every thing, ten acts, instead of six pieces with three; `inner`: six pieces, ten acts, five of them in the middle of a piece. Needs numpy, ffmpeg."""
import json, os, subprocess, sys
import numpy as np
out = sys.argv[1]; os.makedirs(out + '/media', exist_ok=True)
here = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(here + '/../../game/play/stage1.json'))
eleven, inner = 'eleven' in sys.argv[2:], 'inner' in sys.argv[2:]
cut = list(range(0, 901, 150)) if inner else [0, 100, 160, 230, 290, 380, 440, 530, 600, 660, 750, 840] if eleven else [0, 120, 210, 300, 390, 480, 570]  # the branch points of the small flight
clips = {'start_loop': {'n': 60}, 'start_go': {'n': 45}, 'home': {'n': 45}}
for i in range(len(cut) - 1): clips['flight_%d' % (i + 1)] = {'from': cut[i], 'n': cut[i + 1] - cut[i]}
WIN = {'washing': (5, 40), 'train': (60, 120), 'glow': (125, 145), 'flowers': (150, 210), 'liner': (240, 300), 'wave': (305, 325), 'plane': (330, 390), 'balloons': (395, 405), 'moon': (406, 418), 'driver': (420, 480)}
for i, r in enumerate(S['rounds']): r.pop('until', None); r['from'], r['B'] = (cut[i] + 12, cut[i + 1]) if eleven else WIN[r['id']]
if inner:
    for i, (r, B) in enumerate(zip(S['rounds'], (60, 150, 210, 300, 450, 510, 600, 650, 700, 750))):
        last = r['id'] == 'driver'; r['from'], r['B'] = B - 30, B; clips[('pass_' if last else 'do_') + r['id']] = {'n': 45, 'join': B + (17 if last else 7 + i)}
elif eleven:
    for i, r in enumerate(S['rounds']): last = r['id'] == 'driver'; clips[('pass_' if last else 'do_') + r['id']] = {'n': 45, 'join': cut[i + 1] + (17 if last else 7 + i)}
else:
  for k, j in (('do_train', 130), ('do_liner', 311), ('do_plane', 395), ('pass_driver', 497)): clips[k] = {'n': 45, 'join': j}  # back into the middle of a piece
  clips['do_flowers'] = {'n': 45}                    # of the old kind, without `join`: must not be played
S.update(clips=clips, flightEnd=cut[-2], finale={'from': cut[-2], 'to': cut[-1]})
names = list(clips)
W, H, B = 480, 272, 30                               # 16 blocks of 30 px: white, black, 5 bits clip, 8 bits picture, parity
for k, name in enumerate(names):
    n = clips[name]['n']
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
        '-pix_fmt', 'yuv420p', '-x264-params', 'keyint=30:bframes=2', '-movflags', '+faststart', f'{out}/media/{name}.mp4'], stdin=subprocess.PIPE)
    for p in range(n):
        bits = [1, 0] + [(k >> j) & 1 for j in range(5)] + [(p >> j) & 1 for j in range(8)]
        bits.append(sum(bits) & 1)
        im = np.full((H, W), 110, np.uint8)
        for j, b in enumerate(bits): im[80:190, j * B:(j + 1) * B] = 235 if b else 20
        ff.stdin.write(im.tobytes())
    ff.stdin.close(); assert ff.wait() == 0
json.dump(S, open(out + '/stage1.json', 'w')); json.dump(names, open(out + '/names.json', 'w'))
print(len(names), 'clips')
