#!/bin/bash
# cut_piece.sh <film.mp4> <out folder> <name> <from> <to> [height] [crf]: pictures from..to-1 of the film as a clip of the game (silent mp4 + mp3 of the same length)
set -e; F=$1; O=$2; N=$3; a=$4; b=$5; H=${6:-540}; Q=${7:-23}; W=$((H*16/9)); W=$((W+W%2)); s=$(python3 -c "print(max(0,$a/30-2))"); k=$(python3 -c "print($a-round(max(0,$a/30-2)*30))")
ffmpeg -v error -y -ss $s -i "$F" -an -vf "trim=start_frame=$k:end_frame=$((k+b-a)),setpts=PTS-STARTPTS,scale=$W:$H:flags=lanczos,format=yuv420p" -r 30 -c:v libx264 -preset slow -crf $Q -maxrate 6M -bufsize 9M -x264-params open-gop=0:keyint=30:bframes=2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart "$O/media/$N.mp4"
ffmpeg -v error -y -i "$F" -vn -af "atrim=start=$(python3 -c "print($a/30)"):end=$(python3 -c "print($b/30)"),asetpts=PTS-STARTPTS" -ar 48000 -ac 2 -c:a libmp3lame -b:a 128k "$O/sound/$N.mp3"
n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$O/media/$N.mp4"|tr -d ,); echo "$N $n of $((b-a)) pictures, $(stat -c %s "$O/media/$N.mp4") bytes"; [ "$n" = $((b-a)) ]
