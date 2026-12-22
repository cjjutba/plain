"use client";

import { SetupChecklist } from "@/components/blocks/setup-checklist";

import { later, OnPage } from "./shared";

export default function SetupChecklistPreview() {
  return (
    <OnPage className="max-w-[560px]">
      <SetupChecklist onAction={() => later(500)} />
    </OnPage>
  );
}
