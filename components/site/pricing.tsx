import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { CheckIcon } from "@/components/icons/check";
import { BuyForm } from "@/components/site/account/buy";
import { ProBadge } from "@/components/site/pro-badge";
import { Button } from "@/components/ui/button";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { MARK } from "@/components/blocks/plain-mark";
import { ON_SALE, PRICE } from "@/lib/pricing";
import { PRO_COUNT, PRO_PRODUCTS } from "@/lib/pro";
import { SCREEN_COUNT } from "@/lib/screens";
import { cn } from "@/lib/utils";

const FREE = [`${SCREEN_COUNT} screens`, `${COUNT} components`, `${ICONS.length} animated icons`, "MCP server for your agent"];

const PRO = [
  `${PRO_PRODUCTS.length} whole products`,
  `${PRO_COUNT.screens} more screens`,
  `${PRO_COUNT.blocks} blocks and ${PRO_COUNT.components} components`,
  "Four skills for your agent",
];

function Plan({ name, was, price, per, note, points, children, className, checks = "text-ink-2", short }: { name: React.ReactNode; /** The price after this one, crossed out. */ was?: number; price: number; per?: string; note: string; points: string[]; children: React.ReactNode; className?: string; checks?: string; /** On the home page: under a heading of its own, and in its lighter type. */ short?: boolean }) {
  const Name = short ? "h3" : "h2";
  return (
    <li className={cn("relative flex flex-col overflow-hidden rounded-composer border p-7", !short && "lg:min-h-[500px]", className)}>
      <Name className={cn("flex h-7 items-center gap-2 text-[17px]", short ? "font-medium" : "font-semibold")}>{name}</Name>
      <p className="mt-6 flex h-[60px] items-baseline gap-2.5 tabular-nums">
        {was && (
          <s className="text-[26px] font-medium tracking-[-0.02em] opacity-75">
            <span className="sr-only">Full price </span>${was}
          </s>
        )}
        <span className={cn("leading-none tracking-[-0.04em]", short ? "text-[52px] font-medium" : "text-[60px] font-semibold")}>${price}</span>
        {per && <span className="text-[16px]">{per}</span>}
      </p>
      <p className="mt-3 text-[14.5px]">{note}</p>
      <ul className="mt-7 mb-9 grid gap-3">
        {points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[15px] leading-snug">
            <CheckIcon className={cn("mt-0.5 size-4 shrink-0", checks)} />
            {point}
          </li>
        ))}
      </ul>
      <div className="mt-auto">{children}</div>
    </li>
  );
}

/** The button of a paid card. It leads to the checkout only where accounts are on, and to Pro anywhere else. Someone who has Pro gets the way to their plan. */
function Get({ plan, className, under }: { plan: "once" | "yearly"; className?: string; under?: string }) {
  const look = cn("h-12 w-full text-[15px]", className);
  return (
    <>
      {ACCOUNTS_ON ? (
        <BuyForm plan={plan} className="pro:hidden">
          <Button type="submit" variant="secondary" className={look}>
            {plan === "once" ? "Unlock Pro once" : "Unlock Pro yearly"}
            <ArrowRightIcon />
          </Button>
        </BuyForm>
      ) : (
        <Button asChild variant="secondary" className={cn(look, "pro:hidden")}>
          <Link href="/pro">
            Look inside Pro
            {plan === "once" && <ArrowRightIcon />}
          </Link>
        </Button>
      )}
      <Button asChild variant="secondary" className={cn(look, "not-pro:hidden")}>
        <Link href="/account#pro">See your plan</Link>
      </Button>
      {!ON_SALE && <p className={cn("mt-3.5 text-center text-[13.5px] pro:hidden", under)}>{ACCOUNTS_ON ? "A test. Nothing is charged." : "Not on sale yet"}</p>}
    </>
  );
}

/*
 * Plain, and the two ways to pay for Pro. The one-time card is the one that
 * stands out. It is always in the light tokens, so the blue is the deep one
 * and the words on it are white in both modes. `short` is for the home page: the same
 * prices, with three points each.
 */
export function PricingCards({ short }: { short?: boolean }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      <Plan short={short} name="Plain" price={0} note="Free, also in products you sell." points={short ? [`${SCREEN_COUNT} screens`, `${COUNT} components`, `${ICONS.length} icons`] : FREE} className="border-line">
        <Button asChild variant="secondary" className="h-12 w-full text-[15px]">
          <Link href="/docs/installation">Get started</Link>
        </Button>
        <p className="mt-3.5 text-center text-[13.5px] text-ink-2">No account needed</p>
      </Plan>
      <Plan
        short={short}
        name={
          <>
            Pro, once <span className="rounded-pill border border-current px-2.5 py-0.5 text-[12.5px] font-medium">First {PRICE.earlyBuyers} buyers</span>
          </>
        }
        was={PRICE.full}
        price={PRICE.early}
        per="once"
        note={`Then $${PRICE.full}. Nothing renews.`}
        points={short ? [`${PRO_PRODUCTS.length} whole apps`, `${PRO_COUNT.screens} more screens`, "Every future update"] : [...PRO, "Every future update"]}
        checks="text-brand-ink"
        className="light isolate border-transparent bg-brand text-brand-ink [--focus:var(--brand-ink)]!"
      >
        <svg viewBox="0 0 32 32" aria-hidden className="absolute -right-24 -bottom-10 -z-1 size-[380px] fill-brand-ink opacity-[0.07]">
          <path d={MARK.body} />
          <path d={MARK.stone} />
        </svg>
        <Get plan="once" className="bg-page" />
      </Plan>
      <Plan short={short} name="Pro, yearly" price={PRICE.yearly} per="/ year" note="Renews each year." points={short ? ["Everything in Pro", "Updates while it runs", "Keep the code if you stop"] : ["Everything in Pro", "New products while it runs", "Updates while it runs", "Keep the code if you stop"]} className="border-line">
        <Get plan="yearly" under="text-ink-2" />
      </Plan>
    </ul>
  );
}

type Cell = string | number | boolean;

function Value({ value }: { value: Cell }) {
  if (value === true)
    return (
      <>
        <CheckIcon className="mx-auto size-4" />
        <span className="sr-only">Yes</span>
      </>
    );
  if (value === false)
    return (
      <>
        <span aria-hidden className="mx-auto block h-px w-3 bg-ink-3" />
        <span className="sr-only">No</span>
      </>
    );
  return value;
}

/** What Plain has and what Pro adds, side by side. It fits a phone with no sideways scroll. */
export function PlanTable({ rows }: { rows: { need: string; free: Cell; pro: Cell }[] }) {
  return (
    <table className="mx-auto w-full max-w-[760px] table-fixed text-[15px]">
      <thead>
        <tr>
          <td className="w-1/2" />
          <th scope="col" className="pb-4 font-medium">
            Plain
          </th>
          <th scope="col" className="pb-4 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <span className="max-sm:sr-only">Plain</span> <ProBadge name />
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.need} className="border-t border-line">
            <th scope="row" className="py-3.5 pr-3 text-left font-normal">
              {row.need}
            </th>
            <td className="py-3.5 text-center text-ink-2 tabular-nums">
              <Value value={row.free} />
            </td>
            <td className="py-3.5 text-center tabular-nums">
              <Value value={row.pro} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
