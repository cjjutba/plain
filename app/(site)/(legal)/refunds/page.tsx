import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { ON_SALE } from "@/lib/pricing";

export const metadata: Metadata = { title: "Refunds", description: "You can get a refund for Plain Pro within 14 days of paying." };

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds"
      line="You can get a refund within 14 days of paying."
      parts={[
        ["What it covers", "Plain Pro. The rest of Plain is free."],
        ["Who pays it back", "Polar takes the payment, so the refund comes from Polar too."],
        /* An address to write to has to be here before Pro is on sale. */
        ...(ON_SALE ? [] : [["How to ask", "Pro is not on sale yet. How to ask will be here before it is."] as [string, string]]),
      ]}
    />
  );
}
