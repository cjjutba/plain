import type { Metadata } from "next";

import { FrameCard } from "@/components/docs/frame-card";
import { ProParts } from "@/components/docs/pro-parts";
import { Command, RegistryFirst } from "@/components/site/copy";
import { BLOCK_CATEGORIES, blocksIn } from "@/lib/blocks";
import { blockSize, cardShots } from "@/lib/shots";

export const metadata: Metadata = {
  title: "Blocks",
  description: "Parts of an app built from Plain components: an app shell, sign in, settings, billing, analytics and a chat with an agent. Installed with the shadcn CLI.",
};

export default function BlocksPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Blocks</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            Parts of an app, built from the components. The CLI copies the block and every component it uses into your repo.
          </p>
        </div>
        <div className="flex min-w-0 max-w-full flex-col items-start gap-2 sm:items-end">
          <Command value="npx shadcn@latest add @plain/app-shell" />
          <RegistryFirst />
        </div>
      </header>

      {/* One grid in category order. The sidebar lists them under the same names. */}
      <div className="mt-12 grid gap-4 xl:grid-cols-2">
        {BLOCK_CATEGORIES.flatMap((c) =>
          blocksIn(c.id).map((b) => (
            <FrameCard key={b.name} live={b.name} href={`/blocks/${b.name}`} pictures={cardShots(b.name, { size: blockSize(b.thumb) })} title={b.title} label={c.label} description={b.description} />
          )),
        )}
      </div>
      <ProParts kind="block" />
    </div>
  );
}
