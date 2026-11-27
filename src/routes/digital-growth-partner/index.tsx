import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { GrowthPage, buildGrowthHead } from "~/components/growth/growth-page";

export default component$(() => <GrowthPage lang="es" />);

export const head: DocumentHead = buildGrowthHead("es");
