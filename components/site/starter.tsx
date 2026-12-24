import { BlockFrame } from "@/components/docs/block-frame";
import { CheckIcon } from "@/components/icons/check";
import { ProBadge } from "@/components/site/pro-badge";

/* The app at the root of Plain Pro. Keep this in step with its README. */
const PARTS = ["Landing page and pricing", "Sign up, sign in and a new password", "Onboarding", "Invoices, clients and reminders", "Settings and plans with limits", "Payments and emails"];

/** Owed as a starter app. The frame is the free demo of the same product, so nothing of the starter is sent. */
export function Starter() {
  return (
    <article>
      <div className="overflow-hidden rounded-card border border-line shadow-card">
        <BlockFrame name="owed" src="/apps/owed/overview?demo" title="Owed, the demo" height={760} />
      </div>
      <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[clamp(24px,2.8vw,34px)] leading-[1.15] font-semibold tracking-[-0.025em]">Owed starter app</h2>
            <ProBadge className="h-6 px-2.5 text-[12.5px]" />
          </div>
          <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">Not only the pages, but also the server behind them. Invoices for freelancers, with a database, accounts, payments and emails connected.</p>
          <p className="mt-2 max-w-[52ch] text-[14.5px] leading-relaxed text-ink-2">Above is the demo of the same product, so press anything. It keeps what you change in your browser.</p>
        </div>
        <ul className="grid content-start gap-x-6 gap-y-3 sm:grid-cols-2 lg:pt-1.5">
          {PARTS.map((part) => (
            <li key={part} className="flex items-center gap-2.5 text-[15px]">
              <CheckIcon className="size-4 shrink-0 text-ok-ink" />
              {part}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
