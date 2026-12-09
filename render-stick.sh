#!/bin/bash
# Render the StickBan documentary in 4 muted parts at concurrency 1 (concurrency 2 on a 2-CPU box dropped ~100 frames as blank layers), join, add VO.
cd /home/claude/tapcard; TOTAL=12009; PARTS=4; STEP=$(( (TOTAL + PARTS - 1) / PARTS )); : > out/stick/list.txt
for i in $(seq 0 $((PARTS-1))); do
  A=$((i*STEP)); B=$(( (i+1)*STEP - 1 )); [ $B -ge $TOTAL ] && B=$((TOTAL-1)); F=out/stick/p$i.mp4
  if [ ! -s $F ]; then npx remotion render src/stick/index.tsx StickMaster out/stick/p$i.tmp.mp4 --frames=$A-$B --muted --browser-executable=/tmp/chromium --concurrency=1 --crf=18 >/tmp/claude-0/rs$i.log 2>&1 && mv out/stick/p$i.tmp.mp4 $F || { echo "FAILED $i"; exit 1; }; fi
  echo "file '$(pwd)/$F'" >> out/stick/list.txt; echo "part $i done $(date +%T)"
done
ffmpeg -loglevel error -y -f concat -safe 0 -i out/stick/list.txt -i public/audio/StickBan.mp3 -map 0:v -map 1:a -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -c:a aac -b:a 192k out/stick/StickBan.mp4 && echo "DONE $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/stick/StickBan.mp4)"
