#!/bin/bash
# part.sh <folder with 00000.png ...> <from> <to> <folder for the pieces> [crf 14] [pictures a piece 270] : a drawn part of the film as pieces of H.264, "to" not included.
# 270 a piece, so that also the leaves of the palm house stay under 100 MB (GitHub takes no larger file). mp4 and not mkv: mkv
# counts whole milliseconds, and the pictures of the film would then stand 33 and 34 ms by turns. l2/tools/join.sh joins the pieces without encoding again.
set -e; P=$1; A=$((10#$2)); B=$((10#$3)); O=$4; Q=${5:-14}; N=${6:-270}; mkdir -p "$O"
for((i=A;i<B;i++));do f=$(printf '%s/%05d.png' "$P" $i); [ -s "$f" ] || { echo "missing: $f"; exit 1; }; done
for((a=A;a<B;a+=N));do b=$((a+N<B?a+N:B)); f=$(printf '%s/%05d_%05d.mp4' "$O" $a $b)
 ffmpeg -v error -y -framerate 30 -start_number $a -i "$P/%05d.png" -frames:v $((b-a)) -vf "scale=1920:1080:flags=lanczos:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset slow -crf $Q -x264-params open-gop=0:keyint=60 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -video_track_timescale 30000 "$f"
 n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -d ,); [ $n = $((b-a)) ] || { echo "$f holds $n pictures, not $((b-a))"; exit 1; }
 s=$(stat -c %s "$f"); echo "$(sha256sum "$f" | cut -c1-64) $(basename "$f") $((s/1000000)) MB"; [ $s -lt 99000000 ] || echo "TOO LARGE for GitHub: call again with fewer pictures a piece"; done
