---
name: paper-animation-skills
description: >-
  2D Angular Paper-Cutout Animation & Remotion Production Skill for "What If" /
  Edutainment YouTube channels. Implements the frame-by-frame tactile cutout
  animation mechanics (24fps timeline, On-2s/3s/4s stepped motion, 4-layer paper
  compositing, minimal pivot rigging, micro-loops, and bold title cards) using
  the locked MC (Male + Black Cat) and FMC (Female + White Cat) character sheets
  in a bright, vibrant daylight palette with dual-language (EN + TH) MLA sync.
---

# Paper-Cutout 2D Animation Skill (`paper-animation-skills`)

This skill standardizes **art direction, character consistency, frame-by-frame cutout animation mechanics, and Remotion production** for 2D "What If" / Edutainment YouTube videos.

---

## 1. Visual & Art Style Standard

- **Core Aesthetic:** **Angular Geometric Paper-Cutout** (lineless polygon shapes, subtle kraft-paper / cardstock grain texture, soft drop shadows lifting cutouts off the backdrop, **NO black outlines**, **NO thick glossy white sticker borders**).
- **Color Direction:** **Bright, Vibrant Daylight Palette** (warm cream, sky blue, mint, sunny coral, muted teal/denim) — warm and readable on mobile screens, avoiding dark/horror color grading unless a specific scene beat demands tension.
- **Eye Rule (Critical for Non-AI Look):**
  - **Normal Shots:** Flat matte dark circles inside clean off-white or signature colored rings (no glossy anime highlights).
  - **Macro Emotional Close-ups ONLY:** Detailed layered eyes (iris depth, tear droplets, light reflections) are reserved exclusively for extreme close-up reaction shots.

---

## 2. Locked Character Bible (MC, FMC & Narrator Black Cat)

Do **not** invent new random protagonists. Always use the locked designs stored in `assets/`:

| Character | Reference Sheet | Role & Stages | Signature Outfit & Features |
| :--- | :--- | :--- | :--- |
| **Black Cat (Narrator / Viewer Avatar)** | [MC_2K.png](assets/MC_2K.png) | **4th-Wall-Breaking Host & Narrator** | Charcoal-black angular paper-cut cat, red collar, amber-gold eye rings. **Only the Narrator speaks** (as the Black Cat's voice). Lives on the **top-most z-layer (`zIndex: 100+`)** above panels, dividers, and HUDs: walks across split-screen dividers to shift focus, paws/swats HUD meters, and drags paper backdrops as transitions. |
| **MC (Male)** | [MC_2K.png](assets/MC_2K.png) | **Silent Protagonist** — Child (8–11), Teen (13–17), Adult (18+, `169 cm`) | Dark charcoal angular messy hair, muted teal-blue collared shirt, dark charcoal shorts/trousers, brown crossbody bag (Teen/Adult), rectangular coral blush. Reacts silently via the 9 expressions & body language. |
| **FMC (Female)** | [FMC_2K.png](assets/FMC_2K.png) | **Silent Protagonist** — Child (8–11), Teen (13–17), Adult (18+, `158 cm`) | Warm brown angular hair with pink-yellow flower clip, pastel pink collared top, denim-blue shorts/wide-leg pants, cream tote bag (Teen/Adult), rectangular coral blush. Reacts silently; paired with silent **White Cat** (red collar, sky-blue eye rings) when needed. |

- Both sheets include **4-angle turnarounds** (`Front`, `Left`, `Back`, `Right`), **9 core expressions** (neutral, happy, surprised `!`, sad/tears, sleepy `zZ`, confused `?`, shocked `!!`, angry, cheerful `♪`), and **color swatches**.
- **Voice Rule:** MC, FMC, and White Cat **never speak** (silent expressive acting + SFX only). Supporting/background characters may speak when needed. The **Black Cat** is the sole Narrator interacting directly with MC/FMC and the viewer.

---

## 3. Frame-by-Frame Animation Mechanics (24fps Master Timeline)

Studied frame-by-frame from 24fps cutout reference animation (`95.46s` / `56` shots):

### A. Editorial Pacing & Shot Cadence
- **Master Frame Rate:** `24 fps` (cinematic 2D animation feel; 20% fewer frames than 30fps).
- **Shot Length:** Average **1.5–3.0 seconds** per shot; accelerate to **0.33–0.60 seconds** for rapid comedic/dramatic shock beats.
- **Hold Ratio:** **60–80% of frames in a shot are held** (`0` or micro movement), punctuated by crisp **snapped poses** — never let characters float continuously like PowerPoint slides.

### B. Stepped Cutout Motion (Never Smooth Linear CSS Tweens)
Quantize transform frames inside Remotion so character motion has tactile **stop-motion paper weight**:
- **On 2s (`step = 2`, 12fps feel):** Walk cycles, arm gestures, head turns, cat tail sways.
- **On 3s / 4s (`step = 3` or `4`, 6–8fps feel):** Dramatic pose snaps (e.g., raising/lowering an object, sudden head tilt).
- **On 1s (`step = 1`, 24fps):** Smooth camera pan/zoom (`scale`, `translateX/Y`) and falling particle overlays (rain, bubbles, sparks).

### C. Minimal Pivot Rigging & Sprite Swaps
Instead of redrawing 24 frames/sec, rig each character with minimal cutout pieces:
1. **Torso/Legs Base** (static or stepped bob)
2. **Head** (rotates/tilts from neck pivot)
3. **Left / Right Arms** (pivot at shoulder; swap hand poses when needed)
4. **Eyelid / Expression Swaps** (blink in 3 stepped frames: `Open → Half → Closed → Open`; swap between the 9 locked expressions)

### D. 4-Layer Paper Compositing Stack
1. **Layer 1 — Backdrop:** Crumpled/kraft paper background texture + soft vignette + optional top/bottom paper trim.
2. **Layer 2 — Cutout Stage:** MC / FMC / Companions / Props with soft paper drop shadow (`drop-shadow(0 6px 14px rgba(0,0,0,0.18))`).
3. **Layer 3 — Geometric Lighting & Micro-Loops:**
   - Translucent geometric light/shadow beams (clean polygon overlays, not 3D spotlights).
   - Minimal 2–3 element ambient loops (rising bubbles, pulsing 4-point star sparkles, rain/teardrop streaks).
4. **Layer 4 — Frame & Title Cards:**
   - Subtle rounded-corner vignette frame around the 16:9 viewport.
   - **Title Cards:** Solid textured dark/colored cardstock with bold clean/hand-lettered typography for chapter beats (`DAY 01`, `YES.`, `HOUR 24`).

---

## 4. Dual-Language YouTube "What If" Pipeline (EN + TH MLA)

To publish **one video render** with **English primary audio + Thai secondary audio track (Multi-Language Audio)**:
1. **Zero Baked-in Long Subtitles:** Keep all dialogue subtitles in separate `.srt` files (`en.srt`, `th.srt`).
2. **Universal HUDs:** On-screen survival/science HUDs must use **icons + numbers + short universal tokens** (`⏱️ DAY 07`, `❤️ 85%`, `🌡️ 42°C`, `1,670 km/h`).
3. **Time-Boxed Scenes:** Write EN and TH voiceover scripts to fit the **exact same scene duration blocks** (e.g., Scene 1 = `0:00–0:14`, Scene 2 = `0:14–0:28`) so both audio tracks stay synced to visual cues.

---

## 5. Remotion Rendering Speed & Optimization Rules

For 10–15 minute "What If" videos (`14,400–21,600` frames @ `24fps`):
- **Use `references/remotion_helpers.ts`** for `stepFrame()`, `blinkState()`, and `shakeOffset()`.
- **Pre-bake static paper backgrounds & heavy blur/texture layers** as flat PNG/JPG assets instead of computing live CSS `filter: blur()` per frame.
- **Chunked Render:** Render in 2–3 minute chapters/arcs, then concatenate losslessly with `ffmpeg -f concat -safe 0 -i list.txt -c copy final.mp4` and mux audio tracks.
- **Enable GPU & Concurrency:** Tune `--concurrency` and `--gl=egl` (or `--gl=angle`) + hardware FFmpeg encode (`h264_vaapi` / `h264_nvenc`) where supported.
