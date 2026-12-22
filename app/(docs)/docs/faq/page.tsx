import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { Faq, type QA } from "@/components/site/faq";
import { Code } from "@/components/site/frame";

export const metadata: Metadata = docMeta("/docs/faq");

const SETUP: QA[] = [
  {
    q: "Do I need shadcn set up first?",
    a: "Yes. Plain installs through the shadcn CLI into a React project with Tailwind v4 and a components.json. Plain components sit next to any shadcn ones you already have.",
  },
  {
    q: "Will an update overwrite my edits?",
    a: "No. The CLI copies source into your repo once. Running add again for the same component asks before it overwrites the file.",
  },
  {
    q: "Which browsers?",
    a: "The current versions of Chrome, Safari, Firefox and Edge. Tailwind v4 needs them for cascade layers and color-mix().",
  },
];

const KIT: QA[] = [
  {
    q: "Why Radix?",
    a: "Radix handles focus, keyboard and screen reader behaviour for menus, dialogs, selects and tabs, so Plain only has to style them. Base UI will cover the parts Radix has no primitive for, such as the combobox and the number field.",
  },
  {
    q: "Why does a menu ignore my dark wrapper?",
    a: (
      <>
        Menus, selects, tooltips and dialogs render into body. Put <Code>dark</Code> and <Code>data-density</Code> on html
        when they should apply to the whole app.
      </>
    ),
  },
  {
    q: "Can I use my own colours?",
    a: (
      <>
        Yes. Every colour is a variable in <Code>styles/plain.css</Code>. Set <Code>--brand</Code> there for an accent, or change any other token.
      </>
    ),
  },
  {
    q: "Is there a Figma file?",
    a: "Not yet.",
  },
];

export default function Page() {
  return (
    <DocPage
      href="/docs/faq"
      sections={[
        { id: "setup", title: "Setting up", body: <Faq items={SETUP} /> },
        { id: "kit", title: "The kit", body: <Faq items={KIT} /> },
      ]}
    />
  );
}
