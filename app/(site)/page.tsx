import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { BotIcon } from "@/components/icons/bot";
import { Collage } from "@/components/site/collage";
import { Compare } from "@/components/site/compare";
import { Cta } from "@/components/site/cta";
import { Faq, type QA } from "@/components/site/faq";
import { Code, Heading, Section } from "@/components/site/frame";
import { Steps } from "@/components/site/install";
import { ModeSeg } from "@/components/site/look";
import { Shelf } from "@/components/site/shelf";
import { Split } from "@/components/site/split";
import { Tiles } from "@/components/site/tiles";
import { TokenPlayground } from "@/components/site/tokens-live";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT, navIndex } from "@/lib/catalog";
import { TOOL_COUNT } from "@/lib/mcp-tools";
import { SCREEN_COUNT } from "@/lib/screens";
import { KIT_RELEASE } from "@/lib/site";

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

const BUILT_WITH = ["React 19", "Tailwind CSS v4", "Radix", "Base UI", "shadcn CLI"];

function Hero() {
  return (
    <section className="overflow-hidden pt-16 pb-10 text-center sm:pt-24">
      <div className="px-5 sm:px-10 lg:px-14">
        <Link
          href="/docs/changelog"
          className={`${enter} inline-flex h-8 items-center gap-2 rounded-pill border border-line bg-surface pr-3 pl-1 text-[13px] text-ink-2 shadow-card transition-colors hover:text-ink focus-ring`}
        >
          <span className="inline-flex h-6 items-center rounded-pill bg-fill px-2.5 font-medium text-ink">v{KIT_RELEASE}</span>
          {COUNT} components · {BLOCK_COUNT} blocks · {SCREEN_COUNT} screens
          <ArrowRightIcon className="size-3.5" />
        </Link>
        <h1
          className={`${enter} mx-auto mt-7 max-w-[15ch] text-[clamp(40px,6.4vw,76px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance`}
          style={{ animationDelay: "80ms" }}
        >
          The UI kit that doesn&apos;t look generated.
        </h1>
        <p
          className={`${enter} mx-auto mt-6 max-w-[52ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-ink-2`}
          style={{ animationDelay: "160ms" }}
        >
          Black and white React components with one token file for colour, size and shape. Install them with the shadcn CLI and change the look in
          one place.
        </p>
        <div className={`${enter} mt-9 flex flex-wrap items-center justify-center gap-3`} style={{ animationDelay: "240ms" }}>
          <Button asChild size="lg">
            <Link href="/docs/installation">
              Get started
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/components">Browse components</Link>
          </Button>
        </div>
        <ul
          aria-label="Built with"
          className={`${enter} mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-ink-2`}
          style={{ animationDelay: "320ms" }}
        >
          <li aria-hidden>Built with</li>
          {BUILT_WITH.map((name) => (
            <li key={name} className="flex items-center gap-2 text-ink-2">
              <span aria-hidden className="size-1 rounded-full bg-ink-3" />
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className={`${enter} mt-14 sm:mt-16`} style={{ animationDelay: "440ms" }}>
        <Tiles />
      </div>
    </section>
  );
}

const STATS = [
  [String(COUNT), "Components"],
  [String(TOOL_COUNT), "MCP tools for agents"],
  ["2", "Densities"],
  ["2", "Modes, dark first"],
  ["1", "Token file behind it all"],
];

function Stats() {
  return (
    <section aria-label="What's in the kit" className="grid grid-cols-2 gap-x-6 gap-y-9 px-5 py-10 sm:grid-cols-5 sm:px-10 lg:px-14">
      {STATS.map(([n, label], i) => (
        <div key={label} className={i === 4 ? "col-span-2 sm:col-span-1" : undefined}>
          <p className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{n}</p>
          <p className="mt-2 text-[13px] text-ink-2">{label}</p>
        </div>
      ))}
    </section>
  );
}

function SectionTop({ title, detail, children }: { title: string; detail: string; children?: React.ReactNode }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <Heading title={title} detail={detail} />
      {children}
    </div>
  );
}

function More({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button asChild variant="outline">
      <Link href={href}>
        {children}
        <ArrowRightIcon />
      </Link>
    </Button>
  );
}

/* Six that show the range, one or two from each category. */
const FEATURED = ["button", "command", "date-picker", "data-table", "tabs", "combobox"];

const BUILT = [
  { href: "/blocks", title: "Blocks", count: BLOCK_COUNT, text: "Parts of an app: the app shell, sign in, settings, billing, analytics, a chat with an agent. Free." },
  { href: "/screens", title: "Screens", count: SCREEN_COUNT, text: "Whole pages built from the blocks: an overview, an inbox, issues, a board, a calendar, settings, a chat with an agent, onboarding. Free." },
];

const FAQ: QA[] = [
  {
    q: "How is this different from shadcn/ui?",
    a: "shadcn gives you neutral parts to style yourself. Plain is one finished look: black and white, with fixed rules for colour, shape and type. It installs the same way, into the same folder, so it replaces shadcn files with the same name. In an existing project, commit first.",
  },
  { q: "Is it free?", a: "Yes. Every component, block and screen on this site installs at no cost. Pro, with complete starter apps, comes later and has no price yet." },
  {
    q: "Can I change the code?",
    a: "Yes. The CLI copies the source into your repo, so each component is a file you own. Running add again asks before it overwrites a file.",
  },
  {
    q: "What do I need to use it?",
    a: (
      <>
        React 19, Tailwind CSS v4 and a <Code>components.json</Code> from shadcn. The docs walk through it in four steps.
      </>
    ),
  },
  {
    q: "Does it work with AI coding agents?",
    a: "Yes. Plain has its own MCP server. Connect it and an agent can search the components, read their props and source, and install them by name. Each component page also has a button that opens it in Claude, ChatGPT, Grok Build (formerly Cursor), Gemini or v0.",
  },
];

export default function Home() {
  const { groups } = navIndex();
  return (
    <>
      <Hero />
      <Stats />

      <Section id="components">
        <SectionTop title={`${COUNT} components, finished.`} detail="Each one checked in light and dark, in both densities.">
          <More href="/components">All components</More>
        </SectionTop>
        <Shelf groups={groups} featured={FEATURED} />
      </Section>

      <Section id="blocks">
        <SectionTop title={`${BLOCK_COUNT} blocks and ${SCREEN_COUNT} screens.`} detail="Built from the same components, free, and installed the same way.">
          <More href="/screens">All screens</More>
        </SectionTop>
        <div className="grid gap-4 md:grid-cols-2">
          {BUILT.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-colors hover:bg-hover focus-ring"
            >
              <span className="flex items-center gap-2.5">
                <span className="text-[17px] font-semibold tracking-[-0.01em]">{c.title}</span>
                <span className="font-mono text-[12.5px] text-ink-2 tabular-nums">{c.count}</span>
                <ArrowRightIcon className="ml-auto size-4 text-ink-3 transition-colors group-hover:text-ink" />
              </span>
              <span className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{c.text}</span>
            </Link>
          ))}
        </div>
        <Link
          href="/pro"
          className="group mt-4 flex flex-col rounded-card border border-dashed border-line p-6 transition-colors hover:border-solid hover:bg-surface focus-ring"
        >
          <span className="flex items-center justify-between">
            <span className="text-[17px] font-semibold tracking-[-0.01em]">Pro</span>
            <Badge dot="var(--warn)">In the works</Badge>
          </span>
          <span className="mt-3 text-[14.5px] leading-relaxed text-ink-2">
            Complete starter apps on top of the free kit, with routing, sign in and a database. Later.
          </span>
        </Link>
      </Section>

      <Section id="modes">
        <SectionTop title="Light and dark from the same tokens." detail="Drag the line. Both sides are the same components.">
          <div className="flex items-center gap-3 text-[13px] text-ink-2">
            Switch this site
            <ModeSeg />
          </div>
        </SectionTop>
        <Split>
          <Collage />
        </Split>
      </Section>

      <Compare />

      <Section id="theming">
        <SectionTop title="One file sets the look." detail="Flip the switches and watch the values change.">
          <More href="/docs/theming">Theming docs</More>
        </SectionTop>
        <TokenPlayground />
      </Section>

      <Section id="install">
        <SectionTop title="Four steps to install." detail="The code lands in your repo, so you can edit any of it.">
          <More href="/docs/installation">Installation docs</More>
        </SectionTop>
        <Steps />
        <Link
          href="/docs/mcp"
          className="group mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-card border border-line bg-surface p-5 shadow-card transition-colors hover:bg-hover focus-ring"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-page text-ink-2">
            <BotIcon className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-medium">Using a coding agent?</span>
            <span className="mt-0.5 block text-[14px] text-ink-2">Connect the Plain MCP server and it can look up, install and use every component.</span>
          </span>
          <ArrowRightIcon className="size-4 text-ink-3 transition-colors group-hover:text-ink" />
        </Link>
      </Section>


      <Section id="faq" inner="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Heading title="Questions." detail="Before you install." className="lg:sticky lg:top-24 lg:self-start" />
        <Faq items={FAQ} />
      </Section>

      <Cta />
    </>
  );
}
