#!/bin/bash
# cut_flight.sh <film.mp4> <out folder> [height 540] [crf 23]: the flight in six silent pieces that end at the branch points (game/PLAN.md), and the sound of each piece as mp3
set -e; F=$1; O=$2; H=${3:-540}; Q=${4:-23}; mkdir -p "$O/media" "$O/sound"; C=(0 624 1440 2123 3262 4480 5562)
for i in 1 2 3 4 5 6; do a=${C[$((i-1))]}; b=${C[$i]}; "$(dirname "$0")/cut_piece.sh" "$F" "$O" flight_$i $a $b $H $Q; done
