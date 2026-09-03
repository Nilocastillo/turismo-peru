# Turismo Perú Consultores

Sitio estático de la agencia, construido con Astro 7, Tailwind CSS 4 y colecciones de contenido. Incluye categorías de tours, fichas dinámicas, reservas y datos estructurados.

## Desarrollo

Requiere [Bun](https://bun.com/).

```sh
bun install
bun run dev
```

Antes de publicar:

```sh
bun run check
bun run build
bun run preview
```

## Estructura

```text
.
├── src/
│   ├── assets/          # Imágenes procesadas y optimizadas por Astro
│   ├── components/      # Componentes compartidos
│   ├── content/tours/   # Contenido de cada tour
│   ├── layouts/         # Documento HTML y metadatos globales
│   ├── pages/           # Rutas del sitio
│   ├── styles/          # Estilos globales y tema Tailwind
│   └── utils/           # Utilidades de categorías y contenido
└── source-media/        # Fuentes pesadas no publicadas (video original)
```

## Markdown y MDX

La colección `tours` acepta archivos `.md` y `.mdx`:

- Usa `.md` cuando el contenido solo necesite Markdown y elementos HTML. Astro los procesa de forma nativa.
- Usa `.mdx` cuando el contenido necesite importar componentes Astro, como `ItineraryDay`, `H2Tours` o `IconListItem`.

El frontmatter requerido para ambos formatos está definido en `src/content.config.ts`.

Documentación: [Markdown en Astro](https://docs.astro.build/en/guides/markdown-content/) y [colecciones de contenido](https://docs.astro.build/en/guides/content-collections/).
