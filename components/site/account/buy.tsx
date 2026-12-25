"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { JOIN_BEFORE_BUYING } from "@/lib/accounts";

import type { Plan } from "./api";
import { join, useWho } from "./who";

const joinToBuy = (plan: Plan) => join({ title: "Join to unlock Pro", text: "Your license key waits in your account. Next is the checkout.", wish: { buy: plan } });

/**
 * Leads to the checkout. A visitor joins first, in a window over the page. It is a form,
 * so it works before the page's code has loaded: the server then sends a visitor back here.
 */
export function BuyForm({ plan, className, children }: { plan: Plan; className?: string; children: React.ReactNode }) {
  const who = useWho();
  function submit(e: React.FormEvent<HTMLFormElement>) {
    if (!JOIN_BEFORE_BUYING || who !== "visitor") return;
    e.preventDefault();
    /* Safari does not focus a button that is pressed, and closing gives the focus back to it. */
    ((e.nativeEvent as SubmitEvent).submitter as HTMLElement | null)?.focus();
    joinToBuy(plan);
  }
  return (
    <form action="/api/buy" method="post" className={className} onSubmit={submit}>
      <input type="hidden" name="plan" value={plan} />
      {JOIN_BEFORE_BUYING && <input type="hidden" name="needs" value="account" />}
      {children}
    </form>
  );
}

const WORDS: Record<string, string> = {
  failed: "The checkout didn't open. Nothing was charged. Try again in a minute.",
  closed: "You can't buy this one right now.",
};

/** What someone sees who was sent back to the prices: why the checkout didn't open, or the window to join. */
export function BuyNotice() {
  const query = useSearchParams();
  const plan = query.get("join");
  useEffect(() => {
    if (plan !== "once" && plan !== "yearly") return;
    /* Loading the page again shouldn't open the window again. */
    window.history.replaceState(window.history.state, "", window.location.pathname);
    joinToBuy(plan);
  }, [plan]);
  const words = WORDS[query.get("buy") ?? ""];
  if (!words) return null;
  return (
    <p role="alert" className="mx-auto mb-6 w-fit rounded-card border border-line bg-surface px-5 py-3 text-center text-[15px] text-balance shadow-card">
      {words}
    </p>
  );
}
