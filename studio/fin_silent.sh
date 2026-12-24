#!/bin/sh
# fin_silent.sh NAME OUT : join the two render parts with no audio track
printf "file %s_0.mp4\nfile %s_1.mp4\n" $1 $1 > l_$1.txt
ffmpeg -y -v error -f concat -safe 0 -i l_$1.txt -c copy -an -movflags +faststart ../videos/$2.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_type,width,height -of compact ../videos/$2.mp4
rm -f l_$1.txt
