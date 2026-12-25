import type { Metadata } from "next";

import { ProBadge } from "@/components/site/pro-badge";
import { Showcase } from "@/components/site/showcase";
import { PRO_PRODUCTS, picturesOf, type ProFlow, type ProProduct } from "@/lib/pro";
import { SHOWCASE } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Products",
  description: "Whole apps as React code: sign up, onboarding, the app itself, billing and settings, each in a look of its own.",
};

/*
 * The order, and the flow whose page says at a glance what the app is. Two that look alike are
 * never side by side. A product that is not here yet comes last. It has its cover, and so has one whose flow is gone.
 */
const ORDER: [product: ProProduct["slug"], flow: ProFlow["id"]][] = [
  ["ai-assistant-app", "pictures"],
  ["inspiration-gallery", "look-around"],
  ["business-account-app", "cards"],
  ["forms-and-surveys-app", "look"],
  ["product-analytics-app", "dashboards"],
  ["user-accounts-app", "look"],
  ["developer-cloud", "watch"],
  ["payments-app", "pay"],
  ["clinic-notes-app", "check"],
  ["code-review-app", "problems"],
];
const placeOf = ({ slug }: ProProduct) => (ORDER.findIndex(([one]) => one === slug) + ORDER.length + 1) % (ORDER.length + 1);

const flowOf = (product: ProProduct) => product.flows.find(({ id }) => id === ORDER[placeOf(product)]?.[1])?.id ?? SHOWCASE[product.slug].cover;

const PRODUCTS = [...PRO_PRODUCTS]
  .sort((a, b) => placeOf(a) - placeOf(b))
  .map((product) => ({
    href: `/products/${product.slug}`,
    title: product.title,
    pictures: picturesOf(`${product.name}-flow-${flowOf(product)}`),
  }));

export default function ProductsPage() {
  return (
    <section className="pt-14 pb-20 sm:pt-24 sm:pb-32">
      <div className="px-5 text-center">
        <h1 className="text-[min(9.2vw,44px)] leading-[1.08] font-medium tracking-[-0.035em]">
          Products <ProBadge className="relative -top-1 align-middle tracking-normal" />
        </h1>
        <p className="mt-3 text-[16px] text-balance text-ink-2 sm:text-[17px]">Whole apps, ready to make your own.</p>
      </div>
      {/* Wider than the column of the site, so a whole page can be read. The site layout clips what goes past the window. */}
      <div className="relative left-1/2 mt-12 w-screen max-w-[1760px] -translate-x-1/2 px-5 sm:mt-18 sm:px-8 lg:px-10">
        <Showcase products={PRODUCTS} />
      </div>
    </section>
  );
}
