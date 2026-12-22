"use client";

import { DangerZone } from "@/components/blocks/danger-zone";
import { DANGER } from "@/components/docs/samples/account";
import { toast } from "@/components/ui/toast";

import { later, OnPage } from "./shared";

export default function DangerZonePreview() {
  return (
    <OnPage className="max-w-[680px]">
      <DangerZone
        actions={DANGER}
        onConfirm={async () => {
          await later();
          toast("Done. This is a demo, so nothing was deleted.");
        }}
      />
    </OnPage>
  );
}
