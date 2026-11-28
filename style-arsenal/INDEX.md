# Style Arsenal — faceless-video visual engines

Dropped here so a fresh Claude Code session has every style engine without re-uploading.
See the memory note `route66-build-state` (and `video-style-arsenal`) for build pipeline + the open 3D-map glitch.

## originals/  (packaged skills, as uploaded — unzip to use)
- `VintageDossier-AnyNiche.zip` — Remotion documentary engine, generalized to **any niche**. House narrator = Kokoro-82M TTS (voice am_michael, free/CPU). Built the Confederate + Mustang + Route 66 videos.
- `Vox-Style-Animation (1).plugin` — **Vox paper-collage** style (Remotion). The Route 66 V5 cut uses this. Landscape 1920x1080.
- `Roblox Animation Skills or Plugin.zip` — Roblox-style animation pack.
- `2D-Modern-Animation.plugin`, `2D-Vintage-Animation.plugin` — Lumenstick 2D packs.
- `Voxstyle documentary.zip` — Vox documentary variant.

## engines/  (extracted source, lean — node_modules/renders stripped, run setup to rebuild)
- `complete-history-studio/` — skia-python parchment-atlas / map-heavy history style. `SKILL.md` + `setup.sh` + `engine/`. (examples/ demo output removed to save space; regen via scripts.)
- `Engineering Failures Studio/` — HyperFrames/GSAP/Chrome kinetic-infographic style.

## Sandbox constraints (carried from prior sessions)
- Remotion render needs `--browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome` (remotion.media Chrome host blocked). Fonts via @fontsource.
- SD1.5 via diffusers needs `HF_HUB_DISABLE_XET=1`. Wikimedia/LoC/NARA blocked or IP-throttled from the container — real footage comes in via the user's browser.
- Keep concurrency ≤2 on Remotion renders (4 OOMs).
