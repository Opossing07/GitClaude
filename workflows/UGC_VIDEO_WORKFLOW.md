# UGC VIDEO WORKFLOW — Producción completa paso a paso

Última actualización: 2026-05-05

---

## Overview

Este workflow cubre la producción completa de un video UGC para ads, desde el brief hasta la entrega.
Es tool-agnostic — cada paso es ejecutable independientemente.

---

## PASO 1 — IDEA

Definir antes de escribir una sola palabra:

```
[ ] Ángulo del ad (ver Universal Ad Framework en CLAUDE.md)
[ ] Etapa del funnel (cold / warm / retargeting)
[ ] Actor seleccionado (ver actor-roster.json)
[ ] Plataforma destino (Meta Reels / Feed / TikTok)
[ ] Duración objetivo (13-18 sec para UGC standard)
```

**Ángulos disponibles:**
1. Core Offer — valor central, qué cambia para el cliente
2. Process — cómo funciona en 3 pasos
3. Pain Point First — abrir con el problema
4. Social Proof — usuario real, resultado real
5. Objection Handling — nombrar la objeción, desmontarla
6. Before / After — contrastar el antes y el después
7. Pattern Interrupt — arrancar con algo inesperado

---

## PASO 2 — HOOK

Una línea. Para el scroll. Dolor o interrupción de patrón.

**Reglas:**
- Máximo 12 palabras
- Debe funcionar sola, sin contexto
- Testar al menos 3 hooks antes de elegir

---

## PASO 3 — SCRIPT

Estructura de 4 beats:

```
BEAT 1 — HOOK (0-3 seg)
Una línea. Para el scroll.

BEAT 2 — PROBLEMA (3-8 seg)
Hacerlos sentir vistos. El problema como ellos lo viven.

BEAT 3 — SOLUCIÓN (8-14 seg)
El mecanismo. Cómo funciona, no por qué es genial.

BEAT 4 — CTA (14-18 seg)
Sin presión. Específico. Una sola acción.
```

**Reglas de script:**
- Máximo 12 palabras por oración
- Una idea por beat
- No prometer lo que el producto no puede garantizar
- Tono UGC: frases habladas, no escritas, leve imperfección intencional

---

## PASO 4 — VISUALS / SHOT BREAKDOWN

Por cada shot, definir:

```
SHOT [número]:
- Encuadre: [plano / ángulo]
- Acción: [qué hace el actor]
- Ambiente: [dónde, qué hay en el fondo]
- Luz: [tipo y dirección]
- Ropa: [si cambia respecto al shot anterior]
- Duración: [seg]
- Beat: [qué beat del script corresponde]
```

---

## PASO 5 — NanoBanana (Gemini 2.5 Flash Image)

**Para cada shot:**

1. Abrir Gemini → Gemini 2.5 Flash Image
2. Subir `outputs/Characters/[actor_id]/character.jpg`
3. Pegar instrucción en lenguaje natural:
   - `[encuadre] + [qué hace el actor] + [ambiente/luz] + [ropa si cambia]`
   - Máximo 3 oraciones
4. Generar → revisar → iterar si hace falta
5. Guardar en `outputs/Videos/[ad_name]/references/shot_0X.jpg`

**Ejemplo de instrucción:**
> "Mostralo de la cintura para arriba mirando el teléfono, expresión tranquila. Home office, luz cálida de ventana desde la izquierda, pared beige. Remera blanca."

---

## PASO 6 — Higgsfield / Seedance 2.0

**Para cada shot:**

1. Elegir el skill correcto en `higgsfield-skills/`:
   - UGC talking heads → `11-social-hook-SKILL.md`
   - Product ads → `07-ecommerce-ad-SKILL.md`
   - Brand story → `12-brand-story-SKILL.md`
2. Subir imagen de referencia del shot (output de NanoBanana)
3. Pegar prompt optimizado para Seedance 2.0:
   - Liderar con sujeto + acción
   - Ambiente y luz después
   - Marcadores de realismo UGC al final
   - Máximo 200 palabras
4. Generar → revisar → iterar (hasta 3 generaciones por shot)
5. Guardar clip en `outputs/Videos/[ad_name]/`

**Límites Seedance 2.0:**
- Hasta 9 imágenes de referencia
- Hasta 3 videos de referencia (15 sec total)
- Hasta 3 audios
- Output: 4-15 sec a 720p

---

## PASO 7 — CHARACTER_LOCK

Incluir en cada producción. Un bloque por actor (~60 palabras):

```
CHARACTER_LOCK — [Nombre Actor]:
[Descripción natural de rasgos físicos: tono de piel, ojos, cabello, barba, mandíbula, edad]
[Outfit del shot]
Same face as input image. Preserve all facial asymmetries and imperfections. Do not alter identity.
```

---

## PASO 8 — ElevenLabs Voiceover

1. Tomar el script del Paso 3
2. Adaptar al formato ElevenLabs:
   - MAYÚSCULAS en la palabra clave de cada oración
   - `[pause]` al final de oraciones
   - `[long pause]` entre beats
3. Generar en voz española rioplatense
4. Exportar y guardar en `outputs/Videos/[ad_name]/voiceover.mp3`

---

## PASO 9 — CapCut (Edición final)

```
[ ] Importar clips de Higgsfield en orden
[ ] Sincronizar con voiceover de ElevenLabs
[ ] Agregar subtítulos quemados (letra grande, centrada, formato UGC)
[ ] Color grade (warm, natural — sin filtros exagerados)
[ ] Safe zone: contenido importante en el 80% central del frame
[ ] Exportar: 9:16 1080p Full HD
[ ] Duración final: 13-18 segundos
```

---

## PASO 10 — Entrega

```
[ ] Subir archivo final a Google Drive
[ ] Crear carpeta por cliente y por pack
[ ] Compartir link con el cliente
[ ] Guardar output completo del proceso en outputs/[naming_convention].md
```

**Naming de archivos de output:**
`[client]_[angle]_[actor]_[funnelstage]_[YYYYMMDD].md`

---

## Workflow de ventas (previo a producción)

Ver `docs/AGENCY_SYSTEM.md` para el workflow de 7 pasos de ventas.
La producción arranca recién en el Paso 4 del workflow de ventas (50% adelanto recibido),
excepto el video de prueba gratis (Paso 2 de ventas) que se produce antes.
