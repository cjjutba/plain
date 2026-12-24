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
import { InstallCommand } from "@/components/site/install";
import { Parts } from "@/components/site/parts";
import { PricingCards } from "@/components/site/pricing";
import { CardGrid, SetGrid } from "@/components/site/products";
import { Section } from "@/components/site/section";
import { Slides, type Slide } from "@/components/site/slides";
import { Strip } from "@/components/site/strip";
import { Button } from "@/components/ui/button";
import { PRICE } from "@/lib/pricing";
import { PRO_PRODUCTS, findProScreen, picturesOf } from "@/lib/pro";
import { SCREENS, findScreen } from "@/lib/screens";
import { shotOf } from "@/lib/shots";
import { MCP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Plain: real product screens for React, with the code" },
  description: "Sign up, onboarding, the app, billing and settings as React code you own. Install a free screen with the shadcn CLI, or start from a whole AI assistant app.",
};

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

/* What the row at the top shows: what a product is made of, free and Pro, so no two are alike. */
const HERO: { screen: string; title: string }[] = [
  { screen: "mirror-booking-screen", title: "Booking" },
  { screen: "wave-auth-screen", title: "Sign in" },
  { screen: "mosaic-onboarding-screen", title: "Onboarding" },
  { screen: "cobalt-stocks-screen", title: "Investing" },
  { screen: "pastel-calendar-screen", title: "Calendar" },
  { screen: "brick-checkout-screen", title: "Checkout" },
  { screen: "wharf-visa-screen", title: "Applications" },
];

/* The flow the strip walks through, and the one the code is for. */
const WALK = "sky-auth-screen";
const CODE = "pill-auth-screen";

/* What comes after the login. The link under them goes to the rest. */
const APP = ["overview-screen", "wallpaper-board-screen", "plum-chat-screen", "paper-docs-screen", "stone-files-screen", "violet-analytics-screen"];

function heroSlides(): Slide[] {
  const [product] = PRO_PRODUCTS;
  const cover = picturesOf(`${product.name}-flow-pictures`);
  const screens = HERO.map(({ screen, title }): Slide => {
    const pro = findProScreen(screen)?.screen;
    const pictures = pro ? picturesOf(screen) : undefined;
    return { id: screen, title, href: `/screens/${screen}`, pro: Boolean(pro), ...(pictures ? { wide: pictures[pro!.mode]!, phone: pictures.phone! } : shotOf(screen)) };
  });
  return [{ id: product.name, title: product.title, href: `/products/${product.slug}`, pro: true, wide: cover.light!, dark: cover.dark, phone: cover.phone! }, ...screens];
}

function Hero() {
  return (
    <section className="px-5 pt-10 pb-14 sm:px-10 sm:pt-20 sm:pb-20 lg:px-14">
      <div className="text-center">
        <h1 className={`${enter} mx-auto max-w-[13em] text-[clamp(38px,5.4vw,68px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance`}>
          Everything around your idea is already built.
        </h1>
        <div className={enter} style={{ animationDelay: "80ms" }}>
          <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-balance text-ink-2">
            Sign up, onboarding, billing and settings, as React code you own.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <Button asChild size="lg">
              <Link href="/screens">
                Browse all screens
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={`/products/${PRO_PRODUCTS[0].slug}`}>See the AI app</Link>
            </Button>
          </div>
        </div>
      </div>
      {/* No fade here: the first picture is the largest thing on the page, and a fade would only make it later. */}
      <div className="mt-10 sm:mt-14">
        <Slides first label="Screens from Plain" slides={heroSlides()} />
      </div>
    </section>
  );
}

function Sets() {
  return (
    <Section id="sets">
      <Heading title="The pages your product needs next." />
      <SetGrid className="mt-10" />
    </Section>
  );
}

/** The free logins. */
function Free({ all }: { all: Flow[] }) {
  return (
    <Section id="free">
      <Heading title="Start with a free login." className="mb-9" />
      <Slides label="Free auth flows" slides={all.map((f) => ({ id: f.name, title: f.title, href: `/screens/${f.name}`, ...shotOf(f.name) }))} />
    </Section>
  );
}

/** Every step of one flow, at phone width. */
function Walk({ flow }: { flow: Flow }) {
  return (
    <Section id="flow">
      <Strip
        heading={
          <Heading title="Every step is there." />
        }
        colour={flow.colours[flow.mode].page}
        steps={flow.steps.map((step) => ({ label: stepLabel(step), src: `/view/${flow.name}?mode=${flow.mode}&step=${step}` }))}
      />
    </Section>
  );
}

function RestOfTheApp() {
  const cards = APP.flatMap((screen) => {
    const found = findScreen(screen);
    return found ? [{ href: `/screens/${screen}`, title: found.title, ...shotOf(screen), dark: found.mode ? undefined : shotOf(screen, "dark") }] : [];
  });
  return (
    <Section id="app">
      <Heading title="Then the pages behind it." />
      <CardGrid className="mt-10" cards={cards} />
      <Button asChild size="lg" variant="outline" className="mt-9">
        <Link href="/screens">
          See all {SCREENS.length} free screens
          <ArrowRightIcon />
        </Link>
      </Button>
    </Section>
  );
}

/** What a page looks like with a screen in it. The page of the screen has all of its props. */
const PAGE_CODE = `import { PillAuthScreen } from "@/components/screens/pill-auth-screen"
import { checkCode, logIn, newPassword, sendCode, signUp } from "./actions"

export default function LogInPage() {
  return (
    <PillAuthScreen
      appName="Acme"
      onLogIn={logIn}
      onSignUp={signUp}
      onSendCode={sendCode}
      onCheckCode={checkCode}
      onNewPassword={newPassword}
    />
  )
}`;

function YourFile() {
  return (
    <Section id="code">
      <Heading title="One command, and it is yours." />
      <div className="mt-10 grid items-start gap-x-12 gap-y-8 lg:grid-cols-2">
        <div className="grid min-w-0 gap-4">
          <InstallCommand items={`@plain/${CODE}`} />
          <p className="max-w-[52ch] text-[15px] leading-relaxed text-ink-2">
            You connect your server. In a new project,{" "}
            <Link href="/docs/installation" className="rounded-sm text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-ring">
              follow the setup once
            </Link>
            .
          </p>
        </div>
        <Snippet name="app/log-in/page.tsx" code={PAGE_CODE} className="min-w-0" />
      </div>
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
            Connect the MCP server, and it installs the real files.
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
              Add the {flow.title.toLowerCase()} auth screen from Plain to /log-in. Use our logo.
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
    a: "We write them, with layouts people know from other apps. No other company made or approved them.",
  },
  {
    q: "Does the login work once I install it?",
    a: "Once you connect it. Each step calls a function you pass in, so any auth library fits.",
  },
  {
    q: "Can I use my own colours and font?",
    a: "Yes. The look is a short list at the top of the screen's file, for light and dark.",
  },
  {
    q: "What do I need?",
    a: (
      <>
        React 19, Tailwind CSS v4 and a <Code>components.json</Code> from shadcn. It replaces shadcn files with the same name, so commit first.
      </>
    ),
  },
  { q: "Is it free?", a: `Everything without the Pro badge is. Pro costs $${PRICE.full} once, and is not on sale yet.` },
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
      <RestOfTheApp />
      <YourFile />
      <Section id="parts">
        <Heading title="Or take one part." className="mb-12" />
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
