# PROJECT OVERVIEW — panch0AheadAI / AI UGC Agency

Última actualización: 2026-05-05

---

## Qué es esto

Francisco Bruno opera dos marcas bajo el mismo sistema de producción:

### 1. panch0AheadAI
Marca comercial orientada a clientes de ecommerce y negocios digitales argentinos.
- Produce packs de videos UGC con IA para ads de Meta y TikTok
- Target: marcas ecom, infoproductores, agencias que necesitan creativos
- Propuesta: velocidad + precio vs UGC tradicional con creators humanos
- Web/formulario: brief-ahead-ai.com.ar

### 2. Sistema interno de agencia (sin marca pública)
Motor de producción que opera para clientes B2B más grandes como SALDOYA.
- Mismo stack de herramientas
- Más profundidad de estrategia y compliance
- Actores definidos, sistema de carpetas, referencias de personajes

---

## Estado actual (Mayo 2026)

| Área | Estado |
|------|--------|
| Stack de producción | ✅ Validado y operativo |
| Cliente SALDOYA | ✅ Activo — producciones generadas |
| Formulario brief | ✅ Live en brief-ahead-ai.com.ar (Netlify + Formspree xqenezgg) |
| Dominio | ✅ ahead-ai.com.ar comprado en NIC.ar |
| Cliente Ramiro (Pipa) | 🟡 En proceso — esperando que llene el formulario |
| Carpeta del proyecto | ✅ C:\Users\Fran\Desktop\ai-agency |
| Claude Code ready | ✅ CLAUDE.md operativo |

---

## Fundador

**Francisco Bruno**
- Fundador y operador único
- Trabaja desde PC principal (escritorio) + notebook (en movimiento)
- Claude Code en PC principal, Claude.ai en notebook
- Instagram personal: usado para prospección

---

## Repositorio del proyecto

```
C:\Users\Fran\Desktop\ai-agency\
├── CLAUDE.md                    ← Memoria principal del sistema
├── docs/                        ← Documentación estratégica
├── context/                     ← Contexto semanal, decisiones, learnings
├── prompts/                     ← Biblioteca de prompts
├── workflows/                   ← Workflows de producción
├── outputs/                     ← Producciones terminadas
│   ├── Characters/              ← Fotos base de actores
│   ├── Videos/                  ← Referencias por producción
│   └── Image/                   ← Estáticos generados
├── ugc-creator-extracted/       ← Skill principal + referencias JSON
├── higgsfield-skills/           ← Skills por tipo de ad (15 archivos)
├── data/                        ← PDFs de referencia (Kling, NanoBanana, etc.)
└── generate_shots.js            ← Script de generación (fal.ai)
```
