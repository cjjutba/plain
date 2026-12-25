import Link from "next/link";

import { ProBadge } from "@/components/site/pro-badge";
import { ScreenPicture } from "@/components/site/screen-picture";
import { PRO_SETS, picturesOf, type Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

type Card = { href: string; title: string; text: string; pro?: boolean; wide: Picture; phone: Picture; /** For a screen that follows the mode of the site. */ dark?: { wide: Picture; phone: Picture } };

/* How wide a wide picture is in the grid. A phone gets the other one. */
const SIZES = "(min-width: 1024px) 352px, 50vw";

/** Screens as cards that link to them. Two in a row on a phone, where each shows its phone size. */
export function CardGrid({ cards, className }: { cards: Card[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3", className)}>
      {cards.map((card) => (
        <li key={card.href} className="relative min-w-0">
          <div className="aspect-[4/5] overflow-hidden rounded-card border border-line bg-fill sm:aspect-[1440/900]">
            <ScreenPicture wide={card.wide} phone={card.phone} sizes={SIZES} className={card.dark ? "dark:hidden" : "block"} />
            {card.dark && <ScreenPicture {...card.dark} sizes={SIZES} className="hidden dark:block" />}
          </div>
          <h3 className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] leading-snug font-medium sm:mt-3.5 sm:text-[16px]">
            <Link href={card.href} className="outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
              {card.title}
              {card.pro && <ProBadge small className="relative z-1 ms-2 align-middle" />}
            </Link>
          </h3>
          <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2 max-sm:hidden">{card.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** The Pro sets, each with a picture of one of its screens. */
export function SetGrid({ className }: { className?: string }) {
  const cards = PRO_SETS.map((set): Card => {
    const cover = set.screens.find((screen) => screen.name === set.cover)!;
    const pictures = picturesOf(cover.name);
    return { href: `/screens/${set.id}`, title: set.label, text: `${set.screens.length} screens. ${set.text}`, pro: true, wide: pictures[cover.mode]!, phone: pictures.phone! };
  });
  return <CardGrid cards={cards} className={className} />;
}
