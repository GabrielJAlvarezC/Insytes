import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { CONTACT_EMAIL, routePath, type Lang } from "~/i18n";
import { growthCopy } from "~/i18n/content/growth";
import { CLIENTS, MEDIA } from "~/content/media";
import { Icon } from "~/components/ui/icons";
import { ResultsSection } from "~/components/ui/results-section";
import { buildHead } from "~/lib/seo";

/** Página "Digital Growth Partner" (servicios, propuesta de valor y planes). */
export const GrowthPage = component$<{ lang: Lang }>(({ lang }) => {
  const t = growthCopy[lang];
  const contactHref = `${routePath("home", lang)}#contacto`;

  return (
    <>
      <section class="herodgp">
        <div class="herodgp-bg" style={{ backgroundImage: `url('${MEDIA.heroGrowth}')` }} />
        <div class="herodgp-overlay" />
        <div class="herodgp-grid-pattern" />
        <div class="herodgp-glow-orbs">
          <div class="glow-orb glow-orb-1" />
          <div class="glow-orb glow-orb-2" />
        </div>
        <div class="herodgp-content">
          <div class="herodgp-grid">
            <div>
              <div class="herodgp-badge">{t.hero.badge}</div>
              <h1 class="herodgp-title">
                {t.hero.titlePlain}
                <br />
                <span class="herodgp-title-italic">{t.hero.titleItalic}</span>
              </h1>
              <div class="herodgp-buttons">
                <a href={contactHref} class="btn btn-primary btn-lg">
                  {t.hero.cta1}
                </a>
                <a href="#resultados" class="btn btn-dark btn-lg">
                  {t.hero.cta2}
                </a>
              </div>
            </div>
            <div class="herodgp-stats">
              {t.hero.stats.map((stat) => (
                <div class="herodgp-stat" key={stat.value}>
                  <div class="herodgp-stat-value">{stat.value}</div>
                  <p class="herodgp-stat-label">{stat.label}</p>
                  <p class="herodgp-stat-source">– {stat.source}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div class="scroll-indicator" aria-hidden="true">
          <div class="scroll-indicator-inner">
            <div class="scroll-indicator-dot" />
          </div>
        </div>
      </section>

      <section class="mission-section">
        <div class="container-sm">
          <div class="mission-card">
            <div class="mission-glow mission-glow-1" />
            <div class="mission-glow mission-glow-2" />
            <div class="mission-content">
              <h2 class="mission-title">
                {t.mission.titlePlain} <span class="serif text-accent">{t.mission.titleAccent}</span>
              </h2>
              <p class="mission-description">{t.mission.description}</p>
              <div class="mission-highlight">
                <p class="mission-not-help">{t.mission.notHelp}</p>
                <p class="mission-help">{t.mission.help}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="clients-section">
        <h3 class="clients-title">
          {t.clientsTitle.plain} <span class="serif text-accent">{t.clientsTitle.serif}</span>
        </h3>
        <div class="clients-slider">
          <div class="clients-track">
            {[...CLIENTS, ...CLIENTS].map((client, i) => (
              <a
                key={`${client.name}-${i}`}
                href={client.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={i >= CLIENTS.length}
                tabIndex={i >= CLIENTS.length ? -1 : undefined}
              >
                <img class="client-logo" src={client.src} alt={client.name} width={180} height={50} loading="lazy" decoding="async" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section class="main-section">
        <div class="container-sm">
          <div class="section-header">
            <h2 class="section-title">{t.how.title}</h2>
            <div class="section-divider" />
          </div>
          <div class="service-grid">
            {t.how.items.map((item) => (
              <div class="service-card" key={item.title}>
                <div class="corner-line corner-line-top-h" />
                <div class="corner-line corner-line-top-v" />
                <div class="service-glow" />
                <div class="service-content">
                  <div class="service-icon-wrapper">
                    <Icon name="check" class="service-check" />
                  </div>
                  <h4 class="service-card-title">{item.title}</h4>
                  <ul class="service-card-benefits">
                    {item.benefits.map((benefit) => (
                      <li class="service-benefit" key={benefit}>
                        <span class="benefit-dot" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div class="service-bottom-line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="value-props-section">
        <div class="container-sm">
          <div class="section-header">
            <h2 class="section-title">
              {t.values.titlePlain} <span class="serif text-accent">{t.values.titleAccent}</span>
            </h2>
          </div>
          <div class="service-grid">
            {t.values.items.map((item, i) => (
              <div class="value-card" key={item.title}>
                <div class="value-number">{i + 1}</div>
                <div class="value-content">
                  <div class="value-dot" />
                  <h3 class="value-title">{item.title}</h3>
                  <p class="value-description">{item.description}</p>
                  <div class="value-bottom-line" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ResultsSection copy={t.results} id="resultados" />

      <section class="pricing-section" id="planes">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">
              {t.plans.titlePlain} <span class="serif text-accent">{t.plans.titleAccent}</span>
            </h2>
            <p class="section-subtitle">{t.plans.subtitle}</p>
          </div>
          <div class="pricing-grid">
            {t.plans.items.map((plan) => (
              <div class={{ "pricing-card": true, featured: !!plan.featured }} key={plan.name}>
                {plan.featured && <div class="pricing-featured-badge">{t.plans.popular}</div>}
                <div class="pricing-header">
                  <h3 class="pricing-name">{plan.name}</h3>
                  <p class="pricing-subtitle">{plan.subtitle}</p>
                </div>
                {plan.price && (
                  <div class="pricing-price-wrapper">
                    <div class="pricing-price">{plan.price}</div>
                    {plan.total && <p class="pricing-total">{plan.total}</p>}
                  </div>
                )}
                <a href={contactHref} class="btn btn-primary btn-block pricing-cta">
                  {t.plans.cta}
                </a>
                <div class="pricing-features">
                  {plan.includes && <p class="pricing-includes">{plan.includes}</p>}
                  <ul class="pricing-feature-list">
                    {plan.features.map((feature) => (
                      <li class="pricing-feature" key={feature}>
                        <Icon name="check" class="pricing-check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p class="pricing-ideal">{plan.ideal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section class="cta-section">
        <div class="cta-bg-blob cta-blob-1" />
        <div class="cta-bg-blob cta-blob-2" />
        <div class="container">
          <div class="cta-card">
            <h2 class="cta-title">{t.cta.title}</h2>
            <p class="cta-description">{t.cta.description}</p>
            <div class="cta-buttons">
              <a href={`mailto:${CONTACT_EMAIL}`} class="btn btn-primary btn-lg">
                {t.cta.cta1}
              </a>
              <a href="#resultados" class="btn btn-dark btn-lg">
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

export const buildGrowthHead = (lang: Lang): DocumentHead => {
  const t = growthCopy[lang];
  return buildHead({
    lang,
    route: "growth",
    title: t.metaTitle,
    description: t.metaDescription,
    path: routePath("growth", lang),
    image: MEDIA.heroGrowth,
  });
};
