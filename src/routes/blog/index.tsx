import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { routePath } from "~/i18n";
import { formatDate, listPosts } from "~/content/posts";
import { Icon } from "~/components/ui/icons";
import { buildHead } from "~/lib/seo";

export default component$(() => {
  const posts = listPosts();
  return (
    <>
      <section class="hero-blog">
        <div class="hero-blog-content">
          <div class="hero-blog-badge">Insytes Blog</div>
          <h1>
            The Growth
            <br />
            <span class="serif">Blog</span>
          </h1>
          <p class="hero-blog-subtitle">
            Tendencias, análisis y estrategias sobre negocios, inteligencia artificial, posicionamiento web y
            tecnología. Contenido práctico para tomar mejores decisiones y escalar con datos ¡El primer paso para tu
            asesoría del mundo digital está aquí!
          </p>
          <div class="hero-blog-line" />
        </div>
      </section>

      <section class="blog-list">
        <div class="container">
          <div class="posts-grid">
            {posts.map((post) => (
              <article class="post-card" key={post.slug}>
                <a href={`/${post.slug}/`} class="post-thumb" tabIndex={-1} aria-hidden="true">
                  <img src={post.thumb} alt={post.imageAlt} width={640} height={400} loading="lazy" decoding="async" />
                </a>
                <div class="post-body">
                  <p class="post-meta">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    {post.readingTime && <span>{post.readingTime}</span>}
                  </p>
                  <h2 class="post-title">
                    <a href={`/${post.slug}/`}>{post.title}</a>
                  </h2>
                  <p class="post-excerpt">{post.description}</p>
                  <a href={`/${post.slug}/`} class="post-more">
                    Leer más <Icon name="arrowRight" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = buildHead({
  lang: "es",
  route: "blog",
  title: "The Growth Blog | Insytes - Elevate with Data",
  description:
    "The Growth Blog de Insytes comparte análisis, tendencias y estrategias prácticas sobre crecimiento digital, data analytics, SEO y tecnología.",
  path: routePath("blog", "es"),
});
