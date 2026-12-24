import type { Metadata } from "next";

import { FrameCard } from "@/components/docs/frame-card";
import { ProCard } from "@/components/docs/pro-card";
import { ProGroupSection, ProParts } from "@/components/docs/pro-parts";
import { Jump } from "@/components/docs/pro-page";
import { Command, RegistryFirst } from "@/components/site/copy";
import { PRO_PRODUCTS, PRO_SETS, partsOfKind, picturesOf } from "@/lib/pro";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";
import { cardShots } from "@/lib/shots";

export const metadata: Metadata = {
  title: "Screens",
  description: "Whole pages built from Plain blocks: an overview, an issue list, a board, a calendar, settings, a chat with an agent, sign in and sign up. And more with Plain Pro: billing, booking, money, a developer console, applications and AI studios.",
};

export default function ScreensPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Screens</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            Whole pages with their steps, errors and waits. The ones in the look of Plain are built from the blocks, and together they are one small app. The others each have a look of their own.
          </p>
        </div>
        <div className="flex min-w-0 max-w-full flex-col items-start gap-2">
          <Command value="npx shadcn@latest add @plain/overview-screen" />
          <RegistryFirst />
        </div>
      </header>

      <Jump
        items={[
          ...SCREEN_CATEGORIES.map((c) => ({ href: `#${c.id}`, label: c.label, count: screensIn(c.id).length })),
          ...PRO_SETS.map((set) => ({ href: `#${set.id}`, label: set.label, count: set.screens.length, pro: true })),
          ...PRO_PRODUCTS.map((product) => ({ href: `#${product.slug}`, label: product.title, count: partsOfKind(product, "screen").length, pro: true })),
        ]}
      />

      {SCREEN_CATEGORIES.map((c) => (
        <section key={c.id} aria-labelledby={c.id} className="mt-14">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id={c.id} className="scroll-mt-8 text-[19px] font-semibold tracking-[-0.015em]">
              {c.label}
            </h2>
            <p className="text-[14px] text-ink-2">{c.text}</p>
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-2">
            {screensIn(c.id).map((s) => (
              <FrameCard key={s.name} live={s.name} href={`/screens/${s.name}`} pictures={cardShots(s.name, s)} title={s.title} description={s.description} mode={s.mode} />
            ))}
          </div>
        </section>
      ))}

      {PRO_SETS.map((set) => (
        <ProGroupSection key={set.id} id={set.id} title={set.label} text={set.text} all={`/products/${set.id}`} columns={2}>
          {set.screens.map((screen) => (
            <ProCard key={screen.name} href={`/screens/${screen.name}`} title={screen.title} description={screen.description} pictures={picturesOf(screen.name)} mode={screen.mode} />
          ))}
        </ProGroupSection>
      ))}
      <ProParts kind="screen" />
    </div>
  );
}
