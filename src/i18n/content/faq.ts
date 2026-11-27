/**
 * Centro de ayuda (`/preguntas-frecuentes/`). Solo existe en español.
 * Las respuestas admiten markdown en línea (negritas y enlaces).
 */

export type FaqGroup = {
  title: { plain: string; serif: string };
  subtitle: string;
  items: { q: string; a: string }[];
};

export const faqPage = {
  metaTitle: "Preguntas sobre SEO, Publicidad y Analítica Web - Insytes",
  metaDescription:
    "Todo sobre posicionamiento SEO, Google y Meta, analítica web e IA, explicado en simple. Conoce cómo Insytes te ayuda a crecer con datos.",
  badge: "Centro de ayuda",
  title: "Preguntas Frecuentes",
  intro:
    "Todo lo que necesitas saber sobre SEO, posicionamiento web, Google Ads, Meta Ads, marketing analytics e inteligencia artificial, explicado en simple. Y cómo Insytes, tu growth partner, te ayuda a crecer con datos.",
  cta: {
    titlePlain: "¿Tienes otra",
    titleSerif: "pregunta?",
    description:
      "Agenda una consulta gratuita y descubre cómo podemos ayudarte a crecer con SEO, paid media y marketing analytics.",
    cta1: "Agendar Consulta Gratuita",
    cta2: "Ver Planes",
    note: "Sin compromiso • 100% personalizado • Resultados medibles",
  },
  groups: [
    {
      title: { plain: "Sobre", serif: "Insytes" },
      subtitle:
        "Qué significa trabajar con un growth partner y cómo acompañamos el crecimiento digital de tu negocio.",
      items: [
        {
          q: "¿Qué es Insytes?",
          a: "Insytes es un **digital growth partner**: un equipo de asesores digitales enfocados en marketing analytics, SEO y paid media. Ayudamos a empresas y emprendedores a aumentar su visibilidad en Google, atraer tráfico calificado y convertir ese tráfico en clientes, tomando decisiones basadas en datos. Llevamos la inteligencia estratégica del mundo corporativo al alcance de tu negocio.",
        },
        {
          q: "¿Qué es un growth partner y en qué se diferencia de una agencia de marketing digital?",
          a: "Una agencia de marketing digital suele ejecutar tareas puntuales: montar campañas, publicar contenido o entregar informes. Un growth partner se involucra en tu negocio: entiende tus metas, analiza tus datos y decide contigo dónde invertir para crecer. En Insytes no solo ejecutamos; te acompañamos con estrategia, implementación, medición y educación para que tu crecimiento digital sea sostenible.",
        },
        {
          q: "¿Qué servicios ofrece Insytes?",
          a: "Trabajamos tres frentes conectados: **visibilidad digital** (posicionamiento SEO, contenido y experiencia de usuario), **paid media** (estrategia y gestión de campañas en Google Ads y Meta Ads) y **marketing analytics** (medición en GA4, KPIs, dashboards e insights). Además, implementamos automatizaciones e inteligencia artificial para ahorrar tiempo en procesos repetitivos.",
        },
        {
          q: "¿Por qué conectar SEO, pauta digital y analítica en una sola estrategia?",
          a: "Porque tu cliente no ve canales separados: te encuentra en Google, ve un anuncio en redes, vuelve a tu web y luego compra. Si cada canal se maneja por aparte, es difícil saber qué está funcionando. Al integrar posicionamiento orgánico, publicidad en Google y Meta y analítica web, ves el recorrido completo del cliente y puedes mover tu presupuesto hacia lo que realmente genera ventas.",
        },
        {
          q: "¿Con qué tipo de empresas trabaja Insytes?",
          a: "Trabajamos con emprendedores, pymes y empresas consolidadas que quieren crecer en digital: eCommerce, restaurantes, marcas de consumo, empresas de servicios y equipos de marketing que necesitan claridad y ejecución. Tenemos planes para cada etapa, desde negocios que están empezando a medir hasta empresas que buscan automatizar y escalar.",
        },
        {
          q: "¿Trabajan solo con empresas en Bogotá?",
          a: "No. Estamos en Colombia y trabajamos de forma remota con empresas de toda Latinoamérica. Las sesiones de trabajo, los reportes y el acompañamiento se hacen en línea, así que la ubicación no es una limitación. Si tu negocio tiene sede física, también trabajamos el SEO local para que te encuentren clientes cerca de ti.",
        },
      ],
    },
    {
      title: { plain: "SEO y", serif: "Posicionamiento Web" },
      subtitle: "Cómo lograr que tu página web aparezca en Google y atraiga clientes sin depender solo de la publicidad.",
      items: [
        {
          q: "¿Qué es el SEO y por qué mi empresa lo necesita?",
          a: "El SEO (Search Engine Optimization) es el conjunto de acciones que ayudan a que tu página web aparezca en los primeros resultados de Google cuando alguien busca lo que ofreces. Tu empresa lo necesita porque buena parte del tráfico web llega desde la búsqueda orgánica: si no apareces, esos clientes potenciales terminan en la página de tu competencia.",
        },
        {
          q: "¿Cómo hago para que mi página web aparezca en Google sin pagar publicidad?",
          a: "Con posicionamiento SEO. Se trata de lograr que Google entienda y valore tu sitio: que cargue rápido, que responda lo que tus clientes buscan y que tenga contenido útil y confiable. En Insytes identificamos las búsquedas que hacen tus clientes potenciales, corregimos los problemas técnicos de tu web y creamos una estrategia de contenido para atraer tráfico calificado. Si quieres empezar por lo básico, revisa nuestra guía sobre [cómo generar tráfico a tu página web](/como-generar-trafico-a-mi-pagina-web/).",
        },
        {
          q: "¿Qué incluye un servicio de posicionamiento SEO?",
          a: "Un buen servicio de posicionamiento SEO incluye diagnóstico de tu sitio y de la competencia, investigación de palabras clave según la intención de búsqueda, SEO técnico (velocidad, indexación, estructura), optimización de contenidos y metadatos, estrategia de contenido y enlazado interno, y medición continua del tráfico orgánico y las conversiones. En Insytes cada acción se conecta con un objetivo de negocio.",
        },
        {
          q: "¿En cuánto tiempo voy a ver resultados con el SEO?",
          a: "El SEO es una inversión de mediano plazo. Normalmente los primeros avances se notan entre los 3 y 6 meses, según la competencia de tu sector, la antigüedad de tu dominio y el estado actual de tu web. Algunas mejoras técnicas pueden mostrar impacto antes. Por eso definimos checkpoints desde el inicio para revisar avances, aprendizajes y próximos pasos.",
        },
        {
          q: "¿Cuál es la diferencia entre SEO y SEM?",
          a: "El SEO trabaja tu posicionamiento orgánico: no pagas por cada clic y los resultados se construyen con el tiempo. El SEM es la publicidad en buscadores, como Google Ads: pagas por aparecer y obtienes visibilidad inmediata mientras tengas inversión activa. No compiten entre sí; combinados bien, el SEM te da resultados rápidos y el SEO reduce tu dependencia de la pauta a largo plazo.",
        },
        {
          q: "¿Qué es el SEO local y cómo ayuda a aparecer en Google Maps?",
          a: "El SEO local optimiza tu presencia para búsquedas con intención geográfica, como “restaurante cerca de mí” o “abogado en Bogotá”. Incluye optimizar tu perfil de Google Business, gestionar reseñas, mantener datos de contacto consistentes y crear contenido local. Es clave para restaurantes, clínicas, tiendas y empresas de servicios que dependen de clientes cercanos.",
        },
        {
          q: "¿Qué es una auditoría SEO y qué voy a recibir?",
          a: "Una auditoría SEO es un diagnóstico completo de tu sitio web: revisa problemas técnicos, velocidad, indexación, contenido, palabras clave y posición frente a tu competencia. Con Insytes recibes los hallazgos explicados en lenguaje de negocio y un plan de acción priorizado, para que sepas qué corregir primero y qué impacto puedes esperar.",
        },
      ],
    },
    {
      title: { plain: "Paid Media y", serif: "Publicidad Digital" },
      subtitle: "Cómo invertir en Google Ads y Meta Ads con estrategia y saber qué retorno te está dejando cada peso.",
      items: [
        {
          q: "¿Insytes gestiona campañas de Google Ads y Meta Ads?",
          a: "Sí. Diseñamos y gestionamos campañas de publicidad digital en Google Ads (búsqueda, display y YouTube) y Meta Ads (Facebook e Instagram), siempre conectadas con tu estrategia de SEO y con una medición clara de resultados. El objetivo no es gastar más, sino invertir mejor.",
        },
        {
          q: "¿Necesito hacer publicidad en Google si ya trabajo el SEO?",
          a: "Depende de tus objetivos y de tu momento. La publicidad en Google te da visibilidad inmediata, ideal para lanzamientos, temporadas altas o búsquedas muy competidas. El SEO construye un canal de tráfico sostenible que no depende de la inversión diaria. Te ayudamos a definir el balance correcto según tu presupuesto y tus metas de venta.",
        },
        {
          q: "¿Cómo sé si mi inversión en Google Ads o Meta Ads está funcionando?",
          a: "Midiendo lo que importa: cuántos contactos o ventas genera cada peso invertido, no solo clics o alcance. Configuramos la medición de conversiones en GA4 y en las plataformas de pauta, y conectamos los resultados con tus objetivos de negocio. Así sabes qué campañas escalar, cuáles ajustar y cuáles pausar.",
        },
        {
          q: "¿Quién paga la inversión en medios?",
          a: "La inversión en medios (el presupuesto que se gasta en Google Ads o Meta Ads) la paga directamente tu empresa a las plataformas. Insytes cobra por la estrategia, la gestión y la optimización de las campañas. Así tienes total transparencia sobre cuánto se invierte en pauta y cuánto en el acompañamiento.",
        },
        {
          q: "¿Cuánto debo invertir en publicidad digital?",
          a: "No hay una cifra única: depende de tu sector, de lo competidas que sean tus palabras clave, de tu margen y de tus metas de venta. Lo recomendable es empezar con un presupuesto que permita aprender, medir el costo por cliente y escalar lo que funciona. En la consulta inicial te ayudamos a definir un punto de partida realista.",
        },
      ],
    },
    {
      title: { plain: "Marketing", serif: "Analytics" },
      subtitle: "Cómo medir tus resultados digitales, entender tus datos y convertirlos en decisiones.",
      items: [
        {
          q: "¿Qué es la analítica web y para qué sirve?",
          a: "La analítica web es la medición y el análisis de lo que pasa en tu sitio: de dónde llegan tus visitantes, qué hacen, dónde abandonan y qué acciones terminan en ventas o contactos. Sirve para dejar de decidir por intuición y empezar a invertir donde hay retorno real.",
        },
        {
          q: "¿Cómo sé si mi página web realmente me está trayendo clientes?",
          a: "Con analítica web bien configurada. Muchas empresas tienen Google Analytics instalado, pero no miden lo esencial: formularios enviados, clics a WhatsApp, llamadas o compras. Te ayudamos a medir esas acciones, a entender de dónde vienen tus mejores clientes y a tener un dashboard claro para tomar decisiones con datos.",
        },
        {
          q: "¿Me pueden ayudar a configurar Google Analytics 4?",
          a: "Sí. Configuramos Google Analytics 4 (GA4) junto con Google Tag Manager y Google Search Console para que midas correctamente eventos, conversiones y fuentes de tráfico. También revisamos implementaciones existentes, porque una configuración incompleta puede llevarte a conclusiones equivocadas sobre tu negocio.",
        },
        {
          q: "¿Qué KPIs debería medir en mi negocio digital?",
          a: "Depende de tu modelo, pero los más comunes son tráfico orgánico, tasa de conversión, leads o ventas, costo por adquisición, retorno de la inversión publicitaria (ROAS), CTR y engagement. La clave es empezar por las preguntas de negocio y después elegir las métricas que las responden, no al revés.",
        },
        {
          q: "¿Qué es un dashboard de marketing y por qué lo necesito?",
          a: "Un dashboard de marketing reúne en un solo lugar tus métricas más importantes, actualizadas y fáciles de leer. Lo necesitas porque te ahorra horas de reportes manuales y te permite detectar a tiempo qué está funcionando y qué no. Construimos dashboards a la medida en herramientas como Looker Studio o Power BI, pensados para tomar decisiones.",
        },
      ],
    },
    {
      title: { plain: "Conversión y", serif: "Experiencia de Usuario" },
      subtitle: "Qué hacer cuando tienes visitas pero no suficientes ventas, contactos o reservas.",
      items: [
        {
          q: "Tengo visitas en mi web pero pocas ventas, ¿qué puedo hacer?",
          a: "Es más común de lo que parece, y no siempre se resuelve con más tráfico. Muchas veces el problema está en la web: páginas lentas, mensajes poco claros, formularios largos o un proceso de compra confuso. Con optimización de la conversión (CRO) analizamos cómo navegan tus usuarios, detectamos en qué punto abandonan y proponemos mejoras para convertir más visitas en clientes.",
        },
        {
          q: "¿Qué es la tasa de conversión y cómo se calcula?",
          a: "La tasa de conversión es el porcentaje de visitantes que realizan la acción que buscas: comprar, dejar sus datos o escribirte por WhatsApp. Se calcula dividiendo las conversiones entre las visitas y multiplicando por 100. Por ejemplo, 20 ventas en 1.000 visitas son una tasa de conversión del 2%. Te lo explicamos a fondo en nuestra [guía sobre la tasa de conversión](/tasa-de-conversion/).",
        },
        {
          q: "¿Qué es el CRO y cómo me ayuda a vender más?",
          a: "El CRO (Conversion Rate Optimization) es el proceso de mejorar tu sitio para que más visitantes se conviertan en clientes. Combina analítica, experiencia de usuario y pruebas para validar qué cambios funcionan. Su gran ventaja: puedes aumentar tus ventas sin aumentar tu inversión en publicidad, porque aprovechas mejor el tráfico que ya tienes.",
        },
        {
          q: "¿Qué significa una tasa de rebote alta en mi web?",
          a: "Una tasa de rebote alta indica que muchas personas entran y se van sin interactuar. Puede deberse a una página lenta, a un contenido que no responde lo que el usuario buscaba o a una mala experiencia en móvil. No siempre es negativo, pero es una señal que vale la pena analizar. Lo explicamos en nuestro artículo sobre el [bounce rate](/bounce-rate/).",
        },
      ],
    },
    {
      title: { plain: "Inteligencia Artificial y", serif: "Automatización" },
      subtitle: "Cómo la IA puede ahorrarle horas a tu equipo y mejorar tus decisiones de marketing.",
      items: [
        {
          q: "¿Cómo puede la inteligencia artificial ayudar a mi empresa?",
          a: "La inteligencia artificial puede automatizar tareas repetitivas, como reportes, respuestas iniciales a clientes o clasificación de leads, y ayudarte a anticipar tendencias con modelos predictivos. En Insytes la aplicamos donde genera valor concreto: ahorrar tiempo, reducir errores y tomar mejores decisiones con tus datos.",
        },
        {
          q: "¿Qué procesos de marketing se pueden automatizar?",
          a: "Algunos ejemplos son la generación automática de reportes de rendimiento, el seguimiento de leads desde formularios o WhatsApp, la consolidación de datos de varias plataformas en un dashboard, las alertas cuando una métrica cae y la creación asistida de contenido. Primero identificamos el proceso repetitivo y luego diseñamos la automatización con herramientas como n8n, Make, APIs o agentes de IA.",
        },
        {
          q: "¿Necesito conocimientos técnicos para usar estas herramientas?",
          a: "No. Nos encargamos de la implementación y te entregamos soluciones fáciles de usar. Además, incluimos sesiones educativas para que tu equipo entienda sus datos y pueda tomar decisiones de forma independiente. No solo resolvemos lo de hoy: te preparamos para lo que viene.",
        },
      ],
    },
    {
      title: { plain: "Planes, Inversión y", serif: "Forma de Trabajo" },
      subtitle: "Cómo empezamos, qué planes tenemos y cómo vas a saber que tu inversión está funcionando.",
      items: [
        {
          q: "¿Cómo empezamos a trabajar con Insytes?",
          a: "Todo empieza con una consulta gratuita y sin compromiso, en la que entendemos tu negocio, tus objetivos y tu situación digital actual. Luego hacemos un diagnóstico, priorizamos oportunidades y te proponemos un plan por fases con entregables, responsables y metas claras.",
        },
        {
          q: "¿Qué planes ofrece Insytes?",
          a: "Tenemos tres planes según tu etapa. **Basic (Control)**, ideal para emprendedores: diagnóstico y competencia, herramientas digitales, plan orgánico, reporting mensual y 2 sesiones educativas. **Pro (Impulso)**, para negocios en aceleración: suma optimización de la tasa de conversión, insights 360, accionables de negocio, pre/post testing y 3 sesiones. **Elite (Dominio)**, para empresas consolidadas: suma AI agents, automatización, machine learning, soporte personalizado y 5 sesiones. Conoce el detalle en nuestra página de [digital growth partner](/digital-growth-partner/).",
        },
        {
          q: "¿Cuánto cuesta trabajar con Insytes?",
          a: "Cada propuesta se ajusta al alcance, al plan y a las metas de tu negocio, por eso no manejamos un precio único. En la consulta inicial revisamos tu caso y te presentamos una inversión clara, con lo que incluye y el impacto esperado. Recuerda que, si hay paid media, el presupuesto de pauta se paga directamente a las plataformas.",
        },
        {
          q: "¿Cómo voy a saber si trabajar con Insytes está dando resultados?",
          a: "Desde el inicio acordamos qué significa crecer para tu negocio: más contactos, más ventas, menor costo por cliente o más tráfico orgánico. Con esos KPIs te entregamos reportes periódicos que explican qué pasó, por qué pasó y qué vamos a hacer después. Cada dato viene acompañado de una acción.",
        },
        {
          q: "¿Qué son las sesiones educativas?",
          a: "Son espacios de formación incluidos en nuestros planes, en los que te enseñamos a leer tus datos, entender tus reportes y usar las herramientas digitales de tu negocio. Creemos que un cliente que entiende sus números toma mejores decisiones, por eso la educación continua es parte de nuestra propuesta de valor.",
        },
        {
          q: "¿Tengo que firmar un contrato de largo plazo?",
          a: "Te proponemos un plan por fases con checkpoints para evaluar resultados, aprendizajes y próximos pasos. Como el SEO y la analítica necesitan tiempo para mostrar su impacto, recomendamos un horizonte mínimo de trabajo que acordamos contigo en la propuesta, con total claridad sobre alcance y condiciones.",
        },
      ],
    },
  ] satisfies FaqGroup[],
};
