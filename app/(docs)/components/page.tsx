import type { Metadata } from "next";

import { PreviewCard } from "@/components/docs/preview-card";
import { Command, RegistryFirst } from "@/components/site/copy";
import { CATEGORIES, COUNT, byCategory } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Components",
  description: `${COUNT} React components, white and black with one accent colour. Open one for its live preview, code, props and install command.`,
};

export default function ComponentsPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Components</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            {COUNT} components, each one rendered from the file you install. Open a card for the live preview, the code, the props and the install command.
          </p>
        </div>
        <div className="flex min-w-0 max-w-full flex-col items-start gap-2 sm:items-end">
          <Command value="npx shadcn@latest add @plain/button" />
          <RegistryFirst />
        </div>
      </header>

      <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="inline-flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring"
          >
            {c.label}
            <span className="font-mono text-[11.5px] text-ink-2 tabular-nums">{byCategory(c.id).length}</span>
          </a>
        ))}
      </nav>

      {CATEGORIES.map((c, group) => (
        <section key={c.id} aria-labelledby={c.id} className="mt-14">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id={c.id} className="scroll-mt-8 text-[19px] font-semibold tracking-[-0.015em]">
              {c.label}
            </h2>
            <p className="text-[14px] text-ink-2">{c.text}</p>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {byCategory(c.id).map((item, n) => (
              <PreviewCard key={item.name} now={group === 0 && n < 3} name={item.name} title={item.title} description={item.description} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
