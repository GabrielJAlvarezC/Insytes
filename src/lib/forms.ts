import { globalAction$, z, zod$ } from "@builder.io/qwik-city";
import ky from "ky";

/**
 * Formularios del sitio (contacto y newsletter).
 *
 * Cada envío se reenvía como JSON a un webhook (n8n, Make, Zapier…) definido
 * por variable de entorno en Cloudflare Pages:
 *   - CONTACT_WEBHOOK_URL
 *   - NEWSLETTER_WEBHOOK_URL
 * Sin la variable, el envío falla y la interfaz ofrece escribir por correo.
 */

async function forward(url: string | undefined, payload: Record<string, unknown>) {
  if (!url) {
    console.error("[forms] webhook no configurado", payload.form);
    return false;
  }
  try {
    await ky.post(url, { json: payload, timeout: 10_000, retry: 1 });
    return true;
  } catch (error) {
    console.error("[forms] el webhook falló", error);
    return false;
  }
}

export const useContactAction = globalAction$(
  async (data, { env, fail, url }) => {
    // Campo trampa para bots: los humanos no lo ven.
    if (data.website) return { ok: true };

    const sent = await forward(env.get("CONTACT_WEBHOOK_URL"), {
      form: "contacto",
      name: data.name,
      email: data.email,
      company: data.company ?? "",
      message: data.message ?? "",
      page: url.pathname,
      sentAt: new Date().toISOString(),
    });
    if (!sent) return fail(502, { ok: false });
    return { ok: true };
  },
  zod$({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(200),
    company: z.string().trim().max(160).optional(),
    message: z.string().trim().max(4000).optional(),
    website: z.string().optional(),
  }),
);

export const useNewsletterAction = globalAction$(
  async (data, { env, fail, url }) => {
    if (data.website) return { ok: true };

    const sent = await forward(env.get("NEWSLETTER_WEBHOOK_URL"), {
      form: "newsletter",
      email: data.email,
      page: url.pathname,
      sentAt: new Date().toISOString(),
    });
    if (!sent) return fail(502, { ok: false });
    return { ok: true };
  },
  zod$({
    email: z.string().trim().email().max(200),
    website: z.string().optional(),
  }),
);
