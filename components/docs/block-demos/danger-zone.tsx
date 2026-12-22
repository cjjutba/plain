"use client";

import { DangerZone } from "@/components/blocks/danger-zone";
import { toast } from "@/components/ui/toast";

import { later, OnPage } from "./shared";

export default function DangerZonePreview() {
  return (
    <OnPage className="max-w-[680px]">
      <DangerZone
        onConfirm={async () => {
          await later();
          toast("Done. This is a demo, so nothing was deleted.");
        }}
      />
    </OnPage>
  );
}
