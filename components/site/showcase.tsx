import Link from "next/link";

import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { PagePicture } from "./page-picture";
import { ProBadge } from "./pro-badge";

export type ShowcaseItem = { href: string; title: string; pictures: Pictures; /** A few words under its name. */ note?: string };

/* Ten of them, so the widest window has two full rows. */
const SIZES = "(min-width: 2400px) 20vw, (min-width: 1800px) 24vw, (min-width: 768px) 32vw, 46vw";

/* How much of the last row is left, by how many products are in it. A full row gives the end a row of its own. */
const TWO = ["col-span-2", "col-span-1"];
const THREE = ["md:col-span-3", "md:col-span-2", "md:col-span-1"];

/** The products as whole pages. The picture is the link, with only its name under it. `children` fill what is left of the last row. */
export function Showcase({ products, children }: { products: ShowcaseItem[]; children?: React.ReactNode }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:gap-x-6 lg:gap-y-12 3xl:grid-cols-4 4xl:grid-cols-5">
      {products.map(({ href, title, pictures, note }, n) => (
        <li key={href} className="min-w-0">
          <Link href={href} className="block rounded-[14px] focus-ring sm:rounded-card">
            <PagePicture pictures={pictures} sizes={SIZES} eager={n === 0} />
            <span className="mt-2.5 flex items-center gap-2 text-[13.5px] leading-5 font-medium sm:mt-3 sm:text-[15px]">
              <span className="truncate">{title}</span>
              <ProBadge small />
            </span>
            {note && <span className="mt-0.5 block text-[13.5px] leading-5 text-ink-2">{note}</span>}
          </Link>
        </li>
      ))}
      {children && (
        /* It ends where the pictures beside it do, above their names. Someone who has Pro doesn't see it. */
        <li className={cn("mb-7.5 flex flex-col items-center justify-center rounded-[14px] bg-fill px-5 py-8 text-center sm:mb-8 sm:rounded-card [html[data-member=pro]_&]:hidden", TWO[products.length % 2], THREE[products.length % 3])}>{children}</li>
      )}
    </ul>
  );
}
