"use client";

import { Analytics } from "@/components/blocks/analytics";

import { OnPage } from "./shared";

export default function AnalyticsPreview() {
  return (
    <OnPage className="max-w-[1040px]">
      <Analytics />
    </OnPage>
  );
}
