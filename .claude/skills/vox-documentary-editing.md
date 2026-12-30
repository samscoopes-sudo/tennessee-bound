# Vox-Style Documentary Editing — Tennessee Bound

A visual editing grammar for faceless YouTube documentaries built in Remotion (1920x1080 @ 30fps). Synthesized from Vox editorial language, cinematic film patterns, and 100+ explainer templates. Tailored for Tennessee Bound's warm paper-cream aesthetic.

---

## 1. Core Philosophy

**The screen is a desk, not a slideshow.** Every frame should feel like evidence laid out by an investigative journalist — photos, clippings, data cards, maps — with the camera moving between them like curious eyes. The audience should feel they're seeing real material, not watching generated slides cycle.

**Every visual hit lands on a spoken word.** A stamp slams on "charged", a highlight sweeps on "notice this number", a photo appears on the city name. Never fire an animation at line-start; fire it when the narrator says the trigger word.

**One hero per line.** Each narration line has exactly one thing the camera is on. Everything else dims. If a line has two ideas, split it.

---

## 2. Visual Palette (Tennessee Bound)

```
bg:      #F4F1EA   (warm cream paper)
ink:     #23201B   (near-black)
alarm:   #C0282D   (editorial red — highlights, underlines, circles)
yellow:  #FFD400   (sparingly — data emphasis only)
good:    #2F6B4F   (positive stats, growth)
land:    #E3DED3   (map/card surfaces)
stroke:  #CFC7B6   (subtle borders)
mute:    #5B564C   (secondary text)
```

**Three-color rule:** Most frames use only bg + ink + alarm. Add yellow or good only for data callouts. Never use pure white or pure black — Vox editorial never does.

**Typography:**
- Display/quotes: Georgia or Liberation Serif (warm, editorial)
- Labels/numbers/stats: Oswald (condensed, authoritative)
- Key word on screen should be at least 3% of frame height (~32px minimum)

---

## 3. Scene Type Grammar

### PHOTO Scenes — Ken Burns + Evidence Treatment
- Photos are **evidence, not decoration**. Frame them as prints on the desk with subtle paper edges.
- **Ken Burns motion:** Slow push (1.05x to 1.15x over 3-5s) OR slow pan (5% horizontal drift). Never both simultaneously.
- Photo appears with **hard cut on the narration cue** — no bouncing, no sliding, no fading. Photos are documents; they just appear, like placing a print on a desk.
- Apply subtle warm color grade to match the cream palette. Desaturate slightly (85-90% saturation).
- When transitioning between photos in the same section: cut on sentence breaks.
- **Never hold a static photo longer than 6 seconds** without a push/pan or an overlay event (highlight, label, circle).

### KINETIC Scenes — Word-Timed Impact Typography
- **Main word:** 2-4 characters MAX, slams in at 1.7x scale settling to 1.0x with spring physics (overshoot ~8%, settle in 0.35s).
- **Supporting text:** Rises from below baseline in masked slot, 0.3s expo-out.
- **One thing enters at a time.** While the keyword slams, everything else is still. While supporting text rises, the keyword is frozen.
- **Background:** Subtle dot-grid pattern (64px spacing, 6-8% opacity) drifting slowly.
- After text locks in place, **it doesn't move.** Motion comes from camera micro-drift (5px amplitude, ~7s period) and beat-pulse micro-zoom (1.2% scale pulse decaying in 0.12s).

### STAT / BARS / DONUT / TREND Scenes — Data Choreography
- **Axes draw first** (0.3s), then data builds (0.5-1.0s), then one element highlights with alarm red.
- Numbers roll up with counter animation, landing on the spoken number word.
- Keep chart background clean — no grid lines, minimal axis labels in Oswald.
- **Finance charts:** One thing highlighted at a time. Gray everything else. The highlighted bar or slice gets alarm red + a large Oswald number floating beside it.
- Trend lines draw left-to-right synced to narration pace.

### MAP / MAP3D Scenes — Geographic Storytelling
- **Camera starts wide** (whole state), **pushes to region** as narrator names the town.
- Town markers appear with a typed-on label (Oswald, 0.5s typewriter at 13 chars/sec).
- Route lines draw along roads at ~1.3s with long-tail easing.
- Use alarm red for the focal marker, mute for context markers.
- Tennessee relief: subtle topographic shading on land color. Smoky Mountains get visible elevation; West TN stays flat.

### SECTION / ARTICLE Scenes — Chapter Cards
- Full-bleed color block (bg or land) with large Georgia display text.
- Section number in Oswald, oversized (120px+), very low opacity (8-12%) behind the title.
- Entrance: text rises from baseline mask, 0.35s expo-out. No bouncing.
- Hold for 1.5-2.0s, then camera pushes forward into the first content scene.

### MGFX Scenes — Motion Graphics Interstitials
- For comparison layouts, before/after, process diagrams.
- Use card panels with rounded corners (r=12), subtle drop shadow.
- Cards slide in from off-screen, 0.4s expo-out, with 2-3 degree rotation settling to 0.
- **Stagger entries:** 0.15s between each card.

### INFOGRAPHIC / LIST / RATIO / PICTO Scenes
- Build incrementally — one item at a time, synced to narration.
- Use horizontal bars with Oswald labels, filling left-to-right.
- Pictogram arrays fill row by row, bottom to top.
- Always show the specific number (not just the visual) in alarm red Oswald.

### QUOTE Scenes — Attributed Words
- Large Georgia italic text, centered, with editorial red quotation marks.
- Text fades in line by line (0.3s each, 0.1s stagger).
- Attribution in small Oswald below, appears 0.5s after the last quote line.
- Subtle paper texture background, slightly darker than standard bg.

### CTA Scenes — Call to Action
- Simple, clean. Channel name in Oswald, subscribe prompt.
- Use the warm palette — no aggressive colors beyond alarm red on the CTA button.

---

## 4. Camera & Motion Rules

### Two-Layer Frame Rate (Vox Core Principle)
- **Camera moves** at full 30fps — smooth, deliberate.
- **Element animations** (labels appearing, highlights sweeping, icons popping) step at 15fps equivalent (hold every other frame). This creates the handmade editorial feel.
- In Remotion: use `Math.floor(frame / 2) * 2` for element animation progress, but let camera interpolation run on every frame.

### Camera Vocabulary
| Move | Duration | Easing | Use |
|------|----------|--------|-----|
| Push in | 0.6-1.5s | sineInOut | Landing on a hero |
| Pull back | 0.85-1.0s | cubic-bezier(.33,0,.2,1) | Revealing context |
| Pan/track | 1.3-1.8s | cubic-bezier(.33,0,.2,1) | Following a connection |
| Hold (micro-drift) | any | sine, 5px amp | Reading time |
| Quick push (reveal) | 0.28-0.35s | expoOut | "Look at THIS" moment |

### Entry Animations
| Element | Method | Notes |
|---------|--------|-------|
| Photos | Hard cut (instant appear) | No bounce, no slide. Photos are documents. |
| Data cards | Slide from off-screen | 0.4s expoOut, 2-3deg rotation settling to 0 |
| Labels | Typewriter | 13 chars/sec, stepped frame rate |
| Highlights | Sweep left-to-right | 0.5-0.9s, synced to spoken word |
| Red circles | One-stroke draw | 0.65s, ends don't quite meet |
| Numbers | Roll-up counter | Land on the spoken number |
| Map markers | Pop with typed label | Marker pops 0.3s, label types 0.5s |

### Exit Animations
- **Faster than entrance** — 0.18s expoIn, elements shrink to 0.6x and drop 60px while fading.
- Stagger exits at 0.03s intervals.
- Old items **dim** (opacity 0.3) rather than disappear, unless the scene is changing entirely.

---

## 5. Transitions (Most Common to Least)

1. **Hard cut** (80% of transitions): Cut on the narration sentence break. No effect. This is the Vox standard.
2. **Push in → cut to full-frame photo:** Camera pushes into a small photo on the board (1.0-1.4s sineInOut), then hard cut to the same photo filling the frame. Reads as "let's look closer."
3. **Camera pan along connection:** Follow a string/route/arrow from one cluster to the next (1.3-1.8s, long-tail easing). Next element slides in from the direction of travel.
4. **Pull back → reveal:** Camera pulls out to show the full board/context (0.85s, fast start + long tail).
5. **Color block wipe:** A full-color band (alarm red or bg) wipes across to the next section. Use only at major section boundaries. 0.5s expoInOut.

**Never use:** Dissolves, star wipes, zoom-blur, 3D flips, or any transition that looks like a PowerPoint template. Vox editorial transitions are either invisible (hard cut) or motivated by the story (following a connection).

---

## 6. Pacing Rules

### Shot Duration
- **Target: 3-5 seconds per shot** for the main content pace. This is the Vox "slow" documentary pace (~12-15 cuts/minute).
- **Stat reveals:** Can hold 5-7s if the data is building.
- **Photos:** 3-6s with Ken Burns motion.
- **Kinetic text:** 2-3s (word slams, then reading time).
- **Maps:** 4-8s (wider shots with geographic context need more time).

### Anti-Slideshow Rules
- **No two consecutive static shots.** If a photo holds still, the next shot must have motion (a push, a data build, a highlight sweep).
- **No three photos in a row without an interstitial** (a stat, a kinetic text beat, a map, or a data viz).
- **Every 15-20 seconds, change the visual mode** — go from photo to data to map to kinetic text. The variety is what keeps documentary pacing alive.
- **QA check:** If you can remove a shot and the story still works, the shot is decoration. Replace it with evidence.

### Voice Alignment
- Voiceover: Kokoro ONNX, "am_michael", 0.9 speed, ~135-140 wpm effective.
- Visual events should land 0-1 frame BEFORE the spoken word (humans are more sensitive to sound leading than lagging — EBU R37: sound can lead by up to 40ms, lag by up to 60ms).
- Each scene's duration = (word_count / 135 * 60) + 0.8s buffer.

---

## 7. Editorial Design Details

### The "Intentionally Imperfect" Rule
Vox's art director: "You don't want it to look perfect because that might make it look more like an ad than an editorial piece." Apply:
- Slight rotation on photos (1-2 degrees)
- Highlight strokes that don't perfectly follow text baselines
- Red circles that don't quite close
- Paper textures with visible fiber
- Shadows that are barely visible (blur 10, offset 3,6, alpha 0.28)

### Color Grading for Photos
- All photos get a subtle warm grade to match the cream palette
- Reduce saturation to 85-90%
- Slight sepia/warm lift in shadows
- Gentle vignette (not heavy — this isn't Instagram)
- Consistent look across ALL photos in the video

### Text Hierarchy
1. **Hero stat/number:** Oswald 72-96px, alarm red
2. **Section title:** Georgia 48-56px, ink
3. **Subtitle/descriptor:** Oswald 24-32px, mute
4. **Data labels:** Oswald 16-20px, mute
5. **Photo captions:** Oswald 14px, mute, bottom-left

---

## 8. Tennessee-Specific Patterns

### Town Introduction Sequence
When introducing a Tennessee town (Dyersburg, Cleveland, McMinnville, etc.):
1. **Wide establishing photo** of the town (3s, Ken Burns push)
2. **Map zooms** from state overview to town location (2s)
3. **Town name** in kinetic Oswald slam (1.5s)
4. **Key stat** (median home price, population) rolls up (2s)
5. **Supporting photos** cycle with hard cuts (3-4s each)

### Data Comparison Pattern
When comparing Tennessee towns or housing metrics:
1. Show all items in muted gray
2. Highlight the focal item in alarm red
3. Show its specific number in large Oswald
4. Camera pushes slightly toward the highlighted item
5. Hold 2s, then dim and move to next comparison

### "The Window Is Closing" Urgency Pattern
For sections about price increases or diminishing affordability:
1. Trend line draws upward with accelerating slope
2. Camera slowly pushes in as the line rises
3. At the peak number, camera does a quick 0.28s snap-push
4. Hold on the number in alarm red for 2 beats
5. Supporting context fades in below

---

## 9. Quality Checklist (Run Before Render)

- [ ] No shot holds static (no camera move, no element animation) for more than 4 seconds
- [ ] No three consecutive PHOTO scenes without a data/kinetic/map interstitial
- [ ] Every STAT/number reveal lands on the narrator's spoken word
- [ ] All photos are warm-graded and match the cream palette
- [ ] No text smaller than 3% of frame height (32px at 1080p)
- [ ] Section transitions use hard cuts on sentence breaks
- [ ] Camera movements use proper easing (never linear)
- [ ] Highlight colors are only alarm red or yellow — no random colors
- [ ] Every image is unique — no visual repeats across the entire video
- [ ] Town photos actually depict that specific town, not generic Tennessee
- [ ] No gore, Confederate flags, destruction, blighted areas, or old engravings
- [ ] Total video pacing: 12-15 visual events per minute (not faster, not slower)

---

## 10. References

- **Vox Editorial Grammar** (huashu-art-motion/y2_vox): Collage desk metaphor, two-layer frame rate, camera easing measurements from 13 real Vox segments, six transition types, three-color system
- **Kinetic Typography** (huashu-art-motion/y5_kinetic_type): Spring-physics word slams, beat-grid alignment, stagger timing, background micro-motion
- **Cinematic Film Skill** (cinematic-skill): One-camera-one-world philosophy, word-timed visual hits, evidence board layout, spotlight dimming, self-review checklist
- **Doorless AI Templates** (doorlessai/explainer-video): vox-halftone (editorial halftone + relief maps), magnates-corkboard (investigative evidence board), spotlight-map-flyover (geographic storytelling), wealth-compounding (finance editorial)
- **Style Preset:** `style-presets/documentary-faceless.json` (Tennessee Bound palette and typography)
