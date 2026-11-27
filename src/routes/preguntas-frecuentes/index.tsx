import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { routePath, whatsappHref } from "~/i18n";
import { faqPage } from "~/i18n/content/faq";
import { FaqList } from "~/components/faq/faq-list";
import { SectionHeader } from "~/components/ui/section-header";
import { buildHead } from "~/lib/seo";

export default component$(() => {
  const t = faqPage;
  return (
    <>
      <section class="hero-blog">
        <div class="hero-blog-content">
          <div class="hero-blog-badge">{t.badge}</div>
          <h1>{t.title}</h1>
          <p class="hero-blog-subtitle">{t.intro}</p>
          <div class="hero-blog-line" />
        </div>
      </section>

      {t.groups.map((group, i) => (
        <section class={i % 2 === 0 ? "bg-card" : undefined} key={group.title.serif}>
          <div class="container">
            <SectionHeader title={group.title} subtitle={group.subtitle} />
            <FaqList items={group.items} />
          </div>
        </section>
      ))}

      <section class="cta-section">
        <div class="cta-bg-blob cta-blob-1" />
        <div class="cta-bg-blob cta-blob-2" />
        <div class="container">
          <div class="cta-card">
            <h2 class="section-title">
              {t.cta.titlePlain} <span class="serif">{t.cta.titleSerif}</span>
            </h2>
            <p class="cta-description">{t.cta.description}</p>
            <div class="cta-buttons">
              <a href={whatsappHref()} class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
                {t.cta.cta1}
              </a>
              <a href={`${routePath("growth", "es")}#planes`} class="btn btn-dark btn-lg">
                {t.cta.cta2}
              </a>
            </div>
            <p class="cta-note">{t.cta.note}</p>
          </div>
        </div>
      </section>
    </>
  );
});

const stripMarkdown = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\(.+?\)/g, "$1");

export const head: DocumentHead = buildHead({
  lang: "es",
  route: "faq",
  title: faqPage.metaTitle,
  description: faqPage.metaDescription,
  path: routePath("faq", "es"),
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqPage.groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: stripMarkdown(item.a) },
      })),
    ),
  },
});
