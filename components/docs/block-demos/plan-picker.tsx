"use client";

import { PlanPicker } from "@/components/blocks/plan-picker";
import { ON_TEAM } from "@/components/docs/samples/account";

import { later, OnPage } from "./shared";

export default function PlanPickerPreview() {
  return (
    <OnPage className="max-w-[1000px]">
      <PlanPicker {...ON_TEAM} onChange={() => later()} />
    </OnPage>
  );
}
