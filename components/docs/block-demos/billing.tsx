"use client";

import { Billing } from "@/components/blocks/billing";
import { toast } from "@/components/ui/toast";

import { OnPage } from "./shared";

export default function BillingPreview() {
  return (
    <OnPage className="max-w-[800px]">
      <Billing onChangePlan={() => toast("Open your plans here")} onUpdateCard={() => toast("Open your payment provider here")} />
    </OnPage>
  );
}
