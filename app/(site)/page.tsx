import type { Metadata } from "next";
import Link from "next/link";

import { Snippet } from "@/components/docs/snippet";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ChatGPTIcon, ClaudeIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { Command } from "@/components/site/copy";
import { Cta } from "@/components/site/cta";
import { Faq, type QA } from "@/components/site/faq";
import { flows, stepLabel, type Flow } from "@/components/site/flows";
import { Code, Heading } from "@/components/site/frame";
import { Steps } from "@/components/site/install";
import { Parts } from "@/components/site/parts";
import { PricingCards } from "@/components/site/pricing";
import { ProBadge } from "@/components/site/pro-badge";
import { SetGrid } from "@/components/site/products";
import { Reel } from "@/components/site/reel";
import { Section } from "@/components/site/section";
import { Shot } from "@/components/site/shot";
import { Strip } from "@/components/site/strip";
import { Tour } from "@/components/site/tour";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TOOL_COUNT } from "@/lib/mcp-tools";
import { PRICE } from "@/lib/pricing";
import { PRO_PRODUCTS } from "@/lib/pro";
import { SCREENS, findScreen } from "@/lib/screens";
import { MCP_URL } from "@/lib/site";
import { tourOf } from "@/lib/tour";

export const metadata: Metadata = {
  title: { absolute: "Plain: whole products for React, with the code" },
  description: "Sign up, onboarding, the app, billing and settings as React code you own. Start from a whole product, or install a free screen with the shadcn CLI.",
};

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

/* What the first picture walks through: the way someone meets a product. */
const TOUR = ["ask", "sign-up", "welcome", "projects", "pictures", "assistants", "upgrade", "team", "settings"];

/* The flow in the middle at first, the one the strip walks through, and the one the code is for. */
const START = "wave-auth-screen";
const WALK = "sky-auth-screen";
const CODE = "pill-auth-screen";

/* What comes after the login: one large, two small. The rest are links. */
const APP = ["overview-screen", "board-screen", "chat-screen"];

function Hero() {
  const [product] = PRO_PRODUCTS;
  return (
    <section className="px-5 pt-10 pb-14 sm:px-10 sm:pt-16 sm:pb-20 lg:px-14">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:items-end">
        <h1 className={`${enter} max-w-[11em] text-[clamp(40px,4.9vw,64px)] leading-[1] font-semibold tracking-[-0.045em] text-balance`}>
          Everything around your idea is already built.
        </h1>
        <div className={enter} style={{ animationDelay: "80ms" }}>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-ink-2">
            Sign up, onboarding, the app, billing and settings, as React code you own. Start from a whole product and put your idea in it.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button asChild size="lg">
              <Link href="/products">
                See the products
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/screens">Start with free screens</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className={`${enter} mt-9 sm:mt-12`} style={{ animationDelay: "160ms" }}>
        <p className="mb-2 flex items-center gap-2 text-[15px] font-medium">
          {product.title} <ProBadge />
        </p>
        <Tour name={product.title} stops={tourOf(product, TOUR)} />
      </div>
    </section>
  );
}

function Sets() {
  return (
    <Section id="sets">
      <Heading title="And the pages your product needs next." detail="Taking a payment, booking a time, moving money. Every step, error and wait is there." />
      <SetGrid className="mt-10" />
    </Section>
  );
}

/** The free logins, running. */
function Free({ all }: { all: Flow[] }) {
  return (
    <Section id="free" className="sm:px-0 lg:px-0">
      <div className="sm:px-10 lg:px-14">
        <Heading title="Start with the login. It costs nothing." detail={`${all.length} whole flows, each in a look of its own.`} className="mb-7" />
      </div>
      <Reel flows={all} start={Math.max(0, all.findIndex((f) => f.name === START))} />
    </Section>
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

function RestOfTheApp() {
  const rest = SCREENS.filter((s) => s.category !== "auth" && !APP.includes(s.name));
  const [large, ...small] = APP;
  return (
    <Section id="app">
      <Heading title="Then the pages behind it." detail="White and black, with one accent you can change. Free as well." />
      <div className="mt-10 grid gap-x-5 gap-y-8 lg:grid-cols-[minmax(0,1.98fr)_minmax(0,1fr)]">
        <Shot name={large} height={888} />
        <div className="grid content-between gap-x-5 gap-y-8 sm:max-lg:grid-cols-2">
          {small.map((name) => (
            <Shot key={name} name={name} height={760} />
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
    q: "Where do the screens come from?",
    a: "We write them. They follow steps and layouts people know from apps they already use, so nobody has to learn your login. No other company made or approved them, and the only brand on them is Plain.",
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
  { q: "Is it free?", a: `The kit is: every screen, block, component and icon without the Pro badge. Pro has the whole products and costs $${PRICE.full} once. It is not on sale yet.` },
];

export default function Home() {
  const all = flows();
  const walk = all.find((f) => f.name === WALK) ?? all[0];
  return (
    <>
      <Hero />
      <Sets />
      <Free all={all} />
      {walk && <Walk flow={walk} />}
      <YourFile />
      <RestOfTheApp />
      <Section id="parts">
        <Heading title="Take a whole screen, or one part of it." detail="Everything a screen is made of installs on its own." className="mb-12" />
        <Parts />
      </Section>
      <Section id="price">
        <Heading title="The kit is free. Pro has one price." className="mb-10" />
        <PricingCards />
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
