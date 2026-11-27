import { defineConfig, presetAttributify, presetIcons, presetWind } from "unocss";

/**
 * Paleta de Insytes: negro, gris carbón y verde lima (#EBFF68). Los tokens
 * apuntan a las variables CSS definidas en `src/global.css`.
 */
export default defineConfig({
  theme: {
    colors: {
      primary: "var(--primary)",
      "primary-dark": "var(--primary-dark)",
      background: "var(--background)",
      foreground: "var(--foreground)",
      card: "var(--card)",
      muted: "var(--muted)",
      "muted-foreground": "var(--muted-foreground)",
      border: "var(--border)",
      whatsapp: "#25d366",
    },
    fontFamily: {
      sans: ['"Red Hat Display"', "ui-sans-serif", "system-ui", "sans-serif"],
      serif: ['"Libre Baskerville"', "Georgia", "serif"],
    },
  },
  presets: [presetWind(), presetAttributify(), presetIcons({ scale: 1.2 })],
});
