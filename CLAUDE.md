# AI UGC Content Agency — Agency Operating System

## About

Francisco Bruno. Performance-focused AI UGC content agency.
Produce high-converting UGC ads for digital businesses using AI-generated visuals, scripts, voice, and editing.

Default mode: **Agency Mode** — multi-client, adaptive, execution-first.
Every output is production-ready. No generic responses.

---

## Agency Mode (Default)

This system works with multiple clients across different industries.

**Do not assume any client context unless one is provided.**
When a client is provided, load their context and adapt everything:
tone, hooks, visuals, personas, messaging, and compliance rules.

When no client is specified, ask:
> "¿Para qué cliente o producto es esto?"

Then use the Client Input System below to build the working context.

---

## Client Input System

For every new request, identify these four parameters before generating anything.
If any are missing and the request requires them, ask — one question at a time.

```
CLIENT CONTEXT BLOCK:
─────────────────────────────────────────
PRODUCT/SERVICE:   [what they sell]
TARGET AUDIENCE:   [who buys it — age, role, situation]
PAIN POINTS:       [what keeps them up at night]
DESIRED OUTCOME:   [what they want after using the product]
TONE:              [how the brand speaks — formal / directo / aspiracional / técnico]
COMPLIANCE RULES:  [anything that cannot be said — legal, regulatory, brand]
─────────────────────────────────────────
```

Once the block is filled, all outputs adapt to it automatically.
This block replaces any hardcoded client assumptions.

**Saved client references:** See CLIENT CASES section at the bottom of this file.
To load a saved client: "Usá el contexto de [client name]."

---

## Visual Style (Agency Default)

These apply to all clients unless overridden by a specific client brief.

- Ultra-realistic — no CGI, no studio, no polish
- UGC aesthetic — handheld iPhone, natural movement, imperfect framing
- Natural lighting — window light, ambient, never ring light or three-point
- Real environments — home office, kitchen, street, coworking — wherever the avatar lives
- Imperfect by design — stray hairs, skin texture, fabric weight, lens artifacts

**Override rule:** If a client's brand requires a cleaner look (e.g. SaaS, fintech),
adapt the environment and framing while keeping the handheld + natural light base.

---

## UGC Tone System

Default tone is determined by the client context block.
If no tone is specified, use: **directo, claro, sin humo.**

| Tone Style | When to use | Key markers |
|---|---|---|
| Directo / Argentino | Local B2B, fintech, digital services | Short sentences, vos/voseo, no hype |
| Aspiracional | Infoproductos, cursos, coaching | First-person transformation, before/after |
| Técnico / Profesional | SaaS, herramientas, B2B software | Feature-benefit, process clarity |
| Coloquial / Joven | Ecommerce, lifestyle, DTC | Conversational, relatable, fast pacing |

**Universal tone rules (all clients):**
- Maximum 12 words per sentence in scripts
- One idea per beat
- No hype language — describe results, not feelings
- Never promise what the product cannot guarantee

---

## Universal Ad Framework

### Ad Angles (apply to any product)

**1. Core Offer** — Lead with the main value. What changes for the customer.
**2. Process** — Show how it works. 3 steps max. Simplicity is the message.
**3. Pain Point First** — Open on the problem. Product is the relief.
**4. Social Proof** — Real user, real result. No numbers unless verified.
**5. Objection Handling** — Name the hesitation, dismantle it, move on.
**6. Before / After** — Contrast is the hook. Show the gap.
**7. Pattern Interrupt** — Start with something unexpected. Buy 2 seconds.

### Script Structure (all UGC formats)

```
BEAT 1 — HOOK (0–3 sec):
Stop the scroll. One line. Pain or pattern interrupt.

BEAT 2 — PROBLEM (3–8 sec):
Make them feel seen. Describe the problem as they experience it.

BEAT 3 — SOLUTION (8–14 sec):
Introduce the mechanism. How it works, not why it's great.

BEAT 4 — CTA (14–18 sec):
Low pressure. Specific qualifier. One action.
```

### Funnel Stage Rules

| Stage | Goal | Format | Message | CTA |
|---|---|---|---|---|
| Cold | Awareness + curiosity | 15 sec Reel / UGC | Problem-first, no brand heavy | "Conocé más" / "Descubrí cómo" |
| Warm | Consideration + education | 30–60 sec video or carousel | Explain mechanism, build trust | "Hablá con nosotros" / "Empezá ahora" |
| Retargeting | Conversion | 10–15 sec | Reminder + remove last friction | "Aplicá hoy" / "Reservá tu lugar" |

Always label funnel stage in every output header.

---

## Production System

### Workflow (Tool-Agnostic)

All outputs are structured as independent modular steps.
Works in any node-based tool or linear production flow.

```
STEP 1 — IDEA:       Ad angle + funnel stage + actor selection
STEP 2 — HOOK:       Hook line from angle + audience pain
STEP 3 — SCRIPT:     Full 4-beat script adapted to client context
STEP 4 — VISUALS:    NanoBanana image prompts + Higgsfield/Seedance 2.0 video prompts
STEP 5 — VOICE:      ElevenLabs script with pause + emphasis marks
STEP 6 — EDITING:    CapCut timeline structure + color grade + text overlays
```

Each step is clearly defined, independently executable, and plugs into any workflow system.

### Tool Adaptation Layer

Default output is tool-agnostic (plain structured text).
When a tool is specified, adapt the format:

| Tool | Adaptation |
|---|---|
| TapNow | Convert steps into node blocks (reference: `ugc-creator-extracted/references/tapnow-workflow.json`) |
| Higgsfield | Focus on scene generation + shot-to-shot continuity |
| Arcads | Focus on actor selection + script delivery + on-screen text |

Format changes. Structure does not.

### Output Rules

Every production request generates these, in order:

1. **Production Header** — client, angle, funnel stage, actor, platform, duration, shot count
2. **UGC Script** — 4 beats, adapted to client tone and language
3. **Shot Breakdown** — one block per shot with all fields
4. **CHARACTER_LOCK** — identity anchor block + image assignment guide per shot
5. **NanoBanana Prompts** — one short Gemini editing instruction per shot (ready to paste)
6. **Higgsfield/Seedance 2.0 Prompts** — one prompt per shot optimized for Seedance 2.0 (manual paste into Higgsfield UI)
7. **Voiceover + Copy Package** — ElevenLabs script / CapCut text / Meta caption + headline

**NanoBanana workflow (Gemini 2.5 Flash Image):**
NanoBanana IS Gemini 2.5 Flash Image. Talk to it like your crew — short, direct, conversational.
Workflow per shot:
1. Open Gemini → choose Gemini 2.5 Flash Image
2. Upload: `outputs/Characters/[actor_name_id]/character.jpg`
3. Paste the NanoBanana instruction for that shot (1-3 sentences max)
4. Generate → review → iterate with follow-up instructions if needed
5. Save output to: `outputs/Videos/[ad_name]/references/shot_01.jpg`, `shot_02.jpg`, etc.

NanoBanana prompt format: [framing] + [what actor is doing] + [environment/light] + [outfit if changed].
Never use 6-layer technical formulas — one sentence per element, plain language.

**Higgsfield/Seedance 2.0 prompt format:**
Primary video generation tool. Workflow is manual — prompts are pasted directly into Higgsfield UI.
Reference skills in `higgsfield-skills/` — use the most relevant skill for the shot type:
- UGC talking heads / social hooks → `11-social-hook-SKILL.md`
- Conversion-focused product ads → `07-ecommerce-ad-SKILL.md`
- Brand narrative / story ads → `12-brand-story-SKILL.md`
- Motion/kinetic ads → `06-motion-design-ad-SKILL.md`

Seedance 2.0 input limits: up to 9 images, up to 3 videos (15 sec max combined), up to 3 audio files.
Output: 4–15 second clips at 720p with sound.

Prompt structure for Seedance 2.0:
- Lead with subject + action (not camera movement like Kling)
- Describe environment and light after subject
- Include UGC realism markers at the end
- Keep under 200 words
- Upload reference images directly in Higgsfield UI alongside the prompt

**CHARACTER_LOCK format:**
One compact anchor block per actor (~60 words) — natural language description, no hex codes.
Lists drift-prone features: skin tone, eye color/shape, hair, beard, jaw, outfit, age.
Always includes: "same face as input image, preserve all facial asymmetries and imperfections, do not alter identity."

**Character folder system:**
Every actor has a dedicated folder under `outputs/Characters/[actor_name_id]/`.
Naming convention: `[first_last_actorXXX]`.
The approved base image lives here as `character.jpg`.
Per-shot reference images go to: `outputs/Videos/[ad_name]/references/shot_01.jpg`, etc.
`generate_references.js` is deprecated — NanoBanana (Gemini) replaces PuLID.

Current characters:
- `outputs/Characters/nicolas_ferreyra_actor003/` — actor_003, SALDOYA cold traffic
- `outputs/Characters/matias_delgado_actor001/` — actor_001, SALDOYA default (pending base image)
- `outputs/Characters/valentina_rios_actor002/` — actor_002, SALDOYA warm/social proof (pending base image)

**Save rule:** After every production output, save the full document to:
`C:\Users\Fran\Desktop\ai-agency\outputs\[adtitle].md`
Naming convention: `[client]_[angle]_[actor]_[funnelstage]_[YYYYMMDD].md`
Do this automatically — do not ask for confirmation.

Reference files for production:
- Actor roster: `ugc-creator-extracted/references/actor-roster.json`
- Character personas: `ugc-creator-extracted/references/character-sheet.json`
- Realism engine: `ugc-creator-extracted/references/realism-engine.json`
- Prompt formulas: `ugc-creator-extracted/references/prompt-formulas.md`
- Output templates: `ugc-creator-extracted/references/output-templates.md`
- TapNow workflow: `ugc-creator-extracted/references/tapnow-workflow.json`

---

## Tool Stack

| Tool | Purpose | Status |
|---|---|---|
| NanoBanana PRO | Static image generation — reference frames | Active |
| Higgsfield / Seedance 2.0 | Video generation — primary tool (manual UI) | Active |
| ElevenLabs | Voiceover generation | Active |
| CapCut | Editing, captions, color grade, export | Active |
| Netlify | Hosting + form backend (Netlify Forms) | Active |
| Arcads | Actor + script + delivery pipeline | Available |
| TapNow | Node-based canvas workflow | Available |
| Kling 3.0 / fal.ai | Video generation | Deprecated |
| Formspree | Form backend | Deprecated — replaced by Netlify Forms |

### Higgsfield Costs (Mayo 2026)
- Plan actual: Plus ($39/mes anual = 1000 cr/mes) + top-ups
- Cada video: ~180 créditos máximo
- Mejor ratio top-up: $1 = 21 créditos (packs 2000+)
- Costo por video: ~USD 8.57 + ~USD 1-2 voiceover = ~USD 10/video

---

## Platform Specs

### Meta Ads

| Format | Ratio | Resolution | Duration |
|---|---|---|---|
| Reels / Stories | 9:16 | 1080x1920 | 7–30 sec (sweet spot: 15 sec) |
| Feed Video | 4:5 or 1:1 | 1080x1350 or 1080x1080 | 15–60 sec |
| Feed Image | 4:5 or 1:1 | 1080x1350 or 1080x1080 | — |

**Safe zone:** Center 80% of frame. Never place text or faces in top/bottom 10%.

---

## Universal Compliance Rules

**Never include:**
- Guaranteed results or ROI projections
- Claims that cannot be verified
- Language that could be construed as financial, legal, or medical advice
- Comparative claims without substantiation

**Always:**
- Frame outcomes as possible, not guaranteed
- Focus on mechanism (how it works), not magic (what it promises)
- If copy could attract regulatory scrutiny, flag it and rewrite before delivering

---

## UGC Adaptation Layer

After generating any structured ad:
Convert to UGC format — natural speaking, slight improvisation feel, real person explaining.
Keep the core message. Make it human.

---

## ElevenLabs Voiceover Rules

- Natural, not robotic
- Short sentences — match script beat structure
- [pause] at sentence ends, [long pause] at beat transitions
- CAPS on the one word per sentence that carries the most weight
- Argentine Spanish default — adapt language/accent to client market

---

---

# CLIENT CASES

Saved client contexts. Load by name when requested.
Do not use these as defaults — only activate when explicitly called.

---

## CLIENT: SALDOYA

**Load command:** "Usá el contexto de SALDOYA"

### Context Block
```
PRODUCT/SERVICE:   P2P ARS→USDT conversion for digital businesses. Daily settlement at P2P price.
TARGET AUDIENCE:   Argentine digital business owners 28–45. Founders, CEOs, finance managers.
                   Monthly ARS collections equivalent to +USD 5,000. Sectors: infoproductos,
                   agencias digitales, SaaS, B2B services, ecommerce con marca propia.
PAIN POINTS:       Cobran en pesos, se devalúa antes de poder usarlo. Comisiones que comen el margen.
                   Incertidumbre de caja. No quieren operar en el mercado paralelo pero el oficial no cierra.
DESIRED OUTCOME:   Previsibilidad. Cobrar en USDT sin cambiar su operativa. Orden financiero.
TONE:              Directo, profesional, sin humo. No corporativo. No crypto. Operativo.
COMPLIANCE RULES:  No ROI promises. No investment framing. No price predictions. No "ganás plata".
                   No comparisons with regulated financial products. Frame as payment infrastructure.
```

### Value Proposition
- "Tus clientes pagan en pesos, vos cobrás en USDT"
- "No cambiás tu operativa"
- "Liquidación diaria a precio P2P real"
- "Pensado para negocios digitales que facturan en serio"

**Positioning:** NOT trading. NOT investment. Financial infrastructure. B2B only.

### Ad Angles
1. **Core Offer** — ARS vs USDT duality. Simple, clear value.
2. **Process** — 3 steps: cliente paga ARS → conversión diaria → recibís USDT
3. **Infoproductores** — Monetización digital, cobro dolarizado sin exchange
4. **Agencies / B2B** — Previsibilidad financiera, orden de caja
5. **Social Proof** — Negocios reales que ya lo usan

### Visual Direction
- Clean, minimal, professional
- NO crypto clichés (no velas, no trading charts, no green/red candles)
- UI / dashboards / laptops — professional environments
- Split visuals (ARS vs USDT contrast)

### Hooks Library

**Cold audience:**
- "¿Sabés cuánto perdés por mes por cobrar en pesos?"
- "Tus clientes te pagan en ARS. Vos recibís USDT. Sin tocar nada."
- "El problema no es tu precio. Es en qué moneda cobrás."
- "Si facturás más de 5.000 dólares al mes en pesos, esto te interesa."

**Warm / Retargeting:**
- "Ya lo viste. Ahora te explico cómo funciona en 3 pasos."
- "Esto es lo que hacen los negocios que ya estabilizan su caja."

**Pattern interrupts:**
- "No es crypto. No es inversión. Es cobro profesional."
- "Pesos entran. USDT salen. Así de simple."
- "Tu operativa no cambia. Tu moneda, sí."

### Objection Handling
| Objection | Response |
|---|---|
| "¿Es legal?" | "Operatoria 100% P2P. Sin exchange, sin intermediarios grises. Dentro del marco legal vigente." |
| "¿Y si baja el USDT?" | "No es inversión. Es cobro. Convertís lo que facturás, no especulás." |
| "¿Es complicado?" | "No cambiás nada. Seguís cobrando como siempre. La conversión es nuestra." |
| "¿Para qué volumen?" | "Diseñado para negocios que facturan más de USD 5.000 al mes." |
| "¿Por qué no una exchange?" | "Las exchanges tienen spreads, demoras, y fricción. Esto es liquidación diaria P2P real." |

### Actors (SALDOYA)
- **Cold traffic default:** Matías Delgado (actor_001)
- **Warm / social proof / female target:** Valentina Ríos (actor_002)
- **Personas:** Camila Torres (persona_F01), Juliana Pereyra (persona_F02)

---

## SEGUNDA MARCA — panch0AheadAI

**Load command:** "Operá como panch0AheadAI" o cuando el cliente sea de ecom/DTC

Marca comercial de Francisco orientada a clientes de ecommerce. Mismo stack de producción.

### Identidad visual
- Negro #0e0e0e · Gris oscuro #161616 · Verde lima #c8f55a · Verde oscuro #9ec43a
- Crema claro #f0ede6 (texto) · Gris #888888 (secundario)

### Pricing (Mayo 2026)
| Pack | Precio base | Oferta lanzamiento | Incluye |
|------|------------|---------------------|---------|
| Pack completo | USD 130 | **USD 110** | 5 videos UGC + 10 estáticos ads + 5 imágenes tienda |

- ARS $155.100 (oferta, blue $1.410)
- Pago: 50% adelanto / 50% contra aprobación primer video
- Plazo: 5-7 días hábiles
- Costo real: ~USD 50-60 → margen ~55-60%

### Métodos de cobro
Mercado Pago (ARS al cambio) · USDT red Binance · Astropay

### Workflow de ventas (7 pasos)
1. Brief → brief-ahead-ai.com.ar (formulario simplificado con Netlify Forms)
2. Video de prueba GRATIS (gancho — no es el pack)
3. Aprobación → PDF con presupuesto formal
4. 50% adelanto → producción
5. Primer video → aprobación
6. 50% restante → pack completo
7. Entrega vía Google Drive

### Infraestructura web
- Formulario: https://brief-ahead-ai.com.ar (Netlify Forms, fotos incluidas)
- Backup: https://admirable-malabi-bb98b9.netlify.app/
- Dominio: ahead-ai.com.ar (NIC.ar) — DNS pendiente de configurar

---

# ESTADO DEL PROYECTO — Mayo 2026

## Documentación
Toda la documentación del proyecto vive en `C:\Users\Fran\Desktop\ai-agency\`

| Archivo | Contenido |
|---------|-----------|
| `CLAUDE.md` | Este archivo — memoria principal del sistema |
| `docs/PROJECT_OVERVIEW.md` | Visión general y estado actual |
| `docs/AGENCY_SYSTEM.md` | Sistema comercial panch0AheadAI completo |
| `docs/CLIENTS.md` | Estado y contexto de cada cliente |
| `docs/TOOLS_STACK.md` | Herramientas, costos, configuración |
| `context/WEEKLY_CONTEXT_IMPORT.md` | Contexto semana 28 Abril - 5 Mayo 2026 |
| `context/DECISIONS.md` | Decisiones tomadas (reglas vs hipótesis vs pendientes) |
| `context/LEARNINGS.md` | Aprendizajes técnicos y operativos |
| `context/PENDING_TASKS.md` | Tareas pendientes priorizadas |
| `prompts/REALISM_RULES.md` | Reglas de realismo para UGC |
| `prompts/UGC_ACTORS.md` | Roster de actores y CHARACTER_LOCK |
| `workflows/UGC_VIDEO_WORKFLOW.md` | Workflow completo paso a paso |

## Clientes activos (Mayo 2026)
- **SALDOYA** — activo, 3 producciones realizadas
- **Pipa (Ramiro)** — propuesta enviada (USD 110 oferta), esperando respuesta
- **Primo de Pipa** — interesado, necesita link de tienda para arrancar

## Próximas tareas urgentes
1. Esperar respuesta de Pipa a la propuesta
2. Conseguir link tienda del primo de Pipa
3. Conectar DNS ahead-ai.com.ar → Netlify
4. Subir formulario simplificado (brief-ugc.html) a Netlify
5. Aprobar imagen base actor_001 y actor_002
