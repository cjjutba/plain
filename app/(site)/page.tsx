import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Compare } from "@/components/site/compare";
import { ComponentPreview } from "@/components/site/component-grid";
import { Command } from "@/components/site/copy";
import { Cta } from "@/components/site/cta";
import { Heading, Section } from "@/components/site/frame";
import { HeroApp } from "@/components/site/hero-app";
import { Steps } from "@/components/site/install";
import { AccentDots, DensitySeg, ModeSeg } from "@/components/site/look";
import { TokenPlayground } from "@/components/site/tokens-live";
import { Button } from "@/components/ui/button";

/** Fade up on load, one step after another. Off when the user asks for less motion. */
const enter = "animate-in fill-mode-both fade-in-0 slide-in-from-bottom-2 duration-700 motion-reduce:animate-none";

function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-5 pt-16 pb-16 text-center sm:px-10 sm:pt-24 lg:px-14">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
      <Link
        href="/components"
        className={`${enter} inline-flex h-8 items-center gap-2 rounded-pill border border-line bg-surface pr-3 pl-1 text-[13px] text-ink-2 shadow-card transition-colors hover:text-ink`}
      >
        <span className="inline-flex h-6 items-center rounded-pill bg-fill px-2.5 font-medium text-ink">v0.1</span>
        13 components on Radix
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
        Black and white React components with one token file for colour, size and accent. Install them with the shadcn CLI and change the look in one
        place.
      </p>
      <div className={`${enter} mt-9 flex flex-wrap items-center justify-center gap-3`} style={{ animationDelay: "240ms" }}>
        <Button asChild size="lg">
          <Link href="/docs">
            Get started
            <ArrowRightIcon />
          </Link>
        </Button>
        <Command value="npx shadcn@latest add @plain/button" />
      </div>

      <div className={`${enter} mx-auto mt-16 max-w-[1080px] sm:mt-20`} style={{ animationDelay: "360ms" }}>
        <HeroApp
          header={
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-line bg-surface px-3 py-2.5 sm:justify-between">
              <span className="hidden items-center gap-2 pl-1 text-[13px] text-ink-2 sm:flex">
                <span className="size-1.5 rounded-full bg-ok" />
                Live. These switches restyle the whole site.
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <ModeSeg />
                <AccentDots />
                <DensitySeg />
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}

const STATS = [
  ["13", "Components on Radix"],
  ["4", "Built-in accents"],
  ["2", "Densities"],
  ["2", "Modes, dark first"],
  ["1", "Token file to edit"],
];

function Stats() {
  return (
    <section aria-label="What's in the kit" className="grid grid-cols-2 border-t border-line sm:grid-cols-5">
      {STATS.map(([n, label], i) => (
        <div
          key={label}
          className={`px-5 py-7 sm:px-6 ${i > 0 ? "sm:border-l" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} border-line ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
        >
          <p className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{n}</p>
          <p className="mt-2 text-[13px] text-ink-3">{label}</p>
        </div>
      ))}
    </section>
  );
}

function SectionTop({ title, detail, href, cta }: { title: string; detail: string; href: string; cta: string }) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <Heading title={title} detail={detail} />
      <Button asChild variant="outline">
        <Link href={href}>
          {cta}
          <ArrowRightIcon />
        </Link>
      </Button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Section id="components">
        <SectionTop
          title="Thirteen components, finished."
          detail="Checked in light, dark, both densities and every accent."
          href="/components"
          cta="All components"
        />
        <ComponentPreview />
      </Section>
      <Compare />
      <Section id="tokens">
        <SectionTop title="One file sets the look." detail="Flip the switches and watch the file change." href="/tokens" cta="Every token" />
        <TokenPlayground />
      </Section>
      <Section id="install">
        <SectionTop title="Three steps to install." detail="The code lands in your repo, so you can edit any of it." href="/docs" cta="Read the docs" />
        <Steps />
      </Section>
      <Cta />
    </>
  );
}
