fin () 
{ 
    printf "file %s_0.mp4\nfile %s_1.mp4\n" $1 $1 > l.txt;
    ffmpeg -y -v error -f concat -safe 0 -i l.txt -i $1_mix.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest ../videos/$2.mp4;
    ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,duration -of compact ../videos/$2.mp4;
    ffmpeg -i ../videos/$2.mp4 -af volumedetect,ebur128=framelog=quiet -f null - 2>&1 | grep -E "mean_vol|max_vol|I: "
}
