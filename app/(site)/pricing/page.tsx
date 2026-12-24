import type { Metadata } from "next";

import { Cta } from "@/components/site/cta";
import { Faq, type QA } from "@/components/site/faq";
import { Heading, PageHeader } from "@/components/site/frame";
import { PricingCards } from "@/components/site/pricing";
import { ProBadge } from "@/components/site/pro-badge";
import { Section } from "@/components/site/section";
import { PRICE } from "@/lib/pricing";
import { PRO_SETS } from "@/lib/pro";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Plain is free. Plain Pro has a whole product and ${PRO_SETS.length} sets of screens, for $${PRICE.full} once, or $${PRICE.early} for the first ${PRICE.earlyBuyers} buyers. It is not on sale yet.`,
};

/* What the free kit has for the same job as a Pro set. */
const FREE_FOR: Record<string, string> = {
  billing: "A plans screen and billing blocks",
  booking: "Calendars and a date picker",
  studio: "An AI chat",
  console: "Code editor, data grid, diff, JSON tree and log",
};

/* What someone needs, and where it is. */
const NEEDS: { need: string; free?: string; pro?: string }[] = [
  { need: "Sign up and sign in", free: "Whole flows in several looks", pro: "In the look of the app" },
  { need: "Onboarding", free: "Whole flows in several looks", pro: "In the look of the app" },
  { need: "The pages behind the login", free: "Workspace screens", pro: "A whole AI assistant app" },
  ...PRO_SETS.map((set) => ({ need: set.label, free: FREE_FOR[set.id], pro: `${set.screens.length} screens` })),
  { need: "Help for your AI agent", free: "An MCP server", pro: "Four skills to design, build and test" },
  { need: "A server, a database and payments", free: "You connect your own", pro: "You connect your own" },
];

const FAQ: QA[] = [
  { q: "Is the free kit really free?", a: "Yes. You may use it in products you sell." },
  { q: "When can I buy Pro?", a: "Not yet, and there is no date." },
  { q: "Is it a subscription?", a: `No. You pay $${PRICE.full} once. The first ${PRICE.earlyBuyers} buyers pay $${PRICE.early}.` },
  { q: "Does Pro come with a server?", a: "No. It is the interface. You connect your own accounts, database, payments and emails." },
  { q: "Which agents do the skills work with?", a: "We tested Claude Sonnet 5.6 and Claude Haiku 5.5. Other agents may work." },
  { q: "Can I buy only the app or one set?", a: "Not for now. Pro is one offer." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing" text="The kit is free. Pro is one payment." />
      <Section first className="pt-0 sm:pt-0">
        <PricingCards />
      </Section>
      <Section id="compare">
        <Heading title="What you get." />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed text-left text-[14.5px] leading-relaxed">
            <thead>
              <tr className="text-[13.5px]">
                <th scope="col" className="w-[30%] py-3 pr-6 font-medium">
                  You need
                </th>
                <th scope="col" className="py-3 pr-6 font-medium">
                  Plain
                </th>
                <th scope="col" className="py-3 font-medium">
                  <span className="flex items-center gap-2">
                    Plain <ProBadge />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {NEEDS.map((row) => (
                <tr key={row.need} className="border-t border-line align-top">
                  <th scope="row" className="py-4 pr-6 font-medium">
                    {row.need}
                  </th>
                  <td className="py-4 pr-6 text-ink-2">{row.free ?? "No"}</td>
                  <td className="py-4 text-ink-2">{row.pro ?? "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="faq" inner="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Heading title="Questions." className="lg:sticky lg:top-24 lg:self-start" />
        <Faq items={FAQ} />
      </Section>
      <Cta />
    </>
  );
}
