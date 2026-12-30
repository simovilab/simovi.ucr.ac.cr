# simovi.ucr.ac.cr

Sitio web del Laboratorio de Sistemas Inteligentes de Movilidad (SIMOVI) de la Universidad de Costa Rica, construido con [Nuxt](https://nuxt.com), [Nuxt Content](https://content.nuxt.com), [Nuxt UI](https://ui.nuxt.com) y [Nuxt i18n](https://i18n.nuxtjs.org).

## Contenido

El sitio está disponible en español (predeterminado), inglés y portugués. Cada idioma tiene su propia carpeta con la misma estructura de archivos, por lo que todo cambio de contenido debe hacerse en las tres:

```
content/{es,en,pt}/
├── 0.index.yml        # Inicio
├── 1.research.md      # Investigación
├── 2.development.yml  # Desarrollo (Databús, Infobús, repositorios)
├── 3.services.yml     # Servicios
├── 4.teaching.yml     # Docencia
├── 5.team.yml         # Equipo
├── 6.partners.yml     # Alianzas
├── 7.news.yml         # Página de noticias
├── 7.news/*.md        # Artículos de noticias
├── 8.blog.yml         # Página del blog
├── 8.blog/*.md        # Entradas del blog
├── 9.about.md         # Acerca
└── 10.contact.yml     # Contacto
```

- Los esquemas están en `content.config.ts` (colecciones `pages_*`, `news_*` y `blog_*` por idioma).
- Las páginas se componen de `sections` con `features`, `cards`, `members` y `links`. En los enlaces, `page` es el nombre de una ruta del sitio (p. ej. `research`) y se traduce automáticamente; `to` es una URL literal.
- En `5.team.yml`, cada ficha muestra un avatar genérico hasta que se indique la ruta de una foto en `avatar.src`.
- Las noticias y entradas del blog deben usar el mismo nombre de archivo en los tres idiomas, ya que este define la URL.
- Las rutas traducidas se configuran en `nuxt.config.ts` (`i18n.pages`) y las etiquetas de navegación en `i18n/locales/*.json`.

## Desarrollo

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build
```
