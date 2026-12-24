import type { RainbowColumn, RainbowGroup, RainbowItem, RainbowPerson, RainbowUpdate, RainbowValue, RainbowView } from "@/components/screens/rainbow-projects-screen";

/* Acme runs small street markets. This is the board for the next one, a night market on a harbour. */

export const NOW = "2026-12-16T10:24:00Z";

export const people: RainbowPerson[] = [
  { id: "jo", name: "Jo Rivera", color: "yellow", role: "Market lead" },
  { id: "amara", name: "Amara Osei", color: "indigo", role: "Stalls" },
  { id: "tomasz", name: "Tomasz Zieliński", color: "deep-green", role: "Build and power" },
  { id: "leilani", name: "Leilani Kahale", color: "magenta", role: "Food and drink" },
  { id: "farid", name: "Farid Haddad", color: "ocean", role: "Permits" },
  { id: "ingrid", name: "Ingrid Solberg", color: "wine", role: "Posters and press" },
  { id: "minh", name: "Minh Pham", color: "deep-orange", role: "Money" },
];

export const groups: RainbowGroup[] = [
  { id: "week", name: "This week", color: "blue", order: 1 },
  { id: "january", name: "Early January", color: "purple", order: 2 },
  { id: "build", name: "Build and open", color: "pink", order: 3 },
  { id: "after", name: "After the market", color: "aqua", order: 4 },
];

export const columns: RainbowColumn[] = [
  { id: "owner", name: "Person", kind: "people", order: 1 },
  {
    id: "status",
    name: "Status",
    kind: "status",
    order: 2,
    help: "Done strikes the date through",
    labels: [
      { id: "working", name: "Working on it", color: "orange" },
      { id: "stuck", name: "Stuck", color: "red" },
      { id: "done", name: "Done", color: "green", done: true },
      { id: "review", name: "Ready for review", color: "sky" },
      { id: "waiting", name: "Waiting on others", color: "purple" },
      { id: "planned", name: "Planned", color: "indigo" },
    ],
  },
  { id: "due", name: "Due date", kind: "date", order: 3, help: "The day it has to be finished" },
  {
    id: "priority",
    name: "Priority",
    kind: "status",
    order: 5,
    labels: [
      { id: "critical", name: "Critical", color: "wine" },
      { id: "high", name: "High", color: "violet" },
      { id: "medium", name: "Medium", color: "blue" },
      { id: "low", name: "Low", color: "lavender" },
    ],
  },
  { id: "timeline", name: "Timeline", kind: "timeline", order: 6 },
  { id: "budget", name: "Budget", kind: "number", order: 4, unit: { text: "$" }, help: "What we agreed to spend" },
  { id: "hours", name: "Hours", kind: "number", order: 7, unit: { text: "h", after: true } },
  { id: "signed", name: "Signed off", kind: "check", order: 8 },
  { id: "notes", name: "Notes", kind: "text", order: 9, width: 220 },
];

export const views: RainbowView[] = [
  { id: "main", name: "Main table", kind: "table" },
  { id: "timeline", name: "Timeline", kind: "timeline" },
  { id: "gantt", name: "Gantt", kind: "gantt" },
  { id: "kanban", name: "Kanban", kind: "kanban" },
  { id: "chart", name: "Chart", kind: "chart" },
];

export const board = {
  name: "Harbour night market",
  about:
    "Everything between now and the first evening of the night market on 30 January: the stalls, the food, the power on the pier and the people who make it run. Talk about a task in the task itself, so the next person finds it.",
  starred: true,
};

const DAY = 864e5;
const day = (month: number, date: number) => `${month === 12 ? 2026 : 2027}-${String(month).padStart(2, "0")}-${String(date).padStart(2, "0")}`;

type Row = [name: string, owner: string, status: string, due: [number, number] | null, priority: string, from: [number, number] | null, budget: number | null, hours: number | null, signed?: boolean, notes?: string];
const ROWS: Record<string, Row[]> = {
  week: [
    ["Confirm the pier with the harbour office", "farid", "done", [12, 14], "critical", [12, 7], 2400, 6, true, "Pier B, 4 pm to midnight"],
    ["Send contracts to 42 stall holders", "amara", "working", [12, 18], "high", [12, 14], 0, 14, false, "31 are back"],
    ["Draw the floor plan with two ways out", "tomasz jo", "review", [12, 17], "high", [12, 10], 350, 18],
    ["Get quotes for a quiet generator", "tomasz", "stuck", [12, 15], "critical", [12, 9], 5200, 4, false, "Two of three quotes are in"],
    ["Pick the poster", "ingrid", "done", [12, 15], "medium", [12, 8], 900, 9, true],
    ["Open the food stall applications", "leilani", "working", [12, 16], "medium", [12, 14], null, 5],
    ["Book the first aid team", "jo", "", [12, 18], "high", null, 780, 2],
  ],
  january: [
    ["Print 600 posters and 4,000 flyers", "ingrid", "waiting", [1, 5], "medium", [12, 28], 1640, 3, false, "Paper arrives on the 29th"],
    ["Choose twelve food stalls", "leilani amara", "working", [1, 7], "high", [12, 21], null, 16],
    ["Send the noise plan to the city", "farid", "stuck", [1, 4], "critical", [12, 18], 260, 7, false, "Needs the band list first"],
    ["Rent 18 heaters", "tomasz", "done", [1, 8], "medium", [1, 4], 2150, 2],
    ["Book four bands and a brass trio", "jo", "working", [1, 6], "high", [12, 17], 3800, 12],
    ["Set up card payments for new stalls", "minh", "planned", [1, 11], "medium", [1, 7], 420, 8],
    ["Write to the neighbours", "ingrid farid", "planned", [1, 12], "low", [1, 11], 120, 3],
    ["Insurance for the weekend", "minh", "review", [1, 5], "critical", [12, 16], 1980, 4],
    ["Find thirty volunteers", "amara", "working", [1, 15], "medium", [12, 28], 0, 20, false, "19 so far"],
  ],
  build: [
    ["Mark the stall spots on the pier", "tomasz", "planned", [1, 27], "medium", [1, 27], 90, 5],
    ["Bring in power and water", "tomasz", "planned", [1, 28], "critical", [1, 27], 4300, 22],
    ["Hang the lanterns", "amara leilani", "planned", [1, 28], "low", [1, 28], 1150, 16],
    ["Fire safety walk", "farid", "waiting", [1, 29], "critical", [1, 29], 0, 3],
    ["Food safety check with the city", "leilani", "waiting", [1, 29], "critical", [1, 29], 340, 4],
    ["Sound check", "jo", "planned", [1, 30], "medium", [1, 30], 0, 3],
    ["Welcome the stall holders", "amara jo ingrid minh", "", [1, 30], "high", [1, 30], 260, 6],
    ["Photos of the first evening", "ingrid", "review", [1, 30], "low", [1, 30], 650, 6],
  ],
  after: [
    ["Take everything down before noon", "tomasz", "planned", [2, 1], "high", [1, 31], 800, 18],
    ["Pay the bands and the crew", "minh", "planned", [2, 5], "high", [2, 2], 6400, 5],
    ["Ask stall holders how it went", "amara", "", [2, 9], "low", [2, 3], 0, 6],
    ["Count what we made", "minh jo", "", [2, 12], "medium", [2, 8], null, 7],
    ["Thank the neighbours", "ingrid", "", null, "low", null, 80, 1],
  ],
};

const said = (id: string, who: string, at: string, text: string, more: Partial<RainbowUpdate> = {}): RainbowUpdate => ({ id, who, at, text, ...more });
const TALK: Record<string, RainbowUpdate[]> = {
  "week-3": [
    said("u1", "tomasz", "2026-12-15T15:10:00Z", "Two quotes are in. The cheaper one hums at **68 decibels** at ten metres, which is too loud next to the stage.\n\n- North Pier Power: $5,150, 54 dB\n- Bright & Sons: $3,900, 68 dB\n- Third quote: promised for Monday, nothing yet", {
      likes: ["jo", "minh"],
      replies: [
        { id: "u1a", who: "minh", at: "2026-12-15T15:42:00Z", text: "We have $5,200 for this, so the quiet one fits. Just.", likes: ["tomasz"] },
        { id: "u1b", who: "jo", at: "2026-12-16T09:58:00Z", text: "@Tomasz Zieliński take the quiet one if the third is not here by noon 🙏" },
      ],
    }),
    said("u2", "farid", "2026-12-11T08:30:00Z", "The city wants the *decibel sheet* with the noise plan. Please keep the paper from whoever we choose.", { likes: ["tomasz"] }),
  ],
  "week-1": [said("u3", "amara", "2026-12-16T08:05:00Z", "31 of 42 are signed. I call the last eleven today and tomorrow.", { likes: ["jo"] })],
  "week-2": [
    said("u4", "tomasz", "2026-12-15T11:20:00Z", "Second way out is now next to the ticket hut, 3.2 m wide. @Farid Haddad is that enough?", {
      replies: [{ id: "u4a", who: "farid", at: "2026-12-15T12:01:00Z", text: "They ask for 3 m, so yes 👍" }],
    }),
  ],
  "week-0": [said("u5", "farid", "2026-12-14T13:40:00Z", "Signed. We have the pier until midnight and the gate key from the 27th.", { likes: ["jo", "amara", "tomasz", "ingrid"] })],
  "january-1": [said("u6", "leilani", "2026-12-14T17:15:00Z", "Nineteen have applied before we even opened. I made a short list with one of each kind, so nobody sells dumplings next to dumplings.")],
  "january-2": [said("u7", "farid", "2026-12-15T09:00:00Z", "I cannot send this without the bands and the times they play. @Jo Rivera when do you know?")],
  "january-8": [said("u8", "amara", "2026-12-12T10:10:00Z", "Nineteen people said yes. The evening shift is the hard one.")],
};

export const items: RainbowItem[] = Object.entries(ROWS).flatMap(([group, rows]) =>
  rows.map(([name, owner, status, due, priority, from, budget, hours, signed, notes], n): RainbowItem => {
    const id = `${group}-${n}`;
    const values: Record<string, RainbowValue> = {
      owner: owner.split(" "),
      status: status || null,
      due: due && day(...due),
      priority,
      timeline: due && from && { from: day(...from), to: day(...due) },
      budget,
      hours,
      signed: signed ?? null,
      notes: notes ?? null,
    };
    const made = Date.parse("2026-12-02T09:00:00Z") + n * 36e5;
    return {
      id,
      name,
      group,
      order: n + 1,
      values,
      updates: TALK[id] ?? [],
      log: [
        { id: `${id}-a`, who: "jo", at: new Date(made).toISOString(), to: name },
        { id: `${id}-b`, who: owner.split(" ")[0], at: new Date(made + DAY).toISOString(), column: "priority", to: { critical: "Critical", high: "High", medium: "Medium", low: "Low" }[priority] },
        ...(status === "done" ? [{ id: `${id}-c`, who: owner.split(" ")[0], at: new Date(made + 12 * DAY).toISOString(), column: "status", from: "Working on it", to: "Done" }] : []),
      ],
    };
  })
);
