import { component$ } from "@builder.io/qwik";
import { marked } from "marked";
import { Icon } from "~/components/ui/icons";

/** Acordeón nativo (`<details>`), sin JavaScript. Las respuestas admiten markdown en línea. */
export const FaqList = component$<{ items: { q: string; a: string }[] }>(({ items }) => (
  <div class="faq-list">
    {items.map((item) => (
      <details class="faq-item" key={item.q}>
        <summary>
          <h3>{item.q}</h3>
          <Icon name="plus" class="faq-icon" />
        </summary>
        <div class="faq-answer">
          <p dangerouslySetInnerHTML={marked.parseInline(item.a, { async: false })} />
        </div>
      </details>
    ))}
  </div>
));
