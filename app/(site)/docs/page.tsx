import type { Metadata } from "next";
import Link from "next/link";

import { CodeBlock } from "@/components/site/copy";
import { Faq, type QA } from "@/components/site/faq";
import { Code, PageHeader, Section } from "@/components/site/frame";
import { Steps } from "@/components/site/install";

export const metadata: Metadata = {
  title: "Docs",
  description: "Install Plain with the shadcn CLI, use its components, and set dark mode, the accent and density.",
};

const TOC = [
  ["install", "Installation"],
  ["usage", "Using components"],
  ["theming", "Theming"],
  ["utilities", "Token utilities"],
  ["faq", "FAQ"],
];

const FAQ: QA[] = [
  {
    q: "Do I need shadcn set up first?",
    a: "Yes. Plain installs through the shadcn CLI into a React project with Tailwind v4 and a components.json. Plain components sit next to any shadcn ones you already have.",
  },
  {
    q: "Will an update overwrite my edits?",
    a: "No. The CLI copies source into your repo once. Running add again for the same component asks before it overwrites the file.",
  },
  {
    q: "Why does a menu ignore my dark wrapper?",
    a: (
      <>
        Menus, selects, tooltips and dialogs render into body. Put <Code>dark</Code>, <Code>data-brand</Code> and <Code>data-density</Code> on html
        when they should apply to the whole app.
      </>
    ),
  },
  {
    q: "Why Radix?",
    a: "Radix handles focus, keyboard and screen reader behaviour for menus, dialogs, selects and tabs, so Plain only has to style them. Other primitive libraries may follow.",
  },
  {
    q: "Which browsers?",
    a: "The current versions of Chrome, Safari, Firefox and Edge. Tailwind v4 needs them for cascade layers and color-mix().",
  },
];

function DocSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-10 first:border-t-0 first:pt-0">
      <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
        <a href={`#${id}`} className="hover:text-ink-2">
          {title}
        </a>
      </h2>
      <div className="mt-4 grid gap-5 text-[15px] leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3">
      <h3 className="text-[15.5px] font-medium text-ink">{title}</h3>
      {children}
    </div>
  );
}

export default function DocsPage() {
  return (
    <>
      <PageHeader
        label="Docs"
        title="Get started with Plain."
        text="Three steps to install, then a few attributes on html to pick the mode, the accent and the density. Everything else is ordinary React and Tailwind."
      />
      <Section className="grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="mb-3 text-[12.5px] text-ink-3">On this page</p>
            <ul className="grid gap-0.5 border-l border-line">
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[13.5px] text-ink-2 transition-colors hover:border-ink hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="grid max-w-[760px] gap-14">
          <DocSection id="install" title="Installation">
            <p>
              Plain is a shadcn registry. You add it to your project once, then pull components in by name. Each one brings the parts it needs,
              the tokens included.
            </p>
            <div className="mt-2">
              <Steps stacked />
            </div>
          </DocSection>

          <DocSection id="usage" title="Using components">
            <p>
              Components land in <Code>components/ui</Code> and import like any other file in your app. Variants and sizes are props.
            </p>
            <CodeBlock
              name="app/invoices/toolbar.tsx"
              code={`import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <Badge variant="ok">Paid</Badge>
      <Button variant="secondary">Filter</Button>
      <Button>New invoice</Button>
    </div>
  );
}`}
            />
            <p>
              One ink button per view for the main action. Use <Code>secondary</Code> or <Code>outline</Code> for the rest and <Code>ghost</Code>{" "}
              inside toolbars and menus. See every variant on the{" "}
              <Link href="/components" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                components page
              </Link>
              .
            </p>
          </DocSection>

          <DocSection id="theming" title="Theming">
            <Sub title="Dark mode">
              <p>
                Add <Code>dark</Code> to html. Every token has a dark value, so nothing else changes.
              </p>
              <CodeBlock name="app/layout.tsx" code={`<html lang="en" className="dark">`} />
            </Sub>
            <Sub title="Accent">
              <p>
                Pick one of the four built-in accents with <Code>data-brand</Code>, or define your own. The accent shows on focus rings, links,
                switches, checkboxes, progress and the selected row. Buttons stay ink.
              </p>
              <CodeBlock
                name="styles/brand.css"
                code={`/* <html data-brand="acme"> */
[data-brand="acme"] {
  --brand-l: #0f766e;   /* light mode */
  --brand-d: #2dd4bf;   /* dark mode */
  --brand-ink-x: #fff;  /* text on the accent */
}`}
              />
            </Sub>
            <Sub title="Density">
              <p>
                Comfortable is the default. Put <Code>data-density=&quot;compact&quot;</Code> on html for the whole app, or on one container, such as
                a long table.
              </p>
              <CodeBlock name="app/invoices/page.tsx" code={`<div data-density="compact">\n  <InvoiceTable />\n</div>`} />
            </Sub>
          </DocSection>

          <DocSection id="utilities" title="Token utilities">
            <p>Build your own screens with the same tokens through Tailwind. Never write a raw hex value.</p>
            <CodeBlock
              name="tailwind"
              code={`bg-page bg-surface bg-fill bg-canvas   surfaces
text-ink text-ink-2 text-ink-3         text
border-line border-line-soft           lines
rounded-lg rounded-card rounded-pill   shape
h-control h-row h-nav                  density-aware sizes
shadow-card shadow-pop                 depth
text-[length:var(--fs-ui)]             interface text size`}
            />
            <p>
              Write the interface size as <Code>text-[length:var(--fs-ui)]</Code>. A named size like <Code>text-ui</Code> looks like a colour to{" "}
              <Code>cn()</Code>, which then drops your text colour.
            </p>
          </DocSection>

          <DocSection id="faq" title="FAQ">
            <Faq items={FAQ} />
          </DocSection>
        </div>
      </Section>
    </>
  );
}
