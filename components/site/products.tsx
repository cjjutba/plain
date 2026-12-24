import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { ScreenPicture } from "@/components/site/screen-picture";
import { Button } from "@/components/ui/button";
import { PRO_SETS, flowSlug, picturesOf, type Picture, type ProProduct } from "@/lib/pro";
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

type Card = { href: string; title: string; text: string; pro?: boolean; wide: Picture; phone: Picture; /** For a screen that follows the mode of the site. */ dark?: { wide: Picture; phone: Picture } };

/* How wide a wide picture is in the grid. A phone gets the other one. */
const SIZES = "(min-width: 1024px) 352px, 50vw";

/** Screens as cards that link to them. Two in a row on a phone, where each shows its phone size. */
export function CardGrid({ cards, className }: { cards: Card[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-3", className)}>
      {cards.map((card) => (
        <li key={card.href} className="group relative min-w-0">
          <div className="aspect-[4/5] overflow-hidden rounded-card border border-line bg-fill transition-colors group-hover:border-ink-3 sm:aspect-[1440/900]">
            <ScreenPicture wide={card.wide} phone={card.phone} sizes={SIZES} className={card.dark ? "dark:hidden" : "block"} />
            {card.dark && <ScreenPicture {...card.dark} sizes={SIZES} className="hidden dark:block" />}
          </div>
          <h3 className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] leading-snug font-medium sm:mt-3.5 sm:text-[16px]">
            <Link href={card.href} className="outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
              {card.title}
            </Link>
            {card.pro && <ProBadge />}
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
    return { href: `/products/${set.id}`, title: set.label, text: `${set.screens.length} screens. ${set.text}`, pro: true, wide: pictures[cover.mode]!, phone: pictures.phone! };
  });
  return <CardGrid cards={cards} className={className} />;
}
