"use client";

import { useSearchParams } from "next/navigation";

const WORDS: Record<string, string> = {
  failed: "The checkout didn't open. Nothing was charged. Try again in a minute.",
  closed: "You can't buy this one right now.",
};

/** Why someone is back on the prices, when the checkout could not open. */
export function BuyNotice() {
  const words = WORDS[useSearchParams().get("buy") ?? ""];
  if (!words) return null;
  return (
    <p role="alert" className="mx-auto mb-6 w-fit rounded-card border border-line bg-surface px-5 py-3 text-center text-[15px] text-balance shadow-card">
      {words}
    </p>
  );
}
