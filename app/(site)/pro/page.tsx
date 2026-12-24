import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Heading } from "@/components/site/frame";
import { ProBadge } from "@/components/site/pro-badge";
import { ProJourney } from "@/components/site/pro-journey";
import { ProPicture } from "@/components/site/pro-picture";
import { Section } from "@/components/site/section";
import { Skills } from "@/components/site/skills";
import { Button } from "@/components/ui/button";
import { ON_SALE, PRICE } from "@/lib/pricing";
import { PRO_COUNT, PRO_PRODUCTS, PRO_SCREENS, PRO_SETS, closeUp, findProScreen, picturesOf, type Picture } from "@/lib/pro";
import { tourOf } from "@/lib/tour";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Plain Pro",
  description: `A whole AI assistant app as React code and ${PRO_SETS.length} sets of screens, for $${PRICE.full} once or $${PRICE.yearly} a year. Look inside every page before it goes on sale.`,
};

/* The way through each product, from the first visit to the money. A product that is not here shows its first flows. */
const STEPS: Record<string, string[]> = { loft: ["sign-up", "welcome", "ask", "upgrade", "team", "billing"] };

/* What goes wrong in a real product, each as the page that answers it. */
const HARD: { screen: string; view: string; title: string; className: string }[] = [
  { screen: "coach-booking-screen", view: "taken", title: "Somebody took the seat", className: "lg:col-span-7" },
  { screen: "glacier-checkout-screen", view: "declined", title: "The card is declined", className: "lg:col-span-5" },
  { screen: "popup-membership-screen", view: "late", title: "A renewal fails", className: "lg:col-span-4" },
  { screen: "frost-billing-screen", view: "offer", title: "A customer wants to leave", className: "lg:col-span-4" },
  { screen: "cells-tables-screen", view: "confirm", title: "A delete hits every row", className: "lg:col-span-4" },
];

/* The second picture in the tile of a set, behind its cover. */
const BEHIND: Record<string, string> = { billing: "meter-usage-screen", booking: "cover-booking-screen", money: "midnight-business-screen", applications: "thistle-loan-screen", studio: "presets-effects-screen", console: "ember-dashboard-screen" };

/* Parts that say what they are without a word. */
const PARTS = [
  ["loft-plans", "loft-members"],
  ["loft-images", "loft-composer", "loft-meter"],
];

const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";
const tile = "group relative overflow-hidden rounded-[28px] bg-fill transition-colors hover:bg-hover";
/* On a phone the tiles are a row people swipe, so the page stays short. */
const row = "mt-10 grid gap-4 sm:grid-cols-2 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:gap-3 max-sm:overflow-x-auto max-sm:px-5 max-sm:[scrollbar-width:none] max-sm:[&>li]:w-[82vw] max-sm:[&>li]:shrink-0 max-sm:[&>li]:snap-start";
const cover = "outline-none after:absolute after:inset-0 after:z-1 after:rounded-[28px] focus-visible:after:focus-outline-inset";

/* On a phone every one of them asks for the same page at phone size, so a phone loads one picture. */
function HeroPicture({ wide, phone, alt, first, className }: { wide: Picture; phone: Picture; alt: string; first?: boolean; className?: string }) {
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />
      {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
      <img src={wide.src} width={wide.width} height={wide.height} alt={alt} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} decoding="async" className={cn("h-auto w-full", className ?? "block")} />
    </picture>
  );
}

function Hero() {
  const [product] = PRO_PRODUCTS;
  const wide = picturesOf(`${product.name}-flow-pictures`);
  const { phone } = picturesOf(product.cover);
  return (
    <section className="px-5 pt-10 pb-10 sm:px-10 sm:pt-12 sm:pb-16 lg:px-14">
      <div className={cn("text-center", enter)}>
        <p className="mb-4 flex items-center justify-center gap-2 text-[15px] font-medium">
          Plain <ProBadge />
        </p>
        <h1 className="mx-auto max-w-[13em] text-[clamp(38px,5.4vw,68px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">Start with a finished product.</h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-[17px] leading-relaxed text-balance text-ink-2">Swap in your idea, connect your server, and launch.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Button asChild size="lg">
            <Link href={PRO_PRODUCTS.length > 1 ? "/products" : `/products/${product.slug}`}>
              {PRO_PRODUCTS.length > 1 ? "See the products" : `See the ${product.title}`}
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/pricing">See pricing</Link>
          </Button>
        </div>
      </div>
      {/* No fade here: the picture is the largest thing on the page, and a fade would only make it later. */}
      <div className="relative mx-auto mt-10 max-w-[1040px] sm:mt-14 sm:pr-16 sm:pb-10">
        <div className="overflow-hidden rounded-card border border-line shadow-pop max-sm:hidden">
          {/* Dark is where the site starts, so that one loads first. The hidden one never does when it is lazy. */}
          <HeroPicture wide={wide.dark!} phone={wide.phone!} alt={`Making pictures in the ${product.title}`} first className="hidden dark:block" />
          <HeroPicture wide={wide.light!} phone={wide.phone!} alt={`Making pictures in the ${product.title}`} className="dark:hidden" />
        </div>
        <div className="overflow-hidden rounded-[32px] border-[6px] border-fill-2 shadow-pop max-sm:mx-auto max-sm:max-w-[300px] sm:absolute sm:right-0 sm:bottom-0 sm:w-[23%]">
          <HeroPicture wide={phone!} phone={wide.phone!} alt={`The ${product.title} on a phone`} />
        </div>
      </div>
    </section>
  );
}

function Hard() {
  return (
    <ul className={cn(row, "lg:grid-cols-12")}>
      {HARD.map(({ screen, view, title, className }, n) => (
        <li key={screen} className={cn(tile, "flex flex-col", n === 0 && "sm:max-lg:col-span-2", className)}>
          <h3 className="px-6 pt-5 pb-5 text-[17px] font-medium">
            <Link href={`/screens/${screen}`} className={cover}>
              {title}
            </Link>
          </h3>
          <div className="mx-5 mt-auto overflow-hidden rounded-t-card border border-b-0 border-line">
            <ProPicture pictures={{ light: closeUp(screen, view) }} alt="" className={cn("max-lg:h-[250px] max-lg:object-cover", n === 0 ? "max-lg:object-left-top" : "max-lg:object-bottom", n > 1 && "max-lg:object-top")} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Sets() {
  const shown = (name: string) => {
    const { screen } = findProScreen(name)!;
    return { pictures: picturesOf(name), mode: screen.mode };
  };
  return (
    <ul className={cn(row, "lg:grid-cols-3")}>
      {PRO_SETS.map((set) => (
        <li key={set.id} className={tile}>
          <div className="flex items-baseline justify-between gap-3 px-6 pt-5">
            <h3 className="text-[17px] font-medium">
              <Link href={`/screens#${set.id}`} className={cover}>
                {set.label}
              </Link>
            </h3>
            <span className="text-[14px] text-ink-2">{set.screens.length} screens</span>
          </div>
          <div className="relative mt-5 h-[230px]">
            <div className="absolute top-0 left-6 w-[86%] overflow-hidden rounded-xl border border-line">
              <ProPicture {...shown(BEHIND[set.id] ?? set.screens[0].name)} alt="" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 82vw" />
            </div>
            <div className="absolute top-14 left-[22%] w-full overflow-hidden rounded-xl border border-line shadow-pop transition-transform duration-300 ease-plain group-hover:-translate-y-1.5 motion-reduce:transition-none">
              <ProPicture {...shown(set.cover)} alt="" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 82vw" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Parts() {
  return (
    <div aria-hidden className="mt-10 grid gap-4 md:grid-cols-2">
      {PARTS.map((column) => (
        <div key={column[0]} className="grid content-start gap-4">
          {column.map((name, n) => (
            <div key={name} className={cn("overflow-hidden rounded-card border border-line", n > 0 && "max-sm:hidden")}>
              <ProPicture pictures={picturesOf(name)} alt="" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* It opens on the page people come back for, which says more than a sign in. */
const journeys = PRO_PRODUCTS.map((product) => {
  const stops = tourOf(product, STEPS[product.name] ?? product.flows.slice(0, 6).map((flow) => flow.id));
  return { id: product.name, title: product.title, href: `/products/${product.slug}`, stops, start: Math.min(2, stops.length - 1) };
});

export default function ProPage() {
  return (
    <>
      <Hero />

      <Section id="products">
        <Heading title="From sign up to the invoice." className="mb-10" />
        <ProJourney products={journeys} />
      </Section>

      <Section id="hard-parts">
        <Heading title="The hard parts are done too." detail="Tested by keyboard and at phone size." className="max-w-none" />
        <Hard />
      </Section>

      <Section id="screens">
        <Heading title={`${PRO_SCREENS.length} more screens for what comes next.`} />
        <Sets />
      </Section>

      <Section id="parts">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <Heading title="Or take one part." detail={`${PRO_COUNT.blocks} blocks and ${PRO_COUNT.components} components.`} />
          <Link href="/blocks" className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-medium underline-offset-4 hover:underline focus-ring">
            Browse blocks
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <Parts />
      </Section>

      <Section id="skills">
        <Skills />
      </Section>

      <Section id="price" className="text-center">
        <p className="flex items-center justify-center gap-2 text-[17px] font-medium">
          Plain <ProBadge />
        </p>
        <h2 className="mt-4 text-[clamp(38px,5.4vw,68px)] leading-[1.02] font-semibold tracking-[-0.045em]">${PRICE.full} once.</h2>
        <p className="mt-4 text-[17px] text-balance text-ink-2">
          Or ${PRICE.yearly} a year. The first {PRICE.earlyBuyers} buyers pay ${PRICE.early} once.
        </p>
        {!ON_SALE && <p className="mt-1.5 text-[15px] text-ink-2">Not on sale yet.</p>}
        <Button asChild size="lg" className="mt-7">
          <Link href="/pricing">
            See pricing
            <ArrowRightIcon />
          </Link>
        </Button>
      </Section>
    </>
  );
}
