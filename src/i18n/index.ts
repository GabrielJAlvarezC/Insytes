/**
 * Capa de internacionalización del sitio.
 *
 * El español vive en la raíz (`/`) y el inglés bajo `/en/`, igual que en el
 * WordPress original (Polylang). Cada página recibe un `lang` y lee sus textos
 * de los diccionarios de `src/i18n/content`, para que el marcado exista una
 * sola vez. Las páginas que solo existen en español (blog y preguntas
 * frecuentes) no tienen ruta en inglés.
 *
 * Este módulo también lo importa `vite.config.ts`, así que no debe depender
 * de nada de Qwik.
 */

export type Lang = "es" | "en";

export const LANGS: Lang[] = ["es", "en"];

/** Idioma según la URL: todo lo que cuelga de `/en/` es inglés. */
export const langFromPath = (pathname: string): Lang =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";

export const SITE_ORIGIN = "https://insytesco.com";
export const SITE_NAME = "Insytes";

export const HTML_LANG: Record<Lang, string> = { es: "es-CO", en: "en-US" };
export const OG_LOCALE: Record<Lang, string> = { es: "es_CO", en: "en_US" };
export const LANG_NAME: Record<Lang, string> = { es: "Español", en: "English" };

/** Mapa de rutas equivalentes entre idiomas. */
export const ROUTES = {
  home: { es: "/", en: "/en/" },
  growth: { es: "/digital-growth-partner/", en: "/en/growth-partner/" },
  faq: { es: "/preguntas-frecuentes/" },
  blog: { es: "/blog/" },
} satisfies Record<string, { es: string; en?: string }>;

export type RouteKey = keyof typeof ROUTES;

/** Ruta de una página en un idioma; si no existe en ese idioma, cae al español. */
export const routePath = (key: RouteKey, lang: Lang): string => {
  const paths: { es: string; en?: string } = ROUTES[key];
  return paths[lang] ?? paths.es;
};

export const hasRoute = (key: RouteKey, lang: Lang): boolean => {
  const paths: { es: string; en?: string } = ROUTES[key];
  return Boolean(paths[lang]);
};

/** Enlaces `hreflang` para el `head` de cada página. */
export const alternateLinks = (key: RouteKey) => {
  const paths: { es: string; en?: string } = ROUTES[key];
  const links = [{ rel: "alternate", hreflang: "es-CO", href: `${SITE_ORIGIN}${paths.es}` }];
  if (paths.en) {
    links.push({ rel: "alternate", hreflang: "en-US", href: `${SITE_ORIGIN}${paths.en}` });
  }
  links.push({ rel: "alternate", hreflang: "x-default", href: `${SITE_ORIGIN}${paths.es}` });
  return links;
};

export const CONTACT_EMAIL = "comercial@insytesco.com";
export const CONTACT_PHONE = "+57 305 254 1962";
export const WHATSAPP_NUMBER = "573052541962";
export const CALENDLY_URL = "https://calendly.com/insyteco-io/30min";
export const GTM_ID = "GTM-PFH2FWLX";

export const whatsappHref = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
