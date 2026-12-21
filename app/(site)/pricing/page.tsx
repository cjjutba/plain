import type { Metadata } from "next";

import { Cta } from "@/components/site/cta";
import { Faq, type QA } from "@/components/site/faq";
import { Heading, PageHeader, Section } from "@/components/site/frame";
import { PricingCards } from "@/components/site/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Plain is free. Plain Pro, with full screens and blocks, comes after the app shell.",
};

const ROADMAP: { status: "done" | "next" | "later"; title: string; text: string }[] = [
  { status: "done", title: "Tokens", text: "Colour, size, radius, accent and density in one file." },
  { status: "done", title: "13 components", text: "Button, input, textarea, label, select, checkbox, switch, badge, avatar, tooltip, dropdown menu, dialog, tabs." },
  { status: "next", title: "App shell", text: "One sidebar and page in four layouts: Flat, Inset, Floating and Island, expanded or collapsed to an icon rail." },
  { status: "later", title: "Screens", text: "List, settings, AI start and overview, built from the shell and the components." },
  { status: "later", title: "Blocks", text: "The parts of those screens, split out so you can build your own." },
];

const LABEL = { done: "Shipped", next: "Next", later: "Later" } as const;

const FAQ: QA[] = [
  { q: "Is the free kit really free?", a: "Yes. Everything on the components and tokens pages installs with the shadcn CLI at no cost." },
  { q: "When does Pro come out?", a: "After the app shell ships. The roadmap above shows the order." },
  { q: "Will Pro change the free components?", a: "No. Pro screens are built from the same 13 components and the same token file, so they drop into a free install." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader label="Pricing" title="Free to start." text="The kit on this site costs nothing. Full screens and blocks come later as Plain Pro." />
      <Section>
        <PricingCards />
      </Section>
      <Section id="roadmap">
        <Heading title="What's next." detail="Shipped work first, then the order the rest arrives in." />
        <ol className="mt-10 grid">
          {ROADMAP.map((r) => (
            <li key={r.title} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[120px_200px_1fr] sm:gap-6">
              <span className="flex items-center gap-2 text-[13px] text-ink-2">
                <span
                  className={
                    r.status === "done" ? "size-2 rounded-full bg-ok" : r.status === "next" ? "size-2 rounded-full bg-warn" : "size-2 rounded-full border border-ink-3"
                  }
                />
                {LABEL[r.status]}
              </span>
              <span className="text-[15px] font-medium">{r.title}</span>
              <span className="text-[14.5px] leading-relaxed text-ink-2">{r.text}</span>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="faq" className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Heading title="Questions." detail="About price and what comes next." className="lg:sticky lg:top-24 lg:self-start" />
        <Faq items={FAQ} />
      </Section>
      <Cta />
    </>
  );
}
