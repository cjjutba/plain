import type { Metadata } from "next";
import Link from "next/link";

import { Snippet } from "@/components/docs/snippet";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { ChatGPTIcon, ClaudeIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { Command } from "@/components/site/copy";
import { Cta } from "@/components/site/cta";
import { Faq, type QA } from "@/components/site/faq";
import { flows, stepLabel, type Flow } from "@/components/site/flows";
import { Code, Heading } from "@/components/site/frame";
import { Steps } from "@/components/site/install";
import { LiveFrame } from "@/components/site/live-frame";
import { Parts } from "@/components/site/parts";
import { Reel } from "@/components/site/reel";
import { Section } from "@/components/site/section";
import { Strip } from "@/components/site/strip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOL_COUNT } from "@/lib/mcp-tools";
import { SCREENS, findScreen } from "@/lib/screens";
import { MCP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Plain: real product screens for React, with the code" },
  description: "Whole auth flows studied from products people already use, rebuilt as React code, and the app screens behind them. Install one with the shadcn CLI and it is your file. Free.",
};

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

/* The flow in the middle at first, the one the strip walks through, and the one the code is for. */
const START = "wave-auth-screen";
const WALK = "sky-auth-screen";
const CODE = "pill-auth-screen";

/* What comes after the login: one large, two small. The rest are links. */
const APP = ["focus-issues-screen", "wallpaper-board-screen", "orchid-mail-screen"];

function Hero({ all }: { all: Flow[] }) {
  return (
    <section className="px-5 pt-10 pb-14 sm:px-0 sm:pt-16 sm:pb-20">
      <div className="grid gap-x-12 gap-y-6 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,372px)] lg:items-end lg:px-14">
        <h1 className={`${enter} max-w-[11em] text-[clamp(40px,4.9vw,64px)] leading-[1] font-semibold tracking-[-0.045em] text-balance`}>
          Real product screens you can install.
        </h1>
        <div className={enter} style={{ animationDelay: "80ms" }}>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-ink-2">
            Start with auth: {all.length} whole flows, each studied from a product people already use and rebuilt as React code. All free.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button asChild size="lg">
              <Link href="/screens">
                Browse all screens
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/docs/installation">How to install</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className={`${enter} mt-9 sm:mt-12`} style={{ animationDelay: "160ms" }}>
        <Reel flows={all} start={Math.max(0, all.findIndex((f) => f.name === START))} />
      </div>
    </section>
  );
}

/** Every step of one flow, at phone width. */
function Walk({ flow }: { flow: Flow }) {
  return (
    <Section id="flow">
      <Strip
        heading={
          <Heading
            title="A screenshot stops at the login."
            detail={`${flow.title} has ${flow.steps.length} steps, with the errors and the waits between them.`}
          />
        }
        colour={flow.colours[flow.mode].page}
        steps={flow.steps.map((step) => ({ label: stepLabel(step), src: `/view/${flow.name}?mode=${flow.mode}&step=${step}` }))}
      />
    </Section>
  );
}

function YourFile() {
  const screen = findScreen(CODE);
  if (!screen) return null;
  return (
    <Section id="code">
      <Heading title="One command, and it is your file." detail="It handles the typing, the errors and the waits. You connect your server." />
      <div className="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-2">
        <Steps stacked items={`@plain/${CODE}`} />
        <Snippet
          name="app/log-in/page.tsx"
          // A page in Next.js is a default export. The usage in the catalog is a plain component.
          code={screen.usage.replace("export function", "export default function")}
          className="min-w-0 self-start"
        />
      </div>
    </Section>
  );
}

const METHOD = [
  ["Pick one", "One product that people sign in to every day. Never an average of several, and never one we made up."],
  ["Measure it", "The steps, the sizes, the spacing and the colours. We write the numbers down before we write any code."],
  ["Take the brand off", "No name, no logo, and no font that isn't free to use. The brand on every screen is Plain, until you put yours there."],
];

/** One flow's colours in one mode: its page, its cards, its accent and its text. */
function Colours({ flow }: { flow: Flow }) {
  return (
    <span aria-hidden className="flex gap-1.5">
      {(["light", "dark"] as const).map((mode) => {
        const c = flow.colours[mode];
        return (
          <span key={mode} className="flex h-9 overflow-hidden rounded-[10px] border border-line-strong">
            {[c.page, c.surface, c.brand, c.ink].map((value, n) => (
              <span key={n} className="w-5 sm:w-6" style={{ background: value }} />
            ))}
          </span>
        );
      })}
    </span>
  );
}

function Studied({ all }: { all: Flow[] }) {
  return (
    <Section id="studied">
      <Heading title="We don't invent login pages." detail="We study ones that already work." />
      <dl className="mt-9 grid gap-x-10 gap-y-6 md:grid-cols-3">
        {METHOD.map(([title, text]) => (
          <div key={title}>
            <dt className="text-[15.5px] font-medium">{title}</dt>
            <dd className="mt-1 max-w-[46ch] text-[15px] leading-relaxed text-pretty text-ink-2">{text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-14">
        <p className="max-w-[62ch] text-[17px] leading-relaxed">So each flow keeps its own colours, corners and font. They stay inside its file and change nothing else in your app.</p>
        <ul className="-mx-3 mt-5 grid gap-x-10 gap-y-1 lg:grid-cols-2">
          {all.map((f) => (
            <li key={f.name}>
              <Link
                href={`/screens/${f.name}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-card p-3 transition-colors hover:bg-fill focus-ring"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[clamp(20px,2.2vw,26px)] leading-tight font-semibold tracking-[-0.025em]">
                    {f.title}
                    <ArrowUpRightIcon className="size-4 text-ink-3 transition-colors group-hover:text-ink" />
                  </span>
                  <span className="mt-1 block text-[14px] text-ink-2">
                    {f.steps.length > 0 && `${f.steps.length} steps, `}
                    {f.lines.toLocaleString("en")} lines, set in {f.font}
                  </span>
                </span>
                <Colours flow={f} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Shot({ name, className, width, height }: { name: string; className?: string; width: number; height: number }) {
  const screen = findScreen(name);
  if (!screen) return null;
  return (
    <div className={`group relative min-w-0 ${className ?? ""}`}>
      <LiveFrame still src={`/view/${name}`} title={`${screen.title} preview`} width={width} height={height} className="rounded-card border border-line transition-colors group-hover:border-ink-3" />
      <Link
        href={`/screens/${name}`}
        className="mt-3 flex items-center gap-1.5 text-[14.5px] font-medium outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline"
      >
        {screen.title}
        <ArrowUpRightIcon className="size-3.5 text-ink-3 transition-colors group-hover:text-ink" />
      </Link>
    </div>
  );
}

function RestOfTheApp() {
  const rest = SCREENS.filter((s) => s.category !== "auth" && !APP.includes(s.name));
  const [large, ...small] = APP;
  return (
    <Section id="app">
      <Heading title="Then the pages behind the login." detail="Issues, boards, mail, files, orders and more. Each is studied from one product people already use, and works in the preview." />
      <div className="mt-10 grid gap-x-5 gap-y-8 lg:grid-cols-[minmax(0,1.98fr)_minmax(0,1fr)]">
        <Shot name={large} width={1280} height={888} />
        <div className="grid content-between gap-x-5 gap-y-8 sm:max-lg:grid-cols-2">
          {small.map((name) => (
            <Shot key={name} name={name} width={1280} height={760} />
          ))}
        </div>
      </div>
      <ul aria-label="More screens" className="mt-8 flex flex-wrap gap-2">
        {rest.map((s) => (
          <li key={s.name}>
            <Badge asChild>
              <Link href={`/screens/${s.name}`}>{s.title}</Link>
            </Badge>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const CLIENTS = [ClaudeIcon, CursorIcon, VSCodeIcon, ChatGPTIcon, GeminiIcon];

function Agent({ flow }: { flow?: Flow }) {
  return (
    <Section id="agents">
      <div className="grid gap-x-14 gap-y-8 rounded-[28px] bg-fill p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <Heading title="Or ask your agent for it." />
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-ink-2">
            Plain has an MCP server with {TOOL_COUNT} tools and no key. Your agent finds the screen, reads its props and installs the real file, so it has nothing to make up.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Button asChild size="lg">
              <Link href="/docs/mcp">
                Connect the MCP server
                <ArrowRightIcon />
              </Link>
            </Button>
            <span aria-hidden className="flex items-center gap-3.5 [&_svg]:size-5">
              {CLIENTS.map((Icon, n) => (
                <Icon key={n} />
              ))}
            </span>
          </div>
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3">
          <Command value={`claude mcp add --transport http plain ${MCP_URL}`} className="w-full justify-between" />
          {flow && (
            <p className="rounded-card border border-line bg-surface p-5 text-[16px] leading-relaxed shadow-card">
              Add the {flow.title.toLowerCase()} auth screen from Plain to /log-in. Use our logo, and connect it to the auth we already have.
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}

const FAQ: QA[] = [
  {
    q: "Are these the real products' screens?",
    a: "No. For each auth flow we read a live product, then write our own code to its steps, sizes and colours. The companies did not make or approve them, and none of their brand ships. Each flow's page says which product it was studied from and which parts are ours. The app screens behind the login are our own.",
  },
  {
    q: "Does the login work once I install it?",
    a: "The screen does: every step, error and wait. The checking is yours. Each step calls a function you pass in, so any auth library or your own API fits. Return nothing when it worked, or the message to show.",
  },
  {
    q: "Can I use my own colours and font?",
    a: "Yes. The look is one short list at the top of the screen's file, with values for light and dark. The CLI copies the file into your repo, so you can change the rest too.",
  },
  {
    q: "What do I need?",
    a: (
      <>
        React 19, Tailwind CSS v4 and a <Code>components.json</Code> from shadcn. It installs into the same folder as shadcn, so it replaces shadcn files with the same name. In an existing project, commit first.
      </>
    ),
  },
  { q: "Is it free?", a: "Yes. Every screen, block, component and icon on this site is free. Pro, with complete starter apps, comes later and has no price yet." },
];

export default function Home() {
  const all = flows();
  const walk = all.find((f) => f.name === WALK) ?? all[0];
  return (
    <>
      <Hero all={all} />
      {walk && <Walk flow={walk} />}
      <YourFile />
      <Studied all={all} />
      <RestOfTheApp />
      <Section id="parts">
        <Heading title="Take a whole screen, or one part of it." detail="Everything a screen is made of installs on its own." className="mb-12" />
        <Parts />
      </Section>
      <Agent flow={all[0]} />
      <Section id="faq" inner="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Heading title="Questions." className="lg:sticky lg:top-24 lg:self-start" />
        <Faq items={FAQ} />
      </Section>
      <Cta />
    </>
  );
}
