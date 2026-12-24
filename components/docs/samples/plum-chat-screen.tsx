import type { ChatChannel, ChatFile, ChatMessage, ChatPerson, ChatSaved, ChatScheduled } from "@/components/screens/plum-chat-screen";

/*
 * Acme makes cargo bikes. Nobody and nothing here is real. The clock in the
 * demo starts at NOW, a Tuesday afternoon.
 */
export const NOW = "2026-12-22T14:55:00";
export const ME = "jo";

export const PEOPLE: ChatPerson[] = [
  { id: "jo", name: "Jo Rivera", title: "Product lead", email: "jo@plain.dev", phone: "+1 555 0100", color: "#2f6f8f", presence: "active", timeZone: "Europe/Lisbon" },
  { id: "mara", name: "Mara Lindqvist", title: "Design lead", email: "mara@acme.test", phone: "+46 555 0112", color: "#a1443a", presence: "active", status: { emoji: "🎧", text: "Heads down until four" }, timeZone: "Europe/Stockholm" },
  { id: "tunde", name: "Tunde Bakare", title: "Frame engineer", email: "tunde@acme.test", phone: "+234 555 0134", color: "#3b7a4b", presence: "active", timeZone: "Africa/Lagos" },
  { id: "ines", name: "Ines Carvalho", title: "Photos and film", email: "ines@acme.test", color: "#7a4a8c", presence: "away", timeZone: "Europe/Lisbon" },
  { id: "kenji", name: "Kenji Morita", title: "Web developer", email: "kenji@acme.test", color: "#4a5aa8", presence: "active", timeZone: "Asia/Tokyo" },
  { id: "priya", name: "Priya Raman", title: "Rider support", email: "priya@acme.test", phone: "+91 555 0178", color: "#8c4668", presence: "active", timeZone: "Asia/Kolkata" },
  { id: "oskar", name: "Oskar Nowak", title: "Workshop manager", email: "oskar@acme.test", color: "#8a5a12", presence: "away", status: { emoji: "🚌", text: "On the way to the workshop" }, timeZone: "Europe/Warsaw" },
  { id: "leila", name: "Leila Haddad", title: "Operations", email: "leila@acme.test", color: "#4f6b2a", presence: "active", timeZone: "Asia/Beirut" },
  { id: "caleb", name: "Caleb Osei", title: "Shops and fleets", email: "caleb@acme.test", color: "#2f5f6f", presence: "away", timeZone: "Africa/Accra" },
  { id: "noor", name: "Noor Rahman", title: "Marketing", email: "noor@acme.test", color: "#6b4a2f", presence: "active", timeZone: "Asia/Dhaka" },
  { id: "sofia", name: "Sofia Marin", title: "Intern, design", email: "sofia@acme.test", color: "#5a4a8c", presence: "away", timeZone: "America/Bogota" },
];

const everyone = PEOPLE.map((person) => person.id);

export const CHANNELS: ChatChannel[] = [
  { id: "design", name: "design", kind: "channel", people: ["jo", "mara", "tunde", "ines", "kenji", "sofia"], about: "How the bikes look, from frame to brochure.", createdBy: "jo", createdAt: "2026-03-02T09:00:00", starred: true },
  { id: "spring", name: "spring-launch", kind: "channel", people: ["jo", "mara", "ines", "noor", "caleb", "leila"], topic: "Long John goes on sale on March 3", about: "Everything for the spring launch.", createdBy: "noor", createdAt: "2026-10-12T09:00:00", starred: true },
  { id: "all", name: "all-acme", kind: "channel", people: everyone, about: "News for the whole company.", createdBy: "leila", createdAt: "2025-01-06T09:00:00" },
  { id: "workshop", name: "workshop", kind: "channel", people: ["jo", "tunde", "oskar", "leila"], about: "What is on the stands today.", createdBy: "oskar", createdAt: "2025-01-08T09:00:00" },
  { id: "website", name: "website", kind: "channel", people: ["jo", "kenji", "noor", "mara"], about: "The shop and the docs for riders.", createdBy: "kenji", createdAt: "2025-04-14T09:00:00" },
  { id: "riders", name: "rider-support", kind: "channel", people: ["jo", "priya", "oskar", "kenji"], about: "Questions from riders that need a second pair of eyes.", createdBy: "priya", createdAt: "2025-02-03T09:00:00" },
  { id: "fleets", name: "fleets", kind: "channel", people: ["jo", "caleb", "leila"], createdBy: "caleb", createdAt: "2026-05-18T09:00:00" },
  { id: "lunch", name: "lunch", kind: "channel", people: everyone, about: "Where are we eating?", createdBy: "ines", createdAt: "2025-01-06T12:00:00", notify: "none" },
  { id: "pricing", name: "pricing-2027", kind: "private", people: ["jo", "leila", "caleb"], about: "Prices before they are public.", createdBy: "jo", createdAt: "2026-11-02T09:00:00" },
  { id: "dm-mara", kind: "dm", people: ["mara"] },
  { id: "dm-tunde", kind: "dm", people: ["tunde"] },
  { id: "dm-priya", kind: "dm", people: ["priya"] },
  { id: "dm-kenji-noor", kind: "dm", people: ["kenji", "noor"] },
  { id: "dm-oskar", kind: "dm", people: ["oskar"] },
  { id: "dm-jo", kind: "dm", people: [] },
];

/* Drawn here, so the demo ships no photo. */
function Plan() {
  const rows = [
    ["Frame", 0, 3, "#d9a441"],
    ["Paint", 2, 2, "#a9b84c"],
    ["Photos", 3, 2, "#e08a5b"],
    ["Brochure", 4, 3, "#cf5f5f"],
    ["Shop pages", 5, 3, "#5b9fc4"],
    ["Launch", 7, 1, "#7a4a8c"],
  ] as const;
  return (
    <div className="px-12 pt-8 text-[8px] leading-[12px]">
      <b className="text-[10px]">Spring launch, the plan</b>
      <p className="mt-1">One frame, three colours, one day to get them all out.</p>
      <p>Red is late if it moves a week.</p>
      <div className="mt-3 grid grid-cols-[52px_1fr] gap-y-[5px]">
        <span />
        <span className="grid grid-cols-8 text-[7px] text-[#616061]">
          {["Nov 30", "Dec 7", "Dec 14", "Dec 21", "Jan 4", "Jan 18", "Feb 1", "Mar 1"].map((week) => (
            <span key={week}>{week}</span>
          ))}
        </span>
        {rows.map(([name, from, length, color]) => (
          <div key={name} className="contents">
            <span>{name}</span>
            <span className="relative border-s border-[#dddddd] bg-[#fafafa]">
              <span className="absolute inset-y-[2px] rounded-full" style={{ insetInlineStart: `${from * 12.5}%`, width: `${length * 12.5}%`, background: color }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Bike({ sky, ground, frame }: { sky: string; ground: string; frame: string }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="200" fill={sky} />
      <circle cx="262" cy="46" r="20" fill="#ffffff" opacity=".7" />
      <rect y="152" width="320" height="48" fill={ground} />
      <g fill="none" stroke="#1d1c1d" strokeWidth="4">
        <circle cx="92" cy="138" r="26" />
        <circle cx="236" cy="144" r="20" />
      </g>
      <g fill="none" stroke={frame} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M92 138l26-44 24 40h-50M118 94h30l-6 40 70 10h24M148 94l-6-16" />
      </g>
      <path d="M152 104h66l-8 34h-54z" fill={frame} />
      <path d="M108 88h22M134 76h18" stroke="#1d1c1d" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const PLAN: ChatFile = { id: "f-plan", name: "Spring launch plan.pdf", kind: "pdf", size: 482000, href: "#plan", preview: <Plan /> };
const CODE: ChatFile = {
  id: "f-code",
  name: "stock.ts",
  kind: "code",
  size: 412,
  code: `/** Bikes we can promise, not bikes we have. */
export function free(stock: Stock, orders: Order[]) {
  const held = orders
    .filter((order) => order.paid && !order.sent)
    .reduce((sum, order) => sum + order.count, 0);

  return Math.max(0, stock.count - held);
}`,
};

type Row = Omit<ChatMessage, "id" | "at" | "channel"> & { id?: string; at: string };
const say = (channel: string, rows: Row[]): ChatMessage[] => rows.map(({ id, at, ...row }, n) => ({ id: id ?? `${channel}-${n + 1}`, channel, at: at.length < 6 ? `2026-12-22T${at}:00` : `2026-12-${at}:00`, ...row }));

export const MESSAGES: ChatMessage[] = [
  ...say("design", [
    { at: "17T09:12", from: "sofia", kind: "event", text: "joined #design. Also, Kenji Morita joined." },
    { at: "17T09:20", from: "mara", text: "Welcome <@sofia>! Have a look at the paint tests first, they are on the shelf by the window." },
    { at: "17T09:22", from: "sofia", text: "Thank you! On my way 🎨", reactions: [{ emoji: "👋", by: ["mara", "jo", "tunde", "kenji"] }] },
    { at: "18T11:05", from: "tunde", text: "Second frame is off the jig. The front end is 340 g lighter and it does not flex with two kids and a week of shopping.", reactions: [{ emoji: "💪", by: ["mara", "jo"] }, { emoji: "🔥", by: ["kenji"] }] },
    { at: "18T11:09", from: "tunde", text: "Weld drawings are in the usual folder." },
    { at: "18T16:40", from: "ines", text: "First light test for the brochure. Left the background plain so we can still pick a colour.", files: [{ id: "f-photo", name: "long-john-light-test.png", kind: "image", size: 2140000, href: "#photo", preview: <Bike sky="#f3d9c6" ground="#d9a98a" frame="#7a2f3b" /> }], reactions: [{ emoji: "😍", by: ["mara", "noor", "sofia"] }] },
    { at: "21T10:14", from: "mara", id: "design-colours", text: "We are down to three colours for spring:\n- **Rust**, for people who want to be seen\n- **Moss**, which hides a winter of mud\n- **Chalk**, if <#workshop> can keep it clean\nPick one each by tonight and say why. No ties 🙂", reactions: [{ emoji: "👀", by: ["tunde", "kenji", "jo"] }, { emoji: "✅", by: ["sofia"] }], pinnedBy: "mara" },
    { at: "21T10:31", from: "kenji", replyTo: "design-colours", text: "Moss. It is the only one that looks right next to the grey of the shop page." },
    { at: "21T10:36", from: "jo", replyTo: "design-colours", text: "Rust. You can find it in a row of forty bikes at the school gate." },
    { at: "21T11:02", from: "sofia", replyTo: "design-colours", text: "Moss too. Chalk had a thumb print on it after one minute, and it was mine." },
    { at: "21T15:48", from: "tunde", text: "Chalk needs a second coat, so it costs us two more days in the booth." },
    { at: "09:02", from: "jo", text: "Morning! The plan for spring is ready. I moved the photos up a week, so we are not waiting for snow to melt.", files: [PLAN], id: "design-plan", reactions: [{ emoji: "🙌", by: ["mara", "ines", "jo"] }] },
    { at: "09:26", from: "mara", id: "plan-1", replyTo: "design-plan", text: "This works for me. Can the brochure start before the photos are done? I can lay it out with the light test." },
    { at: "09:31", from: "jo", id: "plan-2", replyTo: "design-plan", text: "Yes, please do. I will mark it in the plan." },
    { at: "14:38", from: "ines", id: "plan-3", replyTo: "design-plan", text: "Two days with one bike is enough if <@tunde> can give me a finished one by January 7." },
    { at: "11:47", from: "mara", text: "Moss and Rust it is, four votes to two. Chalk goes back on the shelf for next year." },
    { at: "11:48", from: "mara", text: "I will order the paint today, the code is `RAL 6003` for the moss." },
    { at: "14:31", from: "kenji", id: "design-page", text: "The first draft of the bike page is up at https://plain.dev/long-john. The colours change the photo and the price stays put. <@jo> can you check the words over the button?" },
    { at: "14:33", from: "kenji", text: "It is _slow_ on my old phone. I know why, and I will fix it tomorrow." },
    { at: "14:49", from: "tunde", text: "Looks great. The rack is on the wrong side in the drawing, everything else is right.", reactions: [{ emoji: "😅", by: ["kenji"] }] },
  ]),
  ...say("spring", [
    { at: "21T09:30", from: "noor", text: "Countdown: **ten weeks** to launch day. This channel is for decisions, so please keep them short." },
    { at: "21T13:12", from: "caleb", text: "Four shops want a bike in the window from day one. Two more are thinking about it." },
    { at: "09:40", from: "noor", id: "spring-party", text: "<!channel> who is coming to Malmo for the launch party? I need a number for the train by Friday.", reactions: [{ emoji: "🎉", by: ["mara", "caleb", "leila"] }, { emoji: "🚌", by: ["ines"] }] },
    { at: "09:52", from: "leila", text: "I booked twelve seats. We can give back what we do not use until January 15." },
    { at: "13:05", from: "caleb", text: "Shop number five just said yes 🎉" },
  ]),
  ...say("all", [
    { at: "18T15:00", from: "leila", text: "We are closed from December 24 to January 3. Riders still get answers from <@priya> on the 28th and the 30th.", reactions: [{ emoji: "❤️", by: ["jo", "mara", "priya", "oskar", "noor"] }] },
    { at: "21T08:30", from: "leila", text: "Badges for the new door are in the kitchen. The old key stops working on **January 4**." },
  ]),
  ...say("workshop", [
    { at: "21T07:58", from: "oskar", text: "On the stands today:\n1. Two Long Johns for the school in Gdynia\n2. The red one with the bent fork\n3. Paint booth, chalk, second coat" },
    { at: "21T16:20", from: "tunde", text: "The fork is straight again. I kept the old one to show people what a kerb does." },
    { at: "07:55", from: "oskar", kind: "call", text: "Oskar and Tunde looked at the paint booth for 12 minutes." },
    { at: "08:10", from: "oskar", text: "We are out of 6 mm bolts until Thursday. Please do not promise a bike before Friday." },
  ]),
  ...say("website", [
    { at: "21T14:02", from: "kenji", text: "The shop counted bikes that were already sold. This is what it does now:", files: [CODE] },
    { at: "21T14:20", from: "jo", id: "site-jo", text: "Much easier to read. Can we show “2 left” only when it is true for the colour they picked?", reactions: [{ emoji: "👍", by: ["kenji", "noor"] }] },
    { at: "21T14:26", from: "kenji", replyTo: "site-jo", text: "Yes, that is one line more. Done before Christmas." },
    { at: "12:15", from: "noor", replyTo: "site-jo", id: "site-noor", text: "Please also hide it at more than five. “5 left” made two people call us yesterday." },
  ]),
  ...say("riders", [
    { at: "21T11:20", from: "priya", text: "Three riders this week with a squeak from the left pedal. All of them have the 2025 crank." },
    { at: "10:44", from: "priya", id: "riders-ask", text: "<@jo> are we fine to send new cranks for free? It is **seven** riders now, about 38 each." },
    { at: "10:58", from: "oskar", text: "I have nine in the drawer." },
  ]),
  ...say("fleets", [{ at: "17T10:00", from: "caleb", text: "The post in Aarhus wants to try six bikes for a month. I sent them the numbers." }]),
  ...say("lunch", [
    { at: "21T11:45", from: "ines", text: "Soup place or dumplings?" },
    { at: "11:40", from: "caleb", text: "Dumplings. It is always dumplings." },
  ]),
  ...say("pricing", [{ at: "18T09:10", from: "leila", text: "Steel went up 6% in one month. I put three options in the sheet, the middle one keeps us where we are.", files: [{ id: "f-prices", name: "prices-2027.xlsx", kind: "sheet", size: 38000, href: "#prices" }] }]),
  ...say("dm-mara", [
    { at: "21T17:30", from: "mara", text: "Do you have ten minutes tomorrow? I want to show you the brochure before the others see it." },
    { at: "21T17:41", from: "jo", text: "Of course. After lunch?" },
    { at: "14:12", from: "mara", text: "Perfect. I printed it, so come to my desk 📄" },
    { at: "14:13", from: "mara", text: "And bring the pen that works." },
  ]),
  ...say("dm-tunde", [
    { at: "18T12:01", from: "jo", text: "340 grams! How?" },
    { at: "18T12:04", from: "tunde", text: "Thinner tube where it does not matter, same tube where it does." },
    { at: "11:20", from: "jo", text: "Can Ines have a finished bike by January 7?" },
    { at: "11:36", from: "tunde", text: "If the bolts come on Thursday, yes. I will keep one in moss for her.", reactions: [{ emoji: "🙏", by: ["jo"] }] },
  ]),
  ...say("dm-priya", [
    { at: "21T09:15", from: "priya", text: "A rider sent us a cake. It is in the kitchen. It is a very good cake." },
    { at: "21T09:16", from: "jo", text: "🎂🎂🎂" },
  ]),
  ...say("dm-kenji-noor", [
    { at: "18T14:30", from: "noor", text: "Can the news go out on the same day as the page?" },
    { at: "18T14:44", from: "kenji", text: "An hour after it, so we see if something breaks." },
  ]),
  ...say("dm-oskar", [{ at: "16T08:20", from: "oskar", text: "The new compressor is here. It is loud. Bring something for your ears." }]),
  ...say("dm-jo", [{ at: "21T18:02", from: "jo", text: "- Ask Leila about the train\n- Words over the button on the bike page\n- Bolts, Thursday" }]),
];

/** What Jo has read so far. */
export const READ: Record<string, string> = {
  design: "design-17",
  "design-plan": "plan-2",
  "design-colours": "design-10",
  spring: "spring-2",
  "spring-party": "spring-party",
  all: "all-2",
  workshop: "workshop-2",
  website: "site-jo",
  "site-jo": "website-3",
  riders: "riders-1",
  fleets: "fleets-1",
  lunch: "lunch-1",
  pricing: "pricing-1",
  "dm-mara": "dm-mara-2",
  "dm-tunde": "dm-tunde-4",
  "dm-priya": "dm-priya-2",
  "dm-kenji-noor": "dm-kenji-noor-2",
  "dm-oskar": "dm-oskar-1",
  "dm-jo": "dm-jo-1",
};

export const SAVED: ChatSaved[] = [
  { id: "riders-ask", remindAt: "2026-12-22T16:00:00" },
  { id: "spring-party", remindAt: "2026-12-23T09:00:00" },
  { id: "pricing-1" },
  { id: "all-2", done: true },
];

export const DRAFTS: Record<string, string> = {
  fleets: "Six for a month is fine. Who fixes a flat tyre when",
  "design-page": "The words are good. I would say “from” before the price",
};

export const SCHEDULED: ChatScheduled[] = [{ id: "later-1", channel: "all", text: "Happy new year! The door is open again from **January 4** at eight.", at: "2027-01-04T08:00:00" }];
