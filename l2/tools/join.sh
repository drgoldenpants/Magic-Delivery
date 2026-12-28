#!/bin/bash
# join.sh <folder with all pieces of part.sh> <film.wav> <film.mp4> [pictures 5400] : joins the pieces without encoding again; stops at a gap, an overlap or an uneven step
set -e; P=$1; END=${4:-5400}; at=0; L=$(mktemp); trap 'rm -f "$L"' EXIT; v=(ffprobe -v error -select_streams v)
for f in $(ls "$P"/*.mp4 | sort); do b=$(basename "$f" .mp4); a=$((10#${b%_*})); [ $a = $at ] || { echo "expected picture $at, found $b"; exit 1; }
 n=$("${v[@]}" -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -d ,); at=$((a+n)); [ $at = $((10#${b#*_})) ] || { echo "$b holds $n pictures"; exit 1; }; echo "file '$(realpath "$f")'" >> "$L"; done
[ $at = $END ] || { echo "ends at $at, not at $END"; exit 1; }
ffmpeg -v error -y -f concat -safe 0 -i "$L" -i "$2" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -video_track_timescale 30000 -movflags +faststart "$3"
"${v[@]}" -show_entries packet=pts -of csv=p=0 "$3" | tr -d , | sort -n | awk -v e=$END 'NR>1&&$1-p!=1000{print "uneven step at picture",NR-1;x=1}{p=$1}END{print NR" pictures";exit x||NR!=e}'
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 "$3"
