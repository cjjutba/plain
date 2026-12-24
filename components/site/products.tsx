import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { Button } from "@/components/ui/button";
import { PRO_SETS, flowSlug, picturesOf, type ProProduct } from "@/lib/pro";
import { cn } from "@/lib/utils";

/** A whole product with a large picture and the flows in it. */
export function ProductFeature({ product, facts }: { product: ProProduct; facts: string }) {
  const home = `/products/${product.slug}`;
  return (
    <article>
      <Link href={home} tabIndex={-1} aria-hidden className="block overflow-hidden rounded-card border border-line shadow-card transition-colors hover:border-line-strong">
        <ProPicture pictures={picturesOf(product.cover)} sizes="(min-width: 1200px) 1088px, calc(100vw - 40px)" alt="" />
      </Link>
      <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[clamp(24px,2.8vw,34px)] leading-[1.15] font-semibold tracking-[-0.025em]">{product.title}</h2>
            <ProBadge className="h-6 px-2.5 text-[12.5px]" />
          </div>
          <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">{product.description}</p>
          <p className="mt-2 text-[14.5px] text-ink-2">{facts}.</p>
          <Button asChild size="lg" className="mt-6">
            <Link href={home}>
              Look inside
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
        <ul aria-label={`Flows in ${product.title}`} className="flex flex-wrap content-start gap-1.5 lg:pt-1.5">
          {product.flows.map((flow) => (
            <li key={flow.id}>
              <Link href={`${home}/${flowSlug(flow)}`} className="inline-flex h-9 items-center rounded-pill bg-fill px-4 text-[14px] transition-colors hover:bg-hover focus-ring">
                {flow.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** The Pro sets, each with a picture of one of its screens. */
export function SetGrid({ className }: { className?: string }) {
  return (
    <ul className={cn("grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {PRO_SETS.map((set) => {
        const cover = set.screens.find((screen) => screen.name === set.cover)!;
        return (
          <li key={set.id} className="group relative min-w-0">
            <div className="overflow-hidden rounded-card border border-line transition-colors group-hover:border-ink-3">
              <ProPicture pictures={picturesOf(cover.name)} mode={cover.mode} sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, calc(100vw - 40px)" alt="" />
            </div>
            <h3 className="mt-3.5 flex items-center gap-2 text-[16px] font-medium">
              <Link href={`/products/${set.id}`} className="outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
                {set.label}
              </Link>
              <ProBadge />
            </h3>
            <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">
              {set.screens.length} screens. {set.text}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
