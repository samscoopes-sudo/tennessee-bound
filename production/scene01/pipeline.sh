set -e
SD=/home/user/_voice/sd.log
S01=/home/user/tennessee-bound/production/scene01
PUB=/home/user/tennessee-bound/production/pub
echo "=== waiting for SD stills ==="
for i in $(seq 1 300); do grep -q "SD_DONE" "$SD" 2>/dev/null && break; sleep 10; done
grep -q "SD_DONE" "$SD" || { echo "SD_TIMEOUT"; tail -5 "$SD"; exit 1; }
echo "=== grade stills ==="
/home/user/_thirdparty/OpenMontage/.venv/bin/python "$S01/treat_stills.py"
cp -f /home/user/tennessee-bound/production/narration/s01_coldopen.wav "$PUB/scene01/"
echo "=== render ==="
cd /home/user/_thirdparty/OpenMontage/remotion-composer
npx remotion render src/index.tsx Explainer "$S01/out/s01_doc.mp4" \
  --props="$S01/s01.props.json" --public-dir="$PUB" \
  --browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome --concurrency=2
echo "=== film grain post ==="
ffmpeg -y -i "$S01/out/s01_doc.mp4" -vf "noise=alls=6:allf=t" -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 160k "$S01/out/s01_doc_final.mp4"
echo "PIPELINE_DONE"
