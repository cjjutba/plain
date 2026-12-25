import { ProCard } from "@/components/docs/pro-card";
import { A } from "@/components/docs/page";
import { ProBadge } from "@/components/site/pro-badge";
import { PRO_PRODUCTS, partsOfKind, picturesOf } from "@/lib/pro";

/** The components of every Pro product, under the free ones. */
export function ProParts() {
  return PRO_PRODUCTS.map((product) => (
    <section key={product.slug} aria-labelledby={product.slug} className="mt-14">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={product.slug} className="scroll-mt-8 text-[19px] font-semibold tracking-[-0.015em]">
          {product.title}
        </h2>
        <ProBadge className="self-center" />
        <p className="text-[14px] text-ink-2">
          <A href={`/products/${product.slug}`}>See all</A>
        </p>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 min-[90rem]:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5">
        {partsOfKind(product, "component").map((part) => (
          <ProCard key={part.name} part href={`/products/${product.slug}/${part.slug}`} title={part.title} pictures={picturesOf(part.name)} />
        ))}
      </div>
    </section>
  ));
}
