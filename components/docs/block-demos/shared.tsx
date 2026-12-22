"use client";

import type { AgentStep } from "@/components/blocks/agent-steps";

/* A block that is not a whole window sits on the page with room around it. */
export function OnPage({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <main className="min-h-dvh bg-page p-4 sm:p-8">
      <div className={`mx-auto ${className}`}>{children}</div>
    </main>
  );
}

/* A small card in the middle of the window, the way a sign in page has it. */
export function InMiddle({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-page p-4">
      <div className={`w-full ${className}`}>{children}</div>
    </main>
  );
}

/** Stands in for a server. */
export const later = (ms = 900) => new Promise<void>((done) => setTimeout(done, ms));

export const STEPS: AgentStep[] = [
  { id: "1", title: "Searched invoices", note: "customer:northwind", state: "done", output: "INV-0040  $36  due Dec 10  overdue\nINV-0036  $36  due Nov 10  paid" },
  { id: "2", title: "Read the payment log", note: "INV-0040", state: "done", output: "Dec 10 09:02  charge failed: card_declined" },
  { id: "3", title: "Wrote a reminder", state: "done" },
];
