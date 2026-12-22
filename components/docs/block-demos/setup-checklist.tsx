"use client";

import { SetupChecklist } from "@/components/blocks/setup-checklist";
import { SETUP_STEPS } from "@/components/docs/samples/account";

import { later, OnPage } from "./shared";

export default function SetupChecklistPreview() {
  return (
    <OnPage className="max-w-[560px]">
      <SetupChecklist
        defaultSteps={SETUP_STEPS}
        onAction={async () => {
          await later(500);
          return true;
        }}
        onSkip={() => later(300)}
        onDismiss={() => {}}
      />
    </OnPage>
  );
}
