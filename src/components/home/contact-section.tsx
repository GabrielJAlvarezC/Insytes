import { component$ } from "@builder.io/qwik";
import { Form } from "@builder.io/qwik-city";
import { CONTACT_EMAIL, CONTACT_PHONE, whatsappHref, type Lang } from "~/i18n";
import { homeCopy } from "~/i18n/content/home";
import { siteCopy } from "~/i18n/content/site";
import { useContactAction } from "~/lib/forms";
import { Icon } from "~/components/ui/icons";
import { SectionHeader } from "~/components/ui/section-header";

export const ContactSection = component$<{ lang: Lang }>(({ lang }) => {
  const t = homeCopy[lang].contact;
  const action = useContactAction();
  const errors = action.value?.fieldErrors;

  return (
    <section id="contacto">
      <div class="container">
        <SectionHeader title={t.title} subtitle={t.subtitle} />
        <div class="contact-grid">
          {action.value?.ok ? (
            <div class="form-sent" role="status">
              <Icon name="check" class="form-sent-icon" />
              <p>{t.sent}</p>
            </div>
          ) : (
            <Form action={action} spaReset>
              <input type="text" name="website" class="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div class="form-group">
                <input
                  type="text"
                  name="name"
                  class="form-input"
                  placeholder={t.name}
                  aria-label={t.name}
                  aria-invalid={!!errors?.name}
                  autoComplete="name"
                  required
                />
              </div>
              <div class="form-group">
                <input
                  type="email"
                  name="email"
                  class="form-input"
                  placeholder={t.email}
                  aria-label={t.email}
                  aria-invalid={!!errors?.email}
                  autoComplete="email"
                  required
                />
              </div>
              <div class="form-group">
                <input
                  type="text"
                  name="company"
                  class="form-input"
                  placeholder={t.company}
                  aria-label={t.company}
                  autoComplete="organization"
                />
              </div>
              <div class="form-group">
                <textarea name="message" class="form-textarea" placeholder={t.message} aria-label={t.message} rows={6} />
              </div>
              <button type="submit" class="btn btn-primary btn-lg btn-block" disabled={action.isRunning}>
                {t.submit}
              </button>
              {action.value?.failed && !errors && (
                <p class="form-status error" role="alert">
                  {siteCopy[lang].formError} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </p>
              )}
            </Form>
          )}

          <div class="contact-info">
            <h3>{t.infoTitle}</h3>
            <div class="contact-item">
              <Icon name="mail" class="contact-icon" />
              <div>
                <div class="contact-label">{t.emailLabel}</div>
                <div class="contact-value">
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </div>
              </div>
            </div>
            <div class="contact-item">
              <Icon name="phone" class="contact-icon" />
              <div>
                <div class="contact-label">{t.whatsappLabel}</div>
                <div class="contact-value">
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>
            </div>
            <div class="contact-item">
              <Icon name="clock" class="contact-icon" />
              <div>
                <div class="contact-label">{t.hoursLabel}</div>
                <div class="contact-value">
                  {t.hours}
                  <br />
                  {t.responseTime}
                </div>
              </div>
            </div>
            <div class="privacy-note">
              <p>{t.privacy}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
