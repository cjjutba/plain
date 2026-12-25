import type { Metadata } from "next";
import { Suspense } from "react";

import { BuyNotice } from "@/components/site/account/buy";
import { Faq, type QA } from "@/components/site/faq";
import { COLUMN } from "@/components/site/frame";
import { Inside } from "@/components/site/inside";
import { PlanTable, PricingCards } from "@/components/site/pricing";
import { Section } from "@/components/site/section";
import { ACCOUNTS_ON } from "@/lib/accounts";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { MCP_CLIENTS } from "@/lib/mcp-clients";
import { PRICE } from "@/lib/pricing";
import { PRO_COUNT, PRO_PRODUCTS, PRO_SETS, picturesOf } from "@/lib/pro";
import { SCREEN_COUNT } from "@/lib/screens";
import { tourOf } from "@/lib/tour";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Plain is free. Plain Pro is $${PRICE.full} once, or $${PRICE.early} for the first ${PRICE.earlyBuyers} buyers, or $${PRICE.yearly} a year. It is not on sale yet.`,
};

const [FIRST] = PRO_PRODUCTS;
/* One product shows its pages. With more, each product shows its cover. */
const PRODUCT =
  PRO_PRODUCTS.length === 1
    ? { title: FIRST.title, text: "A whole product, from sign up to billing.", href: `/products/${FIRST.slug}`, stops: tourOf(FIRST, ["ask", "sign-in", "pictures", "projects", "upgrade", "settings"]) }
    : {
        title: `${PRO_PRODUCTS.length} whole products`,
        text: "Each with every page it needs.",
        href: "/products",
        stops: PRO_PRODUCTS.map((one) => ({ id: one.slug, title: one.title, text: one.description, href: `/products/${one.slug}`, pictures: picturesOf(one.cover) })),
      };

const AGENTS = ["claude-code", "codex", "grok-build", "gemini", "vscode"];
const CLIENTS = AGENTS.flatMap((id) => {
  const client = MCP_CLIENTS.find((one) => one.id === id);
  const code = client?.blocks.find((block) => block.name === "terminal")?.code;
  return client && code ? { id, label: client.label, code } : [];
});

const SETS = PRO_SETS.map((set) => ({ id: set.id, label: set.label, pictures: picturesOf(set.cover) }));

const ROWS = [
  { need: "Sign up and onboarding", free: true, pro: true },
  { need: "Workspace screens", free: true, pro: true },
  { need: "Screens", free: SCREEN_COUNT, pro: SCREEN_COUNT + PRO_COUNT.screens },
  { need: "Blocks", free: false, pro: PRO_COUNT.blocks },
  { need: "Components", free: COUNT, pro: COUNT + PRO_COUNT.components },
  { need: "Animated icons", free: ICONS.length, pro: ICONS.length },
  { need: "MCP server", free: true, pro: true },
  { need: "Whole products", free: false, pro: PRO_PRODUCTS.length },
  { need: "Skills for your agent", free: false, pro: 4 },
];

const FAQ: QA[] = [
  { q: "When can I buy Pro?", a: "Not yet, and there is no date." },
  { q: "Yearly or once?", a: "Both have everything in Pro. Yearly costs less today. Once costs less than two years of it, and nothing renews." },
  { q: "What happens if I stop paying yearly?", a: "You keep the code you have. New products and updates stop." },
  { q: "Is the free kit really free?", a: "Yes. You may use it in products you sell." },
  { q: "Does Pro come with a server?", a: "No. It is the interface. You connect your own accounts, database, payments and emails." },
  { q: "Which agents do the skills work with?", a: "We tested Claude Sonnet 5.6 and Claude Haiku 5.5. Other agents may work." },
];

const TITLE = "text-center text-[clamp(28px,3.6vw,44px)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance";

export default function PricingPage() {
  return (
    <>
      <header className="px-5 pt-14 pb-10 text-center sm:pt-18 sm:pb-12">
        <h1 className="mx-auto text-[clamp(38px,5.4vw,64px)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">Start free. Pay once.</h1>
        <p className="mt-4 text-[17px] text-balance text-ink-2">Or go yearly and pay less today.</p>
      </header>
      <Section first className="pt-0 sm:pt-0" inner={COLUMN}>
        {ACCOUNTS_ON && (
          <Suspense>
            <BuyNotice />
          </Suspense>
        )}
        <PricingCards />
      </Section>
      <Section id="inside" inner={COLUMN}>
        <h2 className={TITLE}>See what you get</h2>
        <div className="mt-10 sm:mt-12">
          <Inside product={PRODUCT} clients={CLIENTS} sets={SETS} screens={PRO_COUNT.screens} />
        </div>
      </Section>
      <Section id="compare">
        <h2 className={TITLE}>Plain and Pro, side by side</h2>
        <div className="mt-10 sm:mt-12">
          <PlanTable rows={ROWS} />
        </div>
      </Section>
      <Section id="faq" className="pb-24 sm:pb-32">
        <h2 className={TITLE}>Questions</h2>
        <div className="mx-auto mt-8 max-w-[760px] sm:mt-10">
          <Faq items={FAQ} />
          <p className="mt-8 text-center text-[15px] text-ink-2">
            Something else?{" "}
            <a href="https://github.com/cjjutba/plain/issues" className="rounded-sm text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink focus-ring">
              Ask on GitHub
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
