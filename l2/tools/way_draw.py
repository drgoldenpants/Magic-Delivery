# reads lines from l2/tools/way_view.mjs and makes sheet.jpg (or, with "film", way.mp4)
import sys, os, subprocess, numpy as np, cv2
out, W, H, how = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; T = []; ff = None
if how == 'film': ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '26', '-pix_fmt', 'yuv420p', out + '/way.mp4'], stdin=subprocess.PIPE)
def col(c, k): c = c[1:]; c = c if len(c) == 6 else ''.join(x * 2 for x in c); return tuple(int(int(c[i:i + 2], 16) * k) for i in (4, 2, 0))
for head in sys.stdin:
    n, k = map(int, head.split()); im = np.full((H, W, 3), (24, 14, 8), np.uint8); q = [sys.stdin.readline().split() for _ in range(k)]
    for a in sorted(q, key=lambda a: float(a[5])): cv2.line(im, (int(float(a[0]) * 8), int(float(a[1]) * 8)), (int(float(a[2]) * 8), int(float(a[3]) * 8)), col(a[4], float(a[5])), 1, cv2.LINE_AA, 3)
    cv2.putText(im, str(n), (5, 15), 0, .45, (255, 255, 255), 1, cv2.LINE_AA)
    for s in (-1, 1): cv2.line(im, (int(W / 2 + s * .13 * W), 0), (int(W / 2 + s * .13 * W), 6), (255, 255, 255), 1)
    if ff: ff.stdin.write(im.tobytes())
    else: T.append(im)
if ff: ff.stdin.close(); ff.wait()
else:
    c = int(os.environ.get('COLS', 8)); T += [np.zeros_like(T[0])] * (-len(T) % c); cv2.imwrite(out + '/sheet.jpg', np.vstack([np.hstack(T[i:i + c]) for i in range(0, len(T), c)]), [1, 88])
