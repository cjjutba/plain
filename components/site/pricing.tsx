import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { CheckIcon } from "@/components/icons/check";
import { ProBadge } from "@/components/site/pro-badge";
import { Button } from "@/components/ui/button";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { ON_SALE, PRICE } from "@/lib/pricing";
import { PRO_COUNT, PRO_PRODUCTS, PRO_SETS } from "@/lib/pro";
import { SCREEN_COUNT } from "@/lib/screens";

const FREE = [
  `${SCREEN_COUNT} screens, with whole sign in and onboarding flows`,
  `${BLOCK_COUNT} blocks and ${COUNT} components`,
  `${ICONS.length} animated icons`,
  "Light, dark and two densities from one token file",
  "An MCP server for your coding agent",
];

const PRO = [
  ...PRO_PRODUCTS.map((product) => `The ${product.title.replace(/^[A-Z][a-z]/, (start) => start.toLowerCase())}, from sign up to settings`),
  "The Owed starter app, with accounts, a database, payments and emails",
  `${PRO_COUNT.screens} screens, ${PRO_SETS.length} sets of them included`,
  `${PRO_COUNT.blocks} blocks and ${PRO_COUNT.components} components in the look of the app`,
  "The code of all of it, as files you own",
];

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 grid gap-3 border-t border-line pt-6">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[14.5px] leading-snug">
          <CheckIcon className="mt-px size-4 shrink-0 text-ok-ink" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PricingCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col rounded-card border border-line bg-surface p-7 shadow-card">
        <h2 className="flex h-6 items-center text-[17px] font-semibold">Plain</h2>
        <p className="mt-6 text-[48px] leading-none font-semibold tracking-[-0.03em] tabular-nums">$0</p>
        <p className="mt-2 text-ink-2">Everything on this site without the Pro badge.</p>
        <Points items={FREE} />
        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          <Button asChild size="lg">
            <Link href="/docs/installation">
              Get started
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="/screens">Browse screens</Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-col rounded-card border border-line bg-surface p-7 shadow-card">
        <h2 className="flex h-6 items-center gap-2 text-[17px] font-semibold">
          Plain <ProBadge />
        </h2>
        <p className="mt-6 flex items-baseline gap-2.5">
          <span className="text-[48px] leading-none font-semibold tracking-[-0.03em] tabular-nums">${PRICE.full}</span>
          <span className="text-[16px] text-ink-2">once</span>
        </p>
        <p className="mt-2 text-ink-2">
          <span className="text-ink">${PRICE.early}</span> for the first {PRICE.earlyBuyers} buyers. No subscription.
        </p>
        <Points items={PRO} />
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
          {!ON_SALE && (
            <Button size="lg" disabled>
              Not on sale yet
            </Button>
          )}
          <Button asChild size="lg" variant="ghost">
            <Link href="/products">See what is in it</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
