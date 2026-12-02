#!/usr/bin/env bash
# Concatenate per-beat renders, mux the continuous VO, and layer SFX. Produces final.mp4.
set -e
ROOT=/home/user/tennessee-bound/production
REN=$ROOT/render
SFX=$ROOT/sfx
VO=$ROOT/narration_hc/voiceover-trimmed.wav
OUT=${1:-$ROOT/tennessee-healthcare.mp4}

# 1) concat list (numeric order)
LIST=$(mktemp)
for f in $(ls $REN/[0-9][0-9]_*.mp4 | sort); do echo "file '$f'" >> $LIST; done
echo "== concatenating $(wc -l < $LIST) beats =="
ffmpeg -y -f concat -safe 0 -i $LIST -c copy $ROOT/_silent_full.mp4 2>/dev/null
SILENT=$ROOT/_silent_full.mp4
echo "silent video: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $SILENT)s"

# 2) SFX cues  "file:delaySeconds:volume"
CUES=(
  "boom.wav:171.3:1.0"      # "Then the hospital closed."
  "whoosh.wav:116.8:0.6"    # Celina locator in
  "hit.wav:320.8:0.9"       # Meigs 97:00 lands
  "whoosh.wav:332.3:0.6"    # overlap/trap
  "hit.wav:412.2:0.9"       # $200,000 slam
  "hit.wav:463.4:1.0"       # 12-YEAR GAP badge
  "whoosh.wav:528.6:0.55"   # checklist in
  "hit.wav:839.2:0.9"       # recap #50
)

# build ffmpeg inputs + filter
INPUTS=(-i "$SILENT" -i "$VO")
FILTER="[1:a]volume=1.0,aresample=48000[vo];"
MIX="[vo]"
idx=2
for cue in "${CUES[@]}"; do
  IFS=':' read -r file delay vol <<< "$cue"
  ms=$(printf "%.0f" "$(echo "$delay*1000" | bc)")
  INPUTS+=(-i "$SFX/$file")
  FILTER+="[${idx}:a]adelay=${ms}|${ms},volume=${vol},aresample=48000[s${idx}];"
  MIX+="[s${idx}]"
  idx=$((idx+1))
done
N=$((idx))   # total audio streams into amix (vo + sfx)
FILTER+="${MIX}amix=inputs=${N}:normalize=0:dropout_transition=0[aout]"

echo "== muxing VO + ${#CUES[@]} SFX cues =="
ffmpeg -y "${INPUTS[@]}" \
  -filter_complex "$FILTER" \
  -map 0:v -map "[aout]" \
  -c:v copy -c:a aac -b:a 192k -shortest "$OUT" 2>/dev/null
echo "== DONE: $OUT =="
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
rm -f $LIST