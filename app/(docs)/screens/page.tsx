import type { Metadata } from "next";

import { FrameCard } from "@/components/docs/frame-card";
import { Command } from "@/components/site/copy";
import { SCREENS } from "@/lib/screens";

export const metadata: Metadata = {
  title: "Screens",
  description: "Whole pages built from Plain blocks: an overview, an issue list, a board, a calendar, settings, a chat with an agent and sign in. Free, installed with the shadcn CLI.",
};

export default function ScreensPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Screens</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            Whole pages, built from the blocks and free like them. Together they are one small app, and the links in each preview go to the next.
          </p>
        </div>
        <Command value="npx shadcn@latest add @plain/overview-screen" />
      </header>

      {/* In the order someone meets them in an app. The sidebar lists them A to Z. */}
      <div className="mt-12 grid gap-4 xl:grid-cols-2">
        {SCREENS.map((s) => (
          <FrameCard key={s.name} href={`/screens/${s.name}`} name={s.name} title={s.title} description={s.description} width={1280} />
        ))}
      </div>
    </div>
  );
}
