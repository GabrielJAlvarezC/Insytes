import { component$ } from "@builder.io/qwik";
import { Form } from "@builder.io/qwik-city";
import { CONTACT_EMAIL, routePath, type Lang } from "~/i18n";
import { siteCopy } from "~/i18n/content/site";
import { MEDIA } from "~/content/media";
import { useNewsletterAction } from "~/lib/forms";

export const SiteFooter = component$<{ lang: Lang }>(({ lang }) => {
  const t = siteCopy[lang];
  const home = routePath("home", lang);
  const growth = routePath("growth", lang);
  const newsletter = useNewsletterAction();
  const year = new Date().getFullYear();

  return (
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src={MEDIA.footerLogo} alt={t.footerTagline} width={120} height={60} />
          </div>

          <div class="footer-section">
            <h4>{t.footerServices}</h4>
            <ul class="footer-links">
              <li><a href={`${home}#servicios`}>{t.footerVisibility}</a></li>
              <li><a href={`${home}#servicios`}>{t.footerAnalytics}</a></li>
              <li><a href={`${home}#servicios`}>{t.footerAi}</a></li>
              <li><a href={`${home}#contacto`}>{t.footerInnovation}</a></li>
            </ul>
          </div>

          <div class="footer-section">
            <h4>{t.footerCompany}</h4>
            <ul class="footer-links">
              <li><a href={growth}>{t.footerAbout}</a></li>
              <li><a href={`${growth}#resultados`}>{t.footerResults}</a></li>
              <li><a href={`${home}#contacto`}>{t.footerContact}</a></li>
              {lang === "es" && <li><a href={routePath("faq", lang)}>{t.footerFaq}</a></li>}
            </ul>
          </div>

          <div class="footer-section">
            <h4>{t.footerNewsletter}</h4>
            <p class="footer-note">{t.newsletterText}</p>
            {newsletter.value?.ok ? (
              <p class="form-status ok" role="status">{t.newsletterOk}</p>
            ) : (
              <Form action={newsletter} class="newsletter-form">
                <input type="text" name="website" class="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <input
                  type="email"
                  name="email"
                  class="newsletter-input"
                  placeholder={t.newsletterPlaceholder}
                  aria-label={t.newsletterPlaceholder}
                  required
                />
                <button type="submit" class="btn btn-primary" disabled={newsletter.isRunning}>
                  {t.newsletterSubmit}
                </button>
                {newsletter.value?.failed && (
                  <p class="form-status error" role="alert">
                    {t.formError} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  </p>
                )}
              </Form>
            )}
          </div>
        </div>

        <div class="footer-bottom">
          <p>
            © {year} {t.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
});
