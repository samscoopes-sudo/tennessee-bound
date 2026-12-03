#!/usr/bin/env bash
# SFX-only audio (no voiceover) + compressed re-encode -> under 500MB
set -e
ROOT=/home/user/tennessee-bound/production
SFX=$ROOT/sfx
SILENT=$ROOT/_film_silent.mp4
OUT=${1:-$ROOT/tennessee-healthcare-sfx.mp4}
DUR=946.47
CRF=${2:-24}

# cue  file:delaySeconds:volume
CUES=(
 "whoosh.wav:116.8:0.55"
 "boom.wav:171.3:1.0"
 "hit.wav:314.5:0.9"
 "whoosh.wav:332.3:0.55"
 "hit.wav:417.2:0.9"
 "hit.wav:481.5:1.0"
 "whoosh.wav:528.6:0.5"
 "hit.wav:833.2:0.9"
)
INPUTS=(-i "$SILENT" -f lavfi -t "$DUR" -i "anullsrc=r=48000:cl=stereo")
FILTER=""
MIX="[1:a]"      # silent base sets duration
idx=2
for cue in "${CUES[@]}"; do
  IFS=':' read -r file delay vol <<< "$cue"
  ms=$(printf "%.0f" "$(echo "$delay*1000" | bc)")
  INPUTS+=(-i "$SFX/$file")
  FILTER+="[${idx}:a]adelay=${ms}|${ms},volume=${vol},aresample=48000[s${idx}];"
  MIX+="[s${idx}]"; idx=$((idx+1))
done
FILTER+="${MIX}amix=inputs=$((idx-1)):normalize=0:dropout_transition=0[aout]"

echo "re-encoding (crf $CRF) + SFX-only mux -> $OUT"
ffmpeg -y "${INPUTS[@]}" -filter_complex "$FILTER" \
  -map 0:v -map "[aout]" \
  -c:v libx264 -crf "$CRF" -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart -shortest "$OUT" 2>/dev/null
echo "DONE $OUT  $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")s  $(( $(stat -c%s "$OUT")/1048576 ))MB"
