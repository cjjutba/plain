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
import type { InboxItem } from "@/components/screens/inbox-screen";
import type { Task } from "@/components/screens/overview-screen";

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

/** The inbox, newest first. */
export const INBOX: InboxItem[] = [
  {
    id: "7",
    who: "Maya Chen",
    did: "mentioned you in",
    what: "Export fails for accounts with no invoices",
    href: "/issues/PLN-142",
    time: "12m",
    text: "The date range comes back null when the workspace has no invoices yet, and the export stops with a 500.",
    thread: [
      { id: "1", who: "Maya Chen", text: "I can reproduce it with an empty workspace.", time: "2h ago" },
      { id: "2", who: "Jo Rivera", text: "An empty file is fine. Can it go out this week?", time: "1h ago" },
      { id: "3", who: "Maya Chen", text: "@jo can you check the date range here? I think it should be the whole month.", time: "12m ago" },
    ],
  },
  {
    id: "6",
    who: "Priya Nair",
    did: "assigned you",
    what: "Webhook retries stop after the third try",
    href: "/issues/PLN-139",
    time: "2h",
    text: "The docs promise five tries. Either retry five times or fix the page.",
    thread: [
      { id: "1", who: "Priya Nair", text: "Could we make the number of tries a setting?", time: "Yesterday" },
      { id: "2", who: "Priya Nair", did: "assigned it to Jo Rivera", time: "2h ago" },
    ],
  },
  {
    id: "5",
    who: "Tomas Silva",
    did: "asked for your review of",
    what: "Audit log shows UTC for every viewer",
    href: "/issues/PLN-141",
    time: "3h",
    text: "Show the time in the reader's own time zone. Keep UTC in the CSV export.",
    thread: [{ id: "1", who: "Tomas Silva", text: "It reads the time zone from the browser now. Could you try it from yours?", time: "3h ago" }],
  },
  {
    id: "4",
    who: "Maya Chen",
    did: "shared",
    what: "Website redesign",
    href: "/projects/website-redesign",
    time: "5h",
    text: "New pages for the product, pricing and the docs, before the launch in February.",
    thread: [],
  },
  {
    id: "3",
    who: "Jonas Weber",
    did: "closed",
    what: "Password reset link opens twice",
    href: "/issues/PLN-124",
    time: "Yesterday",
    read: true,
    text: "Some mail apps open every link to check it, which uses up the reset link before the person clicks.",
    thread: [
      { id: "1", who: "Jonas Weber", text: "The link now opens a page with a button, and only the button uses it up.", time: "Yesterday" },
      { id: "2", who: "Jonas Weber", did: "moved it to Done", time: "Yesterday" },
    ],
  },
  {
    id: "2",
    who: "Priya Nair",
    did: "replied to you in",
    what: "CSV import drops the last row",
    href: "/issues/PLN-130",
    time: "Dec 18",
    read: true,
    text: "Only when the file does not end with a line break.",
    thread: [
      { id: "1", who: "Jo Rivera", text: "Is there a file I can test with?", time: "Dec 18" },
      { id: "2", who: "Priya Nair", text: "I put one on the issue. It has three rows, and two of them arrive.", time: "Dec 18" },
    ],
  },
];

/** What is assigned to the reader. */
export const TASKS: Task[] = [
  { id: "PLN-139", title: "Webhook retries stop after the third try", href: "/issues/PLN-139", dueLabel: "Today" },
  { id: "PLN-142", title: "Export fails for accounts with no invoices", href: "/issues/PLN-142", dueLabel: "Tomorrow" },
  { id: "PLN-128", title: "Search ignores archived projects", href: "/issues/PLN-128", dueLabel: "Jan 8" },
];

/** The first steps in a new workspace. */
export const SETUP = [
  { id: "workspace", title: "Name your workspace", text: "People see the name when you invite them.", action: "Name it", done: true },
  { id: "invite", title: "Invite your team", text: "Add the people you work with. They get an email with a link to join.", action: "Invite people" },
  { id: "import", title: "Bring in your issues", text: "Import a CSV file, or start from an empty list.", action: "Import a file" },
  { id: "notify", title: "Choose your notifications", text: "Pick what you get by email and what stays in the inbox.", action: "Open settings" },
];
