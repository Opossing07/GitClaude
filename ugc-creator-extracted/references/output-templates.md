# Output Templates — Tool-by-Tool Formats

Copy, fill in the brackets, paste into the tool. Every template is plug-and-play.

These templates correspond directly to Sections 4–7 of the ugc-creator output structure
(see `SKILL.md` → Output structure). Section 1 (Production Header), 2 (UGC Script), and
3 (Shot Breakdown) are written inline in the deliverable and have no separate tool template.

---

## SECTION 4 — CHARACTER_LOCK + IMAGE ASSIGNMENT TEMPLATE

One block per actor used in the campaign. Pasted verbatim from `references/actor-roster.json` →
`character_lock_text` field. Image assignments are listed per shot.

```
================================================================
SECTION 4 — CHARACTER_LOCK + IMAGE ASSIGNMENT
================================================================

CHARACTER_LOCK — [Actor Name]:
[character_lock_text from actor-roster.json — verbatim, no edits]

Image assignment:
Shot 1: outputs/Videos/[ad_name]/references/shot_01.jpg
Shot 2: outputs/Videos/[ad_name]/references/shot_02.jpg
Shot 3: outputs/Videos/[ad_name]/references/shot_03.jpg
Shot 4: outputs/Videos/[ad_name]/references/shot_04.jpg

Source identity image: actors/[actor_id]/character.jpg
================================================================
```

### Assembled example — Matías Delgado (actor_001)

```
================================================================
SECTION 4 — CHARACTER_LOCK + IMAGE ASSIGNMENT
================================================================

CHARACTER_LOCK — Matías Delgado:
Argentine man, late 30s, medium build with broad shoulders. Warm olive skin with golden-amber undertone. Dark espresso-brown almond eyes with slight downward outer cant. Short dark brown wavy hair, slight temple recession. Defined oval jaw with permanent 2-day stubble shadow. Small faded curved scar above the left eyebrow outer edge, flat mole on right side of neck below the jawline. Same face as input image, preserve all facial asymmetries and imperfections, do not alter identity.

Image assignment:
Shot 1: outputs/Videos/[ad_name]/references/shot_01.jpg
Shot 2: outputs/Videos/[ad_name]/references/shot_02.jpg
Shot 3: outputs/Videos/[ad_name]/references/shot_03.jpg
Shot 4: outputs/Videos/[ad_name]/references/shot_04.jpg

Source identity image: actors/actor_001/character.jpg
================================================================
```

---

## SECTION 5 — NANOBANANA REFERENCE FRAME TEMPLATE

One block per shot. Pasted directly into Gemini 2.5 Flash Image after uploading the actor's
`character.jpg`. Plain language, max 3 sentences, no technical jargon.

Prompt formula: `[framing] + [what actor is doing] + [environment/light] + [outfit if changed]`.

Append the realism short string from `realism-engine.json` (`concatenated_injection_short`) at
the end if space allows — NanoBanana renders realism cues reliably even from the compressed list.

```
================================================================
SHOT [N] — NANOBANANA INSTRUCTION
================================================================

Upload: actors/[actor_id]/character.jpg

Prompt:
[1-3 sentence instruction in plain language]
[realism short string if room]

Save output to: outputs/Videos/[ad_name]/references/shot_0[N].jpg
================================================================
```

### Assembled example — Hook Talking Head, Matías

```
================================================================
SHOT 1 — NANOBANANA INSTRUCTION
================================================================

Upload: actors/actor_001/character.jpg

Prompt:
Same person as the uploaded photo. Medium close-up, face filling frame from chin to crown, caught mid-sentence with lips slightly parted and eyes locked into camera, slight forward lean. Home office, afternoon natural light from a left window, white wall behind, desk with laptop softly out of focus in background. Wearing plain dark charcoal grey cotton t-shirt. iPhone rear camera portrait mode look — strong background blur, slight halo at hair perimeter. Skin pores visible, stray hairs present, under-eye texture visible, uneven skin tone, one-sided lighting, natural film grain.

Save output to: outputs/Videos/[ad_name]/references/shot_01.jpg
================================================================
```

---

## SECTION 6 — HIGGSFIELD / SEEDANCE 2.0 PROMPT TEMPLATE

One block per shot. Pasted manually into the Higgsfield UI alongside the reference image
generated in Section 5. Seedance 2.0 responds best to <200 words, lead with subject + action.

```
================================================================
SHOT [N] — HIGGSFIELD / SEEDANCE 2.0 PROMPT
================================================================

REFERENCE IMAGE (upload in UI):
shot_0[N].jpg from outputs/Videos/[ad_name]/references/

POSITIVE PROMPT:
[Subject + action — what the actor is doing, in motion terms]
[Environment + light — where, what light source, what's around]
[Camera profile marker from ugc-creator SKILL.md → iPhone Camera Simulation Profiles]
[concatenated_injection from realism-engine.json — verbatim, at the end]

----------------------------------------------------------------
NEGATIVE PROMPT:
[actor's negative_seed from actor-roster.json] — studio lighting, three-point lighting setup,
professional backdrop, clean skin, CGI skin, plastic look, overly symmetrical face, beauty filter,
airbrushed, Instagram filter, perfect teeth without shadows, fake background, green screen
artifacts, stock photo pose, stiff posture, corporate body language, flat lighting, beauty dish,
ring light reflection in eyes

----------------------------------------------------------------
HIGGSFIELD UI PARAMETERS:
- Skill / preset: [select from higgsfield-skills/ — see ugc-creator SKILL.md Section 6 selector]
- Duration: [4-15 seconds — match shot length]
- Resolution: 720p
- Audio: [yes if ambient sound needed for B-roll / no for VO-only shots]
- Aspect ratio: 9:16 (Reels) or 4:5 (Feed)

OUTPUT FILE NAME: [adtitle]_shot[N]_v1.mp4
================================================================
```

### Assembled example — Hook Talking Head, Matías (illustrative)

```
================================================================
SHOT 1 — HIGGSFIELD / SEEDANCE 2.0 PROMPT
================================================================

REFERENCE IMAGE (upload in UI):
shot_01.jpg from outputs/Videos/[ad_name]/references/

POSITIVE PROMPT:
Argentine man in his late 30s seated at his desk speaks directly into the camera mid-sentence, lips parting and right hand beginning to rise in a natural pointing gesture, slight forward lean, jaw engaged, brow fractionally raised. Home office in afternoon, natural light entering from a left window, half-open venetian blinds casting soft diagonal bars, open laptop softly out of focus in background, white wall, 4800K warm. iPhone rear camera portrait mode, f/1.8 aperture simulation, background bokeh with depth separation, slight halo at hair perimeter, slight chromatic aberration at high-contrast edges, natural handheld micro-movement. visible skin pores on nose bridge and forehead with pore texture catching light at high points, one or two stray hairs breaking from hairline crossing forehead or cheek, faint blue-grey under-eye shadow texture with fine skin creasing at outer eye corner, slight natural uneven skin tone with warmer golden patches at nose and cheekbone center and cooler neutral at forehead, clothing fabric weave or knit texture visible in lit areas with slight wear at collar edge, natural organic film grain calibrated to ambient light level with moderate grain in shadows, slightly uneven lighting with one side falling 1-2 stops darker than primary light side with no fill compensation, subtle chromatic aberration at high-contrast edges and natural lens vignette at frame corners, natural fingernail ridge texture and surface variation when hands visible, jewelry with natural gravitational drape and micro-scratch wear texture if outfit preset includes jewelry

----------------------------------------------------------------
NEGATIVE PROMPT:
different eye color, beard fully grown or clean shaven (stubble always present), scar absent on eyebrow, mole absent on neck, different hair color, hair longer than short, different skin tone, lighter skin, darker skin, symmetrical nose, blue eyes, green eyes, light brown eyes, heavy muscular build, slim narrow build, no jawline definition — studio lighting, three-point lighting setup, professional backdrop, clean skin, CGI skin, plastic look, overly symmetrical face, beauty filter, airbrushed, Instagram filter, perfect teeth without shadows, fake background, green screen artifacts, stock photo pose, stiff posture, corporate body language, flat lighting, beauty dish, ring light reflection in eyes

----------------------------------------------------------------
HIGGSFIELD UI PARAMETERS:
- Skill / preset: 11-social-hook-SKILL.md
- Duration: 4 seconds
- Resolution: 720p
- Audio: no (VO will be added in CapCut)
- Aspect ratio: 9:16

OUTPUT FILE NAME: [adtitle]_shot1_v1.mp4
================================================================
```

---

## SECTION 7a — ELEVENLABS VOICEOVER FORMAT

### Script Template

```
================================================================
VOICEOVER — [AD TITLE]
ACTOR ON SCREEN: [Matías / Valentina / Nicolás]
VOICE PROFILE: [select voice that matches actor demographics — confirm in client context block]
TONE: [from Client Context Block — e.g. directo argentino / aspiracional / técnico / coloquial]
TOTAL DURATION: [X] seconds
================================================================

BEAT 1 — HOOK ([start]–[end] sec):
"[hook line with emphasis marks]"

BEAT 2 — PROBLEM ([start]–[end] sec):
"[problem lines with emphasis marks]"

BEAT 3 — SOLUTION ([start]–[end] sec):
"[solution lines with emphasis marks]"

BEAT 4 — CTA ([start]–[end] sec):
"[CTA lines with emphasis marks]"

================================================================
```

### Emphasis Marking Rules

```
[pause]      = natural pause between sentences (0.3–0.5 sec)
[long pause] = pause at beat transition (0.7–1 sec)
CAPS         = emphasis on this word — one per sentence maximum
...          = trailing off, let it breathe before next sentence
```

### Assembled example — SALDOYA pilot, "Pesos entran, USDT salen — Proceso"

Reference example from the SALDOYA pilot ad. Shows format and emphasis density.
For a new client, replace with the client's actual product/mechanism language.

```
================================================================
VOICEOVER — "Pesos entran, USDT salen — Proceso"
ACTOR ON SCREEN: Matías
VOICE PROFILE: male, 35-40, Argentine, confident but not corporate
TONE: directo, calm, matter-of-fact — no energy peaks, no hype
TOTAL DURATION: 15 seconds
================================================================

BEAT 1 — HOOK (0–3 sec):
"Tus clientes te pagan en pesos. [pause]
Vos podés cobrar en USDT. [pause]
Sin cambiar NADA de cómo operás."

BEAT 2 — PROBLEM (3–7 sec):
"El problema no es tu precio. [pause]
Es en qué MONEDA cobrás.
Cada venta en pesos que no dolarizás... es plata que perdés."

BEAT 3 — SOLUTION (7–13 sec):
"Con SALDOYA, la conversión es DIARIA. [pause]
A precio P2P real.
No toca nada de tu operativa. [pause]
Seguís cobrando como siempre.
El que cambia es lo que recibís."

BEAT 4 — CTA (13–15 sec):
"Si facturás más de cinco mil dólares por mes en pesos... [long pause]
esto es para VOS."

================================================================
ELEVENLABS SETTINGS:
stability: 0.65
similarity_boost: 0.80
style: 0
use_speaker_boost: true
================================================================
```

---

## SECTION 7b — CAPCUT EDITING STRUCTURE

### Timeline Template

```
================================================================
CAPCUT PROJECT — [AD TITLE]
FORMAT: 9:16 | 1080x1920 | 30fps | [X] seconds
================================================================

LAYER STACK (bottom to top):
[1] Background / base clips
[2] Main video clips (Higgsfield-generated shots in order)
[3] Voiceover audio (ElevenLabs export)
[4] Ambient sound (low level)
[5] On-screen text overlays
[6] Color grade layer (LUT or manual)

----------------------------------------------------------------
TIMELINE:

[00:00 – 00:XX] SHOT 1 — [Shot Type]
  Clip: [adtitle]_shot1_v1.mp4
  Duration: [X] seconds
  Audio: voiceover sync to "[first word of shot 1 script line]"
  Text overlay: "[on-screen text]" | placement: center | safe zone: 80%
  Transition to Shot 2: [hard cut / match cut]

[00:XX – 00:XX] SHOT 2 — [Shot Type]
  Clip: [adtitle]_shot2_v1.mp4
  Duration: [X] seconds
  Audio: voiceover sync to "[first word of shot 2 script line]"
  Text overlay: "[on-screen text]" | placement: center | safe zone: 80%
  Transition to Shot 3: [hard cut / match cut]

[00:XX – 00:XX] SHOT 3 — [Shot Type]
  [repeat pattern]

[00:XX – 00:XX] SHOT 4 — [Shot Type]
  [repeat pattern]
  Transition: FADE TO BLACK (last 0.5 sec only — do not fade audio)

================================================================
```

### Color Grade Settings

```
GRADE PROFILE: Natural UGC — anti-cinematic

Exposure:    +0.1 to +0.2 (slightly brighter than raw — mobile screens)
Contrast:    -5 to -10 (flatten slightly — high contrast reads as produced)
Highlights:  -10 to -15 (pull down blown-out areas)
Shadows:     +5 to +8 (lift shadows — not dark and moody)
Saturation:  -10 to -15 (slightly desaturated — prevents iPhone-ad look)
Temperature: +100 to +200 toward warm (reinforce natural light feel)
Tint:        0 to +50 toward green (subtle — counteracts oversaturated reds)
Sharpness:   0 (do NOT sharpen — UGC looks slightly soft)
Vignette:    very light if any

DO NOT apply: LUTs designed for cinema, heavy film grain overlays,
any preset that looks like an Instagram story template.
```

### Text Overlay Settings

```
FONT: Sans-serif, bold weight (Helvetica Neue Bold / SF Pro Bold / similar)
COLOR: White (#FFFFFF) with subtle text shadow (black, 30% opacity, 2px blur)
POSITION: Center frame, within 80% safe zone
         For hooks: upper third
         For key facts: center
         For CTA: lower third (avoid bottom 10% — platform UI overlap)
SIZE: Large enough to read on muted playback at arm's length
ANIMATION: None (no bouncing, no kinetic type) — OR: simple fade in (0.1 sec)
DURATION: Full shot duration — do not time out mid-shot
CASE: Sentence case or ALL CAPS — never mixed
```

### Sound Design

```
AUDIO STACK:

Track 1 — Voiceover (ElevenLabs):
  Level: -6dB (prominent, clear above all else)
  EQ: slight low cut below 100Hz, slight presence boost at 3-5kHz
  Compression: light (ratio 3:1, fast attack) — smooth out level peaks

Track 2 — Ambient room tone:
  Source: light interior room noise (no music, no identifiable sounds)
  Level: -24dB (barely audible — just takes the edge off silence)
  Purpose: masks artificial silence between voiceover phrases

Track 3 — Optional: very subtle accent sound at one key visual moment
  (e.g., soft click or chime when product UI appears on screen)
  Level: -18dB maximum
  Duration: 0.5 sec maximum

NO MUSIC unless explicitly requested.
Music forces content into a different category — it stops being UGC.
```

### Export Settings

```
FORMAT: MP4 (H.264)
RESOLUTION: 1080 x 1920 (9:16)
FRAME RATE: 30fps
BITRATE: 8–15 Mbps (for Meta upload — higher = better quality retention)
AUDIO: AAC 192kbps stereo
MAX FILE SIZE: 30MB for Reels (Meta spec)
NAMING: [adtitle]_[angle]_[funnelstage]_[version]_[YYYYMMDD].mp4
EXAMPLE: [client]_proceso_cold_v1_20260422.mp4
```

---

## SECTION 7c — META AD COPY FORMAT

```
================================================================
META AD COPY — [AD TITLE]
CLIENT: [client name]
FUNNEL STAGE: [cold / warm / retargeting]
================================================================

PRIMARY TEXT:
[Line 1 — HOOK: must stop scroll. This is the only line visible before "ver más"]
[Line 2 — body: 1 sentence expanding the hook]
[Line 3 — body: mechanism or proof point]
→ [CTA line: specific qualifier + action instruction]

CHARACTER LIMIT GUIDELINE:
Line 1: under 60 characters (shows fully on most devices before truncation)
Full text: under 300 characters (keeps post compact — long text hurts cold traffic)

----------------------------------------------------------------
HEADLINE (below video in feed — bold, always visible):
[max 40 characters — direct benefit, no punctuation]

----------------------------------------------------------------
DESCRIPTION (below headline — secondary):
[max 30 characters — one supporting message]

----------------------------------------------------------------
CTA BUTTON:
[Más información / Enviar mensaje / Registrarse / Saber más]

----------------------------------------------------------------
ASSEMBLED EXAMPLE (SALDOYA pilot — for format reference):

PRIMARY TEXT:
¿Sabés cuánto perdés por mes por cobrar en pesos?
Tus clientes pagan en ARS. Vos recibís USDT. Sin cambiar tu operativa.
Liquidación diaria. Precio P2P real. Pensado para negocios en serio.
→ Si facturás +USD 5K/mes en pesos, dejá tu consulta.

HEADLINE:
Pesos entran. USDT salen.

DESCRIPTION:
Conversión diaria P2P

CTA BUTTON: Más información

================================================================
```

---

## PRODUCTION PACKAGE NAMING CONVENTION

Every finished ad generates 5 files. Label them consistently.

```
[adtitle]_final.mp4
→ The final exported video ready to upload

[adtitle]_meta_copy.txt
→ Primary text + headline + description + CTA button, plain text

[adtitle]_voiceover.mp3
→ ElevenLabs voiceover export

[adtitle]_higgsfield_prompts.txt
→ All N shot prompts in order (Sections 4 + 5 + 6) with parameters, plain text

[adtitle]_consistency_log.txt
→ Filled-out consistency checklist confirming all locks held across shots

ADTITLE FORMAT: [client]_[angle]_[actor]_[funnelstage]_[YYYYMMDD]
EXAMPLE: [client]_proceso_matias_cold_20260422
```

---

## CONSISTENCY LOG TEMPLATE

Fill out and save alongside every finished ad.

```
================================================================
CONSISTENCY LOG — [adtitle]
GENERATED: [date]
CLIENT: [client name]
================================================================

ACTOR: [name] | id: [actor_001 / actor_002 / actor_003]

IDENTITY LOCKS VERIFIED:
[ ] character_lock_text pasted verbatim in Section 4 — byte-for-byte match with actor-roster.json
[ ] same character.jpg uploaded to Gemini in all [N] NanoBanana instructions
[ ] skin tone description: "[exact phrase from character_lock_text]" — consistent across all shots
[ ] eye color: "[exact phrase from character_lock_text]" — consistent across all shots
[ ] distinguishing mark 1: "[description]" — present in all face-visible shots
[ ] distinguishing mark 2: "[description]" — present in all applicable shots
[ ] hair: "[color + texture phrase from character_lock_text]" — consistent across all shots
[ ] outfit preset: [preset name] — consistent (or note if intentional change)

REALISM:
[ ] concatenated_injection pasted verbatim at end of every Higgsfield prompt
[ ] concatenated_injection_short (or longer if space) included in every NanoBanana instruction
[ ] negative_seed of selected actor included in every Higgsfield negative prompt

COMPLIANCE (per Client Context Block in CLAUDE.md):
[ ] Script complies with client-specific constraints listed in Client Context Block
[ ] No claims that violate client's regulatory category
[ ] Tone matches client tone profile
[ ] On-screen text and Meta copy reviewed against client compliance rules

TECH:
[ ] All shots: aspect_ratio matches platform (9:16 Reels / 4:5 Feed)
[ ] All shots: reference image uploaded in Higgsfield UI
[ ] Higgsfield skill preset selected per shot type (see SKILL.md Section 6 selector)
[ ] Export: 1080x1920 (or 1080x1350 for Feed), H.264, 30fps
[ ] File under 30MB for Reels

RESULT: [ ] APPROVED — ready to upload | [ ] NEEDS REVISION — see notes below

NOTES:
[any observations about generation quality, identity drift, or required regenerations]
================================================================
```
