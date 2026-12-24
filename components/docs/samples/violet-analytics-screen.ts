import type { AnalyticsBoard, AnalyticsEvent, AnalyticsNote, AnalyticsPerson, AnalyticsReport, AnalyticsUser, EventInfo, EventValue, PropertyInfo } from "@/components/screens/violet-analytics-screen";

/*
 * A year of a made up app that repair workshops use for their bookings. Every
 * event comes from one seeded function, so the server and the browser draw the
 * same numbers.
 */
export const NOW = "2026-12-23T15:20:00";
export const ME = { name: "Jo Rivera", email: "jo@plain.dev" };
export const PEOPLE: AnalyticsPerson[] = [
  { id: "jo", name: "Jo Rivera" },
  { id: "amara", name: "Amara Okonjo" },
  { id: "mateus", name: "Mateus Leal" },
  { id: "ines", name: "Ines Varga" },
];

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const END = Date.parse(`${NOW}Z`);
const START = Date.parse("2025-12-01T00:00:00Z");

/** The same numbers every time, from one seed. */
function seeded(seed: number) {
  let at = seed;
  return () => {
    at = (at + 0x6d2b79f5) | 0;
    let t = Math.imul(at ^ (at >>> 15), 1 | at);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ["Amina", "Bruno", "Chiara", "Dewi", "Emeka", "Farah", "Goran", "Hana", "Ivo", "Jamal", "Kaisa", "Lamar", "Mei", "Nadia", "Oskar", "Priya", "Quinn", "Rosa", "Samir", "Tala", "Ugo", "Vera", "Wanjiru", "Xenia", "Yusuf", "Zofia"];
const LAST = ["Abara", "Bielska", "Carvalho", "Dahl", "Eze", "Ferro", "Gunawan", "Horvat", "Ilves", "Juma", "Kowal", "Laine", "Mbeki", "Nunes", "Otieno", "Pires", "Rahman", "Santoso", "Teixeira", "Vidal"];
const SHOPS = ["Harbour", "Station", "Two Rivers", "Old Mill", "North Gate", "Lantern", "Copper", "Willow", "Market", "Bridge", "Hilltop", "Corner", "Canal", "Red Door", "Seven Hills", "Garden", "Tram", "Lighthouse", "Quarry", "Orchard"];
const TRADES = ["Cycles", "Repairs", "Motors", "Tools"];

type Choice<T> = [T, number][];
function pick<T>(random: () => number, choices: Choice<T>): T {
  let at = random() * choices.reduce((sum, [, weight]) => sum + weight, 0);
  for (const [value, weight] of choices) if ((at -= weight) < 0) return value;
  return choices[0][0];
}
const COUNTRIES: Choice<string> = [["Portugal", 30], ["Kenya", 22], ["Poland", 17], ["Indonesia", 14], ["Croatia", 10], ["Finland", 7]];
const DEVICES: Choice<string> = [["Laptop", 50], ["Phone", 34], ["Tablet", 16]];
const REPAIRS: Choice<string> = [["Brakes", 28], ["Full service", 24], ["Gears", 19], ["Wheels", 17], ["Frame", 6], ["Electrics", 6]];
const PLANS: Choice<string> = [["Free", 48], ["Team", 38], ["Business", 14]];

function make() {
  const random = seeded(20261223);
  const users: AnalyticsUser[] = [];
  const list: Omit<AnalyticsEvent, "id">[] = [];
  const shops = SHOPS.flatMap((name) => TRADES.map((trade) => `${name} ${trade}`));
  for (let n = 0; n < 520; n++) {
    const shop = shops[Math.floor(random() ** 1.4 * shops.length)];
    /* More people join as the year goes on, and more again after the new booking page. */
    let joined = START + random() ** 0.72 * (END - START);
    if (random() < 0.12) joined = Date.parse("2026-09-15T00:00:00Z") + random() * 21 * DAY;
    joined = Math.floor(joined / DAY) * DAY + (7 + random() * 12) * HOUR;
    if (joined > END) joined = END - random() * 30 * HOUR;
    const name = `${FIRST[n % FIRST.length]} ${LAST[(n * 7 + Math.floor(n / FIRST.length)) % LAST.length]}`;
    const plan = pick(random, PLANS);
    const id = `u${n + 1}`;
    users.push({
      id,
      name,
      email: `${name.toLowerCase().replace(" ", ".")}@${shop.toLowerCase().replaceAll(" ", "-")}.example`,
      props: { Country: pick(random, COUNTRIES), Plan: plan, Role: pick(random, [["Mechanic", 46], ["Owner", 30], ["Front desk", 24]]), Workshop: shop, "Heard from": pick(random, [["Search", 40], ["A friend", 27], ["Newsletter", 16], ["Trade fair", 17]]) },
    });
    const favourite = pick(random, DEVICES);
    const add = (event: string, at: number, props: Record<string, EventValue> = {}) => {
      if (at <= END) list.push({ name: event, time: new Date(at).toISOString().slice(0, 19), user: id, props: { Device: random() < 0.72 ? favourite : pick(random, DEVICES), ...props } });
    };
    add("Sign up", joined);
    const keen = (plan === "Free" ? 0.2 : plan === "Team" ? 0.42 : 0.55) * (0.6 + random() * 0.8);
    const leaves = random() < 0.34 ? joined + random() ** 2 * 150 * DAY : Infinity;
    for (let day = Math.floor(joined / DAY) * DAY; day <= END && day < leaves; day += DAY) {
      const age = (day - joined) / DAY;
      const weekday = new Date(day).getUTCDay();
      const quiet = weekday === 0 ? 0.16 : weekday === 6 ? 0.45 : 1;
      const month = new Date(day).getUTCMonth();
      const season = [0.8, 0.85, 1.05, 1.2, 1.25, 1.15, 1, 0.8, 1.1, 1.15, 1.05, 0.95][month];
      const iso = new Date(day).toISOString().slice(0, 10);
      /* The day the app was down, which has a note. */
      const down = iso === "2026-12-09" ? 0.25 : 1;
      if (age >= 0 && random() > keen * (0.62 + 0.85 * Math.exp(-age / 14)) * quiet * season * down) continue;
      const at = Math.max(joined + 4 * 60_000, day + (7 + (random() + random()) * 5.5) * HOUR);
      add("Open app", at);
      if (random() < 0.12) add("Open app", at + (2 + random() * 4) * HOUR);
      if (random() < 0.05) add("Invite teammate", at + 6 * 60_000);
      if (random() < 0.13) add("Order parts", at + 20 * 60_000, { "Parts": 1 + Math.floor(random() ** 2 * 14) });
      if (random() > (plan === "Free" ? 0.42 : 0.62)) continue;
      const repair = pick(random, REPAIRS);
      const booked = at + (3 + random() * 40) * 60_000;
      add("Create booking", booked, { "Repair type": repair });
      if (random() > 0.8) continue;
      const finished = booked + (3 + random() ** 1.6 * 70) * HOUR;
      add("Finish repair", finished, { "Repair type": repair });
      if (random() > 0.84) continue;
      const base = { Brakes: 45, "Full service": 120, Gears: 70, Wheels: 85, Frame: 260, Electrics: 150 }[repair] ?? 60;
      const amount = Math.round(base * (0.7 + random() * 0.8));
      const sent = finished + (0.1 + random() * 5) * HOUR;
      add("Send invoice", sent, { "Repair type": repair, "Invoice amount": amount });
      if (random() < 0.83) add("Invoice paid", sent + (0.5 + random() ** 2 * 140) * HOUR, { "Repair type": repair, "Invoice amount": amount });
    }
  }
  list.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : a.user < b.user ? -1 : 1));
  return { users, events: list.map((event, n): AnalyticsEvent => ({ id: `e${n + 1}`, ...event })) };
}

export const { users: USERS, events: EVENTS } = make();

export const EVENT_INFO: EventInfo[] = [
  { name: "Open app", group: "Account", description: "Someone opened the app and was logged in." },
  { name: "Sign up", group: "Account", description: "A new person finished the sign up." },
  { name: "Invite teammate", group: "Account", description: "An invite was sent to a colleague." },
  { name: "Create booking", group: "Workshop", description: "A repair was put in the calendar." },
  { name: "Finish repair", group: "Workshop", description: "A booking was marked as done." },
  { name: "Order parts", group: "Workshop", description: "Parts were ordered from a supplier." },
  { name: "Send invoice", group: "Money", description: "An invoice went out to a customer." },
  { name: "Invoice paid", group: "Money", description: "A customer paid an invoice in full." },
];

export const PROPERTIES: PropertyInfo[] = [
  { name: "Device", on: "event", description: "What the app was open on." },
  { name: "Repair type", on: "event", description: "What had to be repaired." },
  { name: "Invoice amount", on: "event", type: "number", prefix: "$", description: "The total of the invoice, with tax." },
  { name: "Parts", on: "event", type: "number", description: "How many parts were in the order." },
  { name: "Country", on: "user", description: "Where the workshop is." },
  { name: "Plan", on: "user", description: "What the workshop pays for." },
  { name: "Role", on: "user", description: "What the person does in the workshop." },
  { name: "Workshop", on: "user", description: "The name of the workshop." },
  { name: "Heard from", on: "user", description: "What people answered in the sign up." },
];

const FUNNEL: AnalyticsReport["funnel"] = {
  steps: [
    { id: "f1", event: "Create booking" },
    { id: "f2", event: "Finish repair" },
    { id: "f3", event: "Send invoice" },
    { id: "f4", event: "Invoice paid" },
  ],
  within: 14,
  unit: "day",
  every: true,
};
const RETENTION: AnalyticsReport["retention"] = { first: { id: "r1", event: "Sign up" }, then: { id: "r2", event: "*" }, unit: "day" };
const REST = { filters: [], breakdown: [], range: { last: "30d" }, unit: "day", chart: "line", funnel: FUNNEL, retention: RETENTION } satisfies Partial<AnalyticsReport>;

export const REPORTS: AnalyticsReport[] = [
  {
    ...REST,
    id: "growth",
    name: "People and bookings",
    kind: "insights",
    metrics: [
      { id: "a", events: [{ id: "a1", event: "*" }], measure: "uniques" },
      { id: "b", events: [{ id: "b1", event: "Create booking" }], measure: "total" },
    ],
    filters: [{ id: "f1", property: "Country", test: "is", values: ["Portugal", "Kenya"] }],
    breakdown: ["Device"],
    by: "jo",
    updated: "2026-12-22T16:40:00",
  },
  {
    ...REST,
    id: "active",
    name: "Active people each day",
    kind: "insights",
    metrics: [{ id: "a", events: [{ id: "a1", event: "*" }], measure: "uniques" }],
    compare: "period",
    by: "jo",
    updated: "2026-12-21T10:05:00",
  },
  {
    ...REST,
    id: "paid",
    name: "From booking to paid",
    description: "How many bookings end with a paid invoice",
    kind: "funnel",
    metrics: [{ id: "a", events: [{ id: "a1", event: "*" }], measure: "uniques" }],
    range: { last: "3m" },
    by: "amara",
    updated: "2026-12-18T09:20:00",
  },
  {
    ...REST,
    id: "return",
    name: "Who comes back after sign up",
    kind: "retention",
    metrics: [{ id: "a", events: [{ id: "a1", event: "*" }], measure: "uniques" }],
    range: { last: "3m" },
    by: "mateus",
    updated: "2026-12-16T14:30:00",
  },
  {
    ...REST,
    id: "revenue",
    name: "Money from invoices",
    description: "Paid invoices by plan",
    kind: "insights",
    metrics: [{ id: "a", events: [{ id: "a1", event: "Invoice paid" }], measure: "sum", property: "Invoice amount" }],
    breakdown: ["Plan"],
    range: { last: "12m" },
    unit: "month",
    chart: "stack",
    by: "amara",
    updated: "2026-12-15T11:00:00",
  },
  {
    ...REST,
    id: "repairs",
    name: "Bookings by repair",
    kind: "insights",
    metrics: [{ id: "a", events: [{ id: "a1", event: "Create booking" }], measure: "total" }],
    breakdown: ["Repair type"],
    chart: "bar",
    by: "ines",
    updated: "2026-12-12T13:15:00",
  },
  {
    ...REST,
    id: "devices",
    name: "What people work on",
    kind: "insights",
    metrics: [{ id: "a", events: [{ id: "a1", event: "Open app" }], measure: "uniques" }],
    breakdown: ["Device"],
    chart: "pie",
    by: "ines",
    updated: "2026-12-11T08:45:00",
  },
  {
    ...REST,
    id: "totals",
    name: "This week in numbers",
    kind: "insights",
    metrics: [
      { id: "a", events: [{ id: "a1", event: "*" }], measure: "uniques", name: "Active people" },
      { id: "b", events: [{ id: "b1", event: "Create booking" }], measure: "total", name: "Bookings" },
      { id: "c", events: [{ id: "c1", event: "Invoice paid" }], measure: "sum", property: "Invoice amount", name: "Paid" },
    ],
    range: { last: "7d" },
    compare: "period",
    chart: "metric",
    by: "jo",
    updated: "2026-12-20T17:10:00",
  },
];

export const BOARDS: AnalyticsBoard[] = [
  {
    id: "core",
    name: "Monday numbers",
    description: "What we look at every Monday",
    pinned: true,
    starred: true,
    by: "jo",
    updated: "2026-12-22T16:42:00",
    cards: [
      { id: "c1", report: "totals", wide: 12, tall: 150 },
      { id: "c2", report: "growth", wide: 8, tall: 260 },
      { id: "c3", text: "Bookings follow the week. Compare a Monday with a Monday, and leave weekends out before you call something a drop.", wide: 4, tall: 260 },
      { id: "c4", report: "paid", wide: 6, tall: 240 },
      { id: "c5", report: "return", wide: 6, tall: 240 },
      { id: "c6", report: "repairs", wide: 6, tall: 230 },
      { id: "c7", report: "devices", wide: 6, tall: 230 },
    ],
  },
  {
    id: "money",
    name: "Money",
    by: "amara",
    updated: "2026-12-15T11:02:00",
    cards: [
      { id: "m1", report: "revenue", wide: 12, tall: 280 },
      { id: "m2", report: "paid", wide: 12, tall: 260 },
    ],
  },
  { id: "launch", name: "Tablet launch", by: "ines", updated: "2026-12-10T09:00:00", cards: [] },
];

export const NOTES: AnalyticsNote[] = [
  { id: "n1", date: "2026-12-09", text: "The app was down from 9 until 14", tag: "Trouble", by: "mateus" },
  { id: "n2", date: "2026-12-16", text: "Version 4.2, with the calendar for tablets", tag: "Release", by: "ines" },
  { id: "n3", date: "2026-09-15", text: "New booking page for everyone", tag: "Release", by: "ines" },
  { id: "n4", date: "2026-11-03", text: "Trade fair in Porto", tag: "Marketing", by: "amara" },
];
