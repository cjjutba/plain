import type { Metadata } from "next";

import { PreviewCard } from "@/components/docs/preview-card";
import { Jump } from "@/components/docs/jump";
import { ProParts } from "@/components/docs/pro-parts";
import { Command, RegistryFirst } from "@/components/site/copy";
import { CATEGORIES, COUNT, byCategory } from "@/lib/catalog";
import { PRO_PRODUCTS, partsOfKind } from "@/lib/pro";

export const metadata: Metadata = {
  title: "Components",
  description: `${COUNT} React components, white and black with one accent colour. Open one for its live preview, code, props and install command.`,
};

export default function ComponentsPage() {
  return (
    <div className="px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Components</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            {COUNT} React components. Install one, and the file is yours.
          </p>
        </div>
        <div className="flex min-w-0 max-w-full flex-col items-start gap-2 sm:items-end">
          <Command value="npx shadcn@latest add @plain/button" />
          <RegistryFirst />
        </div>
      </header>

      <Jump
        items={[
          ...CATEGORIES.map((c) => ({ href: `#${c.id}`, label: c.label, count: byCategory(c.id).length })),
          ...PRO_PRODUCTS.map((product) => ({ href: `#${product.slug}`, label: product.title, count: partsOfKind(product, "component").length, pro: true })),
        ]}
      />

      {CATEGORIES.map((c, group) => (
        <section key={c.id} aria-labelledby={c.id} className="mt-14">
          <h2 id={c.id} className="scroll-mt-8 text-[19px] font-semibold tracking-[-0.015em]">
            {c.label}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 min-[90rem]:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5">
            {byCategory(c.id).map((item, n) => (
              <PreviewCard key={item.name} now={group === 0 && n < 3} name={item.name} title={item.title} />
            ))}
          </div>
        </section>
      ))}
      <ProParts kind="component" />
    </div>
  );
}
