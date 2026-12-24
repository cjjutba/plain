"use client";

import { useState } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { Button } from "@/components/ui/button";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

type Page = { id: string; title: string; pictures: Pictures };
export type StageProduct = { slug: string; title: string; line: string; href: string; icon: React.ReactNode; pages: Page[] };

const FADE = "animate-in duration-300 fade-in motion-reduce:animate-none";

/**
 * One product at a time: its name, a few of its pages to pick from, and the page in a window with the
 * phone in front. With more than one, a row of their icons picks the product.
 */
export function Stage({ products }: { products: StageProduct[] }) {
  const [open, setOpen] = useState(0);
  const [at, setAt] = useState(0);
  const product = products[open];
  const page = product.pages[at];
  return (
    <div>
      {products.length > 1 && (
        <div role="group" aria-label="Product to show" className="mb-6 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none] sm:flex-wrap">
          {products.map((one, n) => (
            <button
              key={one.slug}
              type="button"
              aria-pressed={n === open}
              onClick={() => {
                setOpen(n);
                setAt(0);
              }}
              className={cn("flex shrink-0 items-center gap-2.5 rounded-[16px] p-1.5 pr-4 text-[14.5px] text-ink-2 transition-colors hover:text-ink focus-ring", n === open && "bg-fill text-ink")}
            >
              {one.icon}
              {one.title}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[28px] bg-fill lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col p-6 sm:p-9 lg:pr-4">
          {product.icon}
          <h3 className="mt-5 flex items-center gap-2 text-[21px] leading-tight font-semibold tracking-[-0.02em]">
            {product.title}
            <ProBadge />
          </h3>
          <p className="mt-1.5 text-[15.5px] leading-snug text-ink-2">{product.line}</p>
          <div role="group" aria-label={`Page of ${product.title} to show`} className="-mx-3 mt-6 flex gap-0.5 max-lg:overflow-x-auto max-lg:[scrollbar-width:none] lg:flex-col lg:items-start">
            {product.pages.map((one, n) => (
              <button
                key={one.id}
                type="button"
                aria-pressed={n === at}
                onClick={() => setAt(n)}
                className={cn("h-9 shrink-0 rounded-pill px-3.5 text-[15px] text-ink-2 transition-colors hover:text-ink focus-ring-inset", n === at && "bg-raised text-ink shadow-raised")}
              >
                {one.title}
              </button>
            ))}
          </div>
          <Button asChild size="lg" className="mt-7 w-fit lg:mt-auto">
            <Link href={product.href}>
              Look inside
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
        <div className="relative h-[430px] overflow-hidden sm:h-[520px] lg:h-[580px]">
          <div className="absolute top-12 left-6 w-[1040px] overflow-hidden rounded-tl-[16px] border border-line-strong bg-page shadow-pop max-sm:hidden">
            <div key={`${product.slug}-${page.id}`} className={FADE}>
              <ProPicture pictures={{ light: page.pictures.light, dark: page.pictures.dark }} alt={`${page.title} in ${product.title}`} sizes="1040px" />
            </div>
          </div>
          <div className="absolute w-[236px] overflow-hidden rounded-t-[30px] border-[5px] border-b-0 border-ink bg-page shadow-pop max-sm:inset-x-0 max-sm:top-2 max-sm:mx-auto max-sm:w-[270px] sm:right-8 sm:bottom-0 dark:border-line-strong">
            <div key={`${product.slug}-${page.id}`} className={cn("sm:h-[400px]", FADE)}>
              <ProPicture pictures={{ light: page.pictures.phone }} alt={`${page.title} on a phone`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
