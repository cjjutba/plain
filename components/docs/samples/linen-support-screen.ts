import type {
  SupportAnswer,
  SupportAttribute,
  SupportConversation,
  SupportCustomer,
  SupportMacro,
  SupportPart,
  SupportPerson,
  SupportTeam,
  SupportView,
} from "@/components/screens/linen-support-screen";

/*
 * Acme makes planters that water themselves, a lamp that goes over them and
 * boxes of seeds that come every month. This is a Wednesday morning at its
 * help desk.
 */

export const NOW = "2026-12-16T10:42:00+00:00";
export const ZONE = "Europe/Lisbon";
const at = (minutes: number) => new Date(Date.parse(NOW) - minutes * 60_000).toISOString();
const HOUR = 60;
const DAY = 24 * HOUR;

export const ME: SupportPerson = { id: "jo", name: "Jo Rivera", email: "jo@plain.dev" };
export const PEOPLE: SupportPerson[] = [
  ME,
  { id: "priya", name: "Priya Nair", email: "priya@plain.dev" },
  { id: "tomas", name: "Tomás Quintero", email: "tomas@plain.dev" },
  { id: "wanjiru", name: "Wanjiru Kamau", email: "wanjiru@plain.dev" },
  { id: "elias", name: "Elias Norrby", email: "elias@plain.dev", away: true },
  { id: "mina", name: "Mina Park", email: "mina@plain.dev" },
];
export const TEAMS: SupportTeam[] = [
  { id: "care", name: "Care", sign: "🌱" },
  { id: "billing", name: "Billing", sign: "💳" },
  { id: "workshop", name: "Workshop", sign: "🔧" },
  { id: "business", name: "Business", sign: "🏢" },
];
export const VIEWS: SupportView[] = [
  { id: "urgent", name: "Priorities", sign: "⭐", priority: true },
  { id: "mail", name: "Email", sign: "✉️", channel: "email" },
  { id: "pumps", name: "Pump trouble", sign: "💧", tag: "Pump" },
];
export const TAGS = ["Pump", "Lamp", "App", "Delivery", "Refund", "Seed box", "Wholesale", "Warranty", "Feature idea", "Praise"];
export const ATTRIBUTES: SupportAttribute[] = [
  { id: "product", label: "Product", options: ["Sill 3", "Table 6", "Wall 12", "Grow lamp", "Seed box", "App"] },
  { id: "order", label: "Order number" },
  { id: "reason", label: "Reason", options: ["Question", "Something broke", "Delivery", "Money back", "Idea"] },
  { id: "mood", label: "Mood", options: ["Happy", "Fine", "Unhappy"] },
  { id: "language", label: "Language", options: ["English", "Portuguese", "German", "French", "Japanese"] },
  { id: "fixed", label: "Fixed in" },
];

const person = (id: string, name: string, more: Partial<SupportCustomer> = {}): SupportCustomer => ({ id, name, email: `${id}@example.com`, ...more });
export const CUSTOMERS: SupportCustomer[] = [
  person("ines", "Inês Carvalho", {
    company: "Casa Miúda",
    location: "Porto, Portugal",
    timeZone: "Europe/Lisbon",
    phone: "+351 555 010 442",
    online: true,
    data: [{ label: "Plan", value: "Seed box, monthly" }, { label: "Customer since", value: "March 2024" }, { label: "Orders", value: "9" }, { label: "Spent", value: "€612" }, { label: "Last order", value: "Table 6, 2 December" }],
    tags: ["Has 3 planters", "Beta app"],
    notes: [{ id: "n1", by: "priya", at: at(41 * DAY), text: "Runs a small guest house. Has a planter in every room, so she notices things early." }],
  }),
  person("haruto", "Haruto Ishida", { location: "Osaka, Japan", timeZone: "Asia/Tokyo", data: [{ label: "Orders", value: "2" }], tags: [] }),
  person("greta", "Greta Lindqvist", { company: "Norrsken Kontor", location: "Umeå, Sweden", timeZone: "Europe/Stockholm", data: [{ label: "Orders", value: "4" }, { label: "Planters", value: "Wall 12, four of them" }], tags: ["Office"] }),
  person("samuel", "Samuel Osei", { location: "Accra, Ghana", timeZone: "Africa/Accra", data: [{ label: "Orders", value: "1" }] }),
  person("lucia", "Lucía Fernández", { company: "Patio Norte", location: "Bilbao, Spain", timeZone: "Europe/Madrid", data: [{ label: "Orders", value: "14" }], tags: ["Shop"] }),
  person("noor", "Noor El-Amin", { location: "Leeds, England", timeZone: "Europe/London", data: [{ label: "Plan", value: "Seed box, monthly" }] }),
  person("matteo", "Matteo Ricci", { company: "Studio Ricci", location: "Turin, Italy", timeZone: "Europe/Rome" }),
  person("amara", "Amara Obi", { location: "Lagos, Nigeria", timeZone: "Africa/Lagos", data: [{ label: "Orders", value: "3" }] }),
  person("felix", "Felix Brandt", { company: "Brandt & Töchter", location: "Leipzig, Germany", timeZone: "Europe/Berlin", tags: ["Shop"] }),
  person("chloe", "Chloé Martin", { location: "Nantes, France", timeZone: "Europe/Paris" }),
  person("tane", "Tāne Walker", { company: "Harbour School", location: "Nelson, New Zealand", timeZone: "Pacific/Auckland", tags: ["School"] }),
  person("yusuf", "Yusuf Demir", { location: "Izmir, Türkiye", timeZone: "Europe/Istanbul" }),
  person("ana", "Ana Kovač", { company: "Lipa Café", location: "Zagreb, Croatia", timeZone: "Europe/Zagreb" }),
  person("deshawn", "Deshawn Carter", { location: "Baltimore, United States", timeZone: "America/New_York" }),
  person("linh", "Linh Trần", { location: "Da Nang, Vietnam", timeZone: "Asia/Ho_Chi_Minh" }),
  person("oskar", "Oskar Nowak", { company: "Zielony Dom", location: "Gdańsk, Poland", timeZone: "Europe/Warsaw", tags: ["Shop"] }),
  person("ruth", "Ruth Adeyemi", { location: "Bristol, England", timeZone: "Europe/London" }),
  person("mateus", "Mateus Brandão", { location: "Recife, Brazil", timeZone: "America/Recife" }),
  person("sofia", "Sofia Papadaki", { location: "Chania, Greece", timeZone: "Europe/Athens" }),
  person("daniel", "Daniel Whitlock", { company: "Fern & Finch", location: "Hobart, Australia", timeZone: "Australia/Hobart" }),
  person("prize", "Prize Office", { email: "winner@example.net" }),
];

type Said = ["c", number, string, SupportPart["files"]?] | ["r", number, string | null, string, number?] | ["n", number, string, string] | ["e", number, string, string];
let count = 0;
function parts(...said: Said[]): SupportPart[] {
  return said.map(([kind, ago, ...rest]) => {
    count += 1;
    const id = `part-${count}`;
    if (kind === "c") return { id, kind: "customer", at: at(ago), text: rest[0] as string, ...(rest[1] ? { files: rest[1] as SupportPart["files"] } : {}) };
    const by = (rest[0] ?? undefined) as string | undefined;
    return { id, kind: kind === "r" ? "reply" : kind === "n" ? "note" : "event", by, at: at(ago), text: rest[1] as string, ...(rest[2] !== undefined ? { seenAt: at(rest[2] as number) } : {}) };
  });
}
const talk = (id: string, number: string, customer: string, title: string, more: Partial<SupportConversation>, ...said: Said[]): SupportConversation => ({ id, number, customer, title, channel: "chat", status: "open", ...more, parts: parts(...said) });

export const CONVERSATIONS: SupportConversation[] = [
  talk(
    "ines-pump", "48213", "ines", "The pump runs and nothing comes up",
    {
      assignee: "jo", team: "care", tags: ["Pump"], topics: ["Pump", "First setup"], agent: "handed",
      values: { product: "Table 6", order: "A-20931", reason: "Something broke", mood: "Fine" },
      links: [{ id: "l1", kind: "problem", title: "Table 6: airlock after first fill", status: "In progress" }],
    },
    ["c", 74, "Hi! My new Table 6 hums, so the pump is on, but the soil stays dry. The tank is full."],
    ["r", 73, null, "Thanks for writing. A new pump sometimes holds a little air. Lift the tank out, wait ten seconds and put it back. Did the water come up?", 72],
    ["c", 61, "I did that twice. Still only the humming."],
    ["e", 60, "", "handed this to the Care team"],
    ["e", 52, "jo", "took this conversation"],
    ["n", 49, "jo", "@Tomás Quintero is this the airlock from the November batch? Her order is from 2 December, so it could be."],
    ["n", 41, "tomas", "Yes, same batch. Two things to try before we send a new one:\n1. Unscrew the small white cap and let the air out.\n2. If that fails, swap the pump. We have 40 on the shelf."],
    ["r", 34, "jo", "Hi Inês, sorry about this. I think there is air behind the small white cap next to the pump. Could you open it for five seconds while the pump is on? A few drops may come out, that is good.", 30],
    ["c", 9, "It worked!! Water everywhere, in the good way 😄"],
    ["c", 8, "One more thing: does it matter that I planted the basil already? The box says to wait a day."],
  ),
  talk("greta-wall", "48219", "greta", "Four walls, one app", { channel: "email", subject: "Four walls, one app?", team: "business", unread: true, tags: ["App", "Wholesale"], sla: { name: "First answer", dueAt: at(-24) }, values: { product: "Wall 12", reason: "Question" } },
    ["c", 21, "Good morning,\n\nWe have four Wall 12 planters in our office now. Can one app show all four, and can my colleague get the alerts when I am away?\n\nBest wishes,\nGreta"]),
  talk("haruto-lamp", "48217", "haruto", "Lamp turns on at night", { assignee: "priya", team: "care", unread: true, tags: ["Lamp"], sla: { name: "Next answer", dueAt: at(6) }, values: { product: "Grow lamp", reason: "Something broke" } },
    ["c", 95, "The lamp switches on at 3 in the morning. I set it to 7."],
    ["r", 80, "priya", "That sounds like the clock of the lamp is on another time zone. Which phone do you use the app with?", 60],
    ["c", 26, "An older one. The lamp says UTC in the settings, is that it?"]),
  talk("samuel-late", "48205", "samuel", "Parcel says delivered", { assignee: "jo", team: "care", priority: true, unread: true, tags: ["Delivery"], sla: { name: "Next answer", dueAt: at(-95) }, values: { product: "Sill 3", order: "A-20877", reason: "Delivery", mood: "Unhappy" } },
    ["c", 26 * HOUR, "My parcel is marked as delivered since Monday. It is not here."],
    ["r", 25 * HOUR, "jo", "Sorry, Samuel. I asked the courier for the photo of the delivery and will write to you tomorrow morning.", 24 * HOUR],
    ["e", 25 * HOUR, "jo", "made this a priority and snoozed this until Wed, 9:00 AM"],
    ["c", 38, "Good morning. Any news from the courier?"]),
  talk("lucia-order", "48198", "lucia", "Order for spring", { channel: "email", subject: "Spring order, 60 pieces", assignee: "mina", team: "business", tags: ["Wholesale"], values: { reason: "Question" } },
    ["c", 5 * HOUR, "Hello,\n\nWe would like 40 Sill 3 and 20 Table 6 for the end of February. Is the price of last year still right?\n\nLucía"],
    ["n", 4 * HOUR, "mina", "Price list for 2027 goes out on Friday. Until then the old one is fine, up to 80 pieces."],
    ["r", 52, "mina", "Hola Lucía,\n\nYes, the price of last year holds for an order before 31 December. I will send the paper today.\n\nMina", 47]),
  talk("noor-pause", "48211", "noor", "Pause the seed box", { assignee: "jo", team: "billing", tags: ["Seed box"], values: { product: "Seed box", reason: "Question", mood: "Happy" } },
    ["c", 88, "Can I pause my seed box for January? We are away the whole month and I would hate to find it on the step."],
    ["r", 70, "jo", "Of course. January is paused and nothing will be charged. The next box leaves on **3 February**.", 66],
    ["c", 64, "You are a star, thank you 🌱"]),
  talk("matteo-invoice", "48202", "matteo", "Invoice with the right name", { channel: "email", subject: "Fattura / invoice A-20790", team: "billing", unread: true, values: { order: "A-20790", reason: "Question" } },
    ["c", 100, "Hi, could you write the invoice to Studio Ricci and not to me? My accountant needs it before Friday.", [{ id: "f1", name: "invoice-A-20790.pdf", size: "84 KB", href: "/files/invoice-A-20790.pdf" }]]),
  talk("amara-leaf", "48196", "amara", "Yellow leaves on the mint", { assignee: "wanjiru", team: "care", agent: "asked", tags: ["Pump"], values: { product: "Sill 3" } },
    ["c", 3 * HOUR, "The mint got yellow leaves in a week. Too much water?"],
    ["r", 3 * HOUR - 1, null, "It can be. What does the app say for soil moisture, in percent?", 170],
    ["c", 2 * HOUR + 12, "82"],
    ["n", 2 * HOUR, "wanjiru", "82 is high for mint. @Jo Rivera did we not lower the default for herbs in the last app version?"]),
  talk("felix-lamps", "48190", "felix", "Two lamps arrived broken", { assignee: "tomas", team: "workshop", priority: true, tags: ["Lamp", "Warranty"], sla: { name: "Next answer", dueAt: at(-4 * HOUR) }, values: { product: "Grow lamp", reason: "Something broke", mood: "Fine" }, links: [{ id: "l2", kind: "internal", title: "Two lamps for Leipzig", status: "Submitted" }] },
    ["c", 4 * HOUR, "Zwei Lampen sind mit gebrochenem Glas gekommen. I can send photos.", [{ id: "f2", name: "lamp-1.jpg", size: "1.2 MB" }, { id: "f3", name: "lamp-2.jpg", size: "1.1 MB" }]],
    ["r", 3 * HOUR + 20, "tomas", "Thank you for the photos, Felix. Two new lamps leave today. You can throw the broken ones away.", 3 * HOUR],
    ["c", 2 * HOUR + 40, "Super, danke! Will they come together?"]),
  talk("chloe-app", "48187", "chloe", "The app does not find my planter", { assignee: "jo", team: "care", tags: ["App"], values: { product: "App", reason: "Something broke" } },
    ["c", 5 * HOUR, "The app searches and searches. The light on the planter blinks blue."],
    ["r", 3 * HOUR, "jo", "Blue means it waits for your network. Is your phone on the 2.4 GHz one? The planter can't hear the other.", 175]),
  talk("tane-class", "48184", "tane", "Planters for a classroom", { channel: "email", subject: "Planters for a classroom", team: "business", unread: true, values: { product: "Table 6", reason: "Question" } },
    ["c", 6 * HOUR, "Kia ora,\n\nI teach eleven year olds. We would like three Table 6 for the science room. Do you have a price for schools?\n\nTāne"]),
  talk("yusuf-refund", "48179", "yusuf", "Money back for the second box", { assignee: "mina", team: "billing", tags: ["Refund", "Seed box"], values: { product: "Seed box", reason: "Money back" } },
    ["c", 8 * HOUR, "I was charged for two boxes in December."],
    ["r", 7 * HOUR, "mina", "You are right, Yusuf. The second one was our mistake. €18 is on its way back, it takes three to five days.", 6 * HOUR],
    ["c", 6 * HOUR + 30, "Thank you for being quick."]),
  talk("ana-cafe", "48173", "ana", "Can it stand outside?", { team: "care", channel: "sms", values: { product: "Wall 12" } },
    ["c", 9 * HOUR, "Hi, can the Wall 12 stay on our terrace in winter? It gets to minus 5."],
    ["r", 8 * HOUR, "wanjiru", "Better not. Water in the tube can freeze below zero. From April on it loves a terrace.", 8 * HOUR]),
  talk("deshawn-idea", "48168", "deshawn", "Let me name my plants", { assignee: "priya", tags: ["Feature idea", "App"], values: { product: "App", reason: "Idea", mood: "Happy" } },
    ["c", 14 * HOUR, "Small idea: let me give my plants names. Mine are called Basil and Not Basil."],
    ["n", 2 * HOUR + 50, "priya", "Fourth person this month who asks for it. Added to the list for spring."]),
  talk("linh-cable", "48161", "linh", "Which cable do I need", { assignee: "jo", values: { product: "Grow lamp", reason: "Question" } },
    ["c", 16 * HOUR, "I lost the cable of the lamp in a move. Is it a normal USB-C one?"],
    ["r", 15 * HOUR, "jo", "It is. Any USB-C charger from 20 watts up works. The one of a laptop is fine too.", 15 * HOUR]),
  talk("oskar-shelf", "48155", "oskar", "Stand for the shop", { channel: "email", subject: "A stand for our shop", assignee: "mina", team: "business", tags: ["Wholesale"] },
    ["c", 22 * HOUR, "Dzień dobry,\n\nDo you still make the wooden stand that holds six Sill 3? Ours is tired after two years.\n\nOskar"],
    ["r", 20 * HOUR, "mina", "Dzień dobry Oskar,\n\nWe do, and it is free with the next order over 30 pieces.\n\nMina", 19 * HOUR]),
  talk("ruth-moss", "48149", "ruth", "Green film in the tank", { team: "care", unread: true, tags: ["Pump"], values: { product: "Sill 3", reason: "Question" } },
    ["c", 23 * HOUR, "There is a green film in the tank. Is that bad for the plants?"]),
  talk("mateus-voice", "48144", "mateus", "Call back about a leak", { channel: "phone", assignee: "jo", team: "workshop", priority: true, tags: ["Pump", "Warranty"], sla: { name: "Next answer", dueAt: at(-3 * HOUR) }, values: { product: "Table 6", reason: "Something broke", mood: "Unhappy" } },
    ["c", 24 * HOUR, "Voice message, 0:42: The tank leaks on one side and there is water on my desk. Please call me back or send a new tank."],
    ["e", 23 * HOUR, "wanjiru", "gave this to Jo Rivera and made this a priority"]),
  talk("sofia-seeds", "48139", "sofia", "Tomatoes for a balcony", { channel: "sms", assignee: "wanjiru", tags: ["Seed box", "Praise"] },
    ["c", 2 * DAY, "The small tomatoes of the summer box were the best I ever had. Can I buy only those?"],
    ["r", 2 * DAY - 90, "wanjiru", "So good to hear. They are back in the shop in March, and I put your name on the list.", 2 * DAY - 120]),
  talk("daniel-ship", "48131", "daniel", "Shipping to Hobart", { channel: "email", subject: "Shipping to Hobart", assignee: "jo", createdBy: "jo", team: "business", tags: ["Wholesale", "Delivery"] },
    ["r", 3 * DAY, "jo", "Hi Daniel,\n\nThe first boat of the year leaves on 9 January. Do you want your pallet on it? I need to know by the end of this week.\n\nJo", 3 * DAY - 200],
    ["c", 2 * DAY + 300, "Yes please. Add six lamps if there is room."]),

  /* Not open now. */
  talk("ines-lid", "46820", "ines", "A new lid for the tank", { status: "closed", assignee: "priya", team: "care", tags: ["Warranty"] },
    ["c", 41 * DAY + 60, "The lid of my Sill 3 cracked. Can I buy only the lid?"],
    ["r", 41 * DAY, "priya", "No need to buy one. A new lid is in the post, on us.", 41 * DAY],
    ["e", 41 * DAY - 5, "priya", "closed this"]),
  talk("ines-app", "44102", "ines", "Sharing the app with my partner", { status: "closed", assignee: "jo", tags: ["App"] },
    ["c", 96 * DAY, "How do I share the planters with my partner?"],
    ["r", 96 * DAY - 40, "jo", "Open the planter, then People, then Add. He gets a link by email.", 96 * DAY - 50],
    ["e", 96 * DAY - 45, "jo", "closed this"]),
  talk("noor-box", "47555", "noor", "Seeds for shade", { status: "closed", assignee: "wanjiru", tags: ["Seed box"] },
    ["c", 2 * HOUR + 30, "Is there a box for a dark kitchen?"],
    ["r", 2 * HOUR, "wanjiru", "Yes, the shade box: parsley, mint and chives. I changed yours, starting in February.", 100],
    ["e", 118, "wanjiru", "closed this"]),
  talk("samuel-first", "47120", "samuel", "Which planter for a window", { status: "closed", agent: "resolved" },
    ["c", 12 * DAY, "My window sill is 20 cm deep. Which one fits?"],
    ["r", 12 * DAY - 1, null, "The Sill 3 does. It is 16 cm deep and needs a socket within two metres.", 12 * DAY - 2]),
  talk("ruth-hours", "48120", "ruth", "How long is the lamp on", { status: "closed", agent: "resolved", tags: ["Lamp"] },
    ["c", 5 * HOUR, "How many hours should the lamp be on in winter?"],
    ["r", 5 * HOUR - 1, null, "Twelve to fourteen hours is right for herbs. You can set it in the app under Light.", 5 * HOUR - 3],
    ["c", 5 * HOUR - 4, "Perfect"]),
  talk("yusuf-first", "48214", "yusuf", "Bigger tank for the Sill 3", { status: "open", agent: "pending" },
    ["c", 12, "Is there a bigger tank for the Sill 3?"],
    ["r", 11, null, "There is one that holds twice as much. Shall I show you where to buy it?", 11]),
  talk("felix-winter", "48088", "felix", "Delivery after the holidays", { channel: "email", subject: "Delivery after the holidays", status: "snoozed", snoozedUntil: "2026-12-21T09:00:00+00:00", assignee: "jo", team: "business", tags: ["Delivery"] },
    ["c", 2 * DAY, "Please deliver after 4 January, the shop is closed until then."],
    ["r", 2 * DAY - 30, "jo", "Noted, Felix. I will book it for 5 January.", 2 * DAY - 60],
    ["e", 2 * DAY - 30, "jo", "snoozed this until 21 Dec, 9:00 AM"]),
  talk("amara-part", "48060", "amara", "New valve on its way", { status: "snoozed", snoozedUntil: "2026-12-16T15:00:00+00:00", assignee: "jo", team: "workshop", tags: ["Pump"] },
    ["c", 3 * DAY, "Did the valve leave yet?"],
    ["r", 3 * DAY - 60, "jo", "It left this morning. I will check with you on Wednesday if it arrived.", 3 * DAY - 90],
    ["e", 3 * DAY - 60, "jo", "snoozed this until Wed, 3:00 PM"]),
  talk("prize-spam", "48201", "prize", "You have been selected", { channel: "email", subject: "You have been selected", spam: true },
    ["c", 7 * HOUR, "Dear winner, your prize is waiting. Send us your details today."]),
];

export const MACROS: SupportMacro[] = [
  { id: "air", name: "Air in the pump", often: true, text: "Hi {first name}, a new pump can hold a little air. Open the small white cap next to it for five seconds while the pump is on. A few drops may come out, that is good.\n\nTell me if the soil is still dry tomorrow.\n\n{my name}", actions: [{ do: "tag", tag: "Pump" }, { do: "snooze", words: "tomorrow" }] },
  { id: "bye", name: "Say goodbye and close", often: true, text: "Happy to help, {first name} 🌱 I am closing this now. Write any time and it comes straight back to us.\n\n{my name}", actions: [{ do: "close" }] },
  { id: "courier", name: "Ask the courier", often: true, text: "Sorry about that, {first name}. I asked the courier where your parcel is and will write to you as soon as I know, tomorrow morning at the latest.", actions: [{ do: "tag", tag: "Delivery" }, { do: "priority" }, { do: "snooze", words: "tomorrow" }] },
  { id: "refund", name: "Money is on its way back", text: "Hi {first name}, your money is on its way back. It takes three to five working days to show on your account.\n\n{my name}", actions: [{ do: "tag", tag: "Refund" }, { do: "team", to: "billing" }, { do: "close" }] },
  { id: "photo", name: "Ask for a photo", text: "Could you send me a photo of it, {first name}? One from the front and one of the number under the tank is enough." },
  { id: "wifi", name: "The app can't find it", text: "Let us get it connected:\n1. Put your phone on the 2.4 GHz network.\n2. Hold the button of the planter until it blinks blue.\n3. Open the app and choose Add.\n\nWhat does it say now?", actions: [{ do: "tag", tag: "App" }] },
  { id: "school", name: "Price for schools", text: "Schools get 25% off everything, {first name}. Send me the address of the school and I will write the offer today.", actions: [{ do: "team", to: "business" }] },
  { id: "workshop", name: "Hand over to the workshop", note: true, text: "@Tomás Quintero can you take this one? The customer already tried the usual steps.", actions: [{ do: "team", to: "workshop" }, { do: "assign", to: "tomas" }] },
  { id: "frost", name: "Planters and frost", text: "Below zero the water in the tube can freeze, so please take it inside from November to March." },
];

/** What the assistant of the demo knows. A real one is a request to your server. */
export function answer(question: string, conversation: SupportConversation): SupportAnswer {
  const customer = CUSTOMERS.find((one) => one.id === conversation.customer)!;
  const first = customer.name.split(" ")[0];
  const words = conversation.parts.filter((part) => part.kind === "customer").map((part) => part.text.replace(/\s+/g, " "));
  const last = words[words.length - 1] ?? "";
  const same = CONVERSATIONS.find((one) => one.id !== conversation.id && one.tags?.some((tag) => conversation.tags?.includes(tag)));
  const older: SupportAnswer["sources"] = same ? [{ kind: "conversation", title: same.title, text: `Conversation ${same.number}` }] : [];
  if (/article|explain/i.test(question))
    return { text: "Two of your articles are about this.", sources: [{ title: "The first day with your planter", text: "What to do before the first plant goes in", href: "/help/first-day" }, { title: "When the soil stays dry", text: "Air, tubes and the white cap", href: "/help/dry-soil" }] };
  if (/before|solve/i.test(question)) return { text: same ? `Yes. **${same.title}** was the same kind of question.` : "No, this one is new. Nothing older has the same tags.", sources: older };
  if (conversation.id === "ines-pump") {
    const draft = "So glad it runs! Planting early is fine, Inês. The day of waiting only lets the soil settle. Keep the lid of the tank closed tonight and check the moisture tomorrow: between 40 and 60% is right for basil.";
    if (/answer|write|reply/i.test(question)) return { text: "Here is an answer to her last question. It uses the setup guide.", sources: [{ title: "The first day with your planter", text: "Why the box says to wait a day", href: "/help/first-day" }], draft };
    return {
      text: "**The pump works again.** Air was stuck behind the white cap, as in the rest of the November batch, and opening it helped.\n\nWhat is open:\n- She planted the basil on the first day and asks if that is a problem.\n- The known problem with this batch is still in progress.",
      sources: [{ kind: "conversation", title: "This conversation", text: "10 messages and notes" }, { title: "The first day with your planter", text: "Why the box says to wait a day", href: "/help/first-day" }, { title: "Table 6: airlock after first fill", text: "Known problem, in progress" }],
      draft,
    };
  }
  return {
    text: `${first} wrote ${words.length === 1 ? "once" : `${words.length} times`}. The last thing was: "${last.length > 140 ? `${last.slice(0, 140)}...` : last}"`,
    sources: [{ kind: "conversation", title: "This conversation", text: `${conversation.parts.length} messages and notes` }, ...older],
    ...(/answer|write|reply|happened/i.test(question) && { draft: `Hi ${first}, thank you for writing. I looked into it and will come back to you today with an answer.` }),
  };
}
