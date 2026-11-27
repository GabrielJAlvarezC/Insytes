# Insytes — sitio público

Recreación en Qwik City del WordPress de [insytesco.com](https://insytesco.com/),
con la misma estructura que `easy-trends/landing`: Qwik City + UnoCSS, desplegado
en Cloudflare Pages, gestionado con bun.

## Comandos

```bash
bun install
bun run dev        # http://localhost:5182
bun run build      # build de producción (Cloudflare Pages)
bun run deploy     # wrangler pages deploy
```

## Estructura

- `src/routes/` — páginas. Español en la raíz, inglés bajo `/en/`.
  - `/` y `/en/` — inicio
  - `/digital-growth-partner/` y `/en/growth-partner/` — servicios y planes
  - `/preguntas-frecuentes/` — centro de ayuda (solo español)
  - `/blog/` — índice del blog; cada entrada vive en `/<slug>/` (`routes/[slug]`)
- `src/i18n/` — rutas por idioma, datos de contacto y textos (`content/*.ts`).
- `src/content/posts/*.md` — entradas del blog (markdown con frontmatter).
- `src/content/media.ts` — todas las imágenes, servidas desde `public/uploads`
- `src/lib/forms.ts` — formularios de contacto y newsletter. Se reenvían a los
  webhooks de `CONTACT_WEBHOOK_URL` y `NEWSLETTER_WEBHOOK_URL` (ver `.env.example`).
- `src/lib/seo.ts` — metadatos, Open Graph, hreflang y JSON-LD.

`sitemap.xml` se genera en el build a partir de `src/i18n` y de las entradas del blog.
Google Tag Manager (`GTM-PFH2FWLX`) solo se carga en producción.
