import { component$ } from "@builder.io/qwik";
import type { TitleParts } from "~/i18n/content/home";

/** Título de sección con la segunda parte en serif cursiva, como en el sitio original. */
export const SectionHeader = component$<{
  title: TitleParts;
  subtitle?: string;
  accent?: boolean;
  as?: "h1" | "h2";
}>(({ title, subtitle, accent, as = "h2" }) => {
  const Tag = as;
  return (
    <div class="section-header">
      <Tag class="section-title">
        {title.plain} <span class={["serif", accent && "text-accent"]}>{title.serif}</span>
      </Tag>
      {subtitle && <p class="section-subtitle">{subtitle}</p>}
    </div>
  );
});
