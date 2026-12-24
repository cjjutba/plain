import type { FocusActivity, FocusIssue, FocusLabel, FocusNotification, FocusPerson, FocusProject } from "@/components/screens/focus-issues-screen";

/*
 * Acme makes the order book small bakeries use for pre-orders. This is what its
 * team is working on two days before Christmas.
 */
export const NOW = "2026-12-23T10:24:00Z";

export const ME: FocusPerson = { id: "jo", name: "Jo Rivera", color: "#5b5bd6" };
export const PEOPLE: FocusPerson[] = [
  ME,
  { id: "amara", name: "Amara Diallo", color: "#0f766e" },
  { id: "henrik", name: "Henrik Sand", color: "#b45309" },
  { id: "leila", name: "Leila Haddad", color: "#a83262" },
  { id: "kenji", name: "Kenji Mori", color: "#1d5fb8" },
  { id: "tomas", name: "Tomás Oliveira", color: "#4d7c0f" },
];
export const LABELS: FocusLabel[] = [
  { id: "bug", name: "Bug", color: "#e5484d" },
  { id: "feature", name: "Feature", color: "#b07cf0" },
  { id: "orders", name: "Orders", color: "#22aec4" },
  { id: "payments", name: "Payments", color: "#45b883" },
  { id: "design", name: "Design", color: "#eab308" },
  { id: "docs", name: "Docs", color: "#e8893f" },
];
export const PROJECTS: FocusProject[] = [
  { id: "windows", name: "Pickup windows", color: "#7a5af0" },
  { id: "rush", name: "Holiday rush: order sheet and morning print", color: "#d9730d" },
  { id: "cards", name: "Card payments, second provider", color: "#1a8f63" },
];

type Short = Partial<FocusIssue> & Pick<FocusIssue, "title" | "status" | "priority">;
/** `n` is the number people see, `made` the day in December it was written, or an ISO moment. */
function issue(n: number, made: number | string, rest: Short): FocusIssue {
  const createdAt = typeof made === "string" ? made : `2026-12-${String(made).padStart(2, "0")}T${String(8 + (n % 9)).padStart(2, "0")}:${String((n * 7) % 60).padStart(2, "0")}:00Z`;
  const creator = rest.creator ?? ["jo", "amara", "leila", "kenji"][n % 4];
  const first: FocusActivity = { id: `${n}-made`, kind: "created", who: creator, at: createdAt };
  return { id: `issue-${n}`, key: `AC-${n}`, createdAt, creator, subscribers: [creator], ...rest, activity: [first, ...(rest.activity ?? [])] };
}
const sub = (n: number) => `issue-${n}`;

export const ISSUES: FocusIssue[] = [
  issue(41, 14, {
    title: "Close a pickup window when it is full",
    status: "progress",
    priority: 1,
    assignee: "jo",
    labels: ["feature", "orders"],
    project: "windows",
    estimate: 5,
    subscribers: ["jo", "amara", "leila"],
    text: "On Saturday the shop in Leith took **64 orders for a 9:00 pickup** and had room for 40. The window has to close by itself once it is full, and the baker has to be able to close it early.\n\nWhat a customer sees:\n- A full window stays in the list, greyed out, with `Full` beside it\n- The next free one is chosen for them\n\n- [x] Count orders for each window\n- [x] Let the baker set a limit\n- [ ] Close it at the limit\n- [ ] Tell a customer who had it in their basket",
    reactions: [
      { emoji: "👍", by: ["amara", "leila", "henrik"] },
      { emoji: "🚀", by: ["jo"] },
    ],
    activity: [
      { id: "41-a", kind: "assignee", who: "jo", at: "2026-12-14T15:02:00Z", to: "jo" },
      { id: "41-b", kind: "status", who: "jo", at: "2026-12-17T09:10:00Z", from: "todo", to: "progress" },
      { id: "41-c", kind: "priority", who: "amara", at: "2026-12-21T16:44:00Z", from: "2", to: "1" },
      {
        id: "41-d",
        kind: "comment",
        who: "leila",
        at: "2026-12-22T14:05:00Z",
        text: "I called the shop. They would rather turn off a window by hand on the day than guess a limit in advance. Can we ship the switch first?",
      },
      { id: "41-e", kind: "comment", who: "jo", at: "2026-12-23T08:51:00Z", text: "Yes. The switch goes out today, the limit follows after the break." },
    ],
  }),
  issue(38, 12, {
    title: "A retried card is charged twice",
    status: "progress",
    priority: 2,
    assignee: "kenji",
    labels: ["bug"],
    project: "cards",
    due: "2026-12-21",
    subscribers: ["jo", "kenji"],
    text: "When the first try times out, the second one goes through **and so does the first**. Three customers wrote in this week.\n\nIt happens when the bank answers after `30s`.",
    activity: [
      { id: "38-a", kind: "status", who: "kenji", at: "2026-12-18T11:20:00Z", from: "todo", to: "progress" },
      { id: "38-b", kind: "comment", who: "kenji", at: "2026-12-23T09:58:00Z", text: "Found it. The key we send with a payment is new on every try, so the bank cannot tell they are the same. Fix is in review this afternoon." },
    ],
  }),
  issue(44, 16, { title: "Print the morning list in baking order", status: "progress", priority: 3, assignee: "jo", labels: ["orders", "design"], project: "rush", due: "2026-12-29", subscribers: ["jo", "henrik"] }),
  issue(45, 17, { title: "Show allergens on the packing slip", status: "progress", priority: 0, assignee: "amara", project: "rush" }),
  issue(47, 18, { title: "Move the shops in Porto to the new menu", status: "progress", priority: 0, project: "windows" }),

  issue(33, 9, { title: "Refund part of an order", status: "todo", priority: 2, assignee: "kenji", labels: ["payments"], project: "cards", estimate: 3 }),
  issue(35, 10, {
    title: "Let regulars repeat last week's order",
    status: "todo",
    priority: 3,
    subscribers: ["jo", "leila"],
    creator: "jo",
    text: "Half of the Friday orders are the same as the Friday before. One tap should fill the basket with them, and say what is not baked today.",
    reactions: [{ emoji: "✅", by: ["jo"] }],
  }),
  issue(46, 17, { title: "Write down how the holiday hours work", status: "todo", priority: 3, assignee: "leila", labels: ["docs"], project: "rush", due: "2027-01-08" }),
  issue(29, 8, { title: "Ask six bakers how they plan a Saturday", status: "todo", priority: 0, assignee: "jo" }),
  issue(30, 8, { title: "Try the order sheet on an old tablet", status: "todo", priority: 0 }),

  issue(51, 21, { title: "Find the last order of a regular", status: "backlog", priority: 2, parent: sub(35), labels: ["feature", "orders"], assignee: "jo", estimate: 2, due: "2026-12-30" }),
  issue(50, 21, { title: "Leave out what is not baked today", status: "backlog", priority: 2, parent: sub(35), labels: ["orders"], assignee: "jo", estimate: 3 }),
  issue(49, 21, { title: "Put the button on the first page", status: "backlog", priority: 2, parent: sub(35), labels: ["design"], assignee: "leila", estimate: 1 }),
  issue(48, 21, { title: "Count how many people use it", status: "backlog", priority: 2, parent: sub(35), assignee: "jo", estimate: 1 }),
  issue(28, 7, { title: "Send a text when an order is ready", status: "backlog", priority: 3, labels: ["feature"], assignee: "tomas" }),
  issue(26, 5, { title: "Let two people edit the menu at once", status: "backlog", priority: 3, project: "rush" }),
  issue(42, 15, { title: "Sum up the flour each day needs", status: "backlog", priority: 0 }),
  issue(40, 13, { title: "Take a deposit for wedding cakes", status: "backlog", priority: 0, labels: ["payments"], project: "cards", assignee: "kenji" }),
  issue(37, 11, { title: "Keep a note about a customer", status: "backlog", priority: 0 }),
  issue(36, 11, { title: "Warn when the oven plan is too tight", status: "backlog", priority: 0, assignee: "henrik", project: "windows" }),
  issue(32, 9, { title: "Show prices with and without tax", status: "backlog", priority: 0, labels: ["payments"] }),
  issue(25, 4, { title: "Read the order sheet out loud", status: "backlog", priority: 4, labels: ["design"] }),
  issue(24, 4, { title: "Offer a gift card by email", status: "backlog", priority: 4, labels: ["feature", "payments"], project: "cards" }),
  issue(21, 3, { title: "Remember the shop somebody picked last", status: "backlog", priority: 4, assignee: "tomas" }),

  issue(43, 15, {
    title: "Hide sold out bread from the order page",
    status: "review",
    priority: 2,
    assignee: "amara",
    labels: ["feature"],
    project: "rush",
    due: "2026-12-24",
    subscribers: ["amara", "jo"],
    activity: [{ id: "43-a", kind: "status", who: "amara", at: "2026-12-22T17:30:00Z", from: "progress", to: "review" }],
  }),
  issue(39, 12, { title: "The clock is an hour off in Lisbon", status: "review", priority: 3, assignee: "henrik", labels: ["bug"], project: "windows" }),

  issue(34, 10, { title: "Sort orders by pickup time", status: "done", priority: 2, assignee: "jo", labels: ["orders"], project: "rush", updatedAt: "2026-12-19T13:00:00Z" }),
  issue(31, 9, { title: "Stop a basket from emptying by itself", status: "done", priority: 1, assignee: "kenji", labels: ["bug", "orders"], updatedAt: "2026-12-16T10:00:00Z" }),
  issue(27, 6, { title: "Make the total readable in the sun", status: "done", priority: 3, assignee: "leila", labels: ["design"], updatedAt: "2026-12-15T09:00:00Z" }),
  issue(23, 3, { title: "Say which card was used on the receipt", status: "done", priority: 3, assignee: "kenji", labels: ["payments"], project: "cards", updatedAt: "2026-12-11T09:00:00Z" }),
  issue(22, 3, { title: "Open the shop page twice as fast", status: "done", priority: 2, assignee: "tomas", updatedAt: "2026-12-10T09:00:00Z" }),
  issue(18, 1, { title: "Let a baker leave a note on an order", status: "done", priority: 3, assignee: "amara", labels: ["feature"], updatedAt: "2026-12-09T09:00:00Z" }),
  issue(20, 2, { title: "Order by fax", status: "canceled", priority: 0, updatedAt: "2026-12-08T09:00:00Z" }),
  issue(19, 2, { title: "A second basket for the office", status: "canceled", priority: 4, updatedAt: "2026-12-07T09:00:00Z" }),
];

export const NOTIFICATIONS: FocusNotification[] = [
  { id: "n1", issue: sub(38), kind: "comment", who: "kenji", text: "Kenji answered: Found it. The key we send with a payment", at: "2026-12-23T09:58:00Z" },
  { id: "n2", issue: sub(43), kind: "status", who: "amara", text: "Amara moved it to In Review", at: "2026-12-22T17:30:00Z" },
  { id: "n3", issue: sub(41), kind: "mention", who: "leila", text: "Leila mentioned you: Can we ship the switch first?", at: "2026-12-22T14:05:00Z" },
  { id: "n4", issue: sub(44), kind: "assigned", who: "henrik", text: "Henrik gave this to you", at: "2026-12-22T09:12:00Z" },
  { id: "n5", issue: sub(38), kind: "due", text: "Overdue", at: "2026-12-22T08:00:00Z", read: true },
  { id: "n6", issue: sub(35), kind: "comment", who: "leila", text: "Leila answered: The Friday list is almost always the same", at: "2026-12-21T15:40:00Z" },
  { id: "n7", issue: sub(41), kind: "status", who: "amara", text: "Amara set the priority to Urgent", at: "2026-12-21T16:44:00Z", read: true },
  { id: "n8", issue: sub(29), kind: "assigned", who: "amara", text: "Amara gave this to you", at: "2026-12-18T11:05:00Z", read: true },
  { id: "n9", issue: sub(34), kind: "status", who: "kenji", text: "Kenji moved it to Done", at: "2026-12-19T13:00:00Z", read: true },
];
