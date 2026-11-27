import type { Lang } from "~/i18n";

export type SiteCopy = {
  skipLink: string;
  homeAria: string;
  navAria: string;
  navServices: string;
  navTech: string;
  navBlog: string;
  navFaq: string;
  headerCta: string;
  menuOpen: string;
  menuClose: string;
  languageAria: string;
  footerTagline: string;
  footerServices: string;
  footerVisibility: string;
  footerAnalytics: string;
  footerAi: string;
  footerInnovation: string;
  footerCompany: string;
  footerAbout: string;
  footerResults: string;
  footerContact: string;
  footerFaq: string;
  footerNewsletter: string;
  newsletterText: string;
  newsletterPlaceholder: string;
  newsletterSubmit: string;
  newsletterOk: string;
  copyright: string;
  whatsappLabel: string;
  whatsappMessage: string;
  formError: string;
};

export const siteCopy: Record<Lang, SiteCopy> = {
  es: {
    skipLink: "Saltar al contenido",
    homeAria: "Insytes inicio",
    navAria: "Principal",
    navServices: "Servicios",
    navTech: "Tecnología",
    navBlog: "Blog",
    navFaq: "Preguntas Frecuentes",
    headerCta: "Agenda una reunión",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    languageAria: "Idioma",
    footerTagline: "Insytes - Elevate with Data",
    footerServices: "Servicios",
    footerVisibility: "Visibilidad Digital",
    footerAnalytics: "Analytics",
    footerAi: "IA",
    footerInnovation: "Innovation Lab",
    footerCompany: "Empresa",
    footerAbout: "Nosotros",
    footerResults: "Casos de Éxito",
    footerContact: "Contacto",
    footerFaq: "Preguntas Frecuentes",
    footerNewsletter: "Newsletter",
    newsletterText: "Recibe insights sobre datos y crecimiento digital",
    newsletterPlaceholder: "tu@email.com",
    newsletterSubmit: "Suscribirse",
    newsletterOk: "¡Listo! Te suscribiste.",
    copyright: "Insytes. Todos los derechos reservados.",
    whatsappLabel: "Habla con nosotros",
    whatsappMessage: "¡Hola! Quiero más detalles",
    formError: "No pudimos enviar tu mensaje. Escríbenos a",
  },
  en: {
    skipLink: "Skip to content",
    homeAria: "Insytes home",
    navAria: "Main",
    navServices: "Services",
    navTech: "Technology",
    navBlog: "Blog",
    navFaq: "FAQ",
    headerCta: "Book a meeting",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    languageAria: "Language",
    footerTagline: "Insytes - Elevate with Data",
    footerServices: "Services",
    footerVisibility: "Digital Visibility",
    footerAnalytics: "Analytics",
    footerAi: "AI",
    footerInnovation: "Innovation Lab",
    footerCompany: "Company",
    footerAbout: "About us",
    footerResults: "Success Stories",
    footerContact: "Contact",
    footerFaq: "FAQ",
    footerNewsletter: "Newsletter",
    newsletterText: "Get insights on data and digital growth",
    newsletterPlaceholder: "you@email.com",
    newsletterSubmit: "Subscribe",
    newsletterOk: "Done! You're subscribed.",
    copyright: "Insytes. All rights reserved.",
    whatsappLabel: "Chat with us",
    whatsappMessage: "Hi! I'd like more details",
    formError: "We couldn't send your message. Write to us at",
  },
};
