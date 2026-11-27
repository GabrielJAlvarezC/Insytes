import { component$ } from "@builder.io/qwik";
import { routeLoader$, type DocumentHead } from "@builder.io/qwik-city";
import { SITE_NAME, SITE_ORIGIN, routePath, whatsappHref } from "~/i18n";
import { formatDate, getPost } from "~/content/posts";
import { MEDIA } from "~/content/media";
import { absUrl, buildHead } from "~/lib/seo";

/**
 * Entradas del blog en la raíz (`/<slug>/`), como en WordPress. Las rutas
 * estáticas (`/blog/`, `/en/`, …) tienen prioridad sobre este segmento.
 */
export const usePost = routeLoader$(({ params, status }) => {
  const post = getPost(params.slug);
  if (!post) {
    status(404);
    return null;
  }
  return post;
});

export default component$(() => {
  const post = usePost().value;

  if (!post) {
    return (
      <section class="not-found">
        <div class="container">
          <h1 class="section-title">404</h1>
          <p class="section-subtitle">No encontramos esta página.</p>
          <a href={routePath("home", "es")} class="btn btn-primary btn-lg">
            Ir al inicio
          </a>
        </div>
      </section>
    );
  }

  return (
    <article class="post">
      <header class="post-hero">
        <div class="container-narrow">
          <a href={routePath("blog", "es")} class="post-back">
            The Growth Blog
          </a>
          <h1>{post.title}</h1>
          <p class="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.readingTime && <span>{post.readingTime}</span>}
          </p>
        </div>
      </header>
      <div class="container-narrow">
        <img class="post-cover" src={post.image} alt={post.imageAlt} width={1200} height={800} decoding="async" />
        <div class="prose" dangerouslySetInnerHTML={post.html} />
        <aside class="post-cta">
          <p>¿Quieres aplicar esto en tu negocio?</p>
          <a href={whatsappHref()} class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
            Hablemos por WhatsApp
          </a>
        </aside>
      </div>
    </article>
  );
});

export const head: DocumentHead = ({ resolveValue }) => {
  const post = resolveValue(usePost);
  if (!post) return { title: `Página no encontrada | ${SITE_NAME}`, meta: [{ name: "robots", content: "noindex" }] };

  return buildHead({
    lang: "es",
    title: `${post.title} - ${SITE_NAME}`,
    description: post.description,
    path: `/${post.slug}/`,
    image: post.image,
    type: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: absUrl(post.image),
      datePublished: post.date,
      mainEntityOfPage: `${SITE_ORIGIN}/${post.slug}/`,
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absUrl(MEDIA.logo) } },
    },
  });
};
