#!/usr/bin/env python3
"""shell_join.py <out folder>: a tiny stage for tests: short clips with every kind of join, each picture carrying its clip and number as
black and white blocks that can be read off a screen shot (shell_join.mjs). Needs numpy, ffmpeg."""
import json, os, subprocess, sys
import numpy as np
out = sys.argv[1]; os.makedirs(out + '/media', exist_ok=True)
here = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(here + '/../../game/play/stage1.json'))
cut = [0, 120, 210, 300, 390, 480, 570]            # the branch points of the small flight
clips = {'start_loop': {'n': 60}, 'start_go': {'n': 45}, 'home': {'n': 45}}
for i in range(6): clips['flight_%d' % (i + 1)] = {'from': cut[i], 'n': cut[i + 1] - cut[i]}
for i, r in enumerate(S['rounds']):
    r['from'], r['B'] = cut[i + 1] - 60, cut[i + 1]
    if i < 4: clips['do_' + r['id']] = {'n': 45}
    if i != 1: clips['miss_' + r['id']] = {'n': 45}  # one is missing on purpose
S.update(clips=clips, flightEnd=480, finale={'from': 480, 'to': 570})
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
