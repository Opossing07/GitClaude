# TOOLS STACK — Herramientas y configuración

Última actualización: 2026-05-06

---

## Stack activo

| Herramienta | Función | Estado | Costo aprox. |
|-------------|---------|--------|--------------|
| Higgsfield / Seedance 2.0 | Video generation — herramienta principal | ✅ Activo | ~180 créditos/video (~USD 8.57) |
| NanoBanana (Gemini 2.5 Flash Image) | Generación de frames de referencia | ✅ Activo | Incluido en Gemini |
| ElevenLabs | Voiceover español rioplatense | ✅ Activo | ~USD 1-2/video |
| CapCut | Edición final, subtítulos, color grade | ✅ Activo | Gratis |
| Netlify | Hosting formulario + recepción de forms (Netlify Forms) | ✅ Activo | Gratis |
| Google Drive | Entrega de archivos al cliente | ✅ Activo | Gratis |
| Arcads | Pipeline actor + script + delivery | ⚪ Disponible | — |
| TapNow | Canvas node-based workflow | ⚪ Disponible | — |
| Kling 3.0 / fal.ai | Video generation | ❌ Deprecado | — |
| Formspree | Backend formulario | ❌ Deprecado — reemplazado por Netlify Forms | — |

---

## Costos reales de producción (actualizado Mayo 2026)

### Por video
| Item | Costo USD |
|------|-----------|
| Higgsfield (~180 cr a $1=21cr) | ~$8.57 |
| ElevenLabs voiceover | ~$1-2 |
| **Total por video** | **~$10** |

### Pack completo (oferta de lanzamiento)
| Item | Detalle |
|------|---------|
| Contenido | 5 videos UGC + 10 estáticos + 5 imágenes tienda |
| Costo estimado | ~$50-60 |
| Precio cliente | USD 110 (oferta) / USD 130 (precio base) |
| Margen | ~55-60% |

### Créditos Higgsfield — Tabla de precios top-up
| Pack | Créditos | Precio | Ratio |
|------|----------|--------|-------|
| 200 | 200 | $12 | $1 = 17 cr |
| 500 | 500 | $26 | $1 = 19 cr |
| 1000 | 1000 | $49 | $1 = 20 cr |
| 2000 | 2000 | $95 | $1 = 21 cr |
| 4000 | 4000 | $190 | $1 = 21 cr |
| 5000 | 5000 | $235 | $1 = 21 cr |

### Planes Higgsfield (anual)
| Plan | Créditos/mes | Precio/mes | Detalle |
|------|-------------|------------|---------|
| Plus | 1000 | $39 | Plan actual de Francisco |
| Ultra | 6000 (ajustable 3k-9k) | $194 | Lowest cost per credit |
| Business | 3000 (1500/seat) | $62/seat | Para equipos |

**Plan actual:** Plus ($39/mes) + top-ups sueltos cuando se acaban los créditos.
**Mejor valor top-up:** Packs de 2000+ créditos ($1 = 21 cr).

---

## Infraestructura web

| Recurso | URL / Dato |
|---------|-----------|
| Formulario de brief | https://brief-ahead-ai.com.ar |
| Formulario (Netlify backup) | https://admirable-malabi-bb98b9.netlify.app/ |
| Backend formulario | Netlify Forms (data-netlify="true") — fotos y datos llegan al dashboard |
| Dominio comprado | ahead-ai.com.ar (NIC.ar) |

**PENDIENTE:** Conectar ahead-ai.com.ar con Netlify. Dominio comprado pero DNS no configurados.

---

## Higgsfield — Skills disponibles

Ubicación: `higgsfield-skills/`

| Archivo | Uso |
|---------|-----|
| 07-ecommerce-ad-SKILL.md | Product ads, conversión, ecom |
| 11-social-hook-SKILL.md | Talking heads, UGC, social hooks |
| 12-brand-story-SKILL.md | Brand narrative, story ads |
| 06-motion-design-ad-SKILL.md | Motion, kinetic ads |
| 01-cinematic-SKILL.md | Cinematográfico general |
| *(y 10 más)* | Ver carpeta para casos específicos |

---

## NanoBanana — Workflow

NanoBanana = Gemini 2.5 Flash Image. Reemplazó a PuLID + generate_references.js (deprecado).

**Pasos:**
1. Abrir Gemini → seleccionar Gemini 2.5 Flash Image
2. Subir `outputs/Characters/[actor]/character.jpg`
3. Pegar instrucción en lenguaje natural (1-3 oraciones)
4. Generar → iterar con instrucciones de seguimiento
5. Guardar en `outputs/Videos/[ad_name]/references/shot_0X.jpg`

**Formato de instrucción:**
`[encuadre] + [qué hace el actor] + [ambiente/luz] + [ropa si cambia]`

---

## ElevenLabs — Reglas de voiceover

- Español argentino por defecto (rioplatense)
- Oraciones cortas — match con estructura de beats del script
- `[pause]` al final de oraciones, `[long pause]` entre beats
- MAYÚSCULAS en la palabra que más peso tiene por oración
- Adaptar acento/idioma al mercado del cliente si es distinto

---

## Métodos de cobro (panch0AheadAI)

| Método | Detalle |
|--------|---------|
| Mercado Pago | ARS al cambio del día |
| USDT Binance | Red Binance (BEP-20) |
| Astropay | Alternativa si no tienen cripto |

Tipo de cambio referencia (06/05/26): USD 1 = ARS 1.410 (blue venta)
