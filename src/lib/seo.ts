import type { DocumentHeadValue } from "@builder.io/qwik-city";
import { OG_LOCALE, SITE_NAME, SITE_ORIGIN, alternateLinks, type Lang, type RouteKey } from "~/i18n";
import { MEDIA } from "~/content/media";

/** URL absoluta para Open Graph y JSON-LD, que no aceptan rutas relativas. */
export const absUrl = (path: string) => (path.startsWith("/") ? `${SITE_ORIGIN}${path}` : path);

type HeadInput = {
  lang: Lang;
  title: string;
  description: string;
  path: string;
  route?: RouteKey;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
};

/** `head` común: título, descripción, Open Graph, Twitter, hreflang y JSON-LD opcional. */
export const buildHead = ({
  lang,
  title,
  description,
  path,
  route,
  image = MEDIA.ogImage,
  type = "website",
  jsonLd,
}: HeadInput): DocumentHeadValue => {
  image = absUrl(image);
  return {
  title,
  meta: [
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: OG_LOCALE[lang] },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ],
  links: route ? alternateLinks(route) : [{ rel: "alternate", hreflang: "es-CO", href: `${SITE_ORIGIN}${path}` }],
  scripts: jsonLd
    ? [{ props: { type: "application/ld+json" }, script: JSON.stringify(jsonLd), key: "ld" }]
    : [],
  };
};

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_ORIGIN,
  logo: absUrl(MEDIA.logo),
  slogan: "Elevate with Data",
  email: "comercial@insytesco.com",
  telephone: "+573052541962",
  areaServed: "Latinoamérica",
  address: { "@type": "PostalAddress", addressCountry: "CO" },
};
