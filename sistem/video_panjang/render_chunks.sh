#!/bin/bash
cd "$(dirname "$0")"
N=$(python3 -c "import json;print(round(json.load(open('timeline.json'))['total']*30))"); K=16; OUT=.build/full; mkdir -p $OUT
FINAL=output/Sisihkan500Ribu20Tahun_1Jan.mp4
per=$(( (N + K - 1) / K ))
job() { a=$1; b=$2; f=$OUT/r$(printf %06d $a).mp4; want=$((b-a))
  for try in 1 2 3; do
    got=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $f 2>/dev/null)
    [ "$got" = "$want" ] && return 0
    RDIR=full RANGE_A=$a RANGE_B=$b timeout 800 node engine/render.mjs script.json --only long --voice none --workers 1 > $OUT/log_$a.txt 2>&1
  done
  got=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $f 2>/dev/null); echo "GAGAL $a $got/$want"; }
i=0; for ((a=0; a<N; a+=per)); do b=$((a+per)); [ $b -gt $N ] && b=$N; job $a $b & i=$((i+1)); [ $((i%4)) -eq 0 ] && wait; done; wait
: > $OUT/list.txt; total=0
for f in $(ls $OUT/r*.mp4 | sort); do echo "file '$(basename $f)'" >> $OUT/list.txt; total=$((total + $(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $f))); done
echo "TOTAL FRAMES $total / $N"
if [ $total -eq $N ]; then
  # regenerate voice track cleanly (single process), then mix
  mkdir -p .build/voicetmp; RDIR=voicetmp RANGE_A=0 RANGE_B=1 timeout 300 node engine/render.mjs script.json --only long --voice none --workers 1 > $OUT/log_voice.txt 2>&1
  python3 mix_audio.py &&
  ffmpeg -v error -y -f concat -safe 0 -i $OUT/list.txt -c copy $OUT/video.mp4 &&
  ffmpeg -v error -y -i $OUT/video.mp4 -i final_mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -profile:v high -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $FINAL &&
  ffprobe -v error -show_entries format=duration,size -of compact $FINAL && echo FINALDONE
fi
