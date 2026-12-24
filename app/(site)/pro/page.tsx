import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Heading, PageHeader } from "@/components/site/frame";
import { PricingCards } from "@/components/site/pricing";
import { SetGrid } from "@/components/site/products";
import { Section } from "@/components/site/section";
import { Skills } from "@/components/site/skills";
import { Tour } from "@/components/site/tour";
import { Button } from "@/components/ui/button";
import { PRICE } from "@/lib/pricing";
import { PRO_PRODUCTS, PRO_SCREENS, PRO_SETS } from "@/lib/pro";
import { tourOf } from "@/lib/tour";

export const metadata: Metadata = {
  title: "Plain Pro",
  description: `A whole AI assistant app as React code and ${PRO_SETS.length} sets of screens, for $${PRICE.full} once. Look inside every page before it goes on sale.`,
};

const GET = [
  ["The pages connect", "Sign up leads to the app, and the app to billing."],
  ["The hard states are done", "Failed cards, wrong codes and empty lists."],
  ["The files are yours", "Change the words, the colours or all of it."],
];

export default function ProPage() {
  return (
    <>
      <PageHeader label="Plain Pro" title="Spend your time on your idea." text={`A whole AI app and ${PRO_SCREENS.length} more screens, with the code.`}>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild size="lg">
            <Link href="/products">
              See what is in it
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#price">${PRICE.full} once</Link>
          </Button>
        </div>
      </PageHeader>

      {PRO_PRODUCTS.map((product, n) => (
        <Section key={product.slug} first={n === 0} className={n === 0 ? "pt-8 sm:pt-10" : undefined}>
          <Heading title={`The ${product.title}, page by page.`} />
          <div className="mt-7">
            <Tour name={product.title} stops={tourOf(product)} />
          </div>
        </Section>
      ))}

      <Section>
        <dl className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {GET.map(([title, text]) => (
            <div key={title}>
              <dt className="text-[17px] font-semibold tracking-[-0.015em]">{title}</dt>
              <dd className="mt-1.5 max-w-[46ch] text-[15px] leading-relaxed text-pretty text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <Heading title="Screens for the hard parts." />
        <SetGrid className="mt-10" />
      </Section>

      <Section id="skills">
        <Skills />
      </Section>

      <Section id="price">
        <Heading title="One price for all of it." className="mb-10" />
        <PricingCards />
      </Section>
    </>
  );
}
