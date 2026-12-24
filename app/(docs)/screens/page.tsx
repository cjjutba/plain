import type { Metadata } from "next";

import { FrameCard } from "@/components/docs/frame-card";
import { Command, RegistryFirst } from "@/components/site/copy";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";

export const metadata: Metadata = {
  title: "Screens",
  description: "Whole pages built from Plain blocks: an overview, an issue list, a board, a calendar, settings, a chat with an agent, sign in and sign up. Free, installed with the shadcn CLI.",
};

export default function ScreensPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Screens</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            Whole pages, free like the blocks. The ones in the look of Plain are built from the blocks, and together they are one small app. The others are each studied from one real product and have a look of their own.
          </p>
        </div>
        <div className="flex min-w-0 max-w-full flex-col items-start gap-2">
          <Command value="npx shadcn@latest add @plain/overview-screen" />
          <RegistryFirst />
        </div>
      </header>

      <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-1.5">
        {SCREEN_CATEGORIES.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="inline-flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring"
          >
            {c.label}
            <span className="font-mono text-[11.5px] text-ink-2 tabular-nums">{screensIn(c.id).length}</span>
          </a>
        ))}
      </nav>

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
              <FrameCard key={s.name} href={`/screens/${s.name}`} name={s.name} title={s.title} description={s.description} width={1280} mode={s.mode} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
