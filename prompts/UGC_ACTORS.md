# UGC ACTORS — Roster de actores y CHARACTER_LOCK

Última actualización: 2026-05-05
Fuente: ugc-creator-extracted/references/actor-roster.json + character-sheet.json

---

## Sistema de actores

Cada actor tiene:
- Un ID único (`actor_001`, `actor_002`, etc.)
- Una carpeta en `outputs/Characters/[nombre_apellido_actorXXX]/`
- Una imagen base aprobada: `character.jpg`
- Un CHARACTER_LOCK en lenguaje natural

Los actores se reutilizan en todas las producciones. No crear actores nuevos por cliente — adaptar los existentes al contexto del cliente.

---

## Actor 001 — Matías Delgado

**ID:** actor_001
**Carpeta:** `outputs/Characters/matias_delgado_actor001/`
**Estado imagen base:** ⚠️ PENDIENTE — crear cuando se apruebe primera imagen

**Perfil:**
- Rol default: SALDOYA cold traffic
- Arquetipo: founder digital argentino, 30-38 años, profesional sin corbata
- Ambiente típico: home office moderno, coworking

**CHARACTER_LOCK:**
```
Matías Delgado, actor_001. Argentine male, early 30s. Medium-light skin tone, 
dark brown eyes with slight almond shape, short dark hair, light stubble. 
Strong jaw, natural asymmetry in smile. Navy or grey casual shirt.
Same face as input image. Preserve all facial asymmetries and imperfections. 
Do not alter identity.
```

---

## Actor 002 — Valentina Ríos

**ID:** actor_002
**Carpeta:** `outputs/Characters/valentina_rios_actor002/`
**Estado imagen base:** ⚠️ PENDIENTE — crear cuando se apruebe primera imagen

**Perfil:**
- Rol: SALDOYA warm traffic / social proof / female target
- Arquetipo: emprendedora digital argentina, 28-35 años, segura y directa
- Ambiente típico: oficina luminosa, cafetería premium, home office con plantas

**CHARACTER_LOCK:**
```
Valentina Ríos, actor_002. Argentine female, late 20s to early 30s. 
Medium skin tone, dark brown eyes, straight dark hair at shoulder length. 
Natural brows, minimal makeup, relaxed confident expression. 
Cream or white blouse, casual professional.
Same face as input image. Preserve all facial asymmetries and imperfections. 
Do not alter identity.
```

---

## Actor 003 — Nicolás Ferreyra

**ID:** actor_003
**Carpeta:** `outputs/Characters/nicolas_ferreyra_actor003/`
**Estado imagen base:** ✅ Carpeta creada

**Perfil:**
- Rol: SALDOYA cold traffic alternativo
- Arquetipo: empresario joven, más aspiracional, 32-40 años

**CHARACTER_LOCK:**
> ⚠️ PENDIENTE — completar cuando se tenga la imagen base aprobada

---

## Personas adicionales (SALDOYA)

Definidas en `ugc-creator-extracted/references/character-sheet.json`

- **Camila Torres (persona_F01)** — ver character-sheet.json
- **Juliana Pereyra (persona_F02)** — ver character-sheet.json

---

## Cómo agregar un actor nuevo

1. Definir nombre, apellido, ID (`actor_00X` siguiendo la secuencia)
2. Crear carpeta: `outputs/Characters/[nombre_apellido_actorXXX]/`
3. Generar o seleccionar imagen base → aprobar → guardar como `character.jpg`
4. Escribir CHARACTER_LOCK (~60 palabras, lenguaje natural)
5. Agregar entrada en este archivo y en `actor-roster.json`

---

## Reglas generales de actores

**[REGLA]** Un actor = una carpeta = una imagen base (character.jpg)
**[REGLA]** La imagen base se sube SIEMPRE al inicio de cada sesión de NanoBanana
**[REGLA]** CHARACTER_LOCK siempre en lenguaje natural, nunca con hex codes
**[REGLA]** Siempre incluir la cláusula de preservación de identidad al final del CHARACTER_LOCK
**[REGLA]** No crear actores nuevos por cliente — adaptar los existentes al contexto
