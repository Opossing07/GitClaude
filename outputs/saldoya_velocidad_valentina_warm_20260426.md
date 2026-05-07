# UGC Ad Production — SALDOYA
**File:** saldoya_velocidad_valentina_warm_20260426
**Date:** 2026-04-26
**Tool:** Higgsfield / Seedance 2.0 (image-to-video, manual UI)
**Status:** Plan de producción listo — pendiente generar fotos y videos

---

## CONTEXTO RÁPIDO

```
CLIENTE:    SALDOYA — cuenta recaudadora en pesos, liquidación diaria en USDT
ÁNGULO:     Speed / convenience — "ya no espero más"
            La fricción de tener que ir al cambio, gestionar P2P, esperar liquidaciones.
            La solución: liquidación automática diaria, cero fricción operativa.
FUNNEL:     Warm traffic (audiencia que ya conoce el problema y busca solución)
ACTOR:      Valentina Ríos (actor_002 del roster) — sharp finance-aware entrepreneur
TONO:       "Ella ya lo resolvió". Calmada, confiada, casi haciendo un favor al contar.
            Energy controlada, no entusiasta, no salesy. Profesional pero accesible.
PLATAFORMA: Reels 9:16
DURACIÓN:   18 segundos
CAPTIONS:   NONE
```

---

## PLAN DE PRODUCCIÓN — 3 SHOTS

```
SHOT 1 — Hook + Build (talking head, 6 seg)
  Valentina habla a cámara desde su escritorio. Reframea el problema:
  "Antes esperaba dos días por cada liquidación. Ahora cierro al final del día."

SHOT 2 — POV Celular (B-roll producto, 6 seg)
  Mano de mujer sosteniendo iPhone. Pantalla muestra dashboard SALDOYA:
  balance en pesos a la izquierda, balance USDT a la derecha, conversión diaria.

SHOT 3 — Close + CTA (talking head, 6 seg)
  Vuelve a Valentina. Cierre confiado, casi underselling.
  "Si te frena la operativa, esto es lo que estabas buscando."
```

---

## PASO A PASO DE PRODUCCIÓN

### PASO 1 — Foto de identidad de Valentina (NanoBanana / Gemini)

Si ya tenés `actors/actor_002/character.jpg` del roster, **podés saltear este paso**.
Si no la tenés todavía o querés regenerarla, usá este prompt:

```
PROMPT NANOBANANA — character.jpg (Valentina)

A photorealistic phone photo of an Argentine woman, early-to-mid thirties (around 32-34).
Lean medium build. Warm peachy-golden skin with slight rosiness at cheek center, visible
pores in lit areas, faint natural asymmetry in her face. Medium brown eyes with hazel-green
shift in natural light, slight upward outer tilt, naturally alert expression. Mid-shoulder
dark chocolate brown wavy hair with subtle caramel highlights, worn down with natural wave
and a few face-framing pieces falling forward. Slightly angular oval face, moderate
cheekbones. Small round beauty mark on her left cheekbone, faint thin scar on right chin
below lip line. Wearing simple sage-green crew-neck top, minimal jewelry — small gold
studs only. Sitting at a clean home desk. Soft natural light from a window on her left,
warm cream wall slightly out of focus behind. iPhone front camera aesthetic, real skin
texture, not airbrushed.

Save as: actors/actor_002/character.jpg
```

---

### PASO 2 — Foto de Shot 1 (talking head hook)

**En Gemini, subir el `character.jpg` de Valentina:**

```
PROMPT NANOBANANA — shot_01.jpg

Same person as the uploaded photo. Medium close-up — chin to crown, face filling most
of the frame. She's looking directly at the camera, mid-sentence, lips parting on a
syllable. Slight forward lean, calm engaged expression — the look of someone who already
solved the problem and is sharing what worked. Eyes steady, brow active, jaw moving
naturally with speech. Same home desk environment, same soft natural window light from
her left, same warm cream wall behind. Same sage-green crew-neck top, small gold studs.
iPhone front camera selfie look — slight wide-lens distortion, natural skin texture,
pores visible, one or two stray hairs across forehead, slight under-eye texture, warm
imperfect lighting with one side slightly brighter than the other.

Save as: outputs/Videos/saldoya_velocidad_valentina_warm_20260426/references/shot_01.jpg
```

---

### PASO 3 — Foto de Shot 2 (POV celular)

**NO subir character.jpg — es plano de manos:**

```
PROMPT NANOBANANA — shot_02.jpg

A photorealistic phone-style photo, first-person POV of a woman's hand holding an iPhone
in front of her. Visible: forearm with warm peachy skin tone, manicured but understated
nails (natural color, no polish or neutral nude), thumb resting near the screen, the phone
held vertically. The phone screen displays the SALDOYA web app dashboard — clean minimal
interface, balance in pesos on the left side, USDT balance on the right, an arrow or
toggle between them indicating daily conversion. Soft pastel colors, professional fintech
aesthetic. In the background, soft out-of-focus desk: laptop edge, ceramic mug, hint of
a notebook. Natural window light from the left. Realistic phone photo quality, slight
screen reflection, fabric texture on visible cuff, natural hand pose.

Save as: outputs/Videos/saldoya_velocidad_valentina_warm_20260426/references/shot_02.jpg
```

**Si la UI de SALDOYA no se ve creíble:** generá el shot con celular en blanco y superponé
en CapCut un screenshot real del dashboard.

---

### PASO 4 — Foto de Shot 3 (talking head close)

**Subir el `character.jpg` original de Valentina, NO el frame final del Shot 1:**

```
PROMPT NANOBANANA — shot_03.jpg

Same person as the uploaded photo. Medium close-up — chin to mid-chest, slightly wider
than the previous talking head. Shoulders relaxed, posture settled. She's wrapping up,
looking directly at the camera with calm confidence — the body language of someone who
already finished making the case and isn't pushing. A faint half-smile at the corners
of her mouth, almost imperceptible. Same home desk environment, same soft natural window
light from her left, same warm cream wall behind, same sage-green crew-neck top, same
small gold studs. iPhone front camera selfie look — slight wide-lens distortion, natural
skin texture, pores visible, slight grain, warm imperfect lighting.

Save as: outputs/Videos/saldoya_velocidad_valentina_warm_20260426/references/shot_03.jpg
```

---

### PASO 5 — Shot 1 en Higgsfield Seedance 2.0

**Workflow:** Higgsfield → Seedance 2.0 → subir `shot_01.jpg` → pegar prompt → 6 sec / 9:16 / 720p → guardar como `shot_01.mp4`

```
PROMPT SEEDANCE — SHOT 1 (Hook + Build, 6 seg):

A woman in her early thirties speaks directly into the camera with the calm confidence of
someone who already solved the problem. Mid-clip her right hand rises briefly in a small
explanatory gesture — not animated, just natural emphasis on a key word. Her expression
stays engaged but controlled — eyebrows active, eyes steady, jaw moving naturally. She's
sharing, not selling.

Soft natural window light from the left, warm afternoon tone, cream wall behind her out
of focus. Casual home desk environment.

iPhone front camera selfie aesthetic. Slight handheld micro-movement. Natural skin texture
visible — pores, subtle imperfections, a stray hair or two near the hairline. Warm imperfect
lighting with one side of her face slightly brighter than the other. Slight chromatic
aberration where her hair meets the brighter background. Phone-recording feel, not produced.

NEGATIVE: studio lighting, three-point lighting, professional backdrop, ring light, beauty
dish, ring light reflection in eyes, perfect skin, plastic look, CGI skin, beauty filter,
airbrushed, Instagram filter, perfect teeth without shadows, fake background, green screen,
stock photo pose, stiff posture, hard sell expression, full open-mouth smile, performative
enthusiasm, on-screen captions, text overlays, subtitles, heavy makeup look, dramatic eye
makeup.
```

---

### PASO 6 — Shot 2 en Higgsfield Seedance 2.0

**Subir `shot_02.jpg` → 6 sec / 9:16 / 720p → guardar como `shot_02.mp4`**

```
PROMPT SEEDANCE — SHOT 2 (POV Celular, 6 seg):

First-person POV of a woman's hand holding an iPhone steady in front of her. The phone
moves with subtle natural micro-movement. Her thumb scrolls slowly down the dashboard
mid-clip, then stops on the USDT balance section. Natural rhythm, unhurried — the way
someone actually checks an app, not a product demo.

Background out of focus: laptop edge, ceramic mug, soft hint of a notebook on the wooden
desk surface, natural window light from the left. The phone screen casts a faint cool
glow on her thumb and the visible part of her hand.

Phone-recording aesthetic. Natural skin texture on the hand. Slight grain in the soft
shadowed background. Subtle handheld feel from the implicit other hand holding the camera.

NEGATIVE: studio lighting, professional product shot, fake screen mockup look, glowing
edges, perfect glossy phone, stock photo hand, hand model hand, dramatic manicure, stiff
hand pose, robotic scrolling, on-screen captions, text overlays, subtitles.
```

---

### PASO 7 — Shot 3 en Higgsfield Seedance 2.0

**Subir `shot_03.jpg` → 6 sec / 9:16 / 720p → guardar como `shot_03.mp4`**

```
PROMPT SEEDANCE — SHOT 3 (Close + CTA, 6 seg):

Same woman, medium close-up, chin to mid-chest. She's landing the close. Shoulders relaxed,
posture settled, jaw unclenched. She looks directly into the camera with calm confidence —
not pushing. As the clip plays, a faint half-smile begins to form at the corners of her
mouth as she finishes the sentence. She blinks once naturally during the clip.

Same home desk environment, same soft natural window light from the left, same warm cream
wall behind, same sage-green crew-neck top.

iPhone front camera selfie aesthetic, slight handheld micro-movement, natural skin texture,
pores visible, warm imperfect lighting.

NEGATIVE: studio lighting, three-point lighting, professional backdrop, ring light, beauty
dish, perfect skin, CGI skin, beauty filter, airbrushed, Instagram filter, perfect teeth
without shadows, fake background, green screen, stock photo pose, stiff posture, salesman
grin, full open-mouth smile, hard sell expression, performative enthusiasm, on-screen
captions, text overlays, subtitles.
```

---

## SCRIPT (sincronizado con los 3 shots)

```
SHOT 1 — HOOK + BUILD (0:00 – 0:06):
"Antes esperaba dos días por cada liquidación.
Ahora cierro al final del día.
La diferencia no es solo tiempo: es saber exactamente qué tenés."

SHOT 2 — POV CELULAR (0:06 – 0:12):
"Cobrás en pesos como siempre.
A la noche, automático, te queda en USDT.
Sin pasar por ningún cambio. Sin operativa nueva."

SHOT 3 — CLOSE + CTA (0:12 – 0:18):
"Se llama Saldoya.
Si la operativa te frenaba, dejá tus datos en la web."
```

---

## VOICEOVER — ELEVENLABS

```
================================================================
VOICEOVER — saldoya_velocidad_valentina_warm_20260426
VOZ:        Femenina, 30-35, español rioplatense
TONO:       Calma profesional. La que ya lo resolvió y comparte sin pitchear.
            Tempo medio, NO acelerado. Énfasis controlado.
DURACIÓN:   18 segundos
================================================================

BEAT 1 — HOOK + BUILD (0:00 – 0:06):
"Antes esperaba DOS DÍAS por cada liquidación. [pause]
Ahora cierro al final del día. [pause]
La diferencia no es solo tiempo:
es saber exactamente QUÉ TENÉS."

BEAT 2 — MECHANISM (0:06 – 0:12):
"Cobrás en pesos como siempre. [pause]
A la noche, automático, te queda en USDT. [pause]
Sin pasar por ningún cambio.
Sin operativa nueva."

BEAT 3 — CLOSE + CTA (0:12 – 0:18):
"Se llama SALDOYA. [pause]
Si la operativa te frenaba, [pause]
dejá tus datos en la web."

================================================================
ELEVENLABS SETTINGS:
stability: 0.70    (más alta — Valentina es controlada, no expresiva)
similarity_boost: 0.80
style: 0.05        (mínimo)
use_speaker_boost: true
================================================================
```

---

## EDITING — CAPCUT

```
================================================================
CAPCUT — saldoya_velocidad_valentina_warm_20260426
FORMATO: 9:16 | 1080x1920 | 30fps | 18 segundos
================================================================

TIMELINE:

[00:00–00:06] SHOT 1 — Talking Head Hook
  Clip: shot_01.mp4 | Audio: "Antes esperaba dos días…"
  → Hard cut

[00:06–00:12] SHOT 2 — POV Celular
  Clip: shot_02.mp4 | Audio: "Cobrás en pesos como siempre…"
  Si superponés screenshot real del dashboard: layer encima de la pantalla
  → Hard cut

[00:12–00:18] SHOT 3 — Talking Head Close
  Clip: shot_03.mp4 | Audio: "Se llama Saldoya…"
  End: corte limpio

SIN CAPTIONS / SIN ON-SCREEN TEXT

COLOR GRADE (igual al baseline):
  Exposure +0.1 | Contrast -5 | Highlights -10 | Shadows +8
  Saturation -10 | Temperature +100 warm

SOUND:
  VO -6dB | Ambient room tone -24dB | NO music

EXPORT:
  saldoya_velocidad_valentina_warm_v1_20260426.mp4
  MP4 H.264 1080x1920 30fps 10Mbps AAC 192kbps
```

---

## META AD COPY

```
PRIMARY TEXT:
La operativa cambiaria te está costando más de lo que pensás.
No el spread — el tiempo. Dos días esperando cada liquidación.
Con SALDOYA cobrás en pesos como siempre, y al cierre del día queda en USDT. Automático.
→ Si la fricción operativa te frenaba, dejá tus datos en la web.

HEADLINE:
Cierre automático en USDT.

DESCRIPTION:
Sin operativa nueva.

CTA BUTTON: Más información
```

---

## CHECKLIST DE PRODUCCIÓN

```
NANOBANANA:
[ ] character.jpg de Valentina disponible (del roster o regenerada)
[ ] shot_01.jpg generado desde character.jpg
[ ] shot_02.jpg generado independiente (POV celular)
[ ] shot_03.jpg generado desde character.jpg (NO del frame final de shot_01)

SEEDANCE:
[ ] shot_01.mp4 (6 seg)
[ ] shot_02.mp4 (6 seg)
[ ] shot_03.mp4 (6 seg)

VALIDACIONES:
[ ] Cara de Valentina coincide entre shot_01 y shot_03 (no driftea)
[ ] Beauty mark en mejilla izquierda visible en ambos talking heads
[ ] Outfit (sage-green crew-neck) y ambiente coinciden entre shot_01 y shot_03
[ ] Shot 2: pantalla legible en muted playback
[ ] Sin captions / subtítulos en ningún clip

AUDIO:
[ ] VO ElevenLabs generado y exportado mp3
[ ] Suena calmada confiada, no entusiasta — Valentina-tono

EDIT:
[ ] 3 clips en CapCut, color grade, export final

COMPLIANCE:
[ ] Sin "ROI", "ganar plata", "trading", "inversión"
[ ] Frame: velocidad operativa / liquidación automática
```
