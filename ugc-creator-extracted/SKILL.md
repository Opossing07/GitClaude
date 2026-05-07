---
name: ugc-creator
description: >
  Full AI UGC ad production system for any client. Use this skill whenever the user
  wants to create a UGC-style ad, generate video prompts, build a multi-shot UGC sequence,
  write a UGC script, assign an actor to a scene, or produce content for any client.
  Trigger on: "make a UGC ad", "video prompt", "UGC script", "actor prompt", "ugc scene",
  "reels ad", "ugc video", "talking head prompt", "iphone style video", "shot sequence",
  or any time the user describes a UGC concept they want turned into production-ready
  prompts, scripts, and scene breakdowns. Also trigger when the user asks about actors,
  camera profiles, realism anchors, or shot types in the context of video ad production.
---

# UGC Creator — AI UGC Ad Production System

Production bible for generating ultra-realistic, UGC-style video ads for any client.
Every output is a complete production package: actor identity lock, scripts, shot breakdown,
NanoBanana reference prompts, Higgsfield/Seedance 2.0 video prompts, and copy.

**This skill defers to CLAUDE.md for:**
- Agency Mode and Client Input System
- Client Context Block (product, audience, pain points, tone, compliance)
- Universal Ad Framework (angles, script structure, funnel rules)
- Tool Stack and Platform Specs
- Universal Compliance Rules

Load client context from CLAUDE.md before generating anything.
If no client is specified: ask "¿Para qué cliente o producto es esto?" then proceed.

## Reference Files

| File | Purpose |
|---|---|
| `references/actor-roster.json` | Physical identity cards — Matías, Valentina, Nicolás. prompt_seed + character_lock_text + negative_seed. |
| `references/character-sheet.json` | UGC persona profiles. Personality, speaking style, scenarios. |
| `references/realism-engine.json` | 10 realism anchors + concatenated_injection. |
| `references/prompt-formulas.md` | NanoBanana + Higgsfield reusable formula cards. |
| `references/output-templates.md` | Output block templates: CHARACTER_LOCK, NanoBanana, Higgsfield, ElevenLabs, CapCut, Meta copy, consistency log. |
| `references/tapnow-workflow.json` | TapNow canvas node map — full production pipeline. |
| `references/ugc-production-reference.txt` | Complete worked example — 4-shot cold traffic ad, all 7 sections. |

## How this skill works

1. Load **Client Context Block** from CLAUDE.md (or ask if missing).
2. Select actor from `references/actor-roster.json`. Load persona from `references/character-sheet.json`.
3. Load `concatenated_injection` from `references/realism-engine.json`. Mandatory in every video prompt.
4. Use formula cards from `references/prompt-formulas.md` to build visual prompts.
5. Use output templates from `references/output-templates.md` for every tool-specific deliverable.
6. Output the complete 7-section package. Everything plug-and-play.

## Input expectations

A brief can include any of:
- Client context (product, audience, pain point) — or "Usá el contexto de [client name]"
- Ad angle (from CLAUDE.md Universal Ad Framework)
- Funnel stage (cold / warm / retargeting)
- Actor preference (or let the skill choose based on casting rules)
- Duration target (default: 15 seconds / 3–5 shots)
- Specific hook idea
- Objection to handle
- Platform: Reels (9:16) or Feed (1:1 / 4:5)

If the brief is too vague, ask ONE clarifying question. Then proceed immediately.

## Output structure

Always deliver ALL SEVEN sections in this order. Never skip a section.

### Section 1: PRODUCTION HEADER
```
CLIENT: [client name]
AD TITLE: [internal working title]
ANGLE: [from CLAUDE.md angle library]
FUNNEL STAGE: [cold / warm / retargeting]
ACTOR: [name + archetype]
PLATFORM: [Reels 9:16 / Feed 4:5]
DURATION: [target seconds]
SHOT COUNT: [N shots]
```

### Section 2: UGC SCRIPT
Full spoken script adapted to client tone and language from the Client Context Block. Format:
- Hook line (0–3 sec) — must stop the scroll
- Problem beat (3–8 sec) — pain point articulation in the client's language
- Solution reveal (8–14 sec) — client mechanism
- CTA close (14–18 sec) — conversational, not salesy

Writing rules from CLAUDE.md apply: max 12 words per sentence, one idea per beat,
no hype, no unverifiable claims. Adapt tone (directo / aspiracional / técnico / coloquial)
from the Client Context Block.

### Section 3: SHOT BREAKDOWN

For each shot, use this block:

```
SHOT [N] — [Shot Type Name]
• Script line: "[exact dialogue for this shot]"
• Duration: [X seconds]
• Framing: [framing description]
• Camera movement: [static / handheld drift / slow push-in / etc.]
• Environment: [specific location details]
• Actor action: [what the actor physically does]
• On-screen text: "[text overlay if any]"
```

### Section 4: CHARACTER_LOCK + IMAGE ASSIGNMENT

For each actor used, paste the actor's `character_lock_text` field **verbatim** from
`references/actor-roster.json`. Do not paraphrase, summarize, or rebuild it from scratch —
the field is precalculated to ~60 words of natural-language description and already includes
the closing identity anchor: "same face as input image, preserve all facial asymmetries and
imperfections, do not alter identity."

**Field roles in `actor-roster.json`:**

- `prompt_seed` — technical source of truth (hex codes, millimetric measurements,
  precise anatomical descriptors). NOT pasted into outputs directly. Used as the
  canonical reference when commissioning new actors, validating identity drift, or
  regenerating the `character_lock_text`.
- `character_lock_text` — production-ready ~60-word natural-language derivative of
  `prompt_seed`. THIS is what gets pasted into Section 4, verbatim, every time the
  actor is used. If you need to update an actor's appearance, update both fields and
  bump `schema_version` in the roster.
- `negative_seed` — what the actor must NOT look like. Carried into Section 6
  (Higgsfield negative prompt).

Then one line per shot: which reference image file to upload for that shot.

```
CHARACTER_LOCK — [Actor Name]:
[character_lock_text — verbatim from actor-roster.json]

Image assignment:
Shot 1: outputs/Videos/[ad_name]/references/shot_01.jpg
Shot 2: outputs/Videos/[ad_name]/references/shot_02.jpg
...
```

### Section 5: NANOBANANA PROMPTS (Reference Frame Generation)

One short Gemini 2.5 Flash Image instruction per shot. Plain language — NOT 6-layer technical format.
Ready to paste directly into Gemini after uploading the actor's `character.jpg`.

Prompt format: [framing] + [what actor is doing] + [environment/light] + [outfit if changed].
Max 3 sentences per shot. Never use technical jargon — talk to Gemini like your crew.

```
SHOT [N] — NanoBanana:
[1-3 sentence instruction]
Save to: outputs/Videos/[ad_name]/references/shot_0[N].jpg
```

### Section 6: HIGGSFIELD / SEEDANCE 2.0 PROMPTS

One prompt per shot optimized for Seedance 2.0. These are pasted manually into the Higgsfield UI
alongside the reference image from Section 5.

Seedance 2.0 prompt rules:
- Lead with subject + action (NOT camera movement — Seedance is not Kling)
- Describe environment and light after subject
- Include UGC realism markers at the end (from `references/realism-engine.json`)
- Keep under 200 words — Seedance responds better to concise, direct prompts
- Upload reference image directly in Higgsfield UI alongside the prompt

Select the most relevant Higgsfield skill from `higgsfield-skills/`:
- UGC talking heads / social hooks → `11-social-hook-SKILL.md`
- Conversion-focused product ads → `07-ecommerce-ad-SKILL.md`
- Brand narrative / story ads → `12-brand-story-SKILL.md`
- Motion/kinetic ads → `06-motion-design-ad-SKILL.md`

```
SHOT [N] HIGGSFIELD PROMPT:
[Full Seedance 2.0 optimized prompt — positive]

NEGATIVE:
[What to avoid for this shot — pull from actor's negative_seed plus shot-specific negatives]

PARAMETERS:
- Duration: [4-15 sec]
- Resolution: 720p
- Audio: [yes if ambient sound needed / no for VO-only]
- Reference image: shot_0[N].jpg (upload in UI)
```

### Section 7: VOICEOVER + COPY PACKAGE
```
VOICEOVER (ElevenLabs):
[Full script formatted for ElevenLabs — natural pauses marked with [pause],
emphasis marked with CAPS for the single most important word per sentence.
Language and accent match client context.]

ON-SCREEN TEXT (CapCut):
Shot 1: [text]
Shot 2: [text]
...

PRIMARY TEXT (Meta caption):
[First line = hook. Max 3 lines visible. CTA at end.]

HEADLINE: [max 40 chars]
DESCRIPTION: [max 30 chars]
```

---

## Actor Roster

Three production-ready actors in `references/actor-roster.json`.
These are the default agency talent pool — new clients can request different actors or provide their own.

**MATÍAS DELGADO** — id: `actor_001`
- Archetype: Digital founder, relatable professional, "este tipo me entiende" energy
- Target: ecommerce founders, agency owners, B2B, male-skewing cold traffic

**VALENTINA RÍOS** — id: `actor_002`
- Archetype: Sharp finance-aware entrepreneur, "ella ya lo resolvió" energy
- Target: female founders, infoproductoras, agencias digitales, female-skewing warm traffic

**NICOLÁS FERREYRA** — id: `actor_003`
- Archetype: Silent optimizer, analytical, "already fixed it before you knew it was a problem" energy
- Target: ecommerce owners, freelancers, infoproductors, younger male founders, data-heavy angles

**Casting rules (defaults — adapt per client):**
```json
{
  "cold_traffic_default": "actor_001",
  "cold_traffic_numbers_angle": "actor_003",
  "warm_traffic_female_target": "actor_002",
  "social_proof_angle": "actor_002 preferred",
  "pain_point_first_cold": "actor_003 preferred",
  "multi_actor_rule": "Never in same shot. Problem/hook beat = Matías or Nicolás. Solution/CTA beat = Valentina or same actor.",
  "identity_lock_rule": "character_lock_text verbatim in every Section 4. Never paraphrase."
}
```

For clients who require different demographics (different nationality, age, gender presentation):
note in the production header and flag for custom actor brief.

---

## iPhone Camera Simulation Profiles

Four profiles. Choose one per shot based on shot type and narrative function.
These inform the NanoBanana framing instructions and Higgsfield prompt style.

### `selfie_front_cam`
Intimate, direct, arm-length distance. Best for: hook shots, CTA close, reaction shots.
NanoBanana framing: "front camera selfie angle, chest to crown, slight upward angle as if held at chest height"
Higgsfield marker: "shot on iPhone front camera, slight barrel distortion, natural face-forward compression, deep depth of field"

### `rear_cam_portrait`
Strong subject separation, background bokeh. Best for: hook talking head, problem demonstration, reaction.
NanoBanana framing: "portrait mode, face and shoulders, strong background blur, held at arm distance from the right"
Higgsfield marker: "iPhone rear camera portrait mode, f/1.8 aperture simulation, background bokeh with depth separation, slight halo at hair perimeter"

### `mirror_selfie`
Full frame in mirror reflection, phone visible. Best for: B-roll lifestyle, full-body outfit.
NanoBanana framing: "mirror selfie, full frame visible, phone held in hand at frame edge, environment mirrored"
Higgsfield marker: "mirror selfie, full reflection visible, phone partially visible at frame edge, slightly lower contrast from secondary reflection"

### `overhead_flatlay`
Top-down, hands + objects on surface. Best for: close-up detail, screen view, process demonstration.
NanoBanana framing: "overhead flatlay, top-down angle, hands interacting with [object] on [surface]"
Higgsfield marker: "overhead 90-degree flatlay, hands partially visible, natural daylight or desk lamp, slight corner vignette"

---

## 7 UGC Shot Types

```json
[
  {
    "id": "shot_01",
    "name": "Hook Talking Head",
    "purpose": "Stop the scroll. First 3 seconds. Direct eye contact.",
    "framing": "Medium close-up: chin to crown, shoulders barely visible",
    "camera_movement": "Near-static. Micro handheld drift. No pan, no tilt.",
    "duration": "2.5–4 seconds",
    "camera_profile": "rear_cam_portrait (preferred) or selfie_front_cam",
    "realism_notes": "Capture mid-word or just-before-word moment. Eyes sharp, brow slightly engaged. NOT neutral resting face.",
    "nanobanana_cue": "Face filling frame from chin to crown, caught mid-sentence, lips slightly parted, eyes locked into lens, genuine urgency without performance."
  },
  {
    "id": "shot_02",
    "name": "Problem Demonstration",
    "purpose": "Show the pain point. Hands, phone, screen, or gesture.",
    "framing": "Medium shot: waist-up, or close-up on hands/screen",
    "camera_movement": "Slow push-in or static",
    "duration": "3–5 seconds",
    "camera_profile": "rear_cam_portrait or overhead_flatlay",
    "realism_notes": "Actor interacts with a real object. Slight frustrated or resigned expression — NOT dramatic acting.",
    "nanobanana_cue": "Waist-up, looking down at [object], slight resigned expression, not dramatic."
  },
  {
    "id": "shot_03",
    "name": "Reaction Shot",
    "purpose": "Authentic emotional moment. Surprise, relief, or realization.",
    "framing": "Close-up: face and upper chest only",
    "camera_movement": "Static with micro drift",
    "duration": "2–3 seconds",
    "camera_profile": "rear_cam_portrait",
    "realism_notes": "One beat BEFORE the expression resolves. NOT full-open-mouth surprise — that reads as acting.",
    "nanobanana_cue": "Face close-up, eyebrows fractionally raised, corners of mouth beginning to lift, caught before expression fully forms."
  },
  {
    "id": "shot_04",
    "name": "Over-the-Shoulder Screen View",
    "purpose": "Show the product interface, dashboard, or process on screen.",
    "framing": "Over-shoulder: actor takes 30–40% of frame, screen fills remaining frame",
    "camera_movement": "Static or very slow push toward screen",
    "duration": "3–6 seconds",
    "camera_profile": "rear_cam_portrait",
    "realism_notes": "Screen shows recognizable UI but not sensitive data. Use placeholder numbers. Actor looks at screen, not camera.",
    "nanobanana_cue": "Over-shoulder view from behind-right, actor left 35%, [client UI or product screen] right 65%, actor leaning toward screen."
  },
  {
    "id": "shot_05",
    "name": "Close-Up Detail",
    "purpose": "Product, hands, phone screen, or key element in extreme detail.",
    "framing": "Macro/extreme close-up: object fills 60–80% of frame",
    "camera_movement": "Static or rack focus pull",
    "duration": "1.5–3 seconds",
    "camera_profile": "overhead_flatlay or rear_cam_portrait",
    "realism_notes": "No face required. Fingerprints on phone screen = good. Angled screen with reflections = good.",
    "nanobanana_cue": "Extreme close-up of [specific object], natural surface below, slight fingerprint smudges or natural imperfections visible."
  },
  {
    "id": "shot_06",
    "name": "B-Roll Lifestyle",
    "purpose": "Actor in natural environment, no direct address. Atmosphere and context.",
    "framing": "Medium or wide: actor 50–70% of frame, environment fills rest",
    "camera_movement": "Slow pan, follow movement, or slow handheld walk-with",
    "duration": "3–5 seconds",
    "camera_profile": "rear_cam_portrait",
    "realism_notes": "Actor is NOT performing for camera. Profile or 3/4 view. No eye contact with lens.",
    "nanobanana_cue": "Actor [specific activity], profile or 3/4 view, not looking at camera, natural body language."
  },
  {
    "id": "shot_07",
    "name": "CTA Close",
    "purpose": "Conversational close. Relaxed, direct, no pressure.",
    "framing": "Medium close-up: chin to mid-chest visible, shoulders relaxed",
    "camera_movement": "Static with micro drift",
    "duration": "3–5 seconds",
    "camera_profile": "selfie_front_cam (default) or rear_cam_portrait",
    "realism_notes": "Energy drops from problem beat urgency. Slightly more relaxed jaw. Half-smile allowed — not a full grin.",
    "nanobanana_cue": "Medium close-up, shoulders relaxed, direct eye contact softer than hook shot, jaw unclenched, slight ease in expression."
  }
]
```

---

## Realism Engine

Load `concatenated_injection` from `references/realism-engine.json` and include in every
Higgsfield prompt. Never abbreviate. Never construct by hand.

Include these markers at the end of every Higgsfield/Seedance 2.0 prompt:
skin pores visible, stray hairs present, under-eye texture visible, uneven skin tone,
fabric texture detailed, natural environmental noise, one-sided lighting imperfection,
camera artifacts at edges, nail detail if hands visible, natural physics on any jewelry.

---

## Multi-Shot Consistency Protocol

### What locks across all shots — zero tolerance for drift

```json
{
  "locked_elements": [
    "character_lock_text — verbatim string from actor-roster.json in every Section 4",
    "same character.jpg uploaded to Gemini for every NanoBanana shot",
    "skin tone description — exact same words",
    "eye color — exact same words",
    "all distinguishing marks — named in every face-visible shot",
    "hair color and texture — exact same descriptor string",
    "outfit_preset — same preset unless script calls for time jump"
  ]
}
```

### What is allowed to change between shots

- Expression (performance layer)
- Eye direction and gaze
- Body position and gesture
- Environmental details (same room, different angle or focus)
- Lighting intensity (same source, different moment)
- Camera profile (intentional switches for rhythm and intimacy)

### Shot-to-Shot Continuity Checklist

Before generating Shot N+1, verify against Shot N:
- [ ] Same `character_lock_text` block used (literally the same string, byte-for-byte)
- [ ] Same character.jpg specified for NanoBanana
- [ ] Same outfit preset referenced
- [ ] Same environment (or explicit continuity note if changed)
- [ ] No contradicting physical descriptions
- [ ] Camera profile switch is intentional and serves a narrative purpose

### Bridge Notes Format

Plain text — for continuity logic, not for Higgsfield submission.

```
BRIDGE NOTE [Shot N → Shot N+1 — context]:
[What changed: outfit, environment, camera profile]
[Why: narrative reason]
[What to carry forward: continuity elements to repeat]
[Transition type: hard cut / match cut / dissolve]
```

---

## Pre-Submit Quality Checklist

Before handing off any shot to Higgsfield:

- [ ] CLIENT context block is loaded and active
- [ ] CHARACTER_LOCK is the actor's `character_lock_text` pasted verbatim (not regenerated)
- [ ] NanoBanana instruction is under 3 sentences, plain language
- [ ] Reference image path is correct and file exists
- [ ] Higgsfield prompt leads with subject + action (not camera movement)
- [ ] Higgsfield negative prompt includes the actor's `negative_seed`
- [ ] Realism markers included at end of Higgsfield prompt
- [ ] Aspect ratio matches platform (9:16 for Reels)
- [ ] Compliance rules from client context block applied to script and copy
- [ ] Output saved to `outputs/[client]_[angle]_[actor]_[funnelstage]_[YYYYMMDD].md`

---

## Example workflow

**User says:** "Haceme un UGC para el ángulo de proceso, frío, Matías, 15 segundos."

**You do:**
1. Load client context from CLAUDE.md (or ask which client)
2. Load actor_001 (Matías) from `references/actor-roster.json` — keep `character_lock_text` and `negative_seed` ready
3. Load `concatenated_injection` from `references/realism-engine.json`
4. Select 4 shots: Hook Talking Head → Problem Demonstration → Over-the-Shoulder Screen → CTA Close
5. Write the script (4 beats in the client's tone and language)
6. Paste Matías's `character_lock_text` verbatim into Section 4 + image assignment per shot
7. Write NanoBanana instructions for each shot (ready for Gemini)
8. Write Higgsfield/Seedance 2.0 prompts for each shot (ready for UI), with `negative_seed` in negatives
9. Write voiceover copy for ElevenLabs
10. Write on-screen text for CapCut
11. Write Meta caption + headline + description
12. Deliver all 7 sections in order
13. Save output to `outputs/[filename].md` — automatic, no confirmation needed
