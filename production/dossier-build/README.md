# Tennessee Bound — Dossier build (Vox paper skin)

The video is built on the **Vintage Dossier** Remotion engine (voice-synced, world-camera,
red-pen / typewriter / prints / maps / rolls / stamps), **re-skinned to the Vox paper palette**
(kraft-paper desk, white cut-out prints, Oswald slam headlines, red pen, yellow highlighter).

This folder holds only OUR files (the engine itself is recoverable from
`style-arsenal/originals/VintageDossier-AnyNiche.zip`). To reproduce in a fresh container:

## Rebuild
1. Extract the engine:
   `unzip "style-arsenal/originals/VintageDossier-AnyNiche.zip" -d _thirdparty/VintageDossier`
2. Set it up (installs Remotion, ffmpeg, pocketsphinx, textures, SFX; ~2-4 min):
   `cd _thirdparty/VintageDossier/VintageDossier-Pack && bash 00-setup/setup.sh`
3. Add the Vox headline font:
   `cd 00-setup/engine && npm install @fontsource/oswald@5.3.0`
4. Copy our overrides over the stock pack (PACK = VintageDossier-Pack):
   - `engine-overrides/styles-dossier/tokens.ts` → `PACK/00-setup/engine/src/styles/dossier/tokens.ts`  (Vox palette + Oswald)
   - `engine-overrides/styles-dossier/kit.tsx`   → `PACK/00-setup/engine/src/styles/dossier/kit.tsx`     (WorldDesk uses paper.jpg)
   - `engine-overrides/Root.tsx`                 → `PACK/00-setup/engine/src/Root.tsx`                    (registers TnS1)
   - `engine-overrides/videos-tennessee-bound/*` → `PACK/00-setup/engine/src/videos/tennessee-bound/`     (World.tsx + timeline.json)
   - `voice/*`                                   → `PACK/02-videos/tennessee-bound/vo/`                   (script.txt, spoken.json, words.json)
5. Prints (placeholders or real): `prep_prints.py <in.jpg> PACK/00-setup/engine/public/tennessee-bound/pN.jpg`
   and stage the narration mix: `cp voiceover-trimmed.wav PACK/00-setup/engine/public/tennessee-bound/mix.wav`
6. Render:
   `cd PACK/00-setup/engine && npx remotion render TnS1 out.mp4 --frames=0-1918 --concurrency=2 \
      --browser-executable=/opt/pw-browsers/chromium-<ver>/real/chrome-linux64/chrome`

## Voice
- Narrator: **Kokoro `am_onyx` @ 0.64** (older US male). Full narration + per-scene durations
  are in `../narration/durations.json`. `voice/words.json` = word-level alignment (pocketsphinx)
  on the pause-trimmed VO (~21.6 min); `spoken.json` maps 4 OOV words for the aligner.

## Status
- Scene 1 (cold open) = `TnS1`, 0–63.94 s, built & rendered (placeholder AI prints).
- Remaining 12 scenes: to build as chapters on the same engine, swapping in real `footage/`.
- Engine mix per plan: Dossier spine + Vox skin + OpenMontage chart inserts (S5/S7) + HyperFrames infographic clips.
