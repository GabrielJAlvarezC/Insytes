import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { routePath, whatsappHref, type Lang } from "~/i18n";
import { homeCopy } from "~/i18n/content/home";
import { MEDIA, TOOLS } from "~/content/media";
import { Icon, type IconName } from "~/components/ui/icons";
import { SectionHeader } from "~/components/ui/section-header";
import { ResultsSection } from "~/components/ui/results-section";
import { FaqList } from "~/components/faq/faq-list";
import { buildHead } from "~/lib/seo";
import { ContactSection } from "./contact-section";

const PILLAR_ICONS: IconName[] = ["strategy", "technology", "data"];
const SERVICE_IMAGES = [MEDIA.serviceVisibility, MEDIA.serviceAnalytics, MEDIA.serviceAi];

export const HomePage = component$<{ lang: Lang }>(({ lang }) => {
  const t = homeCopy[lang];

  return (
    <>
      <section class="hero">
        <div class="hero-bg" style={{ backgroundImage: `url('${MEDIA.heroHome}')` }} />
        <div class="hero-overlay" />
        <div class="hero-content">
          <h1>
            {t.hero.title[0]} <span class="serif">{t.hero.title[1]}</span> {t.hero.title[2]}
          </h1>
          <p class="hero-subtitle">{t.hero.subtitle}</p>
          <p class="hero-description">{t.hero.description}</p>
          <div class="hero-buttons">
            <a href={whatsappHref()} class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
              {t.hero.cta1}
            </a>
            <a href="#servicios" class="btn btn-outline btn-lg">
              {t.hero.cta2}
            </a>
          </div>
        </div>
      </section>

      <section>
        <div class="container">
          <SectionHeader title={t.pillars.title} subtitle={t.pillars.subtitle} />
          <div class="grid grid-3">
            {t.pillars.items.map((pillar, i) => (
              <div class="card" key={pillar.title}>
                <Icon name={PILLAR_ICONS[i]} class="icon" />
                <h3 class="card-title">{pillar.title}</h3>
                <p class="card-description">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="bg-card" id="servicios">
        <div class="container">
          <SectionHeader title={t.services.title} subtitle={t.services.subtitle} />
          {t.services.items.map((service, i) => (
            <div class={["service-item", i % 2 === 1 && "reverse"]} key={service.title}>
              <div>
                <div class="service-badge">{service.badge}</div>
                <h3 class="service-title">{service.title}</h3>
                <p class="service-description">{service.description}</p>
                <ul class="service-benefits">
                  {service.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Icon name="check" class="check-icon" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div class="service-image">
                <img src={SERVICE_IMAGES[i]} alt={service.imageAlt} loading="lazy" decoding="async" width={1024} height={768} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section class="bg-card" id="tech">
        <div class="container">
          <SectionHeader title={t.tools.title} subtitle={t.tools.subtitle} />
          <div class="tech-grid">
            {TOOLS.map((tool) => (
              <div class="tech-item" key={tool.name}>
                <img src={tool.src} alt={tool.name} width={200} height={60} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {t.innovationLab && (
        <section class="innovation-lab" id="innovation-lab">
          <div class="innovation-bg">
            <div class="innovation-circle innovation-circle-1" />
            <div class="innovation-circle innovation-circle-2" />
            <div class="innovation-circle innovation-circle-3" />
          </div>
          <div class="innovation-content">
            <Icon name="sparkles" class="sparkles-icon" />
            <h2 class="section-title">
              {t.innovationLab.title.plain} <span class="serif">{t.innovationLab.title.serif}</span>
            </h2>
            <p class="innovation-description">{t.innovationLab.description}</p>
            <p class="innovation-text">{t.innovationLab.text}</p>
            <a href="#contacto" class="btn btn-white btn-lg">
              {t.innovationLab.cta}
            </a>
          </div>
        </section>
      )}

      <ResultsSection copy={t.results} />

      <ContactSection lang={lang} />

      {t.faq && (
        <section class="bg-card" id="preguntas-frecuentes">
          <div class="container">
            <SectionHeader title={t.faq.title} subtitle={t.faq.subtitle} />
            <FaqList items={t.faq.items} />
            <div class="faq-cta">
              <p>{t.faq.ctaText}</p>
              <a href={whatsappHref()} class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
                {t.faq.cta}
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
});

export const buildHomeHead = (lang: Lang): DocumentHead => {
  const t = homeCopy[lang];
  return buildHead({
    lang,
    route: "home",
    title: t.metaTitle,
    description: t.metaDescription,
    path: routePath("home", lang),
  });
};
