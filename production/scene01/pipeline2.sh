set -e
S01=/home/user/tennessee-bound/production/scene01
PUB=/home/user/tennessee-bound/production/pub
echo "=== regrade stills (smooth, no baked grain) ==="
/home/user/_thirdparty/OpenMontage/.venv/bin/python "$S01/treat_stills.py"
cp -f /home/user/tennessee-bound/production/narration/s01_coldopen.wav "$PUB/scene01/"
echo "=== render ==="
cd /home/user/_thirdparty/OpenMontage/remotion-composer
npx remotion render src/index.tsx Explainer "$S01/out/s01_doc.mp4" \
  --props="$S01/s01.props.json" --public-dir="$PUB" \
  --browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome --concurrency=2
echo "=== GLITCH CHECK (pre-grain) — count of scene-changes above 0.3 ==="
N=$(ffmpeg -i "$S01/out/s01_doc.mp4" -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | grep -c "pts_time")
echo "SCENE_CHANGE_COUNT=$N   (healthy = ~7-8 = cut boundaries only)"
echo "=== film grain (post, temporal) + preview ==="
ffmpeg -y -i "$S01/out/s01_doc.mp4" -vf "noise=alls=4:allf=t" -c:v libx264 -crf 21 -preset medium -c:a aac -b:a 160k "$S01/out/s01_doc_final.mp4"
ffmpeg -y -i "$S01/out/s01_doc_final.mp4" -vf "scale=1280:-2" -c:v libx264 -crf 26 -preset veryfast -c:a aac -b:a 128k "$S01/out/s01_preview.mp4"
echo "PIPELINE2_DONE"
