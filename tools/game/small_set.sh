#!/bin/bash
# small_set.sh [name ...]: the smaller files for phones and slow lines, game/play/media/<name>.mp4 -> game/play/media_s/<name>.mp4. Same size of picture, same number of pictures, about 0.6 of the bytes. Without names: all that are missing or older
set -e; cd "$(dirname "$0")/../../game/play"; mkdir -p media_s; L=("$@"); if [ $# = 0 ]; then for f in media/*.mp4; do n=$(basename $f .mp4); [ media_s/$n.mp4 -nt $f ] || L+=($n); done; fi
c(){ n=$1; ffmpeg -v error -y -i media/$n.mp4 -an -c:v libx264 -preset slower -crf 29 -maxrate 4500k -bufsize 6000k -x264-params open-gop=0:keyint=120:bframes=3 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart media_s/$n.tmp.mp4; k(){ ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $1|tr -d ,; }
 [ "$(k media/$n.mp4)" = "$(k media_s/$n.tmp.mp4)" ] || { echo "$n: number of pictures differs"; exit 1; }; mv media_s/$n.tmp.mp4 media_s/$n.mp4; echo "$n $(stat -c %s media/$n.mp4) -> $(stat -c %s media_s/$n.mp4) bytes"; }
export -f c; printf '%s\n' "${L[@]}" | xargs -P 2 -I{} bash -c 'c {}'
