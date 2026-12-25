import type { Metadata } from "next";

import { ProBadge } from "@/components/site/pro-badge";
import { Showcase } from "@/components/site/showcase";
import { PRODUCT_CARDS } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Products",
  description: "Whole apps as React code: sign up, onboarding, the app itself, billing and settings, each in a look of its own.",
};

export default function ProductsPage() {
  return (
    <section className="pt-14 pb-20 sm:pt-24 sm:pb-32">
      <div className="px-5 text-center">
        <h1 className="text-[min(9.2vw,44px)] leading-[1.08] font-medium tracking-[-0.035em]">
          Products <ProBadge className="relative -top-1 ms-1.5 align-middle" />
        </h1>
        <p className="mt-3 text-[16px] text-balance text-ink-2 sm:text-[17px]">Whole apps, ready to make your own.</p>
      </div>
      {/* Wider than the column of the site, so a whole page can be read. The site layout clips what goes past the window. */}
      <div className="relative left-1/2 mt-12 w-screen max-w-[1760px] -translate-x-1/2 px-5 sm:mt-18 sm:px-8 lg:px-10">
        <Showcase products={PRODUCT_CARDS} eager />
      </div>
    </section>
  );
}
