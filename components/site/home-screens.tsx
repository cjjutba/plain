import Link from "next/link";

import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ProBadge } from "./pro-badge";

export type HomeScreen = { name: string; title: string; pro: boolean; picture: Picture };

/* Where each of the five stands on a computer: the outer two beside the heading, the others under it, and the one in the middle lowest. */
const PLACES = ["lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-16", "lg:col-start-2 lg:row-start-2", "lg:col-start-3 lg:row-start-2 lg:mt-16", "lg:col-start-4 lg:row-start-2", "lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:mt-16"];

/** Five screens at phone size, in the order someone meets them in an app, around the heading. On a phone and a tablet they are a row to swipe. The names are for screen readers only. */
export function HomeScreens({ heading, screens }: { heading: React.ReactNode; screens: HomeScreen[] }) {
  return (
    <div className="lg:grid lg:grid-cols-5 lg:gap-x-5">
      <div className="text-center lg:col-span-3 lg:col-start-2 lg:row-start-1 lg:pb-16">{heading}</div>
      {/* The row goes to both edges of the window, so a cut phone says there is more. A role, because Safari drops the list with `contents`. */}
      <ul role="list" className="-mx-5 mt-8 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:-mx-10 sm:scroll-px-10 sm:gap-4 sm:px-10 lg:contents">
        {screens.map(({ name, title, pro, picture }, n) => (
          <li key={name} className={cn("w-[min(62vw,240px)] shrink-0 snap-start lg:w-auto", PLACES[n])}>
            <Link href={`/screens/${name}`} className="group relative block rounded-[28px] focus-ring">
              <span className="block overflow-hidden rounded-[28px] border border-line bg-fill">
                {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
                <img src={picture.src} width={picture.width} height={picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full transition-[scale] duration-(--motion-slow) ease-plain group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              </span>
              <span className="sr-only">{title}</span>
            </Link>
            {pro && <ProBadge className="mx-auto mt-3 flex w-fit" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
