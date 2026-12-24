import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { BellIcon } from "@/components/icons/bell";
import { CalendarIcon } from "@/components/icons/calendar";
import { DownloadIcon } from "@/components/icons/download";
import { EyeIcon } from "@/components/icons/eye";
import { GlobeIcon } from "@/components/icons/globe";
import { HeartIcon } from "@/components/icons/heart";
import { KeyIcon } from "@/components/icons/key";
import { LockIcon } from "@/components/icons/lock";
import { MailIcon } from "@/components/icons/mail";
import { MoonIcon } from "@/components/icons/moon";
import { RocketIcon } from "@/components/icons/rocket";
import { SearchIcon } from "@/components/icons/search";
import { SettingsIcon } from "@/components/icons/settings";
import { StarIcon } from "@/components/icons/star";
import { TrashIcon } from "@/components/icons/trash";
import { UsersIcon } from "@/components/icons/users";
import { CameraIcon } from "@/components/icons/camera";
import { ClockIcon } from "@/components/icons/clock";
import { CreditCardIcon } from "@/components/icons/credit-card";
import { FolderIcon } from "@/components/icons/folder";
import { GiftIcon } from "@/components/icons/gift";
import { HomeIcon } from "@/components/icons/home";
import { ImageIcon } from "@/components/icons/image";
import { MapPinIcon } from "@/components/icons/map-pin";
import { Cta } from "@/components/site/cta";
import { Jobs, type Job } from "@/components/site/home-jobs";
import { Playground } from "@/components/site/home-play";
import { Stage } from "@/components/site/home-stage";
import { Start } from "@/components/site/home-start";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { ProductIcon } from "@/components/site/product-icon";
import { Section } from "@/components/site/section";
import { Slides, type Slide } from "@/components/site/slides";
import { Button } from "@/components/ui/button";
import { BLOCK_COUNT, findBlock } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { MCP_CLIENTS } from "@/lib/mcp-clients";
import { ON_SALE, PRICE } from "@/lib/pricing";
import { PRO_PRODUCTS, PRO_SETS, findProScreen, picturesOf, type ProProduct } from "@/lib/pro";
import { SCREEN_COUNT, findScreen, screensIn, type ScreenCategory } from "@/lib/screens";
import { blockSize, cardShots, shotOf } from "@/lib/shots";
import { SHOWCASE } from "@/lib/showcase";
import { tourOf } from "@/lib/tour";

export const metadata: Metadata = {
  title: { absolute: "Plain: real product screens for React, with the code" },
  description: "Sign up, onboarding, the app, billing and settings as React code you own. Install a free screen with the shadcn CLI, or start from a whole AI assistant app.",
};

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

/* The row at the top: what a product is made of, free and Pro, so no two are alike. */
const HERO: { screen: string; title: string }[] = [
  { screen: "wallpaper-board-screen", title: "Board" },
  { screen: "mirror-booking-screen", title: "Booking" },
  { screen: "wave-auth-screen", title: "Sign in" },
  { screen: "cobalt-stocks-screen", title: "Investing" },
  { screen: "paper-docs-screen", title: "Docs" },
  { screen: "brick-checkout-screen", title: "Checkout" },
  { screen: "mosaic-onboarding-screen", title: "Onboarding" },
  { screen: "wharf-visa-screen", title: "Applications" },
];

const SLIDES = HERO.map(({ screen, title }): Slide => {
  const pro = findProScreen(screen)?.screen;
  const pictures = pro ? picturesOf(screen) : undefined;
  return { id: screen, title, href: `/screens/${screen}`, pro: Boolean(pro), ...(pictures ? { wide: pictures[pro!.mode]!, phone: pictures.phone! } : shotOf(screen)) };
});

/* The three screens each job shows. Pick ones that look nothing like each other. */
const PICKS: { id: string; title: string; screens: string[] }[] = [
  { id: "auth", title: "Sign in", screens: ["lattice-auth-screen", "sky-auth-screen", "dialog-auth-screen"] },
  { id: "onboarding", title: "Onboarding", screens: ["chunky-onboarding-screen", "lime-onboarding-screen", "plum-onboarding-screen"] },
  { id: "workspace", title: "Workspace", screens: ["pastel-calendar-screen", "wallpaper-board-screen", "plum-chat-screen"] },
  { id: "billing", title: "Billing", screens: ["almanac-trial-screen", "brick-checkout-screen", "cinema-cancel-screen"] },
  { id: "booking", title: "Booking", screens: ["coach-booking-screen", "cover-booking-screen", "mirror-booking-screen"] },
  { id: "money", title: "Money", screens: ["lime-transfer-screen", "midnight-business-screen", "cobalt-stocks-screen"] },
  { id: "applications", title: "Applications", screens: ["thistle-loan-screen", "wharf-visa-screen", "hearth-mortgage-screen"] },
  { id: "studio", title: "AI studio", screens: ["feed-images-screen", "presets-effects-screen", "artboard-design-screen"] },
  { id: "console", title: "Console", screens: ["strata-deploy-screen", "ember-dashboard-screen", "patch-review-screen"] },
];

const JOBS = PICKS.map(({ id, title, screens }): Job => {
  const set = PRO_SETS.find((one) => one.id === id);
  return {
    id,
    title,
    pro: Boolean(set),
    count: (set?.screens ?? screensIn(id as ScreenCategory)).length,
    href: `/screens/${id}`,
    screens: screens.map((name) => ({ name, title: (findProScreen(name)?.screen ?? findScreen(name))!.title, picture: set ? picturesOf(name).phone! : shotOf(name).phone })),
  };
});

/* The pages that tell what a product is. Any other product shows its cover and the first ones it has. */
const PAGES: Record<string, string[]> = {
  "ai-assistant-app": ["pictures", "ask", "welcome", "upgrade", "team", "billing"],
  "product-analytics-app": ["home", "insights", "dashboards", "replays", "experiments", "billing"],
  "user-accounts-app": ["overview", "users", "organizations", "look", "developers", "visit-sign-in"],
  "inspiration-gallery": ["look-around", "search", "picture", "collect", "your-page", "upgrade"],
  "code-review-app": ["overview", "problems", "find", "rules", "insights", "pay"],
  "developer-cloud": ["deploy", "projects", "fix", "watch", "database", "billing"],
  "payments-app": ["take", "subscribe", "invoice", "pay", "payout", "report"],
  "business-account-app": ["overview", "send", "bills", "invoices", "cards", "reports"],
  "forms-and-surveys-app": ["answer", "build", "look", "share", "answers", "templates"],
  "clinic-notes-app": ["check", "today", "record", "letters", "patients", "templates"],
};
const pagesOf = (product: ProProduct) => PAGES[product.slug] ?? [...new Set([SHOWCASE[product.slug].cover, ...product.flows.map((flow) => flow.id)])].slice(0, 6);

const PRODUCTS = PRO_PRODUCTS.map((product) => ({
  slug: product.slug,
  title: product.title,
  line: SHOWCASE[product.slug].line,
  href: `/products/${product.slug}`,
  icon: <ProductIcon slug={product.slug} className="size-12" />,
  pages: tourOf(product, pagesOf(product)),
}));

const AGENTS = ["claude-code", "codex", "grok-build", "gemini", "vscode"];
const CLIENTS = AGENTS.flatMap((id) => {
  const client = MCP_CLIENTS.find((one) => one.id === id);
  const code = client?.blocks.find((block) => block.name === "terminal")?.code;
  return client && code ? { id, label: client.label, code } : [];
});

const DRAWINGS = [BellIcon, MailIcon, KeyIcon, LockIcon, EyeIcon, CalendarIcon, DownloadIcon, SettingsIcon, TrashIcon, SearchIcon, StarIcon, HeartIcon, UsersIcon, RocketIcon, GlobeIcon, MoonIcon, CameraIcon, ClockIcon, CreditCardIcon, FolderIcon, GiftIcon, HomeIcon, ImageIcon, MapPinIcon];

/* A little closer together than on the other pages, because there are more of them. */
const GAP = "py-12 sm:py-17";

/** A short title, and at most one short line. */
function Title({ children, line, className = "mb-9 sm:mb-11" }: { children: React.ReactNode; line?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[clamp(30px,4vw,48px)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance">{children}</h2>
      {line && <p className="mt-3 text-[17px] leading-snug text-balance text-ink-2">{line}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="px-5 pt-10 pb-12 sm:px-10 sm:pt-16 sm:pb-16 lg:px-14">
      <div className="text-center">
        <h1 className={`${enter} mx-auto text-[min(9.2vw,76px)] leading-none font-semibold tracking-[-0.05em] text-balance`}>
          Launch your app. <br />
          The screens are done.
        </h1>
        <div className={enter} style={{ animationDelay: "80ms" }}>
          <p className="mt-5 text-[17px] text-balance text-ink-2 sm:text-[18px]">React code you own, from sign up to billing.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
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
      {/* No fade here: the first picture is the largest thing on the page, and a fade would only make it later. */}
      <div className="mt-10 sm:mt-12">
        <Slides first label="Screens from Plain" slides={SLIDES} />
      </div>
    </section>
  );
}

function Price() {
  const plans = [
    { name: "Plain", price: "$0", per: "", text: `${SCREEN_COUNT} screens, ${BLOCK_COUNT} blocks, ${COUNT} components and ${ICONS.length} icons.` },
    { name: "Plain", pro: true, price: `$${PRICE.full}`, per: "once", text: `Or $${PRICE.yearly} a year. The first ${PRICE.earlyBuyers} buyers pay $${PRICE.early} once.` },
  ];
  return (
    <Section id="price" className={GAP}>
      <div className="grid gap-x-14 gap-y-9 lg:grid-cols-[340px_minmax(0,1fr)]">
        <div>
          <Title className="mb-6" line="Pay when you need a whole app.">Start free.</Title>
          <Button asChild size="lg" variant="outline">
            <Link href="/pricing">
              See pricing
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map((plan) => (
            <div key={plan.price} className="rounded-[28px] border border-line p-7 sm:p-8">
              <h3 className="flex items-center gap-2 text-[16px] font-medium">
                {plan.name}
                {plan.pro && <ProBadge />}
              </h3>
              <p className="mt-7 flex items-baseline gap-2">
                <span className="text-[56px] leading-none font-semibold tracking-[-0.05em]">{plan.price}</span>
                {plan.per && <span className="text-[16px] text-ink-2">{plan.per}</span>}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-pretty text-ink-2">{plan.text}</p>
              {plan.pro && !ON_SALE && <p className="mt-1 text-[15px] text-ink-2">Not on sale yet.</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  const table = findBlock("issue-table")!;
  return (
    <>
      <Hero />
      <Section id="products" className={GAP}>
        <Title line="Change the name, connect your server, launch.">Start from a finished app.</Title>
        <Stage products={PRODUCTS} />
      </Section>
      <Section id="screens" className={GAP}>
        <Title line="Every step, error and wait is in the code.">Or take the screens you need.</Title>
        <Jobs jobs={JOBS} />
      </Section>
      <Section id="parts" className={GAP}>
        <Title line="These are the real parts. Try them.">Down to the last button.</Title>
        <Playground
          icons={DRAWINGS.map((Icon, n) => (
            <Icon key={n} />
          ))}
          blocks={
            <div className="absolute top-2 left-1 w-[880px]">
              <ProPicture pictures={cardShots(table.name, { size: blockSize(table.thumb) })} alt="" />
            </div>
          }
        />
      </Section>
      <Section id="start" className={GAP}>
        <Start clients={CLIENTS} item="@plain/sky-auth-screen" heading={<Title className="">One line to start.</Title>} />
      </Section>
      <Price />
      <Cta />
    </>
  );
}
