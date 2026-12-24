import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { countsOf } from "@/components/docs/pro-page";
import { Cta } from "@/components/site/cta";
import { Find } from "@/components/site/find";
import { Heading, PageHeader } from "@/components/site/frame";
import { ProductFeature, SetGrid } from "@/components/site/products";
import { Section } from "@/components/site/section";
import { Shot } from "@/components/site/shot";
import { Starter } from "@/components/site/starter";
import { PRO_COUNT, PRO_PRODUCTS } from "@/lib/pro";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";

export const metadata: Metadata = {
  title: "Products",
  description: "Whole products as React code: sign up, onboarding, the app itself, billing and settings in one look. Search for any flow, screen or part in them.",
};

/* The free groups, each shown by one of its screens. */
const FREE = [
  { id: "auth", name: "pill-auth-screen" },
  { id: "onboarding", name: "midnight-onboarding-screen" },
  { id: "workspace", name: "rainbow-projects-screen" },
];

function Library() {
  return (
    <>
      {PRO_PRODUCTS.map((product) => (
        <Section key={product.slug} first className="pt-10 sm:pt-12">
          <ProductFeature product={product} facts={countsOf(product)} />
        </Section>
      ))}
      <Section>
        <Starter />
      </Section>
      <Section className="pt-0 sm:pt-0">
        <Heading title="The pages your product needs next." detail={`${PRO_COUNT.views.toLocaleString("en")} pages and states, each screen in a look of its own.`} />
        <SetGrid className="mt-10" />
      </Section>
      <Section className="pt-0 sm:pt-0">
        <Heading title="Start here without paying." detail="Install any of these with one command." />
        <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-3">
          {FREE.map(({ id, name }) => {
            const category = SCREEN_CATEGORIES.find((one) => one.id === id)!;
            return <Shot key={id} name={name} href={`/screens#${id}`} title={category.label} text={`${screensIn(category.id).length} screens. ${category.text}`} />;
          })}
        </div>
        <p className="mt-10 text-[15px]">
          <Link href="/screens" className="inline-flex items-center gap-1.5 rounded-sm font-medium decoration-1 underline-offset-4 hover:underline focus-ring">
            All screens, blocks and components
            <ArrowRightIcon className="size-4" />
          </Link>
        </p>
      </Section>
      <Cta />
    </>
  );
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader label="Products" title="Start from the whole product." text="Sign up, onboarding, the app itself, billing and settings, already designed to belong together. Take all of it, or search for the one part you need." />
      {/* The words in the address are only known in the browser. Until then, the list is there without the search. */}
      <Suspense fallback={<Library />}>
        <Find>
          <Library />
        </Find>
      </Suspense>
    </>
  );
}
