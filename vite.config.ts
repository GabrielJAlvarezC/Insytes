/**
 * This is the base config for vite.
 * When building, the adapter config is used which loads this file and extends it.
 */
import { defineConfig, type Plugin, type UserConfig } from "vite";
import { qwikVite } from "@builder.io/qwik/optimizer";
import { qwikCity } from "@builder.io/qwik-city/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import UnoCSS from "unocss/vite";
import { readdirSync } from "node:fs";
import pkg from "./package.json";
import { ROUTES, SITE_ORIGIN } from "./src/i18n";

type PkgDep = Record<string, string>;
const { dependencies = {}, devDependencies = {} } = pkg as any as {
  dependencies: PkgDep;
  devDependencies: PkgDep;
  [key: string]: unknown;
};
errorOnDuplicatesPkgDeps(devDependencies, dependencies);

/**
 * Note that Vite normally starts from `index.html` but the qwikCity plugin makes start at `src/entry.ssr.tsx` instead.
 */
export default defineConfig((): UserConfig => {
  return {
    plugins: [UnoCSS(), qwikCity(), qwikVite(), tsconfigPaths({ root: "." }), sitemap()],
    // This tells Vite which dependencies to pre-build in dev mode.
    optimizeDeps: {
      exclude: [],
    },
    server: {
      port: 5182,
      headers: {
        // Don't cache the server response in dev mode
        "Cache-Control": "public, max-age=0",
      },
    },
    preview: {
      headers: {
        // Do cache the server response in preview (non-adapter production build)
        "Cache-Control": "public, max-age=600",
      },
    },
  };
});

// *** utils ***

/**
 * Emits `sitemap.xml` into the client build output: every page of the i18n
 * route map plus one entry per blog post in `src/content/posts`.
 */
function sitemap(): Plugin {
  return {
    name: "insytes-sitemap",
    apply: (config, { command }) => command === "build" && !config.build?.ssr,
    generateBundle() {
      const pages = Object.values(ROUTES).flatMap((paths) => Object.values(paths));
      const posts = readdirSync("src/content/posts")
        .filter((file) => file.endsWith(".md"))
        .map((file) => `/${file.replace(/\.md$/, "")}/`);

      const urls = [...pages, ...posts].map(
        (path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`,
      );

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
      });
    },
  };
}

/**
 * Function to identify duplicate dependencies and throw an error
 */
function errorOnDuplicatesPkgDeps(devDependencies: PkgDep, dependencies: PkgDep) {
  const duplicateDeps = Object.keys(devDependencies).filter((dep) => dependencies[dep]);
  const qwikPkg = Object.keys(dependencies).filter((value) => /qwik/i.test(value));

  if (qwikPkg.length > 0) {
    throw new Error(`Move qwik packages ${qwikPkg.join(", ")} to devDependencies`);
  }

  if (duplicateDeps.length > 0) {
    throw new Error(`
    Warning: The dependency "${duplicateDeps.join(", ")}" is listed in both "devDependencies" and "dependencies".
    Please move the duplicated dependencies to "devDependencies" only and remove it from "dependencies"
  `);
  }
}
