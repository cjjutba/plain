import { ProCard } from "@/components/docs/pro-card";
import { A } from "@/components/docs/page";
import { PRO_PRODUCTS, partsOfKind, picturesOf, type ProGroup } from "@/lib/pro";
import { cn } from "@/lib/utils";

/** A group of Pro cards on an overview page, under the free ones. */
export function ProGroupSection({ id, title, all, columns, children }: { id: string; title: string; /** The page of the product they come from. */ all?: string; columns: 2 | 3; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={id} className="scroll-mt-8 text-[19px] font-semibold tracking-[-0.015em]">
          {title}
        </h2>
        {all && (
          <p className="text-[14px] text-ink-2">
            <A href={all}>See all</A>
          </p>
        )}
      </div>
      <div className={cn("mt-5 grid gap-4", columns === 2 ? "xl:grid-cols-2" : "md:grid-cols-2 min-[90rem]:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5")}>{children}</div>
    </section>
  );
}

/** The components, blocks or screens of every Pro product. */
export function ProParts({ kind }: { kind: ProGroup["kind"] }) {
  return PRO_PRODUCTS.map((product) => (
    <ProGroupSection key={product.slug} id={product.slug} title={product.title} all={`/products/${product.slug}`} columns={kind === "component" ? 3 : 2}>
      {partsOfKind(product, kind).map((part) => (
        <ProCard key={part.name} part={kind !== "screen"} href={`/products/${product.slug}/${part.slug}`} title={part.title} pictures={picturesOf(part.name)} />
      ))}
    </ProGroupSection>
  ));
}
