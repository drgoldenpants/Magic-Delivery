#!/bin/bash
# start_encode.sh <folder of 00000.png ...> <pictures> <out.mp4> [crf 27]: the clips of the start page. One group of pictures from beginning to end and all pictures of the same quality:
# with a fresh picture every second (draw.mjs) the still grass pulses, and in the loop the seam stands out more (game/notes/start.md)
set -e; ffmpeg -v error -y -framerate 30 -start_number 0 -i "$1/%05d.png" -frames:v "$2" -vf "scale=1280:720:flags=lanczos:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset slow -crf "${4:-27}" \
 -x264-params "open-gop=0:keyint=300:scenecut=0:bframes=2:ipratio=0.75:pbratio=1.0:mbtree=0:qcomp=0.8:deblock=-2,-2" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an "$3"
