import type { Block, BlockType, Cover, Database, DocPage, Person, Span, Team, Template, Thread, Version } from "@/components/screens/paper-docs-screen";

/* Acme makes folded lamps in a small workshop. Every name, number and page here is made up. */

export const NOW = "2026-12-17T15:30:00Z";
const at = (daysAgo: number, time = "10:00") => `2026-12-${String(17 - daysAgo).padStart(2, "0")}T${time}:00Z`;

export const ME: Person = { id: "jo", name: "Jo Rivera", email: "jo@plain.dev", color: "blue" };
export const PEOPLE: Person[] = [
  ME,
  { id: "amara", name: "Amara Okafor", email: "amara@acme.example", color: "orange" },
  { id: "kenji", name: "Kenji Mori", email: "kenji@acme.example", color: "green" },
  { id: "lena", name: "Lena Fischer", email: "lena@acme.example", color: "purple" },
  { id: "tomas", name: "Tomás Duarte", email: "tomas@acme.example", color: "pink" },
  { id: "priya", name: "Priya Nair", email: "priya@acme.example", color: "yellow" },
  { id: "elif", name: "Elif Kaya", email: "elif@acme.example", color: "red" },
  { id: "noah", name: "Noah Lindqvist", email: "noah@acme.example", color: "brown" },
];

export const TEAMS: Team[] = [
  { id: "workshop", name: "Workshop", icon: "🔨" },
  { id: "shop", name: "Shop and studio", icon: "🏪" },
];

/* Blocks are short to write here: a kind, the words, and what else it has. */
let count = 0;
const b = (type: BlockType, words: string | Span[] = "", more: Partial<Block> = {}): Block => ({
  id: `b${(count += 1)}`,
  type,
  ...(["divider", "table", "page", "database"].includes(type) ? {} : { text: typeof words === "string" ? (words ? [{ text: words }] : []) : words }),
  ...more,
});
const p = (words: string | Span[], more?: Partial<Block>) => b("text", words, more);
const list = (type: "bullet" | "number", ...items: (string | Span[])[]) => items.map((item) => b(type, item));
const todo = (words: string, checked = false, depth?: number) => b("todo", words, { checked: checked || undefined, depth });
const cell = (text: string): Span[] => (text ? [{ text }] : []);

const PARTS: Database = {
  name: "Launch tasks",
  columns: [
    { id: "name", name: "Task", type: "title", width: 188 },
    {
      id: "area",
      name: "Area",
      type: "select",
      width: 118,
      options: [
        { id: "make", name: "Making", color: "orange" },
        { id: "photo", name: "Photos", color: "pink" },
        { id: "shop", name: "Shop", color: "blue" },
        { id: "press", name: "Press", color: "purple" },
      ],
    },
    {
      id: "status",
      name: "Status",
      type: "status",
      options: [
        { id: "todo", name: "Not started", color: "gray" },
        { id: "doing", name: "In progress", color: "yellow" },
        { id: "check", name: "To check", color: "purple" },
        { id: "done", name: "Done", color: "green" },
      ],
    },
    { id: "due", name: "Due", type: "date", width: 158 },
    { id: "owner", name: "Owner", type: "person", width: 160 },
    { id: "hours", name: "Hours", type: "number", width: 84 },
  ],
  lines: [
    ["Cut the first 60 shades", "make", "done", "2026-12-08", "kenji", 14],
    ["Test the hinge 10,000 times", "make", "done", "2026-12-11", "kenji", 6],
    ["Order linen cord", "make", "check", "2026-12-15", "priya", 2],
    ["Photos on the grey wall", "photo", "doing", "2026-12-18", "lena", 8],
    ["Write the shop page", "shop", "doing", "2026-12-19", "jo", 5],
    ["Set the price with tax", "shop", "check", "2026-12-19", "amara", 1],
    ["Letter to 40 lighting shops", "press", "todo", "2027-01-05", "tomas", 4],
    ["Box that folds flat", "make", "todo", "2027-01-08", "noah", 9],
    ["Open orders", "shop", "todo", "2027-01-14", "jo", 1],
  ].map(([name, area, status, due, owner, hours], n) => ({
    id: `task-${n + 1}`,
    cells: { name, area, status, due, owner, hours },
    ...(n === 3 && {
      blocks: [
        { id: "photo-1", type: "text" as const, text: [{ text: "One lamp, one chair, the light of the late afternoon." }] },
        { id: "photo-2", type: "todo" as const, text: [{ text: "Open and folded, from the same spot" }], checked: true },
        { id: "photo-3", type: "todo" as const, text: [{ text: "Close picture of the hinge" }] },
        { id: "photo-4", type: "todo" as const, text: [{ text: "One with a hand in it, for the size" }] },
      ],
    }),
  })),
  views: [
    { id: "table", name: "Table", type: "table" },
    { id: "board", name: "Board", type: "board", group: "status" },
  ],
  view: "table",
};

const quoteSpans = (threads: boolean): Span[] => [
  { text: "The Fold", bold: true, ...(threads && { comment: "t-name" }) },
  { text: " is a lamp you can post. It arrives flat in a box the size of a book, opens in one move and stands on its own. This page is where we keep what we decided, why we decided it, and what has to happen before orders open on " },
  { text: "14 January", bold: true },
  { text: "." },
];

function plan(threads: boolean): Block[] {
  count = 0;
  return [
    b("quote", quoteSpans(threads)),
    b("h2", "1. What it is for"),
    p("Most lamps are bought once and never moved. Ours is for people who rent, who move every two years and who carry their things up four floors. It has to survive that, and still be the nicest thing on the table."),
    p([{ text: "So we test every idea with one question: " }, { text: "would you take it with you?", italic: true }, { text: " If the answer is no, it does not matter how good it looks on a stand. The interviews are in " }, { text: "What renters told us", link: "#interviews" }, { text: "." }]),
    b("divider"),
    b("h2", "2. How it is made"),
    b("h3", "The shade"),
    p([{ text: "One sheet of birch paper, 0.6 mm, scored on both sides. We tried 0.4 mm and it " }, ...(threads ? [{ text: "sagged after a week", comment: "t-paper" }, { text: " in the warm room." }] : [{ text: "sagged after a week in the warm room." }])]),
    ...list("bullet", "Twelve folds, all cut in one pass", [{ text: "Coated with " }, { text: "plant wax", back: "yellow" as const }, { text: ", so it can be wiped" }]),
    b("bullet", "Two coats on the outside", { depth: 1 }),
    b("bullet", "One on the inside, or it goes brown near the bulb", { depth: 1 }),
    b("bullet", "Made here, on the small table cutter"),
    b("h3", "The hinge"),
    ...list("number", "Bend the brass strip cold", "Drill, then clean the edge by hand", "Fix it with two rivets, never with glue"),
    b("callout", [{ text: "The strip has a sharp edge until it is brushed. " }, { text: "Wear gloves", bold: true }, { text: " at the bench." }], { icon: "⚠️", back: "yellow" }),
    b("h2", "3. What is left to do"),
    todo("Agree on the colour of the cord", true),
    todo("Hang the test lamp in the shop window"),
    todo("Ask three visitors to fold it without help", false, 1),
    todo("Write down where they stop", false, 1),
    todo("Print the card with the folding steps"),
    b("database", "", { database: PARTS }),
    b("h2", "4. Numbers"),
    b("table", "", {
      header: true,
      rows: [
        ["Part", "Cost", "From"].map(cell),
        ["Birch paper, one sheet", "€3.10", "Mill in Tampere"].map(cell),
        ["Brass strip and rivets", "€2.45", "Metal shop next door"].map(cell),
        ["Linen cord, 2 m", "€4.80", "Porto"].map(cell),
        ["Bulb, 4 W", "€2.20", "Usual supplier"].map(cell),
      ],
    }),
    b("toggle", "How we got to the price of €89", { open: true }),
    p("Parts are €12.55 and one lamp takes 40 minutes. Shops take their half, so the price has to carry that too.", { depth: 1 }),
    p([{ text: "The sheet says " }, { text: "(parts + time) * 2.4", code: true }, { text: " and we rounded down." }], { depth: 1 }),
    b("toggle", "Colours we said no to"),
    b("bullet", "Mint, it looked like a dentist", { depth: 1 }),
    b("bullet", "Black, you could not see the folds", { depth: 1 }),
    b("h2", "5. For the shop page"),
    b("code", "fold:\n  size_open: 32 x 24 cm\n  size_flat: 32 x 3 cm\n  weight: 410 g\n  light: 2700 K", { language: "Plain text" }),
    b("page", "", { page: "steps" }),
    b("page", "", { page: "interviews" }),
    p(""),
  ];
}

const say = (id: string, by: string, when: string, text: string) => ({ id, by, at: when, text });
const ABOUT: Thread = { id: "t-page", messages: [say("m1", "amara", at(2, "09:10"), "Kenji still has to read part 2, the rest is agreed.")] };
const THREADS: Thread[] = [
  ABOUT,
  { id: "t-name", quote: "The Fold", messages: [say("m2", "lena", at(0, "09:12"), "Do we keep this name? There is a chair called Fold in the shop in Lisbon."), say("m3", "jo", at(0, "13:40"), "Asked them, they do not mind. We keep it.")] },
  { id: "t-paper", quote: "sagged after a week", messages: [say("m4", "kenji", at(1, "16:05"), "I have a picture of the 0.4 one if we want to show it.")] },
  { id: "t-old", quote: "11 January", resolved: true, messages: [say("m5", "tomas", at(5, "11:00"), "Can this be the 14th? The boxes come on the 12th."), say("m6", "jo", at(5, "11:20"), "Changed.")] },
];

const everyone = { people: [{ id: "jo", role: "full" as const }, { id: "amara", role: "full" as const }, { id: "kenji", role: "edit" as const }, { id: "lena", role: "comment" as const }], general: "workspace" as const };
const onlyMe = { people: [{ id: "jo", role: "full" as const }], general: "invited" as const };

function versions(): Version[] {
  const now = plan(false);
  const title = "Folded lamp: from first sketch to the shop";
  const cutAt = (n: number) => now.slice(0, n);
  return [
    { id: "v1", at: at(0, "15:21"), by: ["jo"], title, blocks: now },
    { id: "v2", at: at(0, "13:44"), by: ["jo", "lena"], title, blocks: cutAt(29) },
    { id: "v3", at: at(0, "10:02"), by: ["kenji"], title, blocks: cutAt(24) },
    { id: "v4", at: at(1, "16:30"), by: ["kenji", "amara"], title, blocks: cutAt(17) },
    { id: "v5", at: at(1, "09:15"), by: ["amara"], title, blocks: cutAt(12) },
    { id: "v6", at: at(3, "14:50"), by: ["jo"], title: "Folded lamp", blocks: cutAt(8) },
    { id: "v7", at: at(6, "11:08"), by: ["jo", "tomas"], title: "Folded lamp", blocks: cutAt(5) },
    { id: "v8", at: at(9, "08:55"), by: ["jo"], title: "Lamp idea", blocks: cutAt(3) },
  ];
}

type Short = Omit<Partial<DocPage>, "blocks"> & { id: string; title: string; space: string; blocks?: Block[] };
const page = ({ blocks = [], ...rest }: Short): DocPage => ({ editedAt: at(6), editedBy: "jo", access: rest.space === "private" ? onlyMe : everyone, versions: [], ...rest, blocks });

export function docPages({ comments = false } = {}): DocPage[] {
  const main = plan(comments);
  return [
    page({
      id: "fold",
      title: "Folded lamp: from first sketch to the shop",
      icon: "🏮",
      cover: "workbench",
      space: "workshop",
      favorite: true,
      editedAt: at(0, "15:26"),
      threads: comments ? THREADS : [ABOUT],
      versions: versions(),
      blocks: main,
    }),
    page({
      id: "steps",
      title: "Folding steps for the card",
      icon: "✋",
      parent: "fold",
      space: "workshop",
      editedAt: at(1, "17:10"),
      editedBy: "noah",
      blocks: [p("Six pictures and as few words as we can. The card is the first thing in the box."), ...list("number", "Take the lamp out by the brass strip", "Pull both ends until it clicks", "Turn it over and push the cord in", "Stand it up"), b("callout", "If step 2 takes force, the lamp is upside down.", { icon: "💡" })],
    }),
    page({
      id: "interviews",
      title: "What renters told us",
      icon: "🎤",
      parent: "fold",
      space: "workshop",
      editedAt: at(3, "12:00"),
      editedBy: "elif",
      blocks: [
        p("Eleven talks, all in people's own homes. Elif took the notes."),
        b("quote", "I left my last lamp on the pavement. It did not fit in the car."),
        b("h2", "What came up most"),
        ...list("bullet", "Lamps break in the move, mostly the shade", "Nobody keeps the box", "The cord is always 30 cm too short"),
        b("page", "", { page: "interview-ines" }),
      ],
    }),
    page({ id: "interview-ines", title: "Talk with Inês, 4th floor", icon: "🗒️", parent: "interviews", space: "workshop", editedAt: at(8), editedBy: "elif", blocks: [p("Moved three times in five years. Owns two lamps, and one of them has tape on it.")] }),
    page({ id: "suppliers", title: "Suppliers and who to call", icon: "📦", space: "workshop", editedAt: at(4, "09:40"), editedBy: "priya", blocks: [b("table", "", { header: true, rows: [["What", "Who", "Takes"].map(cell), ["Paper", "Mill in Tampere", "9 days"].map(cell), ["Brass", "Next door", "Same day"].map(cell), ["Cord", "Weaver in Porto", "2 weeks"].map(cell)] })] }),
    page({ id: "bench", title: "Rules at the bench", icon: "🧤", space: "workshop", editedAt: at(12), editedBy: "kenji", locked: true, blocks: [p("Short, so everybody reads it."), todo("Gloves for brass"), todo("Lamp off before you change the blade"), todo("Sweep before you go")] }),
    page({ id: "window", title: "Shop window, January", icon: "🪟", space: "shop", favorite: true, editedAt: at(0, "11:32"), editedBy: "lena", threads: [{ id: "t-window", messages: [say("m7", "lena", at(0, "11:32"), "Jo, can I have six folded ones by Tuesday?")] }], blocks: [p("Nothing but lamps, all of them on, from four in the afternoon."), ...list("bullet", "Three open, on the low shelf", "Six folded, in a row like books")] }),
    page({ id: "prices", title: "Price list", icon: "🏷️", space: "shop", editedAt: at(2, "15:00"), editedBy: "amara", blocks: [p("With tax. Shops get half off from ten pieces.")] }),
    page({ id: "letters", title: "Letters to lighting shops", icon: "✉️", space: "shop", editedAt: at(5), editedBy: "tomas", blocks: [p("One letter, forty addresses, and a name written by hand on each.")] }),
    page({ id: "letters-first", title: "First letter", parent: "letters", space: "shop", editedAt: at(5), editedBy: "tomas", blocks: [p("Dear shop, we make one lamp and we would like you to see it.")] }),
    page({ id: "colours", title: "Colours we like", icon: "🎨", space: "shop", editedAt: at(10), editedBy: "lena", cover: "paper", blocks: [p("Clay, straw, sea and the one that looks like toast.")] }),
    page({ id: "fair", title: "Stand at the spring fair", icon: "🎡", space: "shared", editedAt: at(1, "08:20"), editedBy: "tomas", access: { ...everyone, general: "link" }, blocks: [p("Shared with the two studios next to us, so we do not all bring a table."), todo("Pay for the stand", true), todo("Ask about the power sockets")] }),
    page({ id: "notes", title: "Notes from Monday", icon: "📝", space: "private", editedAt: at(3, "18:05"), blocks: [p("Things to bring up, not to decide."), ...list("bullet", "Is one lamp enough for a shop?", "Noah wants a second bench")] }),
    page({ id: "reading", title: "Books to read", icon: "📚", space: "private", editedAt: at(14), blocks: [todo("The one about paper"), todo("The one about chairs", true)] }),
    page({ id: "year", title: "Next year, roughly", space: "private", editedAt: at(9), blocks: [p("A bigger lamp in spring. A smaller one never.")] }),
    page({ id: "old-lamp", title: "Clip lamp, stopped", icon: "🗜️", space: "workshop", editedAt: at(15), trashed: true, blocks: [p("The clip marked every table we put it on.")] }),
    page({ id: "old-list", title: "Shopping for the party", icon: "🥂", space: "private", editedAt: at(13), trashed: true, blocks: [todo("Bread"), todo("Too much cheese")] }),
  ];
}

export const TEMPLATES: Template[] = [
  { id: "meeting", name: "Meeting notes", icon: "🗓️", blocks: [b("h3", "Who was there"), b("bullet"), b("h3", "What we talked about"), b("bullet"), b("h3", "What happens now"), b("todo")] },
  { id: "plan", name: "Project plan", icon: "🎯", blocks: [b("quote", "What it is, in one sentence"), b("h2", "Why"), p(""), b("h2", "Steps"), b("todo"), b("todo"), b("h2", "What can go wrong"), b("bullet")] },
];

/* A bench seen from the front: a lamp, a sheet with folds, a cutter and a window. Drawn for this demo. */
const Workbench = () => (
  <svg aria-hidden viewBox="0 0 1240 420" preserveAspectRatio="xMidYMid slice" className="block size-full">
    <rect width="1240" height="420" fill="#d9cfc0" />
    <rect x="0" width="1240" height="290" fill="#e6ddd0" />
    <g>
      <rect x="850" y="-20" width="390" height="262" fill="#b9cdd0" />
      <path d="M850 180q90 -60 190 -20t200 -40V242H850Z" fill="#8fae9f" />
      <path d="M850 210q120 -40 210 -6t180 -20V242H850Z" fill="#6f9484" />
      <path d="M850 -20H1240M850 110H1240M980 -20V242M1110 -20V242" stroke="#f5efe6" strokeWidth="10" />
      <rect x="838" y="238" width="402" height="14" fill="#f5efe6" />
    </g>
    <g>
      <rect x="60" y="40" width="250" height="10" rx="2" fill="#8c5f3f" />
      {[84, 118, 146, 184, 214, 258].map((x, n) => (
        <rect key={x} x={x} y={40 - [58, 72, 50, 66, 78, 46][n]} width={[24, 18, 28, 20, 34, 16][n]} height={[58, 72, 50, 66, 78, 46][n]} fill={["#c96f4a", "#2f5d62", "#e3b25a", "#7a4a3a", "#93a889", "#c96f4a"][n]} />
      ))}
    </g>
    <path d="M0 284H1240V420H0Z" fill="#b57b4f" />
    <path d="M0 284H1240V296H0Z" fill="#cf9566" />
    <path d="M0 330h1240M0 372h1240" stroke="#a16a41" strokeWidth="2" opacity="0.6" />
    <ellipse cx="462" cy="318" rx="180" ry="26" fill="#f0c98a" opacity="0.55" />
    <g>
      <circle cx="462" cy="170" r="150" fill="#fbe8bf" opacity="0.55" />
      <path d="M380 236L402 96H522L544 236Z" fill="#fdf3dc" />
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <path key={n} d={`M${380 + n * 27.3} 236L${402 + n * 20} 96L${402 + n * 20 + 10} 96L${380 + n * 27.3 + 13.6} 236Z`} fill="#f0d9ad" />
      ))}
      <path d="M452 236H472V300H452Z" fill="#b48a3c" />
      <path d="M412 300H512L520 312H404Z" fill="#c99d48" />
    </g>
    <path d="M512 306q60 26 130 8t160 24" fill="none" stroke="#4b4038" strokeWidth="5" strokeLinecap="round" />
    <g>
      <path d="M640 330L890 306L960 368L690 396Z" fill="#f7efe0" />
      <path d="M640 330L890 306M652.5 346.500L904 321.500M665 363L918 337M677.500 379.500L932 352.500" stroke="#dcc9a6" strokeWidth="3" />
      <path d="M690 325L745 390M752 319L812 384M815 313L880 377" stroke="#dcc9a6" strokeWidth="2" strokeDasharray="8 6" />
    </g>
    <g>
      <path d="M1000 330L1118 312L1124 324L1006 344Z" fill="#c4472f" />
      <path d="M1118 312L1160 312L1124 324Z" fill="#cfd3d4" />
    </g>
    <g>
      <rect x="180" y="238" width="78" height="66" rx="8" fill="#2f5d62" />
      <path d="M258 252q30 0 30 20t-30 20" fill="none" stroke="#2f5d62" strokeWidth="9" />
      <path d="M200 238L188 150M218 238L222 138M238 238L254 158" stroke="#e3b25a" strokeWidth="7" strokeLinecap="round" />
      <path d="M188 150L184 128L196 148Z M222 138L222 114L229 138Z M254 158L260 136L263 160Z" fill="#4b4038" />
    </g>
    <g fill="#c99d48">
      <circle cx="604" cy="346" r="5" />
      <circle cx="622" cy="358" r="5" />
      <circle cx="590" cy="364" r="5" />
    </g>
  </svg>
);

export const MORE_COVERS: Cover[] = [{ id: "workbench", name: "Workbench", art: <Workbench /> }];
