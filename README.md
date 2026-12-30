# MAX'S TIRES — Página Web Oficial

Sitio web moderno, rápido y responsive para **MAX'S TIRES (Rueda Seguro)** — venta de llantas, aros deportivos, alineación, balanceo, caster, camber, ABC de frenos, amortiguadores y mecánica rápida.

## Estructura

- `index.html` — Estructura semántica y SEO (Open Graph + JSON-LD `TireShop`).
- `css/styles.css` — Sistema de diseño en Vanilla CSS con la identidad real de la marca (**negro asfalto**, **rojo racing `#dc1e26`**, blanco y plata).
- `js/config.js` — Archivo central para actualizar WhatsApp, teléfono, dirección exacta, horarios y reseñas de Google Maps.
- `js/data.js` — Marcas, servicios, medidas reales del stock y galería de fotos.
- `js/app.js` — Filtros del catálogo, buscador rápido, guía visual de medidas, cotizador directo a WhatsApp, reseñas de Google Maps, lightbox y menú móvil.
- `assets/img/` — Fotografías reales del local optimizadas para carga rápida.

## Cómo personalizar tus datos y reseñas de Google Maps

Edita `js/config.js`:

```js
whatsappNumber: "593991234567", // Sin '+' ni espacios
phoneDisplay: "099 123 4567",
exactAddress: "Calle / Av. exacta",
googleRating: "4.9",
googleReviewCount: "42",
googleReviews: [
  { author: "Cliente", rating: 5, date: "Hace 2 semanas", text: "Excelente servicio y atención rápida." }
],
schedule: [
  { days: "Lunes a Viernes", hours: "08:30 – 18:30" },
  { days: "Sábados", hours: "08:30 – 15:00" }
]
```

Al guardar `whatsappNumber`, el botón **Enviar por WhatsApp** se convierte automáticamente en la acción principal del cotizador para abrir el chat con el mensaje prellenado.
