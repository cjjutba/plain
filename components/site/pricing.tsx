import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { CheckIcon } from "@/components/icons/check";
import { CircleDashedIcon } from "@/components/icons/circle-dashed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { SCREEN_COUNT } from "@/lib/screens";

const FREE = ["Tokens for light and dark", `${COUNT} components, each with its code and props`, `${BLOCK_COUNT} blocks, the app shell included`, `${SCREEN_COUNT} screens, each one a whole page`, "Two densities, for reading and for tables", "An MCP server for your coding agent", "Install with the shadcn CLI", "Every future fix and new component"];
const PRO = ["Complete starter apps, ready to run", "Routing, sign in and a database already connected", "Built from the free components, blocks and screens"];

export function PricingCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col rounded-card border border-line bg-surface p-7 shadow-card">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-semibold">Plain</h3>
          <Badge variant="ok" dot="current">
            Available now
          </Badge>
        </div>
        <p className="mt-6 text-[48px] leading-none font-semibold tracking-[-0.03em] tabular-nums">$0</p>
        <p className="mt-2 text-ink-2">The kit you see on this site.</p>
        <ul className="mt-7 grid gap-3 border-t border-line pt-6">
          {FREE.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[14.5px]">
              <CheckIcon className="size-4 shrink-0 text-ok-ink" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-2 pt-1">
          <Button asChild size="lg">
            <Link href="/docs/installation">
              Get started
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="/components">Browse components</Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-col rounded-card border border-dashed border-line bg-page p-7">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-semibold">Plain Pro</h3>
          <Badge>In the works</Badge>
        </div>
        <p className="mt-6 text-[48px] leading-none font-semibold tracking-[-0.03em] text-ink-2">Later</p>
        <p className="mt-2 text-ink-2">Complete starter apps on top of the free kit.</p>
        <ul className="mt-7 grid gap-3 border-t border-line pt-6">
          {PRO.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[14.5px] text-ink-2">
              <CircleDashedIcon className="size-4 shrink-0 text-ink-3" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-auto pt-8 text-[13px] text-ink-2">No price or date yet.</p>
      </div>
    </div>
  );
}
