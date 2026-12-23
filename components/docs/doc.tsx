import { DESIGN_PAGES, DOC_PAGES } from "@/lib/catalog";

import { DocShell, type DocSection } from "./page";

/* Docs first, then the design system, so Next on the last guide leads into it. */
const ORDER = [...DOC_PAGES, ...DESIGN_PAGES];

/**
 * A page under /docs or /design-system. Title, intro and the previous and
 * next links come from the two lists in lib/catalog.ts.
 */
export function DocPage({ href, top, sections }: { href: string; top?: React.ReactNode; sections: DocSection[] }) {
  const at = ORDER.findIndex((p) => p.href === href);
  const page = ORDER[at];
  return (
    <DocShell
      title={href === "/design-system" ? "Design system" : page.title}
      text={page.text}
      top={top}
      sections={sections}
      prev={ORDER[at - 1]}
      next={ORDER[at + 1] ?? { href: "/components", title: "Components", text: "Every component, with a live preview." }}
    />
  );
}

export function docMeta(href: string) {
  const page = ORDER.find((p) => p.href === href)!;
  const title = href === "/design-system" ? "Design system" : href === "/docs" ? "Docs" : href.startsWith("/design-system") ? `${page.title}, design system` : page.title;
  return { title, description: page.text };
}
