import type { Metadata } from "next";
import Link from "next/link";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Code } from "@/components/site/frame";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS, ICON_STYLES } from "@/lib/icons";
import { SCREEN_COUNT } from "@/lib/screens";
import { FOUR_RULES } from "@/lib/site";

export const metadata: Metadata = docMeta("/docs");

const START = [
  { href: "/docs/installation", title: "Installation", text: "Add the registry, then pull in components by name." },
  { href: "/products", title: "Products", text: "A whole product and sets of screens, with a search over everything." },
  { href: "/components", title: "Components", text: `All ${COUNT}, live, with their code.` },
  { href: "/blocks", title: "Blocks", text: "Parts of an app, built from the components." },
  { href: "/screens", title: "Screens", text: "Whole pages, built from the blocks." },
  { href: "/icons", title: "Icons", text: `${ICONS.length} drawings that move when they are used, in ${ICON_STYLES.length} styles.` },
  { href: "/design-system", title: "Design system", text: "The rules, and every token behind them." },
  { href: "/docs/mcp", title: "MCP server", text: "Let your coding agent search, read and install the kit." },
];

export default function Page() {
  return (
    <DocPage
      href="/docs"
      top={
        <div className="grid gap-3 sm:grid-cols-2">
          {START.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:bg-hover focus-ring"
            >
              <span className="flex items-center justify-between text-[14.5px] font-medium">
                {s.title}
                <ArrowRightIcon className="size-4 text-ink-3 transition-colors group-hover:text-ink" />
              </span>
              <span className="mt-1.5 block text-[13.5px] leading-relaxed text-ink-2">{s.text}</span>
            </Link>
          ))}
        </div>
      }
      sections={[
        {
          id: "what",
          title: "What Plain is",
          body: (
            <>
              <p>
                Plain is a set of React components for web apps, white and black with one accent colour. It ships as a shadcn registry, so the shadcn CLI copies the
                source into your repo and you own it from then on. There is no package to keep up to date.
              </p>
              <p>
                It exists because most generated interfaces look alike: gradient text, glow, emoji and a button that shouts. Plain starts from the
                opposite end: white and black, one accent, and a few fixed rules.
              </p>
            </>
          ),
        },
        {
          id: "parts",
          title: "What you get",
          body: (
            <List
              items={[
                <>
                  <strong className="font-medium text-ink">One token file.</strong> Every colour, size and radius is a CSS variable in{" "}
                  <Code>styles/plain.css</Code>, with a light and a dark value.
                </>,
                <>
                  <strong className="font-medium text-ink">{COUNT} components.</strong> They land in <Code>components/ui</Code>, a file each. They are
                  all live on the <A href="/components">components page</A>.
                </>,
                <>
                  <strong className="font-medium text-ink">{BLOCK_COUNT} blocks and {SCREEN_COUNT} screens.</strong> <A href="/blocks">Blocks</A> are parts of an app, and{" "}
                  <A href="/screens">screens</A> are whole pages made of them.
                </>,
                <>
                  <strong className="font-medium text-ink">{ICONS.length} icons.</strong> Plain draws its own, in {ICON_STYLES.length} styles, and they
                  move when they are used. See the <A href="/icons">icons page</A>.
                </>,
                <>
                  <strong className="font-medium text-ink">Plain Pro, if you want more.</strong> A whole AI assistant app and more sets of screens, for one{" "}
                  <A href="/pricing">price</A>. It has a Pro badge wherever you meet it. Everything else is free.
                </>,
                <>
                  <strong className="font-medium text-ink">Two densities.</strong> Comfortable is the default. One attribute on <Code>html</Code>{" "}
                  switches to compact.
                </>,
                <>
                  <strong className="font-medium text-ink">An MCP server.</strong> A coding agent can search the kit, read a component and
                  install it. See <A href="/docs/mcp">MCP server</A>.
                </>,
              ]}
            />
          ),
        },
        {
          id: "how",
          title: "How the pieces fit",
          body: (
            <>
              <p>Three layers, and you can change any of them.</p>
              <List
                items={[
                  <>
                    <A href="https://www.radix-ui.com/primitives">Radix</A> handles focus, keyboard and screen reader behaviour for menus, dialogs,
                    selects and tabs. <A href="https://base-ui.com">Base UI</A> does the same for the four parts Radix does not have: combobox,
                    autocomplete, number field and meter.
                  </>,
                  <>
                    The token file sets the look. Components read tokens through Tailwind names such as <Code>bg-fill</Code> and{" "}
                    <Code>text-ink-2</Code>, and hold no raw colour. Your own values go in your CSS, as <A href="/docs/theming">Theming</A> shows.
                  </>,
                  <>The component files are yours. Edit a variant, rename a prop or delete what you don&apos;t use.</>,
                ]}
              />
            </>
          ),
        },
        {
          id: "rules",
          title: "The four rules",
          body: (
            <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {FOUR_RULES.map(([title, text], n) => (
                <li key={title} className="border-t border-line pt-4">
                  <span className="font-mono text-[12px] text-ink-2">0{n + 1}</span>
                  <h3 className="mt-1.5 text-[15px] font-medium text-ink">{title}</h3>
                  <p className="mt-1 text-[14px]">{text}</p>
                </li>
              ))}
            </ol>
          ),
        },
      ]}
    />
  );
}
