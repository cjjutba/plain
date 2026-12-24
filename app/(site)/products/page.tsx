import type { Metadata } from "next";

import { Showcase } from "@/components/site/showcase";
import { PRO_PRODUCTS } from "@/lib/pro";

export const metadata: Metadata = {
  title: "Products",
  description: "Whole apps as React code: sign up, onboarding, the app itself, billing and settings, each in a look of its own.",
};

export default function ProductsPage() {
  return (
    <section className="px-5 pt-12 pb-20 sm:px-10 sm:pt-20 sm:pb-28 lg:px-14">
      <h1 className="text-[clamp(34px,5vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em]">Products</h1>
      <p className="mt-3 text-[17px] leading-relaxed text-ink-2">Whole apps, ready to make your own.</p>
      <div className="mt-10 sm:mt-12">
        <Showcase products={PRO_PRODUCTS} />
      </div>
    </section>
  );
}
