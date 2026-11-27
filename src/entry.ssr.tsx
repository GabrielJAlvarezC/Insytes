/**
 * SSR entry point, in all cases the application is rendered outside the browser, this
 * entry point will be the common one.
 */
import { renderToStream, type RenderToStreamOptions } from "@builder.io/qwik/server";
import Root from "./root";
import { HTML_LANG, langFromPath } from "./i18n";

export default function (opts: RenderToStreamOptions) {
  const url = opts.serverData?.url as string | undefined;
  const lang = langFromPath(url ? new URL(url).pathname : "/");

  return renderToStream(<Root />, {
    ...opts,
    // Use container attributes to set attributes on the html tag.
    containerAttributes: {
      lang: HTML_LANG[lang],
      ...opts.containerAttributes,
    },
    serverData: {
      ...opts.serverData,
    },
  });
}
