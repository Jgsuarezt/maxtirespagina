---
name: max-tires-design
description: >-
  Especificación de diseño "Dramatic", reglas técnicas (HTML/CSS/JS puro con CDN)
  y guía de copy en español para MAX'S TIRES basada en DESIGN.md. Úsala siempre
  que vayas a diseñar, rediseñar, agregar secciones o escribir textos para la
  página web de MAX'S TIRES.
---

# Especificación de Diseño — MAX'S TIRES (Dramatic)

Esta skill concentra las reglas técnicas, la guía de estilo definida en
[DESIGN.md](./references/DESIGN.md) y los criterios de redacción del proyecto
**MAX'S TIRES**.

## 1. Tech

- Usa **solo estándares web**: HTML, CSS y JavaScript puro.
- Carga dependencias externas únicamente vía **CDN** (por ejemplo, Google Fonts).
- **No uses `npm`, `yarn`, bundlers ni frameworks** de compilación.

## 2. Diseño (Sistema "Dramatic")

Evita el aspecto genérico de páginas creadas con IA (tarjetas blancas repetitivas,
píldoras con puntos parpadeantes, degradados en texto o bordes neón). Sigue los
tokens exactos de [DESIGN.md](./references/DESIGN.md):

- **Estilo visual**: moderno, limpio, teatral y de alto contraste, con composiciones
  contundentes e imágenes protagonistas.
- **Superficie y texto**:
  - `surface` / `neutral`: `#09090B` (negro profundo)
  - `text`: `#FAFAFA` (blanco limpio de alto contraste)
- **Paleta del sistema** (`DESIGN.md`):
  - `danger`: `#DC2626` (**color principal de marca para MAX'S TIRES**, fiel a su fachada roja)
  - `secondary`: `#F43F5E` (acento secundario puntual)
  - `success`: `#16A34A`
  - `warning`: `#D97706`
  - `primary`: `#8B5CF6` (token base de `DESIGN.md`; en MAX'S TIRES se prioriza `#DC2626` por identidad de marca)
- **Tipografía**:
  - Títulos (`h1`..`h3`) y cuerpo (`body-md`): **Outfit** (pesos `400` y `900` como contraste principal).
  - Etiquetas técnicas, medidas de llanta, índices y metadata (`label-caps`): **JetBrains Mono** a `0.75rem` en mayúsculas.
  - Escala base: `12 / 14 / 16 / 20 / 24 / 32` px.
- **Radios de borde**:
  - `sm`: `4px`
  - `md`: `8px`
  - Mantén esquinas limpias y arquitectónicas; evita radios exagerados.
- **Escala de espaciado**:
  - `4 / 8 / 12 / 16 / 24 / 32` px (y múltiplos consistentes para ritmo entre secciones).

## 3. Copy

- **Siempre en español natural** (evita anglicismos innecesarios como "Showroom", "Touring" o "Click"; respeta solo nombres propios de modelos de llantas).
- **Evita el tono corporativo** (nada de "soluciones integrales", "compromiso con la excelencia" o textos de folleto genérico). Habla claro y directo como un taller real.
- **Evita patrones de IA como el abuso de guiones** (especialmente guiones largos `—` en medio de párrafos).
- **Evita estructuras tipo "No es esto, es esto"** (por ejemplo: *"No solo vendemos llantas, sino..."* o *"Nada de catálogos vacíos: ..."*).

## 4. Validación antes de terminar

1. Verifica que no existan `package.json`, `npm` ni pasos de compilación añadidos.
2. Revisa que `Outfit` y `JetBrains Mono` estén cargados desde Google Fonts CDN y aplicados en CSS.
3. Revisa que la superficie sea `#09090B`, el texto `#FAFAFA`, los radios `4px`/`8px` y el acento de marca `#DC2626`.
4. Comprueba los textos en `index.html`, `js/data.js` y `js/app.js` para asegurar cero tono corporativo, cero guiones largos en párrafos y cero frases tipo "no es X, es Y".
