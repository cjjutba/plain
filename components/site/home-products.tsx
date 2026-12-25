"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ProPicture } from "./pro-picture";

export type HomeProduct = { slug: string; title: string; line: string; href: string; icon: React.ReactNode; /** The page that stands for it, then two more. */ pages: { id: string; title: string; pictures: Pictures }[] };

const follow = ({ light, dark }: Pictures) => ({ light, dark });

/**
 * Every finished product as a list. The one under the mouse or the focus shows its page beside
 * the list, with two more of its pages. On a small screen each has its own small picture.
 */
export function HomeProducts({ products }: { products: HomeProduct[] }) {
  const [at, setAt] = useState(0);
  /* The pictures of the others wait until somebody comes to the list. From then on the next one shows at once. */
  const [used, setUsed] = useState(false);
  /* A mouse on its way to the picture crosses other names, and those stay as they are. */
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(wait.current), []);

  return (
    <div className="grid gap-x-14 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <ul className="-mx-3 grid sm:max-lg:grid-cols-2" onPointerEnter={() => setUsed(true)} onPointerLeave={() => clearTimeout(wait.current)}>
        {products.map((product, n) => (
          <li key={product.slug}>
            <Link
              href={product.href}
              onFocus={() => {
                setUsed(true);
                setAt(n);
              }}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                clearTimeout(wait.current);
                wait.current = setTimeout(() => setAt(n), 70);
              }}
              className={cn("group flex items-center gap-4 rounded-[16px] p-3 transition-colors focus-ring-inset", n === at && "lg:bg-fill")}
            >
              {product.icon}
              <span className="min-w-0 flex-1">
                <span className="block text-[15.5px] leading-snug font-medium">{product.title}</span>
                <span className="mt-0.5 block text-[14px] leading-snug text-pretty text-ink-2">{product.line}</span>
              </span>
              <ArrowRightIcon className={cn("size-4 text-ink-3 opacity-0 max-lg:hidden", n === at && "opacity-100")} />
              <span className="w-24 shrink-0 overflow-hidden rounded-[8px] border border-line bg-fill lg:hidden">
                <ProPicture pictures={follow(product.pages[0].pictures)} alt="" sizes="96px" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="max-lg:hidden">
        <div className="sticky top-24 grid">
          {products.map(
            (product, n) =>
              (n === at || used) && (
                <Link key={product.slug} href={product.href} tabIndex={-1} aria-hidden className={cn("col-start-1 row-start-1 grid grid-cols-2 content-start gap-x-5 gap-y-6", n !== at && "invisible")}>
                  {product.pages.map((page, m) => (
                    <span key={page.id} className={cn(m === 0 && "col-span-2")}>
                      <span className="block aspect-[1440/900] overflow-hidden rounded-card border border-line bg-fill">
                        <ProPicture pictures={follow(page.pictures)} alt="" sizes={m === 0 ? "632px" : "306px"} />
                      </span>
                      <span className="mt-2.5 block text-[14px] text-ink-2">{page.title}</span>
                    </span>
                  ))}
                </Link>
              ),
          )}
        </div>
      </div>
    </div>
  );
}
