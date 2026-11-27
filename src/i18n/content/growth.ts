import type { Lang } from "~/i18n";
import type { ResultsCopy } from "./home";
import { homeCopy } from "./home";

export type Plan = {
  name: string;
  subtitle: string;
  price?: string;
  total?: string;
  includes?: string;
  features: string[];
  ideal: string;
  featured?: boolean;
};

export type GrowthCopy = {
  metaTitle: string;
  metaDescription: string;
  hero: {
    badge: string;
    titlePlain: string;
    titleItalic: string;
    cta1: string;
    cta2: string;
    stats: { value: string; label: string; source: string }[];
  };
  mission: { titlePlain: string; titleAccent: string; description: string; notHelp: string; help: string };
  clientsTitle: { plain: string; serif: string };
  how: { title: string; items: { title: string; benefits: string[] }[] };
  values: { titlePlain: string; titleAccent: string; items: { title: string; description: string }[] };
  results: ResultsCopy;
  plans: { titlePlain: string; titleAccent: string; subtitle: string; cta: string; popular: string; items: Plan[] };
  cta: { title: string; description: string; cta1: string; cta2: string; note: string };
};

export const growthCopy: Record<Lang, GrowthCopy> = {
  es: {
    metaTitle: "Digital Growth Partner - Insytes",
    metaDescription:
      "Asesoría digital para acelerar el crecimiento de tu negocio con data analytics, SEO y automatización. Elevate with Data.",
    hero: {
      badge: "Digital Growth Partner",
      titlePlain: "Lidera el",
      titleItalic: "mercado digital",
      cta1: "Comenzar Ahora",
      cta2: "Ver Resultados",
      stats: [
        {
          value: "5x",
          label: "Las empresas que usan dashboards visuales mejoran su velocidad de decisión hasta 5 veces",
          source: "Tableau",
        },
        {
          value: "21%",
          label: "Solo el 21% de las empresas usa sus datos correctamente para tomar decisiones",
          source: "Accenture",
        },
        { value: "53%", label: "de todo el tráfico web proviene de la búsqueda orgánica", source: "BrightEdge" },
      ],
    },
    mission: {
      titlePlain: "Insytes existe para",
      titleAccent: "elevar",
      description:
        "Trasladamos la inteligencia estratégica del mundo corporativo al alcance de tu negocio, elevándolo mediante asesoría digital.",
      notHelp: "No ayudamos a empresas a “manejarse” digitalmente:",
      help: "los ayudamos a dominar su mercado.",
    },
    clientsTitle: { plain: "Clientes que", serif: "confían en nosotros" },
    how: {
      title: "¿Cómo lo hacemos?",
      items: [
        {
          title: "Visibilidad Digital",
          benefits: [
            "Posicionamiento Orgánico",
            "Construcción de Marca",
            "Tráfico calificado",
            "Experiencia del Usuario",
            "Contenido",
          ],
        },
        { title: "Analytics", benefits: ["Insights", "Medición de KPIs", "Dashboards", "Modelos Predictivos"] },
        { title: "IA", benefits: ["Automation", "IA Agents", "Machine Learning", "IA Generativa"] },
      ],
    },
    values: {
      titlePlain: "Nuestra",
      titleAccent: "propuesta de valor",
      items: [
        {
          title: "Consultoría a tu medida",
          description: "Representa estrategias personalizadas y adaptación a las necesidades del cliente.",
        },
        {
          title: "Implementación amigable",
          description: "Simboliza integración, automatización y facilidad de uso de herramientas de datos.",
        },
        {
          title: "Educación continua",
          description: "Te proporcionamos formación y contenido de calidad para que domines tus datos.",
        },
        {
          title: "Soporte estratégico",
          description: "Refleja acompañamiento experto, transferencia de conocimiento y mejora continua.",
        },
        {
          title: "Impacto medible",
          description: "Representa métricas, resultados tangibles y decisiones basadas en datos.",
        },
      ],
    },
    results: homeCopy.es.results,
    plans: {
      titlePlain: "Nuestros",
      titleAccent: "Planes",
      subtitle: "Soluciones adaptadas a cada etapa de tu crecimiento digital",
      cta: "Elegir plan",
      popular: "Más Popular",
      items: [
        {
          name: "Basic",
          subtitle: "Control",
          features: [
            "Diagnóstico y competencia",
            "Herramientas digitales",
            "Plan orgánico",
            "Reporting mensual",
            "2 Sesiones educativas",
          ],
          ideal: "Ideal para emprendedores",
        },
        {
          name: "Pro",
          subtitle: "Impulso",
          includes: "Todo en Basic +",
          features: [
            "Optimización conversion rate",
            "Insights 360",
            "Accionables de negocio",
            "Pre/Post Testing",
            "3 sesiones educativas",
          ],
          ideal: "Ideal para negocios en aceleración",
          featured: true,
        },
        {
          name: "Elite",
          subtitle: "Dominio",
          includes: "Todo en Pro +",
          features: ["AI Agents", "Automation", "Machine Learning", "Soporte Personalizado", "5 sesiones educativas"],
          ideal: "Ideal para empresas consolidadas",
        },
      ],
    },
    cta: {
      title: "¿Listo para dominar tu mercado digital?",
      description:
        "Agenda una consulta gratuita y descubre cómo podemos ayudarte a crecer con datos, tecnología y estrategia",
      cta1: "Agendar Consulta Gratuita",
      cta2: "Ver Casos de Éxito",
      note: "Sin compromiso • 100% personalizado • Resultados medibles",
    },
  },
  en: {
    metaTitle: "Digital Growth Partner - Insytes",
    metaDescription:
      "Digital consulting to accelerate your business growth with data analytics, SEO and automation. Elevate with Data.",
    hero: {
      badge: "Digital Growth Partner",
      titlePlain: "Lead the",
      titleItalic: "digital market",
      cta1: "Get Started Now",
      cta2: "See Results",
      stats: [
        {
          value: "5x",
          label: "Companies using visual dashboards improve decision-making speed by up to 5x",
          source: "Tableau",
        },
        {
          value: "21%",
          label: "Only 21% of companies use their data correctly to drive decision-making",
          source: "Accenture",
        },
        { value: "53%", label: "of all web traffic originates from organic search", source: "BrightEdge" },
      ],
    },
    mission: {
      titlePlain: "Insytes exists to",
      titleAccent: "elevate",
      description:
        "We bring corporate-level strategic intelligence to your business, elevating it through specialized digital consulting.",
      notHelp: "We don’t just help companies “manage” digitally:",
      help: "we help them dominate their market.",
    },
    clientsTitle: { plain: "Clients who", serif: "trust us" },
    how: {
      title: "How we do it",
      items: [
        {
          title: "Digital Visibility",
          benefits: ["Organic Positioning", "Brand Building", "Qualified Traffic", "User Experience", "Content"],
        },
        { title: "Analytics", benefits: ["Insights", "KPI Measurement", "Dashboards", "Predictive Modeling"] },
        { title: "AI", benefits: ["Automation", "AI Agents", "Machine Learning", "Generative AI"] },
      ],
    },
    values: {
      titlePlain: "Our",
      titleAccent: "value proposition",
      items: [
        { title: "Tailored Consulting", description: "Customized strategies designed to adapt to each client’s unique needs." },
        { title: "Seamless Implementation", description: "Integration, automation, and user-friendly data tool adoption." },
        {
          title: "Continuous Education",
          description: "We provide high-quality training and content so you can master your data.",
        },
        { title: "Strategic Support", description: "Expert guidance, knowledge transfer, and continuous improvement." },
        { title: "Measurable Impact", description: "Tangible metrics, real results, and data-driven decision making." },
      ],
    },
    results: homeCopy.en.results,
    plans: {
      titlePlain: "Drive growth with",
      titleAccent: "Plans",
      subtitle: "Choose the perfect plan for your business growth",
      cta: "Choose Plan",
      popular: "Most Popular",
      items: [
        {
          name: "Basic",
          subtitle: "Control",
          price: "COP 2,500,000/mo",
          total: "COP 7,500,000 – 3 months",
          features: [
            "Audit and competition analysis",
            "Digital tools setup",
            "Organic growth plan",
            "Monthly reporting",
            "2 Educational sessions",
          ],
          ideal: "Ideal for entrepreneurs",
        },
        {
          name: "Pro",
          subtitle: "Momentum",
          price: "COP 5,700,000/mo",
          total: "COP 17,280,000 – 3 months",
          includes: "Everything in Basic +",
          features: [
            "Conversion rate optimization",
            "360° Insights",
            "Business actionables",
            "Pre/Post Testing",
            "3 Educational sessions",
          ],
          ideal: "Ideal for accelerating businesses",
          featured: true,
        },
        {
          name: "Elite",
          subtitle: "Dominance",
          price: "Custom",
          total: "6 months",
          includes: "Everything in Pro +",
          features: ["AI Agents", "Automation", "Machine Learning", "Personalized Support", "5 Educational sessions"],
          ideal: "Ideal for established companies",
        },
      ],
    },
    cta: {
      title: "Ready to dominate your digital market?",
      description:
        "Schedule a free consultation and discover how we can help you grow with data, technology, and strategy",
      cta1: "Schedule Free Consultation",
      cta2: "View Success Stories",
      note: "No commitment • 100% personalized • Measurable results",
    },
  },
};
