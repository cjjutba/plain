import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A } from "@/components/docs/page";
import { Faq, type QA } from "@/components/site/faq";
import { Code } from "@/components/site/frame";
import { SHARED_WITH_SHADCN } from "@/lib/install";

export const metadata: Metadata = docMeta("/docs/faq");

const SETUP: QA[] = [
  {
    q: "Do I need shadcn set up first?",
    a: "Yes. Plain installs through the shadcn CLI into a React project with Tailwind v4 and a components.json.",
  },
  {
    q: "What happens to the shadcn components I already have?",
    a: (
      <>
        Plain replaces the ones with the same file name. {SHARED_WITH_SHADCN.length} of its components share a name with shadcn&apos;s, such as button,
        dialog and select, and they go in the same <Code>components/ui</Code> folder. The CLI asks before each one, and No keeps your file. Commit first,
        and read <A href="/docs/installation#existing">the list and what differs</A>. The rest of yours stay, and pick up Plain&apos;s colours.
      </>
    ),
  },
  {
    q: "Will an update overwrite my edits?",
    a: (
      <>
        Only if you say yes. Nothing changes until you run <Code>add</Code> again, and then the CLI asks about each file that differs. Run it with{" "}
        <Code>--diff</Code> first to see the changes. Nothing is written.
      </>
    ),
  },
  {
    q: "Can I stay on one version?",
    a: (
      <>
        Yes. Point the registry at a release tag in place of the site. <A href="/docs/installation#pin">Pin a release</A> has the line.
      </>
    ),
  },
  {
    q: "Which browsers?",
    a: "The current versions of Chrome, Safari, Firefox and Edge. Tailwind v4 needs them for cascade layers and color-mix().",
  },
];

const KIT: QA[] = [
  {
    q: "Why Radix?",
    a: "Radix handles focus, keyboard and screen reader behaviour for menus, dialogs, selects and tabs, so Plain only has to style them. Base UI does the same for the four parts Radix has no primitive for: combobox, autocomplete, number field and meter.",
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
        Yes. Every colour is a variable. Set <Code>--brand</Code> for an accent, or any other token, in your own CSS below the import of{" "}
        <Code>plain.css</Code>. <A href="/docs/theming">Theming</A> shows how.
      </>
    ),
  },
  {
    q: "What is Plain Pro?",
    a: (
      <>
        Whole products, more sets of screens and a starter app, for one <A href="/pricing">price</A>. Everything in it has a Pro badge. It is not on sale
        yet. You don&apos;t need it to use the free kit.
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
