# UGC Ad Production — SALDOYA
**File:** saldoya_decision_matias_cold_20260426
**Date:** 2026-04-26
**Tool:** Higgsfield / Seedance 2.0 (image-to-video, manual UI)
**Status:** Plan de producción listo — pendiente generar fotos y videos

---

## CONTEXTO RÁPIDO

```
CLIENTE:    SALDOYA — cuenta recaudadora en pesos, liquidación diaria en USDT
ÁNGULO:     Decisión + social proof — "los que ya entendieron"
            No es "te lo recomiendo": es "esto ya lo están haciendo. Mirá si te conviene."
            Posicionamiento: el que viene atrás del que ya tomó la decisión.
FUNNEL:     Cold traffic
ACTOR:      Matías Delgado (actor_001 del roster) — digital founder, "este tipo me entiende"
TONO:       Confident peer. Directo, sin venta. Casi diciendo "es lo lógico, cuándo si no".
            Energía contenida pero firme. Adulto profesional hablando a otro adulto.
PLATAFORMA: Reels 9:16
DURACIÓN:   18 segundos
CAPTIONS:   NONE
```

---

## PLAN DE PRODUCCIÓN — 3 SHOTS

```
SHOT 1 — Hook + Frame (talking head, 6 seg)
  Matías encuadra el problema en términos de decisión, no de dolor:
  "Cobrar en pesos y dejarlo ahí ya no es una decisión neutra."

SHOT 2 — POV Celular (B-roll producto, 6 seg)
  Mano masculina con iPhone. Pantalla muestra el dashboard SALDOYA — más enfocado
  en el flujo de operación que en los números (refuerza "infraestructura, no inversión").

SHOT 3 — Close + CTA (talking head, 6 seg)
  Cierre seco, cero pitch. "Si tu operativa es seria, esto ya tendría que estar."
```

---

## PASO A PASO DE PRODUCCIÓN

### PASO 1 — Foto de identidad de Matías (NanoBanana / Gemini)

Si ya tenés `actors/actor_001/character.jpg`, **salteá este paso**.
Si no, usá este prompt para generarla:

```
PROMPT NANOBANANA — character.jpg (Matías)

A photorealistic phone photo of an Argentine man, late thirties (around 37-38). Medium
build with broad shoulders. Warm olive skin with golden-amber undertone, visible pores
in lit areas, faint asymmetry — a real person, not a model. Dark espresso-brown almond
eyes with slight downward outer cant. Short dark brown wavy hair, slight temple recession.
Defined oval jaw with permanent 2-day stubble shadow. Small faded curved scar above the
left eyebrow outer edge, flat mole on right side of neck below the jawline. Wearing plain
charcoal grey crew-neck cotton t-shirt, fitted but not tight. Sitting at a clean home
desk. Soft natural light from a window on his left, neutral grey-beige wall slightly out
of focus behind him. Looking at the camera with calm professional expression — the look
of a digital founder who's been around. iPhone front camera aesthetic, real skin texture,
not airbrushed.

Save as: actors/actor_001/character.jpg
```

---

### PASO 2 — Foto de Shot 1 (talking head hook)

**Subir el `character.jpg` de Matías a Gemini:**

```
PROMPT NANOBANANA — shot_01.jpg

Same person as the uploaded photo. Medium close-up — chin to crown, face filling most
of the frame. He's looking directly at the camera, mid-sentence, with the steady controlled
energy of someone framing a decision rather than telling a story. Eyes locked on lens,
brow slightly engaged, jaw active, lips parted on a syllable. No forward lean — just
present, grounded. Same home desk environment, same soft natural window light from his
left, same grey-beige wall behind. Same charcoal grey crew-neck t-shirt. iPhone front
camera selfie look — slight wide-lens distortion, natural skin texture, pores visible,
2-day stubble visible, scar above left eyebrow visible, slight under-eye texture, warm
imperfect lighting with one side of his face slightly darker than the other.

Save as: outputs/Videos/saldoya_decision_matias_cold_20260426/references/shot_01.jpg
```

---

### PASO 3 — Foto de Shot 2 (POV celular)

**NO subir character.jpg — plano de manos:**

```
PROMPT NANOBANANA — shot_02.jpg

A photorealistic phone-style photo, first-person POV of a man's hand holding an iPhone
in front of him. Visible: forearm with warm olive skin tone, natural masculine hand
without manicure, slight visible knuckle texture, thumb resting near the screen. The
phone screen displays the SALDOYA web app — operations view, showing a transaction flow
or transfer status, with a minimal clean fintech UI. Soft neutral palette, professional
look — emphasizes operational flow over financial numbers. In the background, soft
out-of-focus desk: laptop edge, a closed notebook, hint of a glass of water. Natural
window light from the left. Realistic phone photo quality, slight screen reflection,
natural fingerprint smudges on screen edges.

Save as: outputs/Videos/saldoya_decision_matias_cold_20260426/references/shot_02.jpg
```

**Mismo fork que en los otros ads:** si la UI generada se ve poco creíble, hacé el shot
con celular en blanco y superponé screenshot real en CapCut.

---

### PASO 4 — Foto de Shot 3 (talking head close)

**Subir el `character.jpg` original, NO el frame final del Shot 1:**

```
PROMPT NANOBANANA — shot_03.jpg

Same person as the uploaded photo. Medium close-up — chin to mid-chest, slightly wider
than the previous talking head. Shoulders settled but not slumped — the posture of someone
finishing a clear thought without needing to push it. Direct eye contact with the camera,
calm and grounded. No smile, just a slight softening at the corners of the mouth. Same
home desk environment, same soft natural window light from his left, same grey-beige wall
behind, same charcoal grey crew-neck t-shirt. iPhone front camera selfie look — slight
wide-lens distortion, natural skin texture, pores visible, 2-day stubble, scar above left
eyebrow visible, mole on right neck below jaw visible.

Save as: outputs/Videos/saldoya_decision_matias_cold_20260426/references/shot_03.jpg
```

---

### PASO 5 — Shot 1 en Higgsfield Seedance 2.0

**Higgsfield → Seedance 2.0 → subir `shot_01.jpg` → 6 sec / 9:16 / 720p → `shot_01.mp4`**

```
PROMPT SEEDANCE — SHOT 1 (Hook + Frame, 6 seg):

A man in his late thirties speaks directly into the camera with the controlled steady
energy of a peer making a serious point — not selling, framing. Mid-clip his right hand
rises slightly in a small open-palm gesture, the kind of gesture you make when you're
laying something out logically. He doesn't lean in. He doesn't perform urgency. His
expression stays present and grounded — eyes steady, brow active, jaw moving naturally.

Soft natural window light from the left, warm afternoon tone, neutral grey-beige wall
behind out of focus. Casual home desk environment.

iPhone front camera selfie aesthetic. Slight handheld micro-movement. Natural skin
texture visible — pores, 2-day stubble shadow, small imperfections, a stray hair near
the hairline. Warm imperfect lighting, one side of his face slightly brighter. Slight
chromatic aberration where his hair meets the brighter background. Phone-recording feel,
not produced.

NEGATIVE: studio lighting, three-point lighting, professional backdrop, ring light,
beauty dish, ring light reflection in eyes, perfect skin, plastic look, CGI skin, beauty
filter, airbrushed, Instagram filter, perfect teeth without shadows, fake background,
green screen, stock photo pose, stiff posture, salesman grin, full open-mouth smile,
performative enthusiasm, hard sell expression, hyper expression, on-screen captions,
text overlays, subtitles, beard fully grown or clean shaven (stubble always present),
scar absent on eyebrow, mole absent on neck.
```

---

### PASO 6 — Shot 2 en Higgsfield Seedance 2.0

**Subir `shot_02.jpg` → 6 sec / 9:16 / 720p → `shot_02.mp4`**

```
PROMPT SEEDANCE — SHOT 2 (POV Celular, 6 seg):

First-person POV of a man's hand holding an iPhone steady in front of him. The phone
moves with subtle natural micro-movement. His thumb taps gently on the screen mid-clip
— a single deliberate interaction, not a scroll. The screen content stays clearly readable
throughout, showing an operations or transfer flow.

Background out of focus: laptop edge, closed notebook, glass of water on the wooden desk
surface, natural window light from the left. The phone screen casts a faint cool glow
on his thumb and the visible part of his hand.

Phone-recording aesthetic. Natural masculine hand texture. Slight grain in the slightly
shadowed background. Subtle handheld feel from the implicit camera hand.

NEGATIVE: studio lighting, professional product shot, fake screen mockup look, glowing
edges, perfect glossy phone, stock photo hand, hand model hand, manicured nails, stiff
hand pose, robotic interaction, on-screen captions, text overlays, subtitles.
```

---

### PASO 7 — Shot 3 en Higgsfield Seedance 2.0

**Subir `shot_03.jpg` → 6 sec / 9:16 / 720p → `shot_03.mp4`**

```
PROMPT SEEDANCE — SHOT 3 (Close + CTA, 6 seg):

Same man, medium close-up, chin to mid-chest. He's closing — shoulders settled, posture
grounded, no lean. He looks directly into the camera with calm finality, the body language
of someone who finished the point and doesn't need to push it. Toward the end of the clip,
a faint softening at the corners of his mouth — not a smile, just an opening. He blinks
once naturally during the clip.

Same home desk environment, same soft natural window light from the left, same grey-beige
wall behind, same charcoal grey crew-neck t-shirt.

iPhone front camera selfie aesthetic, slight handheld micro-movement, natural skin texture,
pores visible, 2-day stubble visible, scar above left eyebrow visible, warm imperfect
lighting.

NEGATIVE: studio lighting, three-point lighting, professional backdrop, ring light, beauty
dish, perfect skin, CGI skin, beauty filter, airbrushed, Instagram filter, perfect teeth
without shadows, fake background, green screen, stock photo pose, stiff posture, salesman
grin, full open-mouth smile, hard sell expression, beard fully grown or clean shaven, scar
absent on eyebrow, on-screen captions, text overlays, subtitles.
```

---

## SCRIPT (sincronizado con los 3 shots)

```
SHOT 1 — HOOK + FRAME (0:00 – 0:06):
"Cobrar en pesos y dejarlo ahí ya no es una decisión neutra.
Cada día que pasa, decidís sin decidir.
Y eso también te cuesta."

SHOT 2 — MECHANISM (0:06 – 0:12):
"Saldoya es la cuenta donde tus clientes te pagan en pesos
y al cierre del día queda en USDT.
Sin operativa nueva. Sin tocar tu sistema."

SHOT 3 — CLOSE + CTA (0:12 – 0:18):
"Si tu operativa es seria, esto ya tendría que estar.
Dejá tus datos en la web."
```

---

## VOICEOVER — ELEVENLABS

```
================================================================
VOICEOVER — saldoya_decision_matias_cold_20260426
VOZ:        Masculina, 35-40, español rioplatense
TONO:       Adulto profesional, controlado, firme. Cero pitch.
            Tempo medio-lento. Énfasis seco, no expresivo.
DURACIÓN:   18 segundos
================================================================

BEAT 1 — HOOK + FRAME (0:00 – 0:06):
"Cobrar en pesos y dejarlo ahí ya no es una decisión NEUTRA. [pause]
Cada día que pasa, decidís SIN DECIDIR. [pause]
Y eso también te cuesta."

BEAT 2 — MECHANISM (0:06 – 0:12):
"Saldoya es la cuenta donde tus clientes te pagan en pesos [pause]
y al cierre del día queda en USDT. [pause]
Sin operativa nueva. Sin tocar tu sistema."

BEAT 3 — CLOSE + CTA (0:12 – 0:18):
"Si tu operativa es SERIA, [pause]
esto ya tendría que estar. [pause]
Dejá tus datos en la web."

================================================================
ELEVENLABS SETTINGS:
stability: 0.75    (alta — Matías es controlado, voice firme)
similarity_boost: 0.80
style: 0           (cero estilo — voz directa, sin teatralidad)
use_speaker_boost: true
================================================================
```

---

## EDITING — CAPCUT

```
================================================================
CAPCUT — saldoya_decision_matias_cold_20260426
FORMATO: 9:16 | 1080x1920 | 30fps | 18 segundos
================================================================

TIMELINE:

[00:00–00:06] SHOT 1 — Talking Head Hook
  Clip: shot_01.mp4 | Audio: "Cobrar en pesos y dejarlo ahí…"
  → Hard cut

[00:06–00:12] SHOT 2 — POV Celular
  Clip: shot_02.mp4 | Audio: "Saldoya es la cuenta donde tus clientes…"
  Si superponés screenshot real: layer encima de la pantalla
  → Hard cut

[00:12–00:18] SHOT 3 — Talking Head Close
  Clip: shot_03.mp4 | Audio: "Si tu operativa es seria…"
  End: corte limpio, sin fade

SIN CAPTIONS / SIN ON-SCREEN TEXT

COLOR GRADE (igual al baseline):
  Exposure +0.1 | Contrast -5 | Highlights -10 | Shadows +8
  Saturation -10 | Temperature +100 warm

SOUND:
  VO -6dB | Ambient room tone -24dB | NO music

EXPORT:
  saldoya_decision_matias_cold_v1_20260426.mp4
  MP4 H.264 1080x1920 30fps 10Mbps AAC 192kbps
```

---

## META AD COPY

```
PRIMARY TEXT:
Cobrar en pesos y dejarlo ahí ya no es una decisión neutra.
Cada día que pasa, decidís sin decidir.
SALDOYA es la cuenta en pesos donde recibís normal y al cierre del día queda en USDT.
→ Si tu operativa es seria, dejá tus datos en la web.

HEADLINE:
Decidís sin decidir.

DESCRIPTION:
Cierre diario en USDT.

CTA BUTTON: Más información
```

---

## CHECKLIST DE PRODUCCIÓN

```
NANOBANANA:
[ ] character.jpg de Matías disponible
[ ] shot_01.jpg generado desde character.jpg
[ ] shot_02.jpg generado independiente
[ ] shot_03.jpg generado desde character.jpg (NO desde frame final de shot_01)

SEEDANCE:
[ ] shot_01.mp4 (6 seg)
[ ] shot_02.mp4 (6 seg)
[ ] shot_03.mp4 (6 seg)

VALIDACIONES:
[ ] Cara de Matías coincide entre shot_01 y shot_03
[ ] Scar arriba ceja izquierda + mole en cuello visibles en ambos talking heads
[ ] 2-day stubble consistente, ni rasurado ni barba completa
[ ] Outfit (charcoal grey crew-neck) y ambiente coinciden
[ ] Shot 2: pantalla legible, flujo operativo > números financieros
[ ] Sin captions / subtítulos en ningún clip

AUDIO:
[ ] VO ElevenLabs exportado mp3
[ ] Suena adulto-firme-cero-pitch, no entusiasta

EDIT:
[ ] 3 clips en CapCut, color grade, export final

COMPLIANCE:
[ ] Sin "ROI", "ganar plata", "trading", "inversión"
[ ] Frame: decisión operativa / infraestructura
```
