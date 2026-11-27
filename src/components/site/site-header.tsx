import { component$, useSignal } from "@builder.io/qwik";
import { useLocation } from "@builder.io/qwik-city";
import { CALENDLY_URL, LANG_NAME, LANGS, hasRoute, routePath, type Lang } from "~/i18n";
import { siteCopy } from "~/i18n/content/site";
import { MEDIA } from "~/content/media";
import { Icon } from "~/components/ui/icons";

/** Ruta equivalente en el otro idioma; si la página no existe allí, va al inicio. */
function useLangHref() {
  const loc = useLocation();
  return (target: Lang) => {
    const path = loc.url.pathname;
    for (const paths of [
      { key: "home" as const },
      { key: "growth" as const },
      { key: "faq" as const },
      { key: "blog" as const },
    ]) {
      const es = routePath(paths.key, "es");
      const en = hasRoute(paths.key, "en") ? routePath(paths.key, "en") : undefined;
      if (path === es || path === en) {
        return hasRoute(paths.key, target) ? routePath(paths.key, target) : routePath("home", target);
      }
    }
    return routePath("home", target);
  };
}

export const SiteHeader = component$<{ lang: Lang }>(({ lang }) => {
  const t = siteCopy[lang];
  const loc = useLocation();
  const menuOpen = useSignal(false);
  const langHref = useLangHref();
  const path = loc.url.pathname;

  const links = [
    { href: routePath("growth", lang), label: t.navServices },
    { href: `${routePath("home", lang)}#tech`, label: t.navTech },
    ...(lang === "es"
      ? [
          { href: routePath("blog", lang), label: t.navBlog },
          { href: routePath("faq", lang), label: t.navFaq },
        ]
      : []),
  ];

  return (
    <header class="site-header">
      <a class="skip-link" href="#main">
        {t.skipLink}
      </a>
      <div class="site-header-inner">
        <a class="site-brand" href={routePath("home", lang)} aria-label={t.homeAria}>
          <img src={MEDIA.logo} width={500} height={200} alt="Insytes" />
        </a>

        <nav class="site-nav" aria-label={t.navAria}>
          <div class="lang-switch">
            <button type="button" class="lang-current" aria-label={t.languageAria}>
              <span class={`flag flag-${lang}`} />
              {LANG_NAME[lang]}
              <Icon name="chevronDown" class="lang-chevron" />
            </button>
            <ul class="lang-menu">
              {LANGS.map((l) => (
                <li key={l}>
                  <a href={langHref(l)} hreflang={l === "es" ? "es-CO" : "en-US"} lang={l}>
                    <span class={`flag flag-${l}`} />
                    {LANG_NAME[l]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              class={{ "nav-link": true, current: path === link.href }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a class="btn btn-primary header-cta" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          {t.headerCta}
        </a>

        <button
          type="button"
          class="menu-toggle"
          aria-label={t.menuOpen}
          aria-expanded={menuOpen.value}
          onClick$={() => (menuOpen.value = true)}
        >
          <Icon name="menu" />
        </button>
      </div>

      <div class={{ drawer: true, open: menuOpen.value }} aria-hidden={!menuOpen.value}>
        <div class="drawer-overlay" onClick$={() => (menuOpen.value = false)} />
        <div class="drawer-panel">
          <button
            type="button"
            class="menu-toggle drawer-close"
            aria-label={t.menuClose}
            onClick$={() => (menuOpen.value = false)}
          >
            <Icon name="close" />
          </button>
          <nav class="drawer-nav" aria-label={t.navAria}>
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick$={() => (menuOpen.value = false)}>
                {link.label}
              </a>
            ))}
            <div class="drawer-langs">
              {LANGS.map((l) => (
                <a key={l} href={langHref(l)} class={{ current: l === lang }} lang={l}>
                  <span class={`flag flag-${l}`} />
                  {LANG_NAME[l]}
                </a>
              ))}
            </div>
            <a class="btn btn-primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {t.headerCta}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
});
