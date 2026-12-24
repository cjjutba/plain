import type { Metadata } from "next";
import Link from "next/link";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { GroupLabel } from "@/components/docs/tokens";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { FolderIcon } from "@/components/icons/folder";
import { PlusIcon } from "@/components/icons/plus";
import { SearchIcon } from "@/components/icons/search";
import { SlidersIcon } from "@/components/icons/sliders";
import { Code } from "@/components/site/frame";
import { CATEGORIES, COUNT, DESIGN_PAGES, byCategory } from "@/lib/catalog";
import { TOKEN_COUNTS } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system");

/* A small drawing of each topic, made from the tokens it is about. */
const PREVIEWS: Record<string, React.ReactNode> = {
  "/design-system/colour": (
    <span className="flex items-center gap-3">
      <span className="flex -space-x-1.5">
        {["bg-page", "bg-fill", "bg-line-strong", "bg-ink-3", "bg-ink-2", "bg-ink"].map((c) => (
          <span key={c} className={`size-6 rounded-full ring-2 ring-canvas ${c}`} />
        ))}
      </span>
      <span className="flex gap-1">
        {["bg-ok", "bg-warn", "bg-danger"].map((c) => (
          <span key={c} className={`size-2 rounded-full ${c}`} />
        ))}
      </span>
    </span>
  ),
  "/design-system/typography": (
    <span className="flex items-baseline gap-2.5">
      <span className="text-[34px] leading-none font-semibold tracking-[-0.03em] text-ink">Aa</span>
      <span className="font-mono text-[22px] leading-none text-ink-2">01</span>
    </span>
  ),
  "/design-system/spacing": (
    <span className="flex items-end gap-1.5">
      {[4, 8, 12, 20, 28].map((w) => (
        <span key={w} className="h-7 rounded-[4px] border border-line-strong bg-fill" style={{ width: w }} />
      ))}
    </span>
  ),
  "/design-system/radius": (
    <span className="flex items-end gap-2.5">
      {["rounded-tl-[3px]", "rounded-tl-[10px]", "rounded-tl-[18px]"].map((r) => (
        <span key={r} className={`size-8 border-t-2 border-l-2 border-ink-3 ${r}`} />
      ))}
    </span>
  ),
  "/design-system/shadows": (
    <span className="flex items-center gap-3">
      <span className="size-10 rounded-lg border border-line bg-surface shadow-card" />
      <span className="size-10 rounded-lg border border-line bg-surface shadow-pop" />
    </span>
  ),
  "/design-system/motion": (
    <svg viewBox="0 0 32 32" className="size-10 text-ink" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M2 30 H30" className="text-line-strong" stroke="currentColor" />
      <path d="M2 30 C 8 4, 14 2, 30 2" />
    </svg>
  ),
  "/design-system/iconography": (
    <span className="flex items-center gap-3 text-ink-2 [&_svg]:size-5">
      <SearchIcon />
      <FolderIcon />
      <PlusIcon />
    </span>
  ),
  "/design-system/focus": <span className="h-8 w-20 rounded-pill border border-line bg-surface focus-outline" />,
  "/design-system/layers": (
    <span className="relative block h-12 w-20">
      <span className="absolute inset-x-0 top-0 h-7 rounded-md border border-line bg-canvas" />
      <span className="absolute inset-x-2 top-2.5 h-7 rounded-md border border-line bg-page" />
      <span className="absolute inset-x-4 top-5 h-7 rounded-md border border-line bg-surface shadow-pop" />
    </span>
  ),
};

const RULES = [
  ["White and black first.", "Surfaces are white, grey or black. Colour is kept for state, and for one accent."],
  ["Borders before shadows.", "A card is a 1px line on a surface. Shadows are small, and dark mode has almost none."],
  ["Pills for what you press.", "Buttons, tabs, chips and badges are fully round. Things that hold content have corners."],
  ["One size of text.", "The interface runs at 14px, or 13px when compact. Weight and grey carry the hierarchy, not size."],
  ["One main action.", "A view has one ink button, never one in the accent. Every other button is grey or outlined."],
  ["Motion explains, then stops.", "Things fade and settle in under a third of a second. Nothing bounces and nothing loops."],
];

export default function Page() {
  const topics = DESIGN_PAGES.filter((p) => p.href !== "/design-system");
  return (
    <DocPage
      href="/design-system"
      top={
        <div className="grid gap-5">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {topics.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-card transition-colors hover:border-line-strong focus-ring"
                >
                  <span aria-hidden className="grid h-[104px] place-items-center bg-canvas">
                    {PREVIEWS[p.href]}
                  </span>
                  <span className="flex h-11 items-center justify-between gap-2 border-t border-line px-3.5 transition-colors group-hover:bg-hover">
                    <span className="truncate text-[14px] font-medium text-ink">{p.title}</span>
                    <span className="font-mono text-[12px] text-ink-2 tabular-nums">
                      {TOKEN_COUNTS[p.href]}
                      <span className="sr-only"> values</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/docs/theming"
            className="group flex items-center gap-3.5 rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong hover:bg-hover focus-ring"
          >
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-fill text-ink-2">
              <SlidersIcon className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14.5px] font-medium text-ink">Make it yours</span>
              <span className="mt-0.5 block text-[13.5px] leading-relaxed text-ink-2">
                Set your own accent, radius and fonts in your CSS, and every component follows.
              </span>
            </span>
            <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" />
          </Link>
        </div>
      }
      sections={[
        {
          id: "rules",
          title: "The rules",
          body: (
            <>
              <p>Six rules decide most of what the kit looks like. Each page in this section is one of them in detail.</p>
              <ol className="grid gap-3 sm:grid-cols-2">
                {RULES.map(([title, text], n) => (
                  <li key={title} className="flex flex-col rounded-xl border border-line bg-surface p-5 shadow-card">
                    <span className="grid size-7 place-items-center rounded-full bg-fill font-mono text-[11.5px] text-ink-2 tabular-nums">
                      {n + 1}
                    </span>
                    <h3 className="mt-3.5 text-[15px] font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed">{text}</p>
                  </li>
                ))}
              </ol>
            </>
          ),
        },
        {
          id: "tokens",
          title: "Where the values live",
          body: (
            <>
              <p>
                Every value on these pages is a CSS variable in one file, <Code>styles/plain.css</Code>. Components read them through Tailwind
                names and hold no raw colour, so one changed variable reaches all of them. Small text, such as a hint or a count, has a fixed size
                and does not follow the density.
              </p>
              <List
                items={[
                  <>
                    Colours have a light value on <Code>:root</Code> and a dark value on <Code>.dark</Code>.
                  </>,
                  <>
                    Sizes change with <Code>data-density</Code>.
                  </>,
                  <>
                    To change them, write your values in your own CSS. <A href="/docs/theming#change">Theming</A> shows where.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          id: "primitives",
          title: "Primitives",
          body: (
            <>
              <p>
                The {COUNT} components are built from these tokens and nothing else. Each one has a page with a live preview, its code and its
                props.
              </p>
              <div className="grid gap-6">
                {CATEGORIES.map((c) => (
                  <div key={c.id} className="grid gap-2.5">
                    <GroupLabel>
                      {c.label} <span className="ml-1 font-mono text-[11.5px] font-normal tabular-nums">{byCategory(c.id).length}</span>
                    </GroupLabel>
                    <ul className="grid gap-0.5 rounded-xl border border-line bg-surface p-1 shadow-card sm:grid-cols-2">
                      {byCategory(c.id).map((item) => (
                        <li key={item.name}>
                          <Link
                            href={`/components/${item.name}`}
                            className="group flex h-9 items-center justify-between gap-2 rounded-lg px-3 text-[14px] text-ink transition-colors hover:bg-hover focus-ring"
                          >
                            <span className="truncate">{item.title}</span>
                            <ChevronRightIcon aria-hidden className="size-3.5 shrink-0 text-ink-3 transition-colors group-hover:text-ink" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
