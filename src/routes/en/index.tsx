import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { HomePage, buildHomeHead } from "~/components/home/home-page";

export default component$(() => <HomePage lang="en" />);

export const head: DocumentHead = buildHomeHead("en");
