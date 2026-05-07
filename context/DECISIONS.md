# DECISIONS — Decisiones tomadas en el proyecto

Formato: [REGLA] = confirmada | [HIPÓTESIS] = sin validar aún | [PENDIENTE] = decisión pendiente

---

## Producción

**[REGLA]** NanoBanana (Gemini 2.5 Flash Image) reemplaza a PuLID para generación de frames de referencia.
- Razón: PuLID no era suficientemente consistente en identidad facial
- `generate_references.js` queda deprecado

**[REGLA]** Seedance 2.0 dentro de Higgsfield es la herramienta principal de generación de video.
- Reemplazó a Kling 3.0 / fal.ai

**[REGLA]** Prompts para Seedance 2.0 deben ser concisos (bajo 200 palabras) y directos.
- Liderar con sujeto + acción (no con movimiento de cámara)

**[REGLA]** CHARACTER_LOCK en lenguaje natural, no con códigos hex ni técnicos.
- ~60 palabras por bloque de anclaje de identidad

**[REGLA]** Una carpeta de personaje por actor, reutilizada en todas las producciones.
- Naming: `[nombre_apellido_actorXXX]`
- Imagen base: `character.jpg` en la carpeta del actor

**[REGLA]** Cada producción se guarda en `outputs/[client]_[angle]_[actor]_[funnelstage]_[YYYYMMDD].md`

**[REGLA]** Costo real por video: ~USD 8.57 (180 créditos ÷ 21 cr/USD) + ~USD 1-2 voiceover = ~USD 10/video

---

## Comercial / Ventas

**[REGLA]** Pricing actualizado (Mayo 2026):
- Pack completo: USD 130 precio base / USD 110 oferta de lanzamiento
- Incluye: 5 videos UGC + 10 estáticos para ads + 5 imágenes para tienda
- ARS $155.100 al blue $1.410

**[REGLA]** El video de prueba gratis (Paso 2 del workflow) es obligatorio.
- Debe tener la misma calidad que un video pago
- Armar brief + prompts antes de generarlo

**[REGLA]** No hacer follow-up el mismo día de una respuesta positiva.
- Ventana: 48-72 horas hábiles

**[REGLA]** Con amigos que hacen ecom: plantar semilla, no hacer pitch.

**[REGLA]** No mentir sobre la cantidad de clientes.

**[HIPÓTESIS]** El ángulo de "te saco laburo de encima" funciona mejor que "te hago videos".
- Base: conversación con Ramiro — pendiente de validar con cierre real

**[HIPÓTESIS]** El boca a boca funciona como canal de adquisición.
- Base: Pipa le contó al primo y el primo quiere también — primer caso real

---

## Infraestructura

**[REGLA]** Formulario de brief usa Netlify Forms (data-netlify="true") con enctype multipart/form-data.
- Formspree descartado — Netlify maneja todo incluyendo fotos
- Las respuestas y archivos llegan al dashboard de Netlify → Forms

**[REGLA]** Formulario simplificado para amigos/referidos (brief-ugc.html versión corta)

**[PENDIENTE]** Configurar DNS de ahead-ai.com.ar en NIC.ar para apuntar a Netlify

**[PENDIENTE]** Decidir si usar Netlify o Hostinger como hosting principal

---

## Organización / Claude

**[REGLA]** Un Project de Claude por cliente confirmado (cuando paga)
- Project "ahead-ai-core" para agencia, prospección, decisiones generales
- Project por cliente: solo producciones y trabajo de ese cliente
- Prospectos van en ahead-ai-core hasta que paguen

**[REGLA]** Dentro de cada Project, un chat por tarea concreta (no mega-chats eternos)

**[REGLA]** Claude Code en PC = fuente de verdad (lee carpeta C:\Users\Fran\Desktop\ai-agency)
- Projects de Claude.ai = para cuando no está en la PC (celular, notebook)

---

## Stack

**[REGLA]** Herramientas activas: Higgsfield/Seedance 2.0, NanoBanana, ElevenLabs, CapCut
**[REGLA]** Herramientas disponibles: Arcads, TapNow
**[REGLA]** Herramientas deprecadas: Kling 3.0, fal.ai, generate_references.js (PuLID), Formspree

**[REGLA]** Plan Higgsfield: Plus ($39/mes anual = 1000 cr/mes) + top-ups cuando se acaban
- Mejor ratio top-up: $1 = 21 créditos (packs de 2000+ cr)
- Cada video = ~180 créditos máximo
