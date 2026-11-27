import { component$ } from "@builder.io/qwik";
import type { ResultsCopy } from "~/i18n/content/home";
import { SectionHeader } from "./section-header";

/** "Nuestros Resultados": se comparte entre el inicio y Digital Growth Partner. */
export const ResultsSection = component$<{ copy: ResultsCopy; id?: string }>(({ copy, id }) => (
  <section class="stats-section" id={id}>
    <div class="stats-pattern" />
    <div class="container">
      <SectionHeader title={copy.title} subtitle={copy.subtitle} accent />
      <div class="stats-grid">
        {copy.items.map((item) => (
          <div class="stat-card" key={item.value}>
            <div class="stat-card-glow" />
            <div class="stat-content">
              <div class="stat-value">{item.value}</div>
              <p class="stat-label">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
));
