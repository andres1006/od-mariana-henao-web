# Mariana Henao Odontóloga

Página de una sola vista en Astro. Su objetivo es que la persona agende una valoración por WhatsApp.

## Uso

```bash
npm install
npm run dev
npm run build
```

## Dónde se cambia cada cosa

- `src/data/site.ts`: teléfono, dirección, horario, valor de la valoración y enlace a reseñas. Lo que está en `null` no se muestra.
- `src/sections/`: una sección por archivo, en el orden de `src/pages/index.astro`.
- `src/styles/global.css`: colores y tipografía de la marca (blanco de fondo y la paleta marfil, champaña, duna, ámbar y arenisca).
- `public/img/`: fotos optimizadas en WebP.
- `originales/`: fotos y piezas de origen. No se publican con la página.

## Reglas del contenido

- Solo datos confirmados por Mariana: nada de cifras, reseñas o certificaciones sin soporte.
- Se habla de tú. Se habla de mejorar y cuidar, sin prometer resultados.
- Las fotos de Mariana van sin filtros ni retoques.
- Fotos de pacientes solo con consentimiento firmado.
