import type { Metadata } from "next";

import { GUTTER } from "@/components/site/frame";
import { NewScript } from "@/components/site/new-badge";
import { PageTop } from "@/components/site/page-top";
import { ProductList } from "@/components/site/product-list";
import { UnlockPro } from "@/components/site/unlock-pro";
import { KINDS, PRODUCT_CARDS } from "@/lib/showcase";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description: "Whole apps as React code: sign up, onboarding, the app itself, billing and settings, each in a look of its own.",
};

const SCREENS = PRODUCT_CARDS.reduce((sum, { screens }) => sum + screens, 0);

export default function ProductsPage() {
  return (
    <section className="pt-12 pb-20 sm:pt-18 sm:pb-32">
      <PageTop title="Complete apps, ready to make yours" text={<>Explore {PRODUCT_CARDS.length} apps and {SCREENS} screens, then get the code<span className="pro:hidden"> with Pro</span>.</>}>
        <UnlockPro />
      </PageTop>
      <div className={cn(GUTTER, "mt-10 sm:mt-14")}>
        <NewScript untils={PRODUCT_CARDS.map(({ newUntil }) => newUntil)} />
        <ProductList products={PRODUCT_CARDS} kinds={KINDS} />
      </div>
    </section>
  );
}
