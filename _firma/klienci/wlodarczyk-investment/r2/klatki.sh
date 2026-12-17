#!/bin/bash
# Film -> dwa komplety klatek WebP (duże 1600 px, lekkie 900 px) + kadry startu/końca.
# Uruchamiać z katalogu r2:  bash narzedzia/klatki.sh zrodla/film-w1.mp4 w1 6.0
set -e
src=$1; v=$2; dur=${3:-6.5}
mkdir -p $v/seq/b $v/seq/s
rm -f $v/seq/b/*.webp $v/seq/s/*.webp
ffmpeg -v error -y -t $dur -i $src -vf "fps=12,scale=${BW:-1600}:-2:flags=lanczos,unsharp=5:5:0.6" -c:v libwebp -quality ${BQ:-72} -compression_level 6 $v/seq/b/%03d.webp
ffmpeg -v error -y -t $dur -i $src -vf "fps=12,scale=900:-2:flags=lanczos,unsharp=5:5:0.5" -c:v libwebp -quality 64 -compression_level 6 $v/seq/s/%03d.webp
ffmpeg -v error -y -i $src -vf "scale=1600:-2" -frames:v 1 -q:v 3 $v/img/kadr-start.jpg
ffmpeg -v error -y -sseof -0.1 -i $src -vf "scale=1600:-2" -frames:v 1 -q:v 3 $v/img/kadr-koniec.jpg
echo "$v: $(ls $v/seq/b | wc -l) klatek, duże $(du -sh $v/seq/b | cut -f1), lekkie $(du -sh $v/seq/s | cut -f1)"
