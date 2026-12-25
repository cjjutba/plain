"use client";

import { useState } from "react";
import Link from "next/link";
import { Tabs } from "radix-ui";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ScreenPicture } from "./screen-picture";

export type HomeProduct = { slug: string; title: string; line: string; href: string; pictures: Pictures };

const SIZES = "(min-width: 1200px) 1088px, 94vw";

function Page({ pictures: { light, dark, phone } }: { pictures: Pictures }) {
  if (!light || !dark) return <ScreenPicture wide={(light ?? dark)!} phone={phone} sizes={SIZES} className="block" />;
  return (
    <>
      <ScreenPicture wide={light} phone={phone} sizes={SIZES} className="block dark:hidden" />
      <ScreenPicture wide={dark} phone={phone} sizes={SIZES} className="hidden dark:block" />
    </>
  );
}

/** The names of the finished products as large text, and one large picture of the one that is picked. */
export function HomeProducts({ products }: { products: HomeProduct[] }) {
  const [open, setOpen] = useState(products[0].slug);
  /* The pictures of the others wait until somebody comes to the names. From then on the next one shows at once. */
  const [used, setUsed] = useState(false);

  return (
    <Tabs.Root value={open} onValueChange={setOpen}>
      {/* Radix focuses a tab by script on a press, and the browser then draws the outline that is for the keyboard. So a press picks the tab here, and the browser moves the focus. */}
      <Tabs.List onMouseDownCapture={(event) => event.stopPropagation()} aria-label="Finished apps" onPointerEnter={() => setUsed(true)} onFocus={() => setUsed(true)} className="-mx-1.5 flex flex-wrap gap-x-2.5 sm:gap-x-4">
        {products.map((product) => (
          <Tabs.Trigger
            key={product.slug}
            value={product.slug}
            onClick={() => setOpen(product.slug)}
            className="rounded-[8px] px-1.5 py-1.5 text-[19px] leading-snug tracking-[-0.02em] text-ink-3 transition-colors hover:text-ink focus-ring data-[state=active]:text-ink sm:py-1 sm:text-[26px] sm:tracking-[-0.025em]"
          >
            {product.title.replace(/ app$/, "")}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <div className="mt-7 grid sm:mt-10">
        {products.map((product) => {
          const on = product.slug === open;
          return (
            <Tabs.Content key={product.slug} value={product.slug} forceMount tabIndex={-1} className={cn("col-start-1 row-start-1 min-w-0", !on && "invisible")}>
              {(on || used) && (
                <Link href={product.href} className="group block rounded-card focus-ring">
                  <span className="block aspect-[4/5] overflow-hidden rounded-card border border-line bg-fill sm:aspect-[1440/900]">
                    <Page pictures={product.pictures} />
                  </span>
                  <span className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1.5 text-[16px] sm:mt-5 sm:text-[17px]">
                    <span className="text-ink-2">{product.line}</span>
                    <span className="flex items-center gap-1.5 font-medium">
                      See the {product.title.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase())}
                      <ArrowRightIcon className="size-4" />
                    </span>
                  </span>
                </Link>
              )}
            </Tabs.Content>
          );
        })}
      </div>
    </Tabs.Root>
  );
}
