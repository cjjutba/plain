import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { HomeProducts } from "@/components/site/home-products";
import { HomeRow, type RowScreen } from "@/components/site/home-row";
import { Start } from "@/components/site/home-start";
import { HomeGroups, HomeSteps, type HomeStep } from "@/components/site/home-steps";
import { HomeTheme } from "@/components/site/home-theme";
import { ProBadge } from "@/components/site/pro-badge";
import { ProductIcon } from "@/components/site/product-icon";
import { Section } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { MCP_CLIENTS } from "@/lib/mcp-clients";
import { ON_SALE, PRICE } from "@/lib/pricing";
import { PRO_PRODUCTS, PRO_SETS, findProScreen, picturesOf, type ProProduct } from "@/lib/pro";
import { filesOf, kindOf, landing, packageName, packagesOf, type Kind } from "@/lib/registry";
import { SCREEN_COUNT, findScreen, screensIn, type ScreenCategory } from "@/lib/screens";
import { shotOf } from "@/lib/shots";
import { SHOWCASE } from "@/lib/showcase";
import { tourOf } from "@/lib/tour";

export const metadata: Metadata = {
  title: { absolute: "Plain: real product screens for React, with the code" },
  description: "Sign up, onboarding, the app, billing and settings as React code you own. Install a free screen with the shadcn CLI, or start from a whole AI assistant app.",
};

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

/** The pictures of a screen, free or Pro. */
function pictureOf(name: string) {
  const pro = findProScreen(name)?.screen;
  if (!pro) return { ...shotOf(name), pro: false };
  const pictures = picturesOf(name);
  return { wide: pictures[pro.mode]!, phone: pictures.phone!, pro: true };
}

/*
 * The row at the top: what a product is made of, free and Pro. A wide one and a phone take
 * turns, and no two beside each other look alike.
 */
const ROW: { screen: string; title: string; phone?: boolean }[] = [
  { screen: "wallpaper-board-screen", title: "Board" },
  { screen: "lime-transfer-screen", title: "Send money", phone: true },
  { screen: "wave-auth-screen", title: "Sign in" },
  { screen: "cinema-cancel-screen", title: "Subscription", phone: true },
  { screen: "mirror-booking-screen", title: "Booking" },
  { screen: "chunky-onboarding-screen", title: "Onboarding", phone: true },
  { screen: "plum-chat-screen", title: "Chat" },
  { screen: "cobalt-stocks-screen", title: "Investing", phone: true },
  { screen: "wharf-visa-screen", title: "Application" },
  { screen: "brick-checkout-screen", title: "Checkout", phone: true },
  { screen: "pastel-calendar-screen", title: "Calendar" },
  { screen: "hearth-mortgage-screen", title: "Loan", phone: true },
];

const SCREENS = ROW.map(({ screen, title, phone }): RowScreen => {
  const { wide, ...rest } = pictureOf(screen);
  return { id: screen, title, href: `/screens/${screen}`, pro: rest.pro, phone: rest.phone, ...(!phone && { wide }) };
});

/* What someone does in an app, in order. The facts are from the notes and the views of each screen. */
const STEPS: HomeStep[] = [
  { title: "They sign up", name: "sky-auth-screen", facts: ["A link to confirm the email", "A code from an app", "A new password from a link"] },
  { title: "They set up", name: "plum-onboarding-screen", facts: ["Answers stay when a save fails", "Wrong addresses turn red", "Invites can wait"] },
  { title: "They get to work", name: "pastel-calendar-screen", facts: ["Drag, or type it in words", "A failed save goes back", "Undo from the keyboard"] },
  { title: "They pay", name: "almanac-trial-screen", facts: ["A card that was declined", "Three days left to try", "Cancelled, then back again"] },
].map(({ name, ...step }) => {
  const { phone, pro } = pictureOf(name);
  return { ...step, screen: { name, title: (findProScreen(name)?.screen ?? findScreen(name))!.title, pro, picture: phone } };
});

const FREE_GROUPS = [
  { id: "auth", title: "Sign in" },
  { id: "onboarding", title: "Onboarding" },
  { id: "workspace", title: "Workspace" },
].map((group) => ({ ...group, count: screensIn(group.id as ScreenCategory).length, href: `/screens/${group.id}` }));

/* A short name where the one on the screens page is long. A new set shows up with its own. */
const SHORT: Record<string, string> = { billing: "Billing", studio: "AI studio", console: "Console" };
const PRO_GROUPS = PRO_SETS.map((set) => ({ id: set.id, title: SHORT[set.id] ?? set.label, count: set.screens.length, href: `/screens/${set.id}` }));

/* Two pages of each product to show under its cover. Any other product shows the first ones it has. */
const PAGES: Record<string, [string, string]> = {
  "ai-assistant-app": ["ask", "upgrade"],
  "product-analytics-app": ["dashboards", "replays"],
  "user-accounts-app": ["users", "look"],
  "inspiration-gallery": ["picture", "your-page"],
  "code-review-app": ["problems", "insights"],
  "developer-cloud": ["projects", "watch"],
  "payments-app": ["invoice", "report"],
  "business-account-app": ["send", "cards"],
  "forms-and-surveys-app": ["build", "answers"],
  "clinic-notes-app": ["today", "record"],
};
const pagesOf = (product: ProProduct) => [...new Set([SHOWCASE[product.slug].cover, ...(PAGES[product.slug] ?? product.flows.map((flow) => flow.id))])].slice(0, 3);

const PRODUCTS = PRO_PRODUCTS.map((product) => ({
  slug: product.slug,
  title: product.title,
  line: SHOWCASE[product.slug].line,
  href: `/products/${product.slug}`,
  icon: <ProductIcon slug={product.slug} />,
  pages: tourOf(product, pagesOf(product)).map(({ id, title, pictures }) => ({ id, title, pictures })),
}));

const AGENTS = ["claude-code", "codex", "grok-build", "gemini", "vscode"];
const CLIENTS = AGENTS.flatMap((id) => {
  const client = MCP_CLIENTS.find((one) => one.id === id);
  const code = client?.blocks.find((block) => block.name === "terminal")?.code;
  return client && code ? { id, label: client.label, code } : [];
});

/* What the command writes, by folder, as the CLI does it in a project with shadcn's usual folders. */
const ITEM = "sky-auth-screen";
const LANDS = landing([ITEM]);
const NAMES: Partial<Record<Kind, string>> = { screen: "The screen", block: "A block it uses", component: "Its components", icon: "Its icons", helper: "Two helpers", tokens: "Your colours and sizes" };
const FOLDERS = (["screen", "block", "component", "icon", "helper", "tokens"] as const).flatMap((kind) => {
  const files = [...new Set(LANDS.filter((name) => kindOf(name) === kind).flatMap(filesOf))];
  if (!files.length) return [];
  const one = files.length === 1;
  return { kind, name: NAMES[kind]!, path: one ? files[0] : `${files[0].slice(0, files[0].lastIndexOf("/"))}/`, count: files.length };
});
const PACKAGES = [...new Set(LANDS.flatMap(packagesOf).map(packageName))];

const GAP = "py-14 sm:py-22";

/** A short title, and at most one short line. */
function Title({ children, line, className = "mb-9 sm:mb-12" }: { children: React.ReactNode; line?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance">{children}</h2>
      {line && <p className="mt-3 text-[17px] leading-snug text-balance text-ink-2">{line}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="pt-9 pb-10 sm:pt-14 sm:pb-14">
      {/* One column on one edge. The title is as wide as the page's own column, and on a phone each sentence takes two lines. */}
      <div className="px-5 sm:px-10 lg:px-14">
        <h1 className={`${enter} -ml-[0.04em] text-[16.4vw] leading-[0.96] min-[480px]:text-[min(9.4vw,118px)] font-semibold tracking-[-0.055em]`}>
          Launch <span className="whitespace-nowrap">your app.</span> <br />
          The screens <span className="whitespace-nowrap">are done.</span>
        </h1>
        <div className={enter} style={{ animationDelay: "80ms" }}>
          <p className="mt-5 text-[18px] leading-snug text-balance text-ink-2 sm:mt-7 sm:text-[22px] sm:tracking-[-0.01em]">React code you own, from sign up to billing.</p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8">
            <Button asChild size="lg">
              <Link href="/screens">
                Browse screens
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">See products</Link>
            </Button>
          </div>
        </div>
      </div>
      {/* As wide as the window. The site layout clips what goes past it. No fade: the first picture is the largest thing on the page. */}
      <div className="relative left-1/2 mt-10 w-screen -translate-x-1/2 sm:mt-14">
        <HomeRow label="Screens from Plain" screens={SCREENS} />
      </div>
    </section>
  );
}

function Price() {
  return (
    <Section id="price" className={GAP}>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
        <Title className="" line="Pay when you need a whole app.">
          Start free.
        </Title>
        <Button asChild size="lg" variant="outline">
          <Link href="/pricing">
            See pricing
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
      <div className="grid rounded-[28px] border border-line md:grid-cols-2">
        <div className="p-7 sm:p-10">
          <h3 className="text-[16px] font-medium">Plain</h3>
          <p className="mt-8 text-[64px] leading-none font-semibold tracking-[-0.05em]">$0</p>
          <p className="mt-5 max-w-[34ch] text-[15.5px] leading-relaxed text-pretty text-ink-2">
            {SCREEN_COUNT} screens, {BLOCK_COUNT} blocks, {COUNT} components and {ICONS.length} icons.
          </p>
        </div>
        <div className="border-line p-7 max-md:border-t sm:p-10 md:border-l">
          <h3 className="flex items-center gap-2 text-[16px] font-medium">
            Plain
            <ProBadge />
          </h3>
          <p className="mt-8 flex items-baseline gap-2">
            <span className="text-[64px] leading-none font-semibold tracking-[-0.05em]">${PRICE.full}</span>
            <span className="text-[16px] text-ink-2">once</span>
          </p>
          <p className="mt-5 max-w-[40ch] text-[15.5px] leading-relaxed text-pretty text-ink-2">
            Or ${PRICE.yearly} a year. The first {PRICE.earlyBuyers} buyers pay ${PRICE.early} once.{!ON_SALE && " Not on sale yet."}
          </p>
        </div>
      </div>
    </Section>
  );
}

function Closing() {
  return (
    <Section className="pt-14 pb-24 sm:pt-22 sm:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
        <h2 className="max-w-[14ch] text-[min(10vw,76px)] leading-none font-semibold tracking-[-0.05em]">Build your product, not its screens.</h2>
        <div className="flex flex-wrap gap-2.5">
          <Button asChild size="lg">
            <Link href="/screens">
              Browse screens
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/pro">See Pro</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="products" className={GAP}>
        <Title line="Change the name, connect your server, launch.">
          Start from a finished app. <ProBadge className="relative -top-1 align-middle tracking-normal" />
        </Title>
        <HomeProducts products={PRODUCTS} />
      </Section>
      <Section id="screens" className={GAP}>
        <Title line="Every step, error and wait is in the code.">Or take the screens you need.</Title>
        <HomeSteps steps={STEPS} />
        <HomeGroups free={FREE_GROUPS} pro={PRO_GROUPS} />
      </Section>
      <Section id="parts" className={GAP}>
        <HomeTheme
          heading={
            <Title className="" line="Every part follows a few tokens.">
              Make it look like yours.
            </Title>
          }
        />
      </Section>
      <Section id="start" className={GAP} inner="grid gap-x-14 gap-y-10 max-lg:grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
        <div>
          <Title className="mb-8" line="The files land in your project.">
            One line to start.
          </Title>
          <Start clients={CLIENTS} item={`@plain/${ITEM}`} />
        </div>
        <div className="lg:pt-3">
          <h3 className="mb-2 text-[16px] font-medium">What {findScreen(ITEM)!.title} brings</h3>
          <ul>
          {FOLDERS.map((folder) => (
            <li key={folder.kind} className="flex items-center justify-between gap-6 py-2.5">
              <span className="min-w-0">
                <span className="block font-mono text-[13px] wrap-anywhere">{folder.path}</span>
                <span className="mt-0.5 block text-[14px] text-ink-2">{folder.name}</span>
              </span>
              <span className="shrink-0 text-[14px] text-ink-2 tabular-nums">
                {folder.count} {folder.count === 1 ? "file" : "files"}
              </span>
            </li>
          ))}
          <li className="flex items-center justify-between gap-6 py-2.5">
            <span className="min-w-0">
              <span className="block font-mono text-[13px] wrap-anywhere">{PACKAGES.join(", ")}</span>
              <span className="mt-0.5 block text-[14px] text-ink-2">From npm</span>
            </span>
            <span className="shrink-0 text-[14px] text-ink-2 tabular-nums">{PACKAGES.length} packages</span>
          </li>
          </ul>
        </div>
      </Section>
      <Price />
      <Closing />
    </>
  );
}
