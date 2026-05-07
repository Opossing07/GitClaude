# LEARNINGS — Aprendizajes técnicos y operativos

Formato: [TÉCNICO] | [COMERCIAL] | [OPERATIVO]

---

## Generación de video

**[TÉCNICO]** Seedance 2.0 responde mejor a prompts cortos y directos.
- Diferencia clave vs Kling: no liderar con movimiento de cámara sino con sujeto + acción
- Máximo 200 palabras por prompt
- Subir imágenes de referencia directamente en la UI de Higgsfield junto al prompt

**[TÉCNICO]** PuLID era inconsistente para preservar identidad facial entre shots.
- Problema: los rasgos del actor se distorsionaban entre generaciones
- Solución adoptada: NanoBanana (Gemini 2.5 Flash Image) con la foto base del actor
- NanoBanana permite iterar en lenguaje natural: "hacé la luz más cálida", "cambiá al ángulo over-shoulder"

**[TÉCNICO]** CHARACTER_LOCK en lenguaje natural supera a fórmulas con hex codes.
- Testing con Kling mostró que describir rasgos en palabras simples > especificaciones técnicas
- Incluir siempre: "same face as input image, preserve all facial asymmetries and imperfections, do not alter identity"

**[TÉCNICO]** Límites de Seedance 2.0 por generación:
- Hasta 9 imágenes de referencia
- Hasta 3 videos (15 sec máximo combinados)
- Hasta 3 archivos de audio
- Output: clips de 4-15 segundos a 720p con sonido

---

## Generación de imágenes

**[TÉCNICO]** NanoBanana workflow correcto:
1. Subir character.jpg al inicio de la conversación
2. Dar instrucción corta en lenguaje natural (no fórmulas)
3. Iterar con follow-ups ("más cálido", "otro ángulo", etc.)
- No usar prompts de 6 capas técnicas — una oración por elemento

---

## Herramientas web

**[OPERATIVO]** Google Forms no permite personalización de marca → HTML propio es la alternativa.
- Formspree como backend es gratis y confiable para volumen bajo
- Netlify Drop permite publicar un HTML en segundos sin cuenta ni configuración
- El link de Formspree (xqenezgg) NO es el link del formulario — es el endpoint de datos

**[OPERATIVO]** Para compartir el formulario cuando el hosting no anda: mandar el archivo HTML directo por WhatsApp.
- El receptor puede abrirlo en cualquier browser
- Las respuestas igual llegan a Francisco por Formspree

**[OPERATIVO]** Hostinger tiene 10GB disponibles — suficiente para cualquier proyecto web de la agencia.
- Un archivo HTML pesa menos de 100KB

---

## Ventas / Conversación con clientes

**[COMERCIAL]** Cuando un prospecto amigo dice "joya bro" = recibió el mensaje, no es un sí definitivo.
- Es arranque de semana → está ocupado → no hacer follow-up inmediato

**[COMERCIAL]** La pregunta de precio es una oportunidad, no un obstáculo.
- Respuesta más fuerte: "hagamos algo mejor — probalo primero y después hablamos de precio"
- El video gratis cierra más que el precio bajo

**[COMERCIAL]** "Tengo muchos clientes" no construye autoridad con amigos.
- Un amigo sabe cuándo le estás pintando la realidad
- La autoridad se construye con la calidad del trabajo, no con el número de clientes

**[COMERCIAL]** El diferencial para founders que producen sus creativos solos:
- No es "te hago videos más baratos"
- Es "te devuelvo tiempo y te doy más ángulos para testear"
- El pain es el agotamiento de producir todos los días, no el costo

---

## Operativo / Workflow

**[OPERATIVO]** Trabajar desde notebook sin Claude Code genera pérdida de contexto entre sesiones.
- Solución: este sistema de archivos en la carpeta del proyecto
- Todo lo que se decida en Claude.ai debe quedar documentado en estos archivos

**[OPERATIVO]** La carpeta del proyecto es: `C:\Users\Fran\Desktop\ai-agency`
- Claude Code la lee completa al iniciar
- El CLAUDE.md es la memoria principal

**[OPERATIVO]** Naming convention para producciones:
`[client]_[angle]_[actor]_[funnelstage]_[YYYYMMDD].md`
Ejemplo: `saldoya_decision_matias_cold_20260426.md`
