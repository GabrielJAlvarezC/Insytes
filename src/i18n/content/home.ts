import type { Lang } from "~/i18n";

export type TitleParts = { plain: string; serif: string };

export type ServiceBlock = {
  badge: string;
  title: string;
  description: string;
  benefits: string[];
  imageAlt: string;
};

export type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  hero: { title: [string, string, string]; subtitle: string; description: string; cta1: string; cta2: string };
  pillars: { title: TitleParts; subtitle: string; items: { title: string; description: string }[] };
  services: { title: TitleParts; subtitle: string; items: [ServiceBlock, ServiceBlock, ServiceBlock] };
  tools: { title: TitleParts; subtitle: string };
  innovationLab?: { title: TitleParts; description: string; text: string; cta: string };
  results: ResultsCopy;
  contact: {
    title: TitleParts;
    subtitle: string;
    name: string;
    email: string;
    company: string;
    message: string;
    submit: string;
    sent: string;
    infoTitle: string;
    emailLabel: string;
    whatsappLabel: string;
    hoursLabel: string;
    hours: string;
    responseTime: string;
    privacy: string;
  };
  faq?: { title: TitleParts; subtitle: string; items: { q: string; a: string }[]; ctaText: string; cta: string };
};

export type ResultsCopy = {
  title: TitleParts;
  subtitle: string;
  items: { value: string; label: string }[];
};

export const homeCopy: Record<Lang, HomeCopy> = {
  es: {
    metaTitle: "Asesoría Digital en Marketing Analytics | Insytes - Elevate with Data",
    metaDescription:
      "Asesoría digital en SEO, paid media y marketing analytics para que tu marca aparezca en Google, venda más y tome decisiones con datos.",
    hero: {
      title: ["Elevate", "with", "Data"],
      subtitle: "Marketing Analytics que impulsa el crecimiento digital de tu marca",
      description:
        "Brindamos asesoría digital a través de posicionamiento web, inteligencia artificial y analítica web",
      cta1: "Agendar Consulta",
      cta2: "Ver Servicios",
    },
    pillars: {
      title: { plain: "Nuestros", serif: "Tres Pilares" },
      subtitle: "La unión de estrategia, tecnología y datos crea sinergia e innovación",
      items: [
        {
          title: "Estrategia",
          description:
            "Planificación estratégica basada en datos que define el camino hacia el crecimiento sostenible de tu marca.",
        },
        {
          title: "Tecnología",
          description:
            "Implementación de soluciones tecnológicas avanzadas e IA que transforman la manera de conectar con tu audiencia.",
        },
        {
          title: "Datos",
          description:
            "Analítica de datos que convierte números en decisiones inteligentes y resultados medibles.",
        },
      ],
    },
    services: {
      title: { plain: "Nuestros", serif: "Servicios" },
      subtitle: "Soluciones integrales que impulsan el crecimiento digital de tu marca",
      items: [
        {
          badge: "Crecimiento Orgánico (SEO)",
          title: "Visibilidad Digital",
          description:
            "Maximizamos tu presencia online mediante estrategias de posicionamiento orgánico y construcción de marca. Aumentamos el tráfico cualificado mientras optimizamos la experiencia del usuario y creamos contenido de valor que convierte.",
          benefits: [
            "Posicionamiento Orgánico",
            "Construcción de Marca",
            "Tráfico calificado",
            "Experiencia del Usuario",
            "Contenido",
          ],
          imageAlt: "Visibilidad Digital",
        },
        {
          badge: "Decisiones Basadas en Datos",
          title: "Analytics",
          description:
            "Transformamos datos en insights accionables mediante analítica web y visualización inteligente. Medimos KPIs críticos, creamos dashboards personalizados y desarrollamos modelos predictivos que anticipan tendencias y optimizan resultados.",
          benefits: ["Insights", "Medición de KPIs", "Dashboards", "Modelos Predictivos"],
          imageAlt: "Analytics",
        },
        {
          badge: "Innovación Tecnológica",
          title: "Inteligencia Artificial",
          description:
            "Implementamos soluciones de inteligencia artificial que automatizan procesos, optimizan operaciones y generan valor tangible. Desde agentes inteligentes hasta modelos de machine learning y IA generativa, transformamos tu negocio con tecnología de vanguardia.",
          benefits: ["Automation", "IA Agents", "Machine Learning", "IA Generativa"],
          imageAlt: "IA",
        },
      ],
    },
    tools: {
      title: { plain: "Nuestras", serif: "Herramientas" },
      subtitle:
        "Utilizamos tecnologías líderes en la industria para ofrecer soluciones de clase mundial como GA4, Google Search Console, Google Tag Manager, Python y Power BI.",
    },
    results: {
      title: { plain: "Nuestros", serif: "Resultados" },
      subtitle: "Resultados medibles que transforman negocios",
      items: [
        { value: "3x", label: "Tráfico orgánico de nuestros clientes" },
        { value: "+7", label: "Años de experiencia en el entorno digital" },
        { value: "10h", label: "Horas laborales automatizadas semanalmente" },
        { value: "+200%", label: "Incremento en conversión" },
        { value: "4", label: "Diferentes nichos digitales explorados" },
        { value: "95%", label: "Accuracy en nuestros modelos predictivos" },
      ],
    },
    contact: {
      title: { plain: "Hablemos de tu", serif: "Crecimiento" },
      subtitle: "Estamos listos para impulsar tu marca con datos e innovación",
      name: "Nombre completo",
      email: "Email corporativo",
      company: "Empresa",
      message: "Cuéntanos sobre tu proyecto...",
      submit: "Enviar Mensaje",
      sent: "¡Gracias! Te responderemos en menos de 24 horas.",
      infoTitle: "Información de Contacto",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      hoursLabel: "Horario de Atención",
      hours: "Lunes a Viernes: 9:00 AM – 6:00 PM",
      responseTime: "Tiempo de respuesta: 24 horas",
      privacy:
        "Al enviar este formulario, aceptas que Insytes procese tus datos para contactarte sobre nuestros servicios. Respetamos tu privacidad.",
    },
    faq: {
      title: { plain: "Preguntas", serif: "Frecuentes" },
      subtitle: "Resolvemos las dudas más comunes sobre SEO, paid media y marketing analytics",
      ctaText: "¿Tienes otra pregunta sobre el crecimiento digital de tu marca?",
      cta: "Hablemos por WhatsApp",
      items: [
        {
          q: "¿Qué es un growth partner y en qué se diferencia de una agencia de marketing?",
          a: "Una agencia de marketing suele ejecutar tareas puntuales: montar campañas, entregar informes o publicar contenido. Un growth partner se involucra en tu negocio: entiende tus metas, analiza tus datos y decide contigo dónde invertir para crecer. En Insytes somos asesores digitales que conectan SEO, paid media y marketing analytics en una sola estrategia, enfocada en resultados que puedes medir.",
        },
        {
          q: "¿Por qué conectar SEO, pauta digital y analítica en lugar de manejarlos por separado?",
          a: "Porque tu cliente no ve canales separados: te encuentra en Google, ve un anuncio en redes, vuelve a tu web y luego compra. Si cada canal se maneja por aparte, es difícil saber qué está funcionando. Al integrar el posicionamiento SEO, la pauta en Google Ads y Meta Ads y la analítica web, ves el recorrido completo y puedes mover tu presupuesto hacia lo que realmente genera ventas.",
        },
        {
          q: "¿En cuánto tiempo voy a ver resultados?",
          a: "Depende del canal. La pauta digital puede generar tráfico y contactos desde las primeras semanas. El SEO es una inversión de mediano plazo: normalmente los avances se empiezan a notar entre los 3 y 6 meses, según la competencia de tu sector y el estado actual de tu sitio. Por eso definimos checkpoints desde el inicio para revisar avances, aprendizajes y próximos pasos.",
        },
        {
          q: "¿Cómo hago para que mi página web aparezca en Google sin pagar publicidad?",
          a: "Con posicionamiento SEO. Se trata de lograr que Google entienda y valore tu sitio: que cargue rápido, que responda lo que tus clientes buscan y que tenga contenido útil y confiable. En Insytes identificamos las búsquedas que hacen tus clientes potenciales, corregimos los problemas técnicos de tu web y creamos una estrategia de contenido para atraer tráfico calificado, no solo visitas.",
        },
        {
          q: "¿Cómo sé si mi inversión en Google Ads o Meta Ads está funcionando?",
          a: "Midiendo lo que importa: cuántos contactos o ventas genera cada peso invertido, no solo clics o alcance. Configuramos la medición de conversiones en GA4 y en las plataformas de pauta, y conectamos los resultados con tus objetivos de negocio. Así sabes qué campañas escalar y cuáles ajustar. Nosotros diseñamos y gestionamos la estrategia; la inversión en medios se paga directamente a las plataformas.",
        },
        {
          q: "¿Cómo sé si mi página web realmente me está trayendo clientes?",
          a: "Con analítica web bien configurada. Muchas empresas tienen Google Analytics instalado, pero no miden lo esencial: formularios enviados, clics a WhatsApp, llamadas o compras. Te ayudamos a medir esas acciones, a entender de dónde vienen tus mejores clientes y a tener un dashboard claro para tomar decisiones con datos, no con intuiciones.",
        },
        {
          q: "Tengo visitas en mi web pero pocas ventas, ¿qué puedo hacer?",
          a: "Es más común de lo que parece, y no siempre se resuelve con más tráfico. Muchas veces el problema está en la web: páginas lentas, mensajes poco claros, formularios largos o un proceso de compra confuso. Con optimización de la conversión (CRO) analizamos cómo navegan tus usuarios, detectamos en qué punto abandonan y proponemos mejoras para convertir más visitas en clientes.",
        },
        {
          q: "¿Cómo voy a saber si trabajar con Insytes está dando resultados?",
          a: "Desde el inicio acordamos qué significa crecer para tu negocio: más contactos, más ventas, menor costo por cliente o más tráfico orgánico. Con esos KPIs te entregamos reportes periódicos que explican qué pasó, por qué pasó y qué vamos a hacer después. Nada de informes llenos de métricas sin contexto: cada dato viene acompañado de una acción.",
        },
      ],
    },
  },
  en: {
    metaTitle: "Digital Growth Agency — SEO, Analytics & AI Automation | Insytes",
    metaDescription:
      "Data-Driven Growth, All in One Place. Insytes combines SEO, digital analytics, CRO, and AI automation into a single growth strategy.",
    hero: {
      title: ["Elevate", "with", "Data"],
      subtitle: "Digital Growth Partner driving your brand’s digital evolution",
      description:
        "We provide digital consulting through SEO, Artificial Intelligence, and data-driven solutions",
      cta1: "Schedule a Consultation",
      cta2: "View Services",
    },
    pillars: {
      title: { plain: "Our", serif: "Three Pillars" },
      subtitle: "The intersection of strategy, technology, and data creates synergy and innovation",
      items: [
        {
          title: "Strategy",
          description:
            "Data-driven strategic planning that defines the path toward your brand’s sustainable growth.",
        },
        {
          title: "Technology",
          description:
            "Implementation of advanced tech solutions and AI that transform the way you connect with your audience.",
        },
        {
          title: "Data",
          description:
            "Deep information analysis that converts numbers into intelligent decisions and measurable results.",
        },
      ],
    },
    services: {
      title: { plain: "Our", serif: "Services" },
      subtitle: "Comprehensive solutions driving your brand’s digital growth",
      items: [
        {
          badge: "Organic Growth",
          title: "Digital Visibility",
          description:
            "We maximize your online presence through organic positioning and brand building strategies. We increase qualified traffic while optimizing user experience and creating high-value content that converts.",
          benefits: [
            "Organic Positioning",
            "Brand Building",
            "Qualified Traffic",
            "User Experience (UX)",
            "Content Strategy",
          ],
          imageAlt: "Digital Visibility",
        },
        {
          badge: "Data-Driven Decisions",
          title: "Analytics",
          description:
            "We transform data into actionable insights through deep analysis and intelligent visualization. We measure critical KPIs, create custom dashboards, and develop predictive models that anticipate trends and optimize results.",
          benefits: ["Actionable Insights", "KPI Measurement", "Custom Dashboards", "Predictive Modeling"],
          imageAlt: "Analytics",
        },
        {
          badge: "Technological Innovation",
          title: "Artificial Intelligence",
          description:
            "We implement AI solutions that automate processes, optimize operations, and generate tangible value. From intelligent agents to machine learning and generative AI, we transform your business with cutting-edge technology.",
          benefits: ["Automation", "AI Agents", "Machine Learning", "Generative AI"],
          imageAlt: "AI",
        },
      ],
    },
    tools: {
      title: { plain: "Our", serif: "Tools" },
      subtitle: "We use industry-leading technologies to deliver world-class solutions",
    },
    innovationLab: {
      title: { plain: "Innovation", serif: "Lab" },
      description: "Our experimental space where innovation and cutting-edge technology meet",
      text: "We develop experimental solutions that push the boundaries of what’s possible, exploring new ways to create value through technology and data",
      cta: "Explore Innovation Lab",
    },
    results: {
      title: { plain: "Our", serif: "Results" },
      subtitle: "Measurable outcomes that transform businesses",
      items: [
        { value: "3x", label: "Clients’ organic traffic growth" },
        { value: "+7", label: "Years of experience in the digital environment" },
        { value: "10h", label: "Work hours automated weekly" },
        { value: "+200%", label: "Increase in conversion rates" },
        { value: "4", label: "Different digital niches explored" },
        { value: "95%", label: "Accuracy in our predictive models" },
      ],
    },
    contact: {
      title: { plain: "Let’s Talk About Your", serif: "Growth" },
      subtitle: "We are ready to boost your brand with data and innovation",
      name: "Full name",
      email: "Business email",
      company: "Company",
      message: "Tell us about your project...",
      submit: "Send Message",
      sent: "Thank you! We'll get back to you within 24 hours.",
      infoTitle: "Contact Information",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      hoursLabel: "Business Hours",
      hours: "Monday to Friday: 9:00 AM – 6:00 PM",
      responseTime: "Response time: 24 hours",
      privacy:
        "By submitting this form, you agree that Insytes may process your data to contact you regarding our services. We respect your privacy.",
    },
  },
};
