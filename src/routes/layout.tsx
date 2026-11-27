import { component$, Slot } from "@builder.io/qwik";
import { useLocation, type RequestHandler } from "@builder.io/qwik-city";
import { langFromPath } from "~/i18n";
import { SiteHeader } from "~/components/site/site-header";
import { SiteFooter } from "~/components/site/site-footer";
import { WhatsappButton } from "~/components/site/whatsapp-button";

export const onGet: RequestHandler = ({ cacheControl }) => {
  cacheControl({ public: true, maxAge: 300, sMaxAge: 3600, staleWhileRevalidate: 86400 });
};

export default component$(() => {
  const loc = useLocation();
  const lang = langFromPath(loc.url.pathname);

  return (
    <>
      <SiteHeader lang={lang} />
      <main id="main">
        <Slot />
      </main>
      <SiteFooter lang={lang} />
      <WhatsappButton lang={lang} />
    </>
  );
});
