/**
 * Todas las imágenes del sitio en un solo lugar.
 *
 * Se sirven desde `public/uploads`, copiadas de la librería de medios del
 * WordPress original con la misma estructura año/mes.
 */
const UPLOADS = "/uploads";

const up = (path: string) => `${UPLOADS}/${path}`;

export const MEDIA = {
  logo: up("2025/11/cropped-Diseno_sin_titulo__8_-removebg-preview.png"),
  footerLogo: up("2025/11/Logo-_reducido_sin-fondo-e1763768725798.png"),
  favicon: up("2025/11/cropped-Diseno-sin-titulo-9-32x32.png"),
  appleTouchIcon: up("2025/11/cropped-Diseno-sin-titulo-9-180x180.png"),
  heroHome: up("2025/11/Hero_team_collaboration_workspace_f9d3454a.webp"),
  heroGrowth: up("2025/12/Banner-Image.webp"),
  serviceVisibility: up("2025/11/Data_insights_collaboration_scene_2b13ad0d.webp"),
  serviceAnalytics: up("2025/11/SEO_analytics_work_scene_68a0eb94.webp"),
  serviceAi: up("2025/11/AI_technology_visualization_e5ee91bd.webp"),
  ogImage: up("2025/11/Data_insights_collaboration_scene_2b13ad0d.webp"),
} as const;

export const TOOLS = [
  { name: "Google Analytics", src: up("2025/11/d0393b23dbcd3fb801eb5cedd692034d50fba721.png") },
  { name: "Power BI", src: up("2025/11/256c0e82a1f42587d16dae84299f375cbf39d29d.png") },
  { name: "Python", src: up("2025/11/8afa0c95a300c844bc72f66da2c4d55cfee2f9f4.png") },
  { name: "Search Console", src: up("2025/11/e5a1cb6f0ffb00fc9e6b7cd24675f99fab02d44f.png") },
  { name: "OpenAI", src: up("2025/11/a2e42e1429fe8199e58a4e3a2a6c4ad3897bc60a.png") },
];

export const CLIENTS = [
  { name: "Casete Distribuidora Musical", href: "https://casete.com.mx/", src: up("2025/12/Casete.webp") },
  { name: "TopicaShop", href: "https://topicashop.com/", src: up("2025/12/Topica-Shop.png") },
  { name: "Loco Cocinable", href: "https://cocinable.com/", src: up("2025/12/Cocinable.png") },
  { name: "Transportes Rincon", href: "https://transportesrincon.com/", src: up("2025/12/Transportes-Rincon.png") },
  { name: "Renoboy", href: "https://renoboy.com/", src: up("2025/12/Renoboy.webp") },
  { name: "Tellantas", href: "https://tellantas.com/", src: up("2025/12/Tellantas.webp") },
  { name: "Nautopica", href: "https://nautopica.mx/", src: up("2026/09/Nautopica-bco.png") },
  {
    name: "Dra. Sofía Maldonado",
    href: "https://www.soifiamaldonado.com/",
    src: up("2026/10/Logo_Dra_Sofia_Maldonado_sin_fondo-scaled.webp"),
  },
];
