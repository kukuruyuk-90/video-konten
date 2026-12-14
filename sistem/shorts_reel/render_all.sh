#!/bin/bash
cd "$(dirname "$0")"; TOT=47.97; FPS=30
job(){ for try in 1 2 3; do timeout 900 node render_reel.js chunk $1 $2 ch/c$1.mp4 $FPS 2>ch/log$1.txt && return 0; done; echo GAGAL $1; }
for s in 0 10 20; do job $s $((s+10)) & done; wait
job 30 40 & job 40 $TOT & wait
: > list.txt; for s in 0 10 20 30 40; do echo "file 'ch/c$s.mp4'" >> list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i list.txt -i reel_mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 20 -profile:v high -level 4.1 -pix_fmt yuv420p -af volume=0.8dB -c:a aac -b:a 192k -shortest -movflags +faststart ../output/Shorts_NgontrakBuangUang_30Des.mp4 && ffprobe -v error -count_packets -show_entries stream=nb_read_packets:format=duration -of compact ../output/Shorts_NgontrakBuangUang_30Des.mp4 && echo DONE
