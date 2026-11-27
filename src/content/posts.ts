import { marked } from "marked";

/**
 * Entradas del blog. Cada archivo de `./posts` es markdown con frontmatter
 * simple (`clave: "valor"`) y se publica en `/<slug>/`, igual que en el
 * WordPress original.
 */

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  /** Miniatura de 640px para las tarjetas del blog (`<portada>-640.webp`). */
  thumb: string;
  imageAlt: string;
  category?: string;
  readingTime?: string;
};

export type Post = PostMeta & { html: string };

const files = import.meta.glob<string>("./posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parse(raw: string): { meta: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { meta: {}, body: raw };

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^(\w+):\s*(.*?)\s*(?:#.*)?$/.exec(line);
    if (!kv) continue;
    let value = kv[2];
    if (value.startsWith('"') && value.endsWith('"')) {
      value = JSON.parse(value);
    }
    meta[kv[1]] = value;
  }
  return { meta, body: match[2] };
}

const posts: Post[] = Object.values(files)
  .map((raw) => {
    const { meta, body } = parse(raw);
    return {
      slug: meta.slug,
      title: meta.title,
      description: meta.description ?? "",
      date: meta.date,
      image: meta.image,
      thumb: meta.image.replace(/^(\/uploads\/.+)\.webp$/, "$1-640.webp"),
      imageAlt: meta.imageAlt ?? meta.title,
      category: meta.category,
      readingTime: meta.readingTime,
      html: marked.parse(body, { async: false }),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export const listPosts = (): PostMeta[] =>
  posts.map((post) => {
    const meta: Partial<Post> = { ...post };
    delete meta.html;
    return meta as PostMeta;
  });

export const getPost = (slug: string): Post | undefined => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
