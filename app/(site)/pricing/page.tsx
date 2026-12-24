import type { Metadata } from "next";

import { Cta } from "@/components/site/cta";
import { Faq, type QA } from "@/components/site/faq";
import { Heading, PageHeader } from "@/components/site/frame";
import { PricingCards } from "@/components/site/pricing";
import { Section } from "@/components/site/section";
import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { SCREEN_COUNT } from "@/lib/screens";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Plain is free. The components, the blocks and the screens cost nothing. Plain Pro, with complete starter apps, comes later.",
};

const ROADMAP: { status: "done" | "next" | "later"; title: string; text: string }[] = [
  { status: "done", title: "Tokens", text: "Colour, size, radius and density in one file." },
  { status: "done", title: `${COUNT} components`, text: "Actions, forms, overlays, navigation, and data and layout. Each has a page with its code and props." },
  { status: "done", title: "MCP server", text: "Coding agents look up, install and use every component, from one URL." },
  { status: "done", title: "App shell", text: "One sidebar and page in four layouts: Flat, Inset, Floating and Island, expanded or collapsed to an icon rail." },
  { status: "done", title: `${BLOCK_COUNT} blocks`, text: "Parts of an app, free like the components: sign in, settings, billing, analytics, a chat with an agent and more." },
  { status: "done", title: `${SCREEN_COUNT} screens`, text: "Whole pages built from the blocks, and free too: an overview, an inbox, issues, a board, a calendar, projects, settings, plans, a chat with an agent, sign in, onboarding and more." },
  { status: "next", title: "More screens", text: "The pages an app needs after those. Free as well." },
  { status: "later", title: "Pro", text: "Complete starter apps as a paid add-on, with routing, sign in and a database set up. No price or date yet." },
];

const LABEL = { done: "Shipped", next: "Next", later: "Later" } as const;

const FAQ: QA[] = [
  { q: "Is the free kit really free?", a: "Yes. Every component, block and screen, and the token file, install with the shadcn CLI at no cost." },
  { q: "When does Pro come out?", a: "There is no date yet. The roadmap above shows the order." },
  { q: "Will Pro change the free components?", a: "No. The starter apps are built from the same components, blocks and screens, on the same token file." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader label="Pricing" title="Free to start." text="The kit on this site costs nothing. Complete starter apps come later as Plain Pro." />
      <Section first className="pt-0 sm:pt-0">
        <p className="w-[640px] text-right">A row that is too wide</p>
        <PricingCards />
      </Section>
      <Section id="roadmap">
        <Heading title="What's next." detail="Shipped work first, then the order the rest arrives in." />
        <ol className="mt-10 grid">
          {ROADMAP.map((r) => (
            <li key={r.title} className="grid items-start gap-2 border-t border-line py-5 sm:grid-cols-[120px_200px_1fr] sm:gap-6">
              <span className="flex items-center gap-2 text-[13px] text-ink-2 sm:h-6">
                <span
                  className={
                    r.status === "done" ? "size-2 rounded-full bg-ok" : r.status === "next" ? "size-2 rounded-full bg-warn" : "size-2 rounded-full border border-ink-3"
                  }
                />
                {LABEL[r.status]}
              </span>
              <span className="text-[15px] leading-6 font-medium">{r.title}</span>
              <span className="text-[14.5px] leading-relaxed text-ink-2">{r.text}</span>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="faq" inner="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Heading title="Questions." detail="About price and what comes next." className="lg:sticky lg:top-24 lg:self-start" />
        <Faq items={FAQ} />
      </Section>
      <Cta />
    </>
  );
}
