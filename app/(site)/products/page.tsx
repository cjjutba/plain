import type { Metadata } from "next";

import { PageTop } from "@/components/site/page-top";
import { ProductIcon } from "@/components/site/product-icon";
import { ProductList } from "@/components/site/product-list";
import { UnlockPro } from "@/components/site/unlock-pro";
import { PRO_PRODUCTS, partsOfKind, picturesOf, type ProFlow, type ProProduct } from "@/lib/pro";
import { KINDS, SHOWCASE } from "@/lib/showcase";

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
    slug: product.slug,
    href: `/products/${product.slug}`,
    title: product.title,
    screens: partsOfKind(product, "screen").length,
    kinds: SHOWCASE[product.slug].kinds,
    pictures: picturesOf(`${product.name}-flow-${flowOf(product)}`),
  }));

const SCREENS = PRODUCTS.reduce((sum, { screens }) => sum + screens, 0);

export default function ProductsPage() {
  return (
    <section className="pt-12 pb-20 sm:pt-18 sm:pb-32">
      <PageTop title="Complete apps, ready to make yours" text={`Explore ${PRO_PRODUCTS.length} apps and ${SCREENS} screens, then get the code with Pro.`}>
        <UnlockPro />
      </PageTop>
      {/* Wider than the column of the site, so a whole page can be read. The site layout clips what goes past the window. */}
      <div className="relative left-1/2 mt-10 w-screen max-w-[1760px] -translate-x-1/2 px-5 sm:mt-14 sm:px-8 lg:px-10">
        <ProductList products={PRODUCTS} kinds={KINDS}>
          <span className="grid w-full max-w-[228px] grid-cols-5 gap-2 sm:gap-3">
            {PRODUCTS.map(({ slug }) => (
              <ProductIcon key={slug} slug={slug} className="aspect-square h-auto w-full rounded-[27%]" />
            ))}
          </span>
          <h2 className="mt-6 text-[clamp(20px,2vw,26px)] leading-tight font-medium tracking-[-0.025em] text-balance">One price for every app</h2>
          <UnlockPro className="mt-5" />
        </ProductList>
      </div>
    </section>
  );
}
