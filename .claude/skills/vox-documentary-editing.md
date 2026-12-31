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

### Two-Layer Frame Rate (Vox Core Principle — MEASURED)
- **Camera layer** at full 30fps — smooth, continuous easing. Never step the camera — that creates jitter, not editorial feel.
- **Element layer** (labels, highlights, red lines, typing, pop-ins, map color fills) steps at 12fps ("one-beat-two" — 52% of motion frames showed stop-go-stop in measured Vox samples). This is the single biggest contributor to the Vox handmade feel.
- In Remotion: use `Math.floor(frame * 12 / fps) * fps / 12` for element animation progress (quantize to 12fps). Camera interpolation runs on every frame.
- **Common mistake #1:** Everything moving smoothly at 30fps. All-smooth = corporate video. All-stepped = jittery camera. The two layers working together is what makes it editorial.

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

1. **Hard cut** (vast majority): Cut point is placed on a phrase/sentence break in the narration (measured). No effect. This is the Vox standard.
2. **Push in → cut to full-frame photo:** Camera pushes into a small photo on the board (1.0-1.4s S-curve easing), then hard cut to a high-res version of the same image filling the frame. The halftone dots change from fine to coarse, reading as "swapped for a clearer version." Reads as "let's look closer."
3. **Pan along a red line/connection:** Camera pans horizontally along one red line (1.3-1.8s, long-tail cubic-bezier(.33,0,.2,1)). Next card slides in diagonally from the right, tilted 5-15°, leveling out over ~0.8s. Can add motion blur along direction of travel (7 stacked frames, coefficient 0.6).
4. **Pull back → reveal:** Camera pulls out from a single photo to reveal the full collage/context (~1.0s, fast start + long tail). Used at Missing Chapter around 2:30.
5. **Map color-block growth:** 2.5-3.5s, one-beat-two stepping (12fps), with a solid red dot at the line's leading end. For route tracing and geographic reveals.
6. **Paper page-turn/slide:** Paper slides along an arc with changing shadow. The signature of Missing Chapter. Can be approximated in code.

**Never use:** Dissolves, star wipes, zoom-blur, 3D flips, paper tears (template habit — appeared in ZERO of 5 measured Vox samples), fade-to-white, `@remotion/transitions` slide/wipe/clockWipe (these look like PowerPoint, not editorial). Every bouncing entrance, every drop-in, every template move makes it less Vox.

**Common mistake #2:** Using template grammar and calling it Vox. Paper tears, bouncing image drops, per-frame grain jitter. Vox photos appear directly at the hard cut. Paper texture is STATIC (measured frame-difference: 0.0-0.1). Transitions are mostly hard cuts and camera pushes. The more flashy the entrances, the less it looks editorial.

---

## 6. Pacing Rules

### Shot Duration (MEASURED from Vox)
Two distinct pacing tiers:
- **Slow tier** (Missing Chapter style — our default): median 3.3s, range 3-7s, ~12 cuts/min. Each card holds 3-7s, carried by in-card line drawing, highlights, and counter animations. This is for investigative/editorial content.
- **Fast tier** (Johnny Harris / psychedelic poster): median 1.4-1.8s, ~25-33 cuts/min. Image is nearly still; rhythm comes from the cuts themselves. Use for montage/urgency moments.

Scene-type targets:
- **Photos:** 3-5s with Ken Burns push (1.05x-1.15x). Never static longer than 6s without an overlay event.
- **Stat reveals:** 5-7s if the data is building (counter animation + hold).
- **Kinetic text:** 2-3s (word slams, then reading time).
- **Maps:** 4-7s (geographic context needs breathing room).
- **Section cards:** 1.5-2.0s hold, then push into first content scene.

### Anti-Slideshow Rules
- **No two consecutive static shots.** If a photo holds still, the next shot must have motion (a push, a data build, a highlight sweep).
- **No three photos in a row without an interstitial** (a stat, a kinetic text beat, a map, or a data viz).
- **Every 15-20 seconds, change the visual mode** — go from photo to data to map to kinetic text. The variety is what keeps documentary pacing alive.
- **QA check:** If you can remove a shot and the story still works, the shot is decoration. Replace it with evidence.

### Voice Alignment (MEASURED from Vox)
- Voiceover: Kokoro ONNX, "am_michael", speed 1.0, ~150-155 wpm effective.
- Highlighter sweeps, typing, and line drawing are **locked to the narrator's reading speed** — not to music beats, not arbitrary. Each word should correspond to a movement or action.
- Camera starts **~0.30s (9 frames) before** the element appears. This means the push begins before the narrator says the word, so the highlight/stamp lands exactly on the word.
- Visual events should land 0-1 frame BEFORE the spoken word (EBU R37: sound can lead by up to 40ms, lag by up to 60ms).
- Numbers roll up with a **0.7-0.9s lead** before the narrator says the number, so the counter lands on the spoken word.
- Hold at least **0.5s after a number lands** before moving on.
- Each scene's duration = (word_count / 150 * 60) + 0.5s buffer.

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

## 9. Rhythm & Music Alignment

- **Set the BPM grid first.** Picture and music both land on the grid. 128 BPM with eighth notes at 0.234s suits speed-run and montage pieces.
- **Acceleration = shorter segments, NOT faster tempo.** Segment sequence example: 6 eighths, then 4×5, then 3×4, then 2×3, then 1×3, then a long ending.
- **One three-note motif.** Each section uses that style's representative instrument, transposed to follow the chord. A four-chord loop is enough.
- **Hard attacks between segments.** No cross-fade, no whoosh sound.
- **Transition start = grid point.** The camera impact (scene scale from 1.03→1.0 over 20 frames) lands on the same grid point, so the audible click and visual punch are one hit.
- **Joss Fong changes the music about every 20 seconds** (measured from primary interview).
- **Ending sequence:** stop → hang → smash → reaction → close. Concretely: ding, slide-whistle fall, shatter, cat meow, low plucked bass. Timestamps align to picture event frames.

---

## 10. Three Most Common Mistakes (from Measured Analysis)

1. **Everything moving smoothly at 60/30fps.** Half of the Vox collage feel comes from the two-layer frame rate: camera smooth, elements stepped at 12fps. All-smooth = corporate video. All-stepped = jittery.
2. **Using template grammar and calling it Vox.** Paper tears (appeared in ZERO of 5 Vox samples), every image bouncing/dropping, paper texture jittering per frame, `@remotion/transitions` slide/wipe effects. Vox photos appear directly at the hard cut, paper texture is static, and transitions are mostly hard cuts and camera pushes. The more flashy the entrances, the less editorial it looks.
3. **Using the Vox logo yellow as a large background, or too many colors.** The yellow in actual Vox pieces is only the #DACF08 highlighter, used to mark key points. The base is black + paper white + one red, plus at most one accent color.

---

## 11. Quality Checklist (Run Before Render)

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

## 12. References

- **Vox Editorial Grammar** (huashu-art-motion/y2_vox): Collage desk metaphor, two-layer frame rate, camera easing measurements from 13 real Vox segments, six transition types, three-color system
- **Kinetic Typography** (huashu-art-motion/y5_kinetic_type): Spring-physics word slams, beat-grid alignment, stagger timing, background micro-motion
- **Cinematic Film Skill** (cinematic-skill): One-camera-one-world philosophy, word-timed visual hits, evidence board layout, spotlight dimming, self-review checklist
- **Doorless AI Templates** (doorlessai/explainer-video): vox-halftone (editorial halftone + relief maps), magnates-corkboard (investigative evidence board), spotlight-map-flyover (geographic storytelling), wealth-compounding (finance editorial)
- **Style Preset:** `style-presets/documentary-faceless.json` (Tennessee Bound palette and typography)
