"use client";

import { Analytics } from "@/components/blocks/analytics";

import { BREAKDOWNS, DAYS, METRICS } from "../samples/home";
import { OnPage } from "./shared";

export default function AnalyticsPreview() {
  return (
    <OnPage className="max-w-[1040px]">
      <Analytics metrics={METRICS} days={DAYS} breakdowns={BREAKDOWNS} />
    </OnPage>
  );
}
