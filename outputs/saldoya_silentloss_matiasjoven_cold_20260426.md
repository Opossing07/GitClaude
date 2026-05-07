# UGC Ad Production — SALDOYA
**File:** saldoya_silentloss_matiasjoven_cold_20260426
**Date:** 2026-04-26
**Tool:** Higgsfield / Seedance 2.0 (image-to-video, manual UI)
**Status:** Plan de producción listo — pendiente generar fotos y videos

---

## CONTEXTO RÁPIDO

```
CLIENTE:    SALDOYA — cuenta recaudadora en pesos, liquidación diaria en USDT
ÁNGULO:     Pain-point-first / loss aversion ("la pérdida silenciosa")
FUNNEL:     Cold traffic
ACTOR:      Matías joven (versión 20-25) — actor nuevo, no del roster
TONO:       Amigo que te cuenta algo importante. Energético pero no acelerado.
            Genuinamente entusiasta. No salesman. No fake urgency.
PLATAFORMA: Reels 9:16
DURACIÓN:   18 segundos
CAPTIONS:   NONE — el video se sostiene con la voz, sin texto en pantalla
```

---

## PLAN DE PRODUCCIÓN — 3 SHOTS

```
SHOT 1 — Hook + Build (talking head, 6 seg)
  El presentador habla a cámara. Hook + setup del problema en una sola toma.
  Sin cortes internos. Energía alta pero conversacional.

SHOT 2 — POV Celular (B-roll producto, 6 seg)
  Plano detalle, mano sosteniendo iPhone. La pantalla muestra la app/web SALDOYA.
  Voz en off del presentador continúa explicando. La cara no aparece.

SHOT 3 — Close + CTA (talking head, 6 seg)
  Vuelve al presentador. Mismo encuadre que Shot 1. Cierre y CTA.
  Energía baja un poquito, queda más confiado/relajado.
```

**Por qué este flujo y no otro:**
Talking head → POV producto → talking head es el patrón de respuesta directa que mejor funciona en Reels para productos digitales. Las dos talking heads (Shot 1 y Shot 3) las generamos **ambas desde la misma foto NanoBanana de identidad**, no encadenando del último frame del Shot 1, para evitar drift de cara. Shot 2 (manos + celular) es independiente — no necesita identity lock porque la cara no aparece.

---

## PASO A PASO DE PRODUCCIÓN

### PASO 1 — Generar la foto de identidad del personaje (NanoBanana / Gemini)

Esta es la foto-ancla. Una sola foto. La vamos a usar como base para Shot 1 y Shot 3.

**Abrir Gemini 2.5 Flash Image (NanoBanana). Subir nada — generamos desde cero.**

```
PROMPT NANOBANANA — character.jpg

A photorealistic phone photo of an Argentine man, early-to-mid twenties (around 23-24).
Slim build. Warm tan skin, slight uneven tone, visible pores, faint asymmetry in his face
— a real person, not a model. Short dark brown hair, slightly messy, falling forward at
the forehead. Light beard, 4-5 days of growth, not full. Wearing a plain dark grey crew-neck
t-shirt, fitted but not tight. Sitting at a simple home desk. Soft natural light from a
window on his left, white wall slightly out of focus behind him. Looking directly at the
camera with a calm, friendly expression — the look of someone about to tell you something
that matters. iPhone front camera aesthetic, slight imperfection, natural skin texture,
not airbrushed.

Save as: actors/matiasjoven_v1/character.jpg
```

**Qué validar antes de pasar al Paso 2:**
- ¿Se ve como una persona real, no como un modelo de stock?
- ¿La piel tiene textura (poros, leve asimetría)?
- ¿La barba se ve real, no pintada?
- ¿La ropa es simple y la luz es de ventana, no de estudio?

Si alguna falla, regenerá el prompt en Gemini hasta que el "character.jpg" se sienta real. Esta foto es la base de los dos talking heads — si está mal acá, todo lo demás falla.

---

### PASO 2 — Generar foto de Shot 1 (talking head hook)

**En Gemini, subir el `character.jpg` del Paso 1. Pedir esta variación:**

```
PROMPT NANOBANANA — shot_01.jpg

Same person as the uploaded photo. Medium close-up — chin to crown, face filling most
of the frame. He's leaning slightly forward toward the camera, lips just parting on the
first syllable of a sentence, eyes locked on the lens, eyebrows lifted in genuine interest.
Looks like a friend about to share something important. Same home desk environment, same
soft natural window light from his left, same white wall behind. Same dark grey crew-neck
t-shirt. iPhone front camera selfie look — slight wide-lens distortion, natural skin
texture, pores visible, one or two stray hairs out of place, slight under-eye texture,
warm imperfect lighting.

Save as: outputs/Videos/saldoya_silentloss_matiasjoven_cold_20260426/references/shot_01.jpg
```

---

### PASO 3 — Generar foto de Shot 2 (POV celular)

**Acá NO subimos el `character.jpg` — es un plano de manos, no de cara.**

```
PROMPT NANOBANANA — shot_02.jpg

A photorealistic phone-style photo, first-person POV of a young man's hand holding an
iPhone in front of him. Visible: forearm with light skin tone, thumb resting near the
screen, the phone held vertically. The phone screen displays the SALDOYA web app — clean
minimal interface, dashboard view showing a peso balance on the left and a USDT balance
on the right, with an arrow indicating daily conversion. Soft pastel colors, professional
fintech UI. In the background, soft out-of-focus desk: laptop edge, wooden surface, hint
of a plant. Natural window light from the left. Realistic phone photo quality, slight
screen reflection, natural fingerprint smudges on the screen edges, fabric texture on
the visible cuff.

Save as: outputs/Videos/saldoya_silentloss_matiasjoven_cold_20260426/references/shot_02.jpg
```

**Nota sobre la pantalla:** Si no tenés un screenshot real de la app SALDOYA, esto va a generar una UI "verosímil pero ficticia". Mejor opción si querés precisión: generá el shot con la mano y un celular en blanco, y después en CapCut superponé un screenshot real de la app sobre la pantalla. Decime si querés que armemos el shot así.

---

### PASO 4 — Generar foto de Shot 3 (talking head close)

**De nuevo: subir el `character.jpg` original (Paso 1), NO el último frame del Shot 1.**
Esto es crítico para evitar drift de cara entre los dos talking heads.

```
PROMPT NANOBANANA — shot_03.jpg

Same person as the uploaded photo. Medium close-up — chin to mid-chest, slightly wider
framing than the previous talking head. Shoulders relaxed, jaw unclenched, the body
language of someone who already finished making the case and is leaving the door open.
He's looking directly at the camera, with a faint half-smile beginning to form. Same home
desk environment, same soft natural window light from his left, same white wall behind.
Same dark grey crew-neck t-shirt. iPhone front camera selfie look — slight wide-lens
distortion, natural skin texture, pores visible, slight grain, warm imperfect lighting.

Save as: outputs/Videos/saldoya_silentloss_matiasjoven_cold_20260426/references/shot_03.jpg
```

---

### PASO 5 — Generar Shot 1 en Higgsfield Seedance 2.0 (image-to-video)

**Workflow:**
1. Abrir Higgsfield → Seedance 2.0
2. Subir `shot_01.jpg`
3. Pegar el prompt de abajo
4. Parámetros UI: Duration 6 sec | Aspect 9:16 | Resolution 720p
5. Generar
6. Guardar como `shot_01.mp4` en `outputs/Videos/saldoya_silentloss_matiasjoven_cold_20260426/`

```
PROMPT SEEDANCE — SHOT 1 (Hook + Build, 6 seg):

The young man speaks directly into the camera with the energy of a friend letting you in
on something important. He's excited but not hyped, genuinely engaged. Mid-clip he leans
slightly more forward, his right hand rising in a natural emphatic gesture as he hits the
key word. His eyebrows move with what he's saying — alive, expressive, real.

Soft natural window light from the left, warm afternoon tone, white wall behind him out
of focus. Casual home desk environment.

iPhone front camera selfie aesthetic. Slight handheld micro-movement. Natural skin texture
visible — pores, small imperfections, stray hairs. Warm imperfect lighting with one side
of his face slightly brighter than the other. Slight chromatic aberration where his hair
meets the brighter background. Phone-recording feel, not produced, not cinematic.

NEGATIVE: studio lighting, three-point lighting, professional backdrop, ring light,
beauty dish, ring light reflection in eyes, perfect skin, plastic look, CGI skin, beauty
filter, airbrushed, Instagram filter, perfect teeth without shadows, fake background,
green screen, stock photo pose, stiff posture, salesman grin, full open-mouth smile,
on-screen captions, text overlays, subtitles.
```

---

### PASO 6 — Generar Shot 2 en Higgsfield Seedance 2.0

**Workflow:**
1. Subir `shot_02.jpg`
2. Pegar el prompt
3. Parámetros UI: Duration 6 sec | Aspect 9:16 | Resolution 720p
4. Guardar como `shot_02.mp4`

```
PROMPT SEEDANCE — SHOT 2 (POV Celular, 6 seg):

First-person POV of a young man's hand holding an iPhone in front of him. The phone is
held steady but with subtle natural micro-movement — the way you actually hold a phone
to look at something. His thumb scrolls slowly down the screen mid-clip, then stops on
one element of the dashboard. The screen content stays clearly readable throughout the
clip — not too fast, not too still.

Background out of focus: laptop edge, wooden desk surface, soft hint of a plant, natural
window light from the left. The screen casts a faint cool glow on his thumb and the
visible part of his hand.

Phone-recording aesthetic. Natural skin texture on the hand, fabric weave visible on the
cuff if visible. Slight grain in the slightly shadowed background. The camera (which is
his other hand, implicitly) has a subtle handheld feel.

NEGATIVE: studio lighting, professional product shot, fake screen mockup look, glowing
edges, perfect glossy phone, stock photo hand, hand model hand, manicured nails, stiff
hand pose, on-screen captions, text overlays, subtitles.
```

---

### PASO 7 — Generar Shot 3 en Higgsfield Seedance 2.0

**Workflow:**
1. Subir `shot_03.jpg`
2. Pegar el prompt
3. Parámetros UI: Duration 6 sec | Aspect 9:16 | Resolution 720p
4. Guardar como `shot_03.mp4`

```
PROMPT SEEDANCE — SHOT 3 (Close + CTA, 6 seg):

Same young man, medium close-up, chin to mid-chest. He's wrapping up — shoulders relaxed
slightly compared to the opening shot, jaw unclenched. The energy is the same friend, now
landing the point. He looks directly into the camera and a faint half-smile forms at the
corners of his mouth as he finishes the sentence — the smile of "if it sounds good, look
into it; if not, also fine." He blinks once naturally during the clip.

Same home desk environment, same soft natural window light from the left, same white wall
behind, same dark grey crew-neck t-shirt as in the previous talking head shot.

iPhone front camera selfie aesthetic, slight handheld micro-movement, natural skin texture,
pores visible, warm imperfect lighting.

NEGATIVE: studio lighting, three-point lighting, professional backdrop, ring light, beauty
dish, perfect skin, CGI skin, beauty filter, airbrushed, Instagram filter, perfect teeth
without shadows, fake background, green screen, stock photo pose, stiff posture, salesman
grin, full open-mouth smile, hard sell expression, on-screen captions, text overlays,
subtitles.
```

---

## SCRIPT (para grabar en ElevenLabs Y para que Seedance lo "actúe")

El script es el mismo audio que va a sonar sobre los 3 shots. Seedance no escucha el
audio cuando genera, pero Matías tiene que parecer **estar diciendo estas palabras**.
Por eso el prompt visual de cada shot pide "speaking", "leaning forward on key word",
"half-smile forming as he finishes" — están sincronizados con el momento del script.

```
SHOT 1 — HOOK + BUILD (0:00 – 0:06 = 6 seg):
"Escuchá esto que me cambió el negocio.
Yo cobraba en pesos y veía cómo cada día perdía valor.
Hasta que encontré una forma de cerrar el día en dólares digitales."

SHOT 2 — POV CELULAR (0:06 – 0:12 = 6 seg):
"Es así de simple: tenés una cuenta en pesos para que tus clientes te paguen normal,
y al cierre del día eso se convierte automáticamente a USDT."

SHOT 3 — CLOSE + CTA (0:12 – 0:18 = 6 seg):
"Se llama Saldoya.
Si querés lo mismo para tu negocio, dejá tus datos en la web."
```

---

## VOICEOVER — ELEVENLABS

```
================================================================
VOICEOVER — saldoya_silentloss_matiasjoven_cold_20260426
VOZ:        Masculina, 23-25, español rioplatense
TONO:       Amigo que te cuenta algo importante. Entusiasmo genuino, no acelerado.
            Natural speech rhythm, not robotic.
DURACIÓN:   18 segundos
================================================================

BEAT 1 — HOOK + BUILD (0:00 – 0:06):
"Escuchá ESTO que me cambió el negocio. [pause]
Yo cobraba en pesos y veía cómo cada día PERDÍA valor. [pause]
Hasta que encontré una forma de cerrar el día en dólares digitales."

BEAT 2 — MECHANISM (0:06 – 0:12):
"Es así de simple: [pause]
tenés una cuenta en pesos para que tus clientes te paguen normal, [pause]
y al cierre del día eso se convierte AUTOMÁTICAMENTE a USDT."

BEAT 3 — CLOSE + CTA (0:12 – 0:18):
"Se llama SALDOYA. [pause]
Si querés lo mismo para tu negocio, [pause]
dejá tus datos en la web."

================================================================
ELEVENLABS SETTINGS:
stability: 0.55  (un poco más bajo que 0.65 — más expresivo, encaja mejor con el tono "amigo")
similarity_boost: 0.80
style: 0.15      (un toque de style — para que no salga monótono)
use_speaker_boost: true
================================================================
```

---

## EDITING — CAPCUT

```
================================================================
CAPCUT PROJECT — saldoya_silentloss_matiasjoven_cold_20260426
FORMATO: 9:16 | 1080x1920 | 30fps | 18 segundos
================================================================

TIMELINE:

[00:00–00:06] SHOT 1 — Hook + Build (talking head)
  Clip: shot_01.mp4
  Audio: voz "Escuchá esto que me cambió el negocio…"
  → Hard cut a Shot 2

[00:06–00:12] SHOT 2 — POV Celular
  Clip: shot_02.mp4
  Audio: voz "Es así de simple: tenés una cuenta en pesos…"
  Si necesitás superponer screenshot real de SALDOYA: agregar layer encima de la pantalla
  del celular, posicionar y ajustar perspectiva con keyframes si la mano se mueve.
  → Hard cut a Shot 3

[00:12–00:18] SHOT 3 — Close + CTA (talking head)
  Clip: shot_03.mp4
  Audio: voz "Se llama Saldoya. Si querés lo mismo…"
  End: corte limpio al final, sin fade

================================================================
SIN CAPTIONS / SIN SUBTÍTULOS / SIN ON-SCREEN TEXT
La instrucción del cliente es no usar texto en pantalla. El video se sostiene con la voz.

================================================================
COLOR GRADE (global, igual al baseline):

Exposure:    +0.1
Contrast:    -5
Highlights:  -10
Shadows:     +8
Saturation:  -10
Temperature: +100 warm

================================================================
SOUND:

Track 1 — Voiceover (ElevenLabs): -6dB
Track 2 — Ambient indoor room tone: -24dB
NO music.

================================================================
EXPORT:

Formato: MP4, H.264
Resolución: 1080x1920
Frame rate: 30fps
Bitrate: 10 Mbps
Audio: AAC 192kbps
Archivo: saldoya_silentloss_matiasjoven_cold_v1_20260426.mp4
```

---

## META AD COPY

```
PRIMARY TEXT:
Cobrás en pesos y todos los días sentís que perdés un poquito.
Lo que descubrí: una cuenta en pesos donde tus clientes te pagan normal,
y al cierre del día se convierte automáticamente en USDT.
Sin operativa nueva. Sin entrar al mercado paralelo.
→ Si facturás en pesos y querés cerrar el día en dólares digitales, mirá esto.

HEADLINE:
Cobrás en pesos. Cerrás en USDT.

DESCRIPTION:
Conversión automática diaria

CTA BUTTON: Más información
```

---

## CHECKLIST DE PRODUCCIÓN

```
NANOBANANA (4 fotos):
[ ] character.jpg generado y validado (se ve como persona real)
[ ] shot_01.jpg generado desde character.jpg (talking head hook)
[ ] shot_02.jpg generado independiente (POV celular)
[ ] shot_03.jpg generado desde character.jpg (talking head close) — IMPORTANTE: del mismo
    character.jpg, no del frame final de shot_01

SEEDANCE (3 videos):
[ ] shot_01.mp4 generado en Higgsfield (6 seg)
[ ] shot_02.mp4 generado en Higgsfield (6 seg)
[ ] shot_03.mp4 generado en Higgsfield (6 seg)

VALIDACIONES VISUALES:
[ ] Cara de Matías joven coincide entre shot_01.mp4 y shot_03.mp4 (no driftea)
[ ] Outfit (dark grey crew-neck) y ambiente coinciden entre shot_01 y shot_03
[ ] Shot 2 — la pantalla del celular se lee bien (legible en muted playback)
[ ] Ningún video tiene captions / subtítulos / texto en pantalla quemado
[ ] Estética UGC en los 3 — sin look de estudio

AUDIO:
[ ] Voiceover ElevenLabs generado y exportado como mp3
[ ] Voiceover suena "amigo que te cuenta", no salesy

EDIT:
[ ] 3 clips ensamblados en CapCut en el orden correcto
[ ] Voiceover sincronizado con cada beat del script
[ ] Color grade aplicado
[ ] Export final 1080x1920 H.264 30fps bajo 30MB

COMPLIANCE:
[ ] Sin "ROI", "ganar plata", "trading", "inversión"
[ ] Frame: infraestructura de cobro / conversión automática
```

---

## NOTAS

**Sobre el actor.** Este Matías joven (20-25) NO es el del roster (35-40). Es un personaje
nuevo creado solo para este ad. Si te gusta el resultado, agregamos `actor_004` al roster
con su `character_lock_text` precalculado. Si no te gusta, lo descartamos sin tocar nada
del roster existente.

**Sobre encadenar últimos frames.** Lo conversamos: en este pipeline NO encadenamos. Shot 1
y Shot 3 vienen ambos del mismo `character.jpg`. Eso te da continuidad de identidad sin
drift acumulativo. El encadenamiento de último frame conviene cuando querés que el video
se sienta como una toma continua larga (todo en el mismo plano, micro-cambios) — no es el
caso acá, donde tenemos cortes claros entre shots.

**Sobre la pantalla en Shot 2.** Si la UI generada por NanoBanana se ve poco creíble, la
mejor opción es hacer Shot 2 con un celular blanco y superponer en CapCut un screenshot
real de la app SALDOYA. Decime si vamos por ese camino y te genero el plan ajustado.
