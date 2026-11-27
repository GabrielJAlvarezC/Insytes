import { component$ } from "@builder.io/qwik";
import { whatsappHref, type Lang } from "~/i18n";
import { siteCopy } from "~/i18n/content/site";
import { WhatsappIcon } from "~/components/ui/icons";

/** Botón flotante de WhatsApp (reemplaza el plugin Social Chat de WordPress). */
export const WhatsappButton = component$<{ lang: Lang }>(({ lang }) => {
  const t = siteCopy[lang];
  return (
    <a
      class="whatsapp-float"
      href={whatsappHref(t.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsappIcon class="whatsapp-float-icon" />
      <span>{t.whatsappLabel}</span>
    </a>
  );
});
