import type { Metadata } from "next";
import Link from "next/link";

import { HeroDots } from "@/components/site/hero-dots";
import { BellIcon } from "@/components/icons/bell";
import { CalendarIcon } from "@/components/icons/calendar";
import { CameraIcon } from "@/components/icons/camera";
import { CloudIcon } from "@/components/icons/cloud";
import { FolderIcon } from "@/components/icons/folder";
import { HeartIcon } from "@/components/icons/heart";
import { HomeIcon } from "@/components/icons/home";
import { ImageIcon } from "@/components/icons/image";
import { KeyIcon } from "@/components/icons/key";
import { LockIcon } from "@/components/icons/lock";
import { MailIcon } from "@/components/icons/mail";
import { SearchIcon } from "@/components/icons/search";
import { SettingsIcon } from "@/components/icons/settings";
import { StarIcon } from "@/components/icons/star";
import { UserIcon } from "@/components/icons/user";
import { WalletIcon } from "@/components/icons/wallet";
import { AgentLine, AgentTalk } from "@/components/site/home-agent";
import { COLUMN, GUTTER } from "@/components/site/frame";
import { HomeFan } from "@/components/site/home-fan";
import { HomeKind } from "@/components/site/home-kinds";
import { HomeParts } from "@/components/site/home-parts";
import { HomeSearch, type HomeQuery } from "@/components/site/home-search";
import { HomeSwap } from "@/components/site/home-swap";
import { HomeViews } from "@/components/site/home-views";
import { LibraryHome } from "@/components/site/library-home";
import { PricingCards } from "@/components/site/pricing";
import { ProductIcon } from "@/components/site/product-icon";
import { Section } from "@/components/site/section";
import { Thumb } from "@/components/site/thumb";
import { Button } from "@/components/ui/button";
import { MCP_CLIENTS } from "@/lib/mcp-clients";
import { PRO_PRODUCTS, findProScreen, picturesOf } from "@/lib/pro";
import { findScreen } from "@/lib/screens";
import { shotOf } from "@/lib/shots";

export const metadata: Metadata = {
  title: { absolute: "Plain: real product screens for React, with the code" },
  description: "Sign up, onboarding, the app, billing and settings as React code you own. Install a free screen with the shadcn CLI, or start from a whole AI assistant app.",
};

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

/* What the search at the top types, and what it finds. A wide page and a phone take turns, so every search has them in the same places. */
const SEARCHES: { words: string; finds: string[] }[] = [
  { words: "Sign in", finds: ["grid-auth", "sky-auth", "panel-auth", "wave-auth", "lilac-auth", "dialog-auth"] },
  { words: "Checkout", finds: ["glacier-checkout", "till-checkout", "claret-checkout", "brick-checkout", "stitch-checkout", "cinema-cancel"] },
  { words: "Onboarding", finds: ["tiles-onboarding", "chunky-onboarding", "mosaic-onboarding", "plum-onboarding", "deck-onboarding", "lime-onboarding"] },
  { words: "Booking", finds: ["fares-booking", "coach-booking", "mirror-booking", "confetti-booking", "cover-booking", "slot-booking"] },
  { words: "Money", finds: ["harbor-books", "lime-transfer", "cobalt-stocks", "petal-swap", "midnight-business", "dusk-budget"] },
];
const QUERIES = SEARCHES.map(
  ({ words, finds }): HomeQuery => ({
    words,
    finds: finds.map((short, n) => {
      const id = `${short}-screen`;
      const pro = findProScreen(id)?.screen;
      const size = n % 2 ? "phone" : "wide";
      /* The small copy is enough for one that is never over 700 pixels wide. */
      const small = (picture: { src: string; width: number; height: number; srcSet?: string }) => ({ src: picture.srcSet?.split(" ")[0] ?? picture.src, width: picture.width, height: picture.height });
      const pictures = pro ? picturesOf(id) : undefined;
      return { id, title: (pro ?? findScreen(id))!.title, pro: !!pro, picture: small(pictures ? (size === "phone" ? pictures.phone! : pictures[pro!.mode]!) : shotOf(id)[size]) };
    }),
  }),
);

const AGENTS = ["claude-code", "codex", "grok-build", "gemini", "vscode"];
const CLIENTS = AGENTS.flatMap((id) => {
  const client = MCP_CLIENTS.find((one) => one.id === id);
  const code = client?.blocks.find((block) => block.name === "terminal")?.code;
  return client && code ? { id, label: client.label, code } : [];
});

/* The talk with the agent. All free, because the MCP server gives only what is free. */
const ITEM = "sky-auth-screen";
const FOUND = [ITEM, "pill-auth-screen", "gallery-auth-screen"].map((name) => shotOf(name).phone);

/* The small screens in the headline, free ones that are easy to tell apart. */
const TINY = ["wallpaper-board-screen", "sky-auth-screen", "rainbow-projects-screen", "plum-chat-screen", "pastel-calendar-screen"];
const TALL = ["mosaic-onboarding-screen", "lime-onboarding-screen", "plum-onboarding-screen", "chunky-onboarding-screen"];
const BLOCKS = ["alcove-colour-picker", "weft-finding", "tender-today", "latch-sign-in-box"];
const ICONS = [HomeIcon, SearchIcon, BellIcon, CalendarIcon, MailIcon, HeartIcon, UserIcon, CameraIcon, CloudIcon, KeyIcon, StarIcon, FolderIcon, WalletIcon, LockIcon, ImageIcon, SettingsIcon];

const GAP = "py-16 sm:py-28";
const BIG = "text-[clamp(28px,3.4vw,42px)] leading-[1.12] font-medium tracking-[-0.035em] text-balance";

function Hero() {
  return (
    <section className="relative isolate px-5 pt-16 pb-14 text-center sm:px-8 sm:pt-28 sm:pb-20">
      <HeroDots className="absolute top-0 left-0 -z-10 h-full w-full" />
      <div data-words>
        <h1 className={`${enter} text-[min(7.9vw,60px)] leading-[1.14] font-medium tracking-[-0.035em]`}>
          Launch your <HomeSwap className="mx-[0.06em] size-[0.92em] rounded-[0.24em] align-[-0.14em]" items={PRO_PRODUCTS.map(({ slug }) => <ProductIcon key={slug} slug={slug} className="size-full rounded-[0.24em]" />)} /> app. <br />
          The <HomeSwap delay={1300} className="mx-[0.06em] h-[0.92em] w-[1.46em] rounded-[0.24em] border border-line align-[-0.14em]" items={TINY.map((name) => <Thumb key={name} name={name} mode={findScreen(name)!.mode} />)} /> screens are done.
        </h1>
        <div className={enter} style={{ animationDelay: "80ms" }}>
          <p className="mt-5 text-[16px] text-balance text-ink-2 sm:text-[17px]">React code you own, from sign up to billing.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-1.5 sm:mt-8">
            <Button asChild size="lg">
              <Link href="/screens">Browse screens</Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Kinds() {
  const tile = "h-[280px] sm:h-[340px] 3xl:h-[400px]";
  return (
    <Section id="library" className={GAP}>
      <h2 className={`${BIG} mb-10 text-center sm:mb-14`}>
        One library, <br />
        from icons to whole apps.
      </h2>
      <ul role="list" className="grid gap-3 sm:grid-cols-6 sm:gap-4 lg:gap-5 4xl:grid-cols-5">
        <HomeKind title="Products" href="/products" pro className={`${tile} sm:col-span-3 4xl:col-span-1`}>
          <span className="absolute inset-0 flex items-center justify-center">
            {[0, 3, 6].map((from, n) => (
              <HomeSwap
                key={from}
                delay={n * 260}
                className={["z-0 -mr-4 size-[92px] rounded-[24px] opacity-45", "z-10 size-[116px] rounded-[30px] shadow-float", "z-0 -ml-4 size-[92px] rounded-[24px] opacity-45"][n]}
                items={PRO_PRODUCTS.map((_, at) => PRO_PRODUCTS[(at + from) % PRO_PRODUCTS.length]).map(({ slug }) => <ProductIcon key={slug} slug={slug} className="size-full rounded-none" />)}
              />
            ))}
          </span>
        </HomeKind>
        <HomeKind title="Screens" href="/screens" className={`${tile} sm:col-span-3 4xl:col-span-1`}>
          <span className="absolute inset-x-0 top-7 flex justify-center gap-4">
            {[0, 1].map((from) => (
              <HomeSwap
                key={from}
                every={3200}
                delay={from * 500}
                className="h-[400px] w-[180px] rounded-[24px] border border-line"
                items={TALL.map((_, at) => shotOf(TALL[(at + from) % TALL.length]).phone).map((picture) => (
                  // eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size
                  <img key={picture.src} src={picture.src} width={picture.width} height={picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
                ))}
              />
            ))}
          </span>
        </HomeKind>
        <HomeKind title="Blocks" href="/blocks" pro className={`${tile} sm:col-span-2 4xl:col-span-1`}>
          <HomeSwap every={3000} className="absolute inset-x-6 top-1/2 aspect-[1.6] -translate-y-1/2 rounded-[18px] border border-line" items={BLOCKS.map((name) => <Thumb key={name} name={name} />)} />
        </HomeKind>
        <HomeKind title="Components" href="/components" className={`${tile} sm:col-span-2 4xl:col-span-1`}>
          <HomeParts />
        </HomeKind>
        <HomeKind title="Icons" href="/icons" className={`${tile} sm:col-span-2 4xl:col-span-1`}>
          <span className="grid h-full grid-cols-4 place-content-center justify-items-center gap-y-7 px-8 [&_svg]:size-[22px]">
            {ICONS.map((Icon, n) => (
              <Icon key={n} play="none" />
            ))}
          </span>
        </HomeKind>
      </ul>
    </Section>
  );
}

/* Free screens only, so the fan needs no badge. */
const FAN = ["meadow-home-screen", "mosaic-onboarding-screen", "wallpaper-board-screen", "pastel-calendar-screen", "lime-onboarding-screen"].map((name) => shotOf(name).phone);

/** The end of the page looks like its start: one short column in the middle, with the same two buttons under it. */
function Closing() {
  return (
    <Section className="pt-16 pb-24 sm:pt-28 sm:pb-36" inner="text-center">
      <HomeFan pictures={FAN} />
      <h2 className="mt-20 text-[min(9.2vw,52px)] leading-[1.08] font-medium tracking-[-0.035em] sm:mt-28">
        Build your product, <br />
        not its screens.
      </h2>
      <p className="mt-4 text-[16px] text-balance text-ink-2 sm:mt-5 sm:text-[17px]">Start with a free screen today.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-1.5 sm:mt-8">
        <Button asChild size="lg">
          <Link href="/screens">Browse screens</Link>
        </Button>
        <Button asChild size="lg" variant="ghost">
          <Link href="/pro">See Pro</Link>
        </Button>
      </div>
    </Section>
  );
}

/*
 * Two pages at one address. A visitor gets the landing page, with the library in a window
 * under the headline. Someone who is signed in gets only the library, as the whole page.
 * Both are in the HTML, and `member:` and `visitor:` in globals.css show the right one from
 * the first paint, so the page stays a file with no server behind it.
 */
export default function Home() {
  return (
    <>
      <HomeViews />
      <div className="member:hidden">
        <Hero />
      </div>
      <LibraryHome />
      <div className="member:hidden">
        <Section id="search" className={`${GAP} px-0 sm:px-0 lg:px-0`}>
          <h2 className={`${BIG} ${GUTTER} pb-12 sm:pb-16`}>
            Every app needs a sign in page. <br />
            <span className="text-ink-2">Yours is already built.</span>
          </h2>
          <HomeSearch queries={QUERIES} />
        </Section>
        <Kinds />
        <Section id="agent" className={GAP} inner={`${COLUMN} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-20`}>
          <div>
            <h2 className={BIG}>Give your AI agent access to Plain.</h2>
            <p className="mt-4 mb-8 text-[17px] text-balance text-ink-2">It finds the right part and adds the code.</p>
            <AgentLine clients={CLIENTS} />
          </div>
          <AgentTalk ask="Add a sign in page to my app" found={FOUND} line={`npx shadcn@latest add @plain/${ITEM}`} file={`components/screens/${ITEM}.tsx`} />
        </Section>
        <Section id="price" className={GAP} inner={COLUMN}>
          <div className="mb-10 text-center sm:mb-14">
            <h2 className={BIG}>Start free. Pay once.</h2>
            <p className="mt-3 text-[17px] leading-snug text-balance text-ink-2">The free screens are yours. Pro adds whole apps.</p>
          </div>
          <PricingCards short />
        </Section>
        <Closing />
      </div>
    </>
  );
}
