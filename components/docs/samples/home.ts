/*
 * The made-up data in the demos of the overview, the inbox, the chat and the
 * blocks they are built from. Nothing that ships imports it.
 */
import type { Activity } from "@/components/blocks/activity-feed";
import type { Breakdown, Day, Metric } from "@/components/blocks/analytics";
import type { Model } from "@/components/blocks/chat-composer";
import type { Notice } from "@/components/blocks/notification-panel";
import type { RecentChat } from "@/components/screens/ask-screen";
import type { Turn } from "@/components/screens/chat-screen";

/** What happened in the workspace, newest first. */
export const ACTIVITY: Activity[] = [
  { id: "8", kind: "comment", who: "Maya Chen", did: "commented on", what: "Export fails for accounts with no invoices", href: "#", text: "I can reproduce it with an empty workspace. The date range comes back null.", at: "2026-12-21T15:42:00Z" },
  { id: "7", kind: "done", who: "Jonas Weber", did: "closed", what: "Seat count lags behind invites", href: "#", at: "2026-12-21T13:05:00Z" },
  { id: "6", kind: "file", who: "Priya Nair", did: "uploaded", what: "invoice-template.pdf", href: "#", at: "2026-12-21T09:18:00Z" },
  { id: "5", kind: "member", who: "Jo Rivera", did: "invited", what: "tomas@acme.dev", at: "2026-12-20T16:30:00Z" },
  { id: "4", kind: "comment", who: "Priya Nair", did: "commented on", what: "Webhook retries stop after the third try", href: "#", text: "Could we make the number of tries a setting?", at: "2026-12-20T11:12:00Z" },
  { id: "3", kind: "done", who: "Maya Chen", did: "closed", what: "Dark mode flashes on first load", href: "#", at: "2026-12-18T17:51:00Z" },
];

export const METRICS: Metric[] = [
  { id: "visitors", label: "Visitors" },
  { id: "signups", label: "Sign ups" },
  { id: "revenue", label: "Revenue", format: "money" },
  { id: "refunds", label: "Refunds", format: "money", good: "down" },
];

/** Made up numbers that are the same on the server and in every browser. */
function sampleDays(count: number, end: string): Day[] {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const lastDay = Date.parse(end);
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(lastDay - (count - 1 - i) * 86400000);
    const weekend = date.getUTCDay() % 6 === 0 ? 0.82 : 1;
    const visitors = Math.round((380 + i * 1.6 + random() * 150) * weekend);
    const signups = Math.round(visitors * (0.04 + random() * 0.025));
    return {
      date: date.toISOString().slice(0, 10),
      values: {
        visitors,
        signups,
        revenue: signups * 2400 + Math.round(random() * 90) * 100,
        refunds: Math.round(random() * (90 - i * 0.25)) * 100,
      },
    };
  });
}

/** 180 days, so the longest range has one before it to compare with. */
export const DAYS = sampleDays(180, "2026-12-21");

export const BREAKDOWNS: Breakdown[] = [
  {
    title: "Top pages",
    rows: [
      { label: "/", value: 9120 },
      { label: "/pricing", value: 4380 },
      { label: "/docs", value: 3910 },
      { label: "/blog/offline-sync", value: 1640 },
      { label: "/changelog", value: 870 },
    ],
  },
  {
    title: "Sources",
    rows: [
      { label: "Direct", value: 7450 },
      { label: "Search", value: 6210 },
      { label: "GitHub", value: 2980 },
      { label: "Newsletter", value: 1530 },
      { label: "Other", value: 760 },
    ],
  },
];

/** The bell. */
export const NOTICES: Notice[] = [
  { id: "5", who: "Maya Chen", did: "mentioned you in", what: "Export fails for accounts with no invoices", text: "@jo can you check the date range here?", time: "12m", href: "/issues/PLN-142" },
  { id: "4", who: "Priya Nair", did: "assigned you", what: "Webhook retries stop after the third try", time: "2h", href: "/issues/PLN-139" },
  { id: "3", who: "Jonas Weber", did: "closed", what: "Seat count lags behind invites", time: "5h", href: "/issues/PLN-137", read: true },
  { id: "2", who: "Tomas Silva", did: "joined the workspace", time: "Yesterday", href: "/settings/members", read: true },
  { id: "1", who: "Maya Chen", did: "shared", what: "Website redesign", time: "Dec 18", href: "/projects/website-redesign", read: true },
];

export const MODELS: Model[] = [
  { id: "fast", name: "Fast", hint: "Short answers, right away" },
  { id: "balanced", name: "Balanced", hint: "Good for most work" },
  { id: "deep", name: "Deep", hint: "Takes longer on hard problems" },
];

export const PROMPTS = ["Which invoices are overdue?", "Summarise this week", "Draft a release note"];

export const RECENT: RecentChat[] = [
  { id: "1", title: "Northwind has not paid INV-0040", href: "/ask/1", time: "2h ago" },
  { id: "2", title: "What changed in the billing API", href: "/ask/2", time: "Yesterday" },
  { id: "3", title: "Release note for the CSV import", href: "/ask/3", time: "Dec 18" },
  { id: "4", title: "Who works on the audit log", href: "/ask/4", time: "Dec 16" },
];

/** The question on the approval card, about an email the agent wrote. */
export const APPROVAL: NonNullable<Turn["approval"]> = {
  title: "Send this email?",
  description: "It goes out from billing@acme.dev right away.",
  details: [
    { label: "To", value: "sam@northwind.dev" },
    { label: "Subject", value: "Your card for INV-0040 was declined" },
  ],
  allowLabel: "Send email",
  denyLabel: "Don't send",
};

/** One chat with an agent, up to the question it is waiting on. */
export const TURNS: Turn[] = [
  { id: "1", role: "user", text: "Northwind has not paid INV-0040. What happened?" },
  {
    id: "2",
    role: "assistant",
    steps: [
      { id: "1", title: "Searched invoices", note: "customer:northwind", state: "done", output: "INV-0040  $36  due Dec 10  overdue\nINV-0036  $36  due Nov 10  paid" },
      { id: "2", title: "Read the payment log", note: "INV-0040", state: "done", output: "Dec 10 09:02  charge failed: card_declined\nDec 13 09:02  charge failed: card_declined" },
    ],
    seconds: 6,
    text: "Their card was declined on December 10, and again on December 13. The invoice is 12 days late, at $36.\n\nThe card on file expired in November, so a third try will fail too. They need to add a new one.",
  },
  { id: "3", role: "user", text: "Ask them for a new card." },
  {
    id: "4",
    role: "assistant",
    text: "I wrote an email to Sam, who owns their account. It says the payment did not go through and links to the billing page.",
    approval: APPROVAL,
  },
];
