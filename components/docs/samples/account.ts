import type { ApiKey } from "@/components/blocks/api-keys";
import type { Invoice, PaymentCard, Plan, Usage } from "@/components/blocks/billing";
import type { DangerAction } from "@/components/blocks/danger-zone";
import type { PlanOption } from "@/components/blocks/plan-picker";
import type { Setting } from "@/components/blocks/settings-group";
import type { SetupStep } from "@/components/blocks/setup-checklist";
import type { Member } from "@/components/blocks/team-members";
import type { CompareRow } from "@/components/screens/plans-screen";
import type { News } from "@/components/screens/split-sign-in-screen";

/** The made-up workspace in the demos of the account, settings and onboarding parts. */
export const APP_NAME = "Acme";

export const MEMBERS: Member[] = [
  { id: "1", name: "Jo Rivera", email: "jo@acme.dev", role: "owner" },
  { id: "2", name: "Maya Chen", email: "maya@acme.dev", role: "admin" },
  { id: "3", name: "Priya Nair", email: "priya@acme.dev", role: "member" },
  { id: "4", name: "Jonas Weber", email: "jonas@acme.dev", role: "viewer" },
  { id: "5", email: "tomas@acme.dev", role: "member" },
];

export const KEYS: ApiKey[] = [
  { id: "1", name: "Production", last4: "9f3a", created: "2026-08-02", lastUsed: "2026-12-21" },
  { id: "2", name: "Staging", last4: "c41e", created: "2026-10-17", lastUsed: "2026-12-19" },
  { id: "3", name: "Import script", last4: "07bd", created: "2026-12-09" },
];

export const BILLING: { plan: Plan; usage: Usage[]; card: PaymentCard; invoices: Invoice[] } = {
  plan: { name: "Team", price: 4800, per: "month", renews: "2027-01-14" },
  usage: [
    { label: "Seats", used: 6, limit: 10 },
    { label: "Storage", used: 46.2, limit: 50, unit: "GB" },
    { label: "API calls", used: 312000, limit: 1000000 },
  ],
  card: { brand: "Visa", last4: "4242", expires: "08/28" },
  invoices: [
    { id: "INV-0042", date: "2026-12-14", amount: 4800, status: "paid", href: "#" },
    { id: "INV-0041", date: "2026-11-14", amount: 4800, status: "paid", href: "#" },
    { id: "INV-0040", date: "2026-10-14", amount: 3600, status: "failed", href: "#" },
    { id: "INV-0039", date: "2026-09-14", amount: 3600, status: "paid", href: "#" },
  ],
};

export const PLANS: PlanOption[] = [
  { id: "free", name: "Free", text: "For trying it out.", price: { month: 0, year: 0 }, features: ["Up to 3 people", "250 issues", "1 GB of files"] },
  { id: "team", name: "Team", text: "For a team that ships together.", price: { month: 800, year: 8000 }, features: ["Up to 10 people", "Unlimited issues", "50 GB of files", "API keys and webhooks"] },
  { id: "business", name: "Business", text: "For several teams in one place.", price: { month: 1600, year: 16000 }, features: ["Unlimited people", "500 GB of files", "Audit log", "Single sign on", "Replies within 4 hours"] },
];

/** The plan the made-up workspace is on, for the Plan picker. */
export const ON_TEAM = { plans: PLANS, defaultCurrent: { id: "team", per: "month" as const }, seats: 6, renews: "2027-01-14" };

export const COMPARE: CompareRow[] = [
  { label: "People", values: { free: "3", team: "10", business: "No limit" } },
  { label: "Issues", values: { free: "250", team: "No limit", business: "No limit" } },
  { label: "Files", values: { free: "1 GB", team: "50 GB", business: "500 GB" } },
  { label: "API keys", values: { free: false, team: true, business: true } },
  { label: "Webhooks", values: { free: false, team: true, business: true } },
  { label: "Audit log", values: { free: false, team: false, business: true } },
  { label: "Single sign on", values: { free: false, team: false, business: true } },
  { label: "Support", values: { free: "Docs", team: "Email", business: "In 4 hours" } },
];

export const QUESTIONS = [
  { q: "What happens when we add a person?", a: "They can start at once. You pay for the days they were in the workspace, on your next invoice." },
  { q: "What if we move to a smaller plan?", a: "You keep the plan you have until the next invoice. After that nothing is deleted, but you can't add more until you are under the limits." },
  { q: "Can we pay by invoice?", a: "Yes, on Business, when you pay by year. Write to us and we send one." },
];

const WEEK: Setting = {
  id: "week",
  type: "select",
  label: "Week starts on",
  value: "monday",
  options: [
    { value: "monday", label: "Monday" },
    { value: "sunday", label: "Sunday" },
    { value: "saturday", label: "Saturday" },
  ],
};

export const SETTINGS: Setting[] = [
  { id: "name", type: "text", label: "Workspace name", hint: "Shown to everyone you invite.", value: "Acme", required: true },
  WEEK,
  { id: "digest", type: "switch", label: "Weekly digest", hint: "A summary by email every Monday.", value: true },
  { id: "mentions", type: "switch", label: "Mentions", hint: "Email me when someone mentions me.", value: true },
  { id: "news", type: "switch", label: "Product news", hint: "New features, about once a month.", value: false },
];

export const SETTINGS_GROUPS: { title: string; description?: string; defaultSettings: Setting[] }[] = [
  {
    title: "Workspace",
    defaultSettings: [
      { id: "name", type: "text", label: "Name", hint: "Shown to everyone you invite.", value: "Acme", required: true },
      WEEK,
      {
        id: "join",
        type: "select",
        label: "Who can invite people",
        value: "admins",
        options: [
          { value: "admins", label: "Owners and admins" },
          { value: "members", label: "Every member" },
        ],
      },
    ],
  },
  {
    title: "Email",
    description: "What reaches you outside the app.",
    defaultSettings: [
      { id: "mentions", type: "switch", label: "Mentions", hint: "When someone mentions you in a comment.", value: true },
      { id: "assigned", type: "switch", label: "Assigned to you", hint: "When an issue becomes yours.", value: true },
      { id: "digest", type: "switch", label: "Weekly digest", hint: "A summary every Monday.", value: false },
    ],
  },
];

export const DANGER: DangerAction[] = [
  { id: "leave", title: "Leave the workspace", text: "You lose access until someone invites you again.", button: "Leave", question: "Leave this workspace?" },
  { id: "archive", title: "Archive the workspace", text: "Nobody can change anything in it until an owner brings it back.", button: "Archive", question: "Archive this workspace?" },
  { id: "delete", title: "Delete the workspace", text: "Deletes every project, file and invoice for all members. This can't be undone.", button: "Delete workspace", question: "Delete Acme?", confirm: "acme" },
];

export const SETUP_STEPS: SetupStep[] = [
  { id: "workspace", title: "Name your workspace", text: "People see the name when you invite them.", action: "Name it", done: true },
  { id: "invite", title: "Invite your team", text: "Add the people you work with. They get an email with a link to join.", action: "Invite people" },
  { id: "import", title: "Bring in your issues", text: "Import a CSV file, or start from an empty list.", action: "Import a file" },
  { id: "notify", title: "Choose your notifications", text: "Pick what you get by email and what stays in the inbox.", action: "Open settings" },
];

export const NEWS: News[] = [
  { title: "Calendar shows every due date", text: "Drag an issue to another day and its due date follows.", date: "Dec 16" },
  { title: "Ask about your own projects", text: "Answers link to the issues they came from.", date: "Dec 9" },
  { title: "Roles for guests", text: "Share one project with a client and nothing else.", date: "Nov 28" },
];
