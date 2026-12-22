"use client";

import { PlanPicker } from "@/components/blocks/plan-picker";

import { later, OnPage } from "./shared";

export default function PlanPickerPreview() {
  return (
    <OnPage className="max-w-[1000px]">
      <PlanPicker onChange={() => later()} />
    </OnPage>
  );
}
