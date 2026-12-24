import type { Metadata } from "next";
import Link from "next/link";

import { countsOf } from "@/components/docs/pro-page";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Heading, PageHeader } from "@/components/site/frame";
import { PricingCards } from "@/components/site/pricing";
import { SetGrid } from "@/components/site/products";
import { Section } from "@/components/site/section";
import { Skills } from "@/components/site/skills";
import { Tour } from "@/components/site/tour";
import { Button } from "@/components/ui/button";
import { PRICE } from "@/lib/pricing";
import { PRO_COUNT, PRO_PRODUCTS, PRO_SETS } from "@/lib/pro";
import { tourOf } from "@/lib/tour";

export const metadata: Metadata = {
  title: "Plain Pro",
  description: `A whole AI assistant app as React code and ${PRO_SETS.length} sets of screens, for $${PRICE.full} once or $${PRICE.yearly} a year. Look inside every page before it goes on sale.`,
};

const GET = [
  ["A place to start from", "Sign up leads to onboarding, onboarding to the app, and the app to billing. The pages already know each other."],
  ["The parts nobody shows", "The wrong code, the card that fails, the empty list, the cancelled plan. They are drawn and written."],
  ["Files that are yours", "The code goes into your project. Change the words, the colours or all of it."],
];

export default function ProPage() {
  return (
    <>
      <PageHeader label="Plain Pro" title="Spend your time on your idea." text="You know what your product should do. Pro has the pages around it: a whole AI assistant app, sets of screens for the hard parts, and the code of each one.">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild size="lg">
            <Link href="/products">
              See the app
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#price">See the prices</Link>
          </Button>
        </div>
      </PageHeader>

      {PRO_PRODUCTS.map((product, n) => (
        <Section key={product.slug} first={n === 0} className={n === 0 ? "pt-8 sm:pt-10" : undefined}>
          <Heading title={`The ${product.title}, page by page.`} detail={`${countsOf(product)}.`} />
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
        <Heading title="Screens for the hard parts." detail={`${PRO_SETS.length} sets with ${PRO_COUNT.views.toLocaleString("en")} pages and states between them.`} />
        <SetGrid className="mt-10" />
      </Section>

      <Section id="skills">
        <Skills />
      </Section>

      <Section id="price">
        <Heading title="Pay once, or yearly." className="mb-10" />
        <PricingCards />
      </Section>
    </>
  );
}
