import Link from "next/link";

import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { PagePicture } from "./page-picture";
import { ProBadge } from "./pro-badge";

export type ShowcaseItem = { href: string; title: string; pictures: Pictures };

/* Ten of them, so the widest window has two full rows. */
const SIZES = "(min-width: 1800px) 584px, (min-width: 768px) 32vw, 46vw";

/** The products as whole pages. The picture is the link, with its name under it. */
export function Showcase({ products, eager = false, className }: { products: ShowcaseItem[]; /** It is at the top of its page, so the first picture loads at once. */ eager?: boolean; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:gap-x-6 lg:gap-y-12 3xl:grid-cols-4", className)}>
      {products.map(({ href, title, pictures }, n) => (
        <li key={href} className="min-w-0">
          <Link href={href} className="block rounded-[14px] focus-ring sm:rounded-card">
            <PagePicture pictures={pictures} sizes={SIZES} eager={eager && n === 0} />
            <span className="mt-2.5 flex items-center gap-2 text-[13.5px] leading-5 text-ink-2 sm:mt-3">
              <span className="truncate">{title}</span>
              <ProBadge small />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
