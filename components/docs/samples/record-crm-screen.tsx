import { CRM_FIELDS, type CrmComment, type CrmEmail, type CrmEvent, type CrmField, type CrmLink, type CrmMember, type CrmNote, type CrmObject, type CrmOption, type CrmRecord, type CrmTask, type CrmValue, type CrmView } from "@/components/screens/record-crm-screen";

/* Acme makes shelf labels that change their price by themselves. These are the shops it sells them to. All made up. */

export const NOW = "2026-12-21T10:20:00Z";
/** So many hours before now. */
const back = (hours: number) => new Date(Date.parse(NOW) - hours * 3600000).toISOString();
const day = (days: number) => new Date(Date.parse(NOW) + days * 86400000).toISOString().slice(0, 10);

export const ME: CrmMember = { id: "jo", name: "Jo Rivera", email: "jo@plain.dev", color: "#2563c9" };
export const MEMBERS: CrmMember[] = [
  ME,
  { id: "amara", name: "Amara Okafor", email: "amara@plain.dev", color: "#b03a6b" },
  { id: "tomasz", name: "Tomasz Wolski", email: "tomasz@plain.dev", color: "#0f766e" },
  { id: "linh", name: "Linh Tran", email: "linh@plain.dev", color: "#b45309" },
  { id: "sofia", name: "Sofia Marques", email: "sofia@plain.dev", color: "#7c4dbd" },
];

const CATEGORIES: CrmOption[] = [
  { id: "b2b", name: "B2B", tone: "amber" },
  { id: "b2c", name: "B2C", tone: "lime" },
  { id: "grocery", name: "Grocery", tone: "green" },
  { id: "food", name: "Food", tone: "violet" },
  { id: "ecommerce", name: "E-commerce", tone: "peach" },
  { id: "garden", name: "Garden & Outdoor", tone: "green" },
  { id: "books", name: "Books & Stationery", tone: "yellow" },
  { id: "wholesale", name: "Wholesale", tone: "cyan" },
  { id: "franchise", name: "Franchise", tone: "red" },
  { id: "pharmacy", name: "Pharmacy", tone: "blue" },
  { id: "home", name: "Home & Furniture", tone: "yellow" },
  { id: "pets", name: "Pets", tone: "pink" },
  { id: "sports", name: "Sports", tone: "lilac" },
  { id: "marketplace", name: "Marketplace", tone: "green" },
  { id: "electronics", name: "Consumer Electronics", tone: "blue" },
  { id: "enterprise", name: "Enterprise", tone: "lilac" },
  { id: "hardware", name: "Hardware", tone: "grey" },
];

export const FIELDS: Record<CrmObject, CrmField[]> = {
  ...CRM_FIELDS,
  companies: CRM_FIELDS.companies.map((f) => (f.id === "categories" ? { ...f, options: CATEGORIES } : f)),
};

type Shape = "loaf" | "leaf" | "stripes" | "wave" | "ring" | "roof" | "dots" | "split" | "peak" | "cross" | "eye" | "steps" | "moon" | "bars";
/** A small mark for a made up shop, drawn on a 16 grid. */
function Sign({ shape, back, front }: { shape: Shape; back: string; front: string }) {
  return (
    <svg viewBox="0 0 16 16" fill={front} aria-hidden>
      <rect width="16" height="16" fill={back} />
      {shape === "loaf" && <path d="M3 11V8.5C3 5.8 5.2 4 8 4s5 1.8 5 4.500V11Z" />}
      {shape === "leaf" && <path d="M3.500 12.500C3.500 7 7 3.500 12.500 3.500 12.500 9 9 12.500 3.500 12.500Z" />}
      {shape === "stripes" && <path d="M2 16 10 0h3L5 16ZM8 16 16 0v5l-5 11Z" />}
      {shape === "wave" && <path d="M0 9c2.700-3 5.300-3 8 0s5.300 3 8 0v7H0Z" />}
      {shape === "ring" && <path fillRule="evenodd" d="M8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3Zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />}
      {shape === "roof" && <path d="M8 3 14 8.500h-2V13H4V8.500H2Z" />}
      {shape === "dots" && <path d="M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM5 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />}
      {shape === "split" && <path d="M8 0h8v16H8Z" />}
      {shape === "peak" && <path d="M1.500 13 6 5l2.500 4L10 7l4.500 6Z" />}
      {shape === "cross" && <path d="M6.500 3h3v3.500H13v3H9.500V13h-3V9.500H3v-3h3.500Z" />}
      {shape === "eye" && <path fillRule="evenodd" d="M1.500 8C3.300 5.300 5.500 4 8 4s4.700 1.300 6.500 4c-1.800 2.700-4 4-6.500 4S3.300 10.700 1.500 8ZM8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />}
      {shape === "steps" && <path d="M3 13v-3h3V7h3V4h4v9Z" />}
      {shape === "moon" && <path d="M10.500 3A5.500 5.500 0 1 0 13 10.500 4.500 4.500 0 0 1 10.500 3Z" />}
      {shape === "bars" && <path d="M3 8h2.500v5H3ZM6.800 3h2.500v10H6.800ZM10.500 6H13v7h-2.500Z" />}
    </svg>
  );
}

type Line = [name: string, site: string, shape: Shape, back: string, front: string, categories: string, strength: string, hours: number | null, shops: number | null, size: string, revenue: number | null, owner: string | null, city: string, about: string, founded: string];
const LINES: Line[] = [
  ["Fennel & Rye", "fennelandrye", "loaf", "#1f4d3a", "#f4e3b2", "b2c grocery food", "very-strong", 3, 42, "1K-5K", 184000000, "jo", "Leeds, United Kingdom", "A chain of food halls with its own bakery in every shop.", "1998-04-01"],
  ["Harrow Garden", "harrowgarden", "leaf", "#dff0d8", "#2f7d32", "b2c garden ecommerce", "strong", 26, 18, "251-1K", 61000000, "amara", "Utrecht, Netherlands", "Garden centres with a greenhouse cafe.", "1974-03-12"],
  ["Tidewater Books", "tidewaterbooks", "wave", "#e7f0fb", "#1d5fb8", "b2c books ecommerce", "good", 50, 27, "251-1K", 38500000, "jo", "Halifax, Canada", "Book shops in harbour towns.", "1986-09-20"],
  ["Loomcraft", "loomcraft", "stripes", "#fbe9d0", "#b4531a", "b2b home wholesale", "weak", 24 * 14, 9, "51-250", 22400000, "tomasz", "Porto, Portugal", "Blankets, curtains and rugs, sold to shops and hotels.", "2009-05-06"],
  ["Verbena Market", "verbenamarket", "dots", "#5b2a86", "#f3c6ff", "b2c grocery marketplace franchise", "very-strong", 20, 131, "5K-10K", 742000000, "jo", "Medellín, Colombia", "Neighbourhood markets run by the families who own them.", "1991-11-02"],
  ["Norrvik Bikes", "norrvikbikes", "ring", "#11243d", "#7fd1ff", "b2c sports ecommerce", "good", 24 * 4, 14, "51-250", 19800000, "linh", "Umeå, Sweden", "Bikes for snow and for the city, with a workshop in each shop.", "2012-02-17"],
  ["Oakhollow", "oakhollow", "roof", "#3d2b1f", "#f0c48a", "b2c home enterprise", "none", null, 64, "1K-5K", 268000000, null, "Richmond, United States", "Furniture in rooms you can sit in.", "1967-06-30"],
  ["Brindle Pets", "brindlepets", "eye", "#ffe3ec", "#c2185b", "b2c pets ecommerce franchise", "strong", 44, 88, "1K-5K", 143000000, "sofia", "Curitiba, Brazil", "Food, beds and a vet on Saturdays.", "2003-08-14"],
  ["Halvard Supply", "halvardsupply", "steps", "#f2b705", "#1b1b1b", "b2b hardware wholesale", "good", 24 * 6, 37, "1K-5K", 312000000, "tomasz", "Gdynia, Poland", "Tools and timber for builders.", "1959-01-09"],
  ["Saltpan", "saltpan", "split", "#0f766e", "#e6fffa", "b2c food", "very-weak", 24 * 71, 6, "11-50", 7200000, "linh", "Đà Nẵng, Vietnam", "Dried fish, sauces and salt from one coast.", "2016-10-21"],
  ["Kitebridge Pharmacy", "kitebridge", "cross", "#e8f6ff", "#0a7ea4", "b2c pharmacy franchise enterprise", "very-strong", 6, 209, "5K-10K", 905000000, "amara", "Pune, India", "Pharmacies open until midnight.", "1982-12-05"],
  ["Juniper Row", "juniperrow", "moon", "#20243f", "#ffd166", "b2c home", "weak", 24 * 19, 11, "51-250", 16900000, "sofia", "Ghent, Belgium", "Lamps, chairs and little else.", "2014-04-28"],
  ["Mosspatch", "mosspatch", "leaf", "#20443a", "#b7e4c7", "b2c garden", "none", null, 5, "11-50", 4100000, null, "Cork, Ireland", "Houseplants and the pots for them.", "2019-03-03"],
  ["Papergale", "papergale", "bars", "#fff3c4", "#a15c00", "b2b b2c books wholesale", "good", 24 * 9, 23, "251-1K", 29700000, "jo", "Osaka, Japan", "Paper, pens and ink since the first typewriter.", "1948-07-19"],
  ["Riverlea Dairy", "riverleadairy", "wave", "#1d5fb8", "#ffffff", "b2b food wholesale", "strong", 24 * 2, 3, "251-1K", 87500000, "tomasz", "Hamilton, New Zealand", "Milk and cheese for shops and schools.", "1971-02-11"],
  ["Sundrift Surf", "sundriftsurf", "peak", "#ffd9c2", "#d1495b", "b2c sports", "very-weak", 24 * 96, 8, "11-50", 6800000, "linh", "Taghazout, Morocco", "Boards, wax and lessons.", "2017-06-01"],
  ["Cobalt Pantry", "cobaltpantry", "bars", "#16308f", "#cfe0ff", "b2c grocery ecommerce", "good", 24 * 3, 52, "1K-5K", 176000000, "amara", "Lyon, France", "Corner shops that also deliver.", "2008-09-09"],
  ["Umbra Optics", "umbraoptics", "eye", "#17181c", "#f5f5f5", "b2c pharmacy", "weak", 24 * 33, 71, "251-1K", 94000000, "sofia", "Ljubljana, Slovenia", "Glasses made in the back of the shop.", "1995-05-15"],
  ["Wickerby", "wickerby", "roof", "#f6e7d8", "#8a4b2a", "b2c home garden", "none", null, 4, "1-10", 1900000, null, "Hobart, Australia", "Baskets and cane chairs.", "2020-01-25"],
  ["Pinnow Elektro", "pinnowelektro", "split", "#e11d48", "#ffe4e6", "b2c electronics ecommerce", "strong", 31, 96, "1K-5K", 421000000, "jo", "Rostock, Germany", "Phones, fridges and people who know how they work.", "1988-10-10"],
  ["Marrowfield Farm Shops", "marrowfield", "peak", "#e3f2d0", "#4d7c0f", "b2c grocery food", "good", 24 * 5, 16, "51-250", 24600000, "tomasz", "Hereford, United Kingdom", "Farm shops with a butcher and a kitchen.", "2001-04-19"],
  ["Lanternway", "lanternway", "moon", "#fff1f0", "#c0392b", "b2c marketplace ecommerce", "very-weak", 24 * 120, 33, "251-1K", 58200000, "linh", "Tainan, Taiwan", "Night markets under one roof.", "2011-11-11"],
  ["Drumlin Outdoors", "drumlin", "steps", "#2b4a3f", "#ffcf8b", "b2c sports garden", "strong", 24 * 1.5, 29, "251-1K", 67300000, "amara", "Inverness, United Kingdom", "Boots, tents and maps.", "1993-08-08"],
  ["Tallow Street", "tallowstreet", "loaf", "#ffe8a3", "#7a4b00", "b2c food", "weak", 24 * 24, 7, "11-50", 8900000, "sofia", "Tbilisi, Georgia", "Candles, soap and honey.", "2015-12-01"],
  ["Osprey Pike", "ospreypike", "stripes", "#dfe7ef", "#33475b", "b2b hardware", "none", null, 21, "251-1K", 73800000, null, "Duluth, United States", "Fishing tackle and boat parts.", "1979-03-27"],
  ["Quillon Kitchens", "quillon", "ring", "#0b3d3a", "#8ff0d8", "b2b b2c home enterprise", "good", 24 * 8, 45, "1K-5K", 236000000, "jo", "Bilbao, Spain", "Kitchens, drawn, built and fitted.", "2005-07-07"],
];

const idOf = (site: string) => `co-${site}`;
/* Every hand that filled something in instead of the app leaves a white cell. */
const BY_HAND: Record<string, string[]> = { harrowgarden: ["categories"], norrvikbikes: ["domain"], saltpan: ["categories", "size"], wickerby: ["categories"], tidewaterbooks: ["size"], drumlin: ["categories"] };

export const COMPANIES: CrmRecord[] = LINES.map(([name, site, , , , categories, strength, hours, shops, size, revenue, owner, city, about, founded], n) => ({
  id: idOf(site),
  name,
  values: { domain: `${site}.example`, about, categories: categories.split(" "), city, last: hours === null ? null : back(hours), strength, shops, size, revenue: revenue === null ? null : revenue * 100, owner, founded },
  byHand: BY_HAND[site],
  star: site === "verbenamarket" || site === "kitebridge",
  createdAt: back(24 * (12 + n * 9)),
}));
export const MARKS: Record<string, React.ReactNode> = Object.fromEntries(LINES.map(([, site, shape, back, front]) => [idOf(site), <Sign key={site} shape={shape} back={back} front={front} />]));

type Person = [name: string, site: string, job: string, strength: string, hours: number | null, city: string, owner: string];
const FOLK: Person[] = [
  ["Priscilla Adeyemi", "fennelandrye", "Head of shops", "very-strong", 3, "Leeds, United Kingdom", "jo"],
  ["Callum Bright", "fennelandrye", "IT lead", "good", 52, "Leeds, United Kingdom", "jo"],
  ["Ines Rahal", "fennelandrye", "Pricing manager", "strong", 28, "York, United Kingdom", "amara"],
  ["Maarten de Wit", "harrowgarden", "Operations director", "strong", 26, "Utrecht, Netherlands", "amara"],
  ["Noor Bakker", "harrowgarden", "Shop manager", "weak", 24 * 16, "Zeist, Netherlands", "amara"],
  ["Elliot Marsh", "tidewaterbooks", "Owner", "good", 50, "Halifax, Canada", "jo"],
  ["Beatriz Amaral", "loomcraft", "Sales lead", "weak", 24 * 14, "Porto, Portugal", "tomasz"],
  ["Camilo Restrepo", "verbenamarket", "Head of franchise", "very-strong", 20, "Medellín, Colombia", "jo"],
  ["Luz Marina Ospina", "verbenamarket", "Finance director", "good", 24 * 5, "Medellín, Colombia", "jo"],
  ["Astrid Nyström", "norrvikbikes", "Founder", "good", 24 * 4, "Umeå, Sweden", "linh"],
  ["Rafael Teixeira", "brindlepets", "Buyer", "strong", 44, "Curitiba, Brazil", "sofia"],
  ["Zofia Halvard", "halvardsupply", "Managing director", "good", 24 * 6, "Gdynia, Poland", "tomasz"],
  ["Minh Anh Pham", "saltpan", "Owner", "very-weak", 24 * 71, "Đà Nẵng, Vietnam", "linh"],
  ["Devika Kulkarni", "kitebridge", "Head of shop systems", "very-strong", 6, "Pune, India", "amara"],
  ["Rohan Pillai", "kitebridge", "Procurement", "strong", 30, "Mumbai, India", "amara"],
  ["Lotte Claes", "juniperrow", "Owner", "weak", 24 * 19, "Ghent, Belgium", "sofia"],
  ["Haruto Nishida", "papergale", "Shop planner", "good", 24 * 9, "Osaka, Japan", "jo"],
  ["Aroha Tamihana", "riverleadairy", "Logistics lead", "strong", 24 * 2, "Hamilton, New Zealand", "tomasz"],
  ["Youssef Amrani", "sundriftsurf", "Owner", "very-weak", 24 * 96, "Taghazout, Morocco", "linh"],
  ["Clémence Faure", "cobaltpantry", "Pricing manager", "good", 24 * 3, "Lyon, France", "amara"],
  ["Nika Zupan", "umbraoptics", "Shop designer", "weak", 24 * 33, "Ljubljana, Slovenia", "sofia"],
  ["Jannik Pinnow", "pinnowelektro", "Chief operating officer", "strong", 31, "Rostock, Germany", "jo"],
  ["Heike Lorenz", "pinnowelektro", "Shop systems", "good", 24 * 7, "Rostock, Germany", "jo"],
  ["Gwen Pritchard", "marrowfield", "Farm shop manager", "good", 24 * 5, "Hereford, United Kingdom", "tomasz"],
  ["Wei-Ting Lin", "lanternway", "Market director", "very-weak", 24 * 120, "Tainan, Taiwan", "linh"],
  ["Fergus Munro", "drumlin", "Head of retail", "strong", 36, "Inverness, United Kingdom", "amara"],
  ["Nino Beridze", "tallowstreet", "Owner", "weak", 24 * 24, "Tbilisi, Georgia", "sofia"],
  ["Iker Etxeberria", "quillon", "Showroom lead", "good", 24 * 8, "Bilbao, Spain", "jo"],
];
const plainName = (name: string) => name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const mailOf = (name: string, site: string) => `${plainName(name).split(" ")[0]}@${site}.example`;
export const PEOPLE: CrmRecord[] = FOLK.map(([name, site, job, strength, hours, city, owner], n) => ({
  id: `pe-${n + 1}`,
  name,
  values: { email: mailOf(name, site), company: idOf(site), job, last: hours === null ? null : back(hours), strength, phone: n % 4 === 3 ? null : `+00 555 01${String(n + 10).padStart(2, "0")}`, city, owner },
  createdAt: back(24 * (10 + n * 8)),
}));

type Deal = [name: string, stage: string, site: string, amount: number, owner: string, next: string | null, close: number | null, age: number];
const DEAL_LINES: Deal[] = [
  ["Labels for 12 new shops", "lead", "verbenamarket", 48500, "jo", "Ask for the floor plans", 40, 3],
  ["Trial in the harbour shop", "lead", "tidewaterbooks", 3200, "jo", "Send the price list", 33, 5],
  ["Greenhouse labels", "lead", "harrowgarden", 18750, "amara", null, null, 9],
  ["Workshop price boards", "lead", "norrvikbikes", 6400, "linh", "Call Astrid", 25, 12],
  ["All 42 food halls", "talking", "fennelandrye", 164000, "jo", "Walk one shop with Priscilla", 28, 21],
  ["Night prices", "talking", "kitebridge", 212000, "amara", "Show the timer to Devika", 46, 17],
  ["Second warehouse", "talking", "halvardsupply", 39900, "tomasz", null, 60, 30],
  ["Fridge labels", "offer", "cobaltpantry", 57300, "amara", "Wait for the signature", 9, 34],
  ["Labels that survive steam", "offer", "marrowfield", 21600, "tomasz", "Answer about the kitchen", 12, 26],
  ["Showroom in Bilbao", "offer", "quillon", 33800, "jo", "Change the start date", 18, 41],
  ["Pet food aisle", "won", "brindlepets", 74200, "sofia", "Plan the first shop", -6, 58],
  ["96 shops in the north", "won", "pinnowelektro", 188000, "jo", "Order the gateways", -13, 77],
  ["Boot wall", "won", "drumlin", 27500, "amara", null, -20, 49],
  ["Market stalls", "lost", "lanternway", 15800, "linh", null, -34, 90],
];
export const DEALS: CrmRecord[] = DEAL_LINES.map(([name, stage, site, amount, owner, next, close, age], n) => ({
  id: `deal-${n + 1}`,
  name,
  values: { stage, company: idOf(site), amount: amount * 100, owner, next, close: close === null ? null : day(close) },
  createdAt: back(24 * age),
  order: n,
}));

const person = (n: number) => ({ name: FOLK[n][0], email: mailOf(FOLK[n][0], FOLK[n][1]) });
const from = (id: string) => {
  const one = MEMBERS.find((member) => member.id === id) ?? ME;
  return { name: one.name, email: one.email ?? "" };
};
export const EMAILS: CrmEmail[] = [
  { id: "em-1", record: idOf("fennelandrye"), from: person(0), to: [from("jo")], subject: "Walk through the York shop", text: "Hi Jo,\n\nThursday at nine works for me. We open at ten, so the bakery will be busy but the aisles are ours for an hour. Could you bring one of the small labels for the cheese counter? Ines wants to see if it fogs up.\n\nPriscilla", at: back(3) },
  { id: "em-2", record: idOf("fennelandrye"), from: from("jo"), to: [person(0)], cc: [person(2)], subject: "Walk through the York shop", text: "Hi Priscilla,\n\nBefore we count labels for all 42 shops I would like to walk one with you. An hour is enough: shelves, fridges and the bakery wall.\n\nWould Thursday suit you?\n\nJo", at: back(28) },
  { id: "em-3", record: idOf("fennelandrye"), from: person(1), to: [from("jo")], subject: "Questions about the network", text: "Hello Jo,\n\nTwo things from my side. How many gateways does a shop of 900 square metres need, and do the labels keep their price when the network is down?\n\nCallum", at: back(52) },
  { id: "em-4", record: idOf("kitebridge"), from: person(13), to: [from("amara")], subject: "Prices that change at midnight", text: "Dear Amara,\n\nOur night price starts at 23:00 in some cities and at midnight in others. Can the timer follow the shop and not the country?\n\nDevika", at: back(6) },
  { id: "em-5", record: idOf("verbenamarket"), from: person(7), to: [from("jo")], subject: "Twelve new shops in spring", text: "Jo, buenas,\n\nWe open twelve shops between March and May. I will send the floor plans once the families have signed. Please keep the same labels as in Envigado, people liked the large numbers.\n\nCamilo", at: back(20) },
  { id: "em-6", record: idOf("harrowgarden"), from: from("amara"), to: [person(3)], subject: "Labels in a wet greenhouse", text: "Hi Maarten,\n\nThe outdoor label is fine with rain and with a hose. I am sending you three of them on Monday, so leave one under the tomatoes for a week.\n\nAmara", at: back(26) },
  { id: "em-7", record: idOf("pinnowelektro"), from: person(21), to: [from("jo")], subject: "Order for the gateways", text: "Hello Jo,\n\nthe order is on its way to your office. Heike will plan the first ten shops with you in January.\n\nJannik", at: back(31) },
  { id: "em-8", record: idOf("brindlepets"), from: person(10), to: [from("sofia")], subject: "First shop: Batel", text: "Sofia, tudo certo?\n\nLet us start with the shop in Batel. It is small and the team is curious.\n\nRafael", at: back(44) },
  { id: "em-9", record: idOf("tidewaterbooks"), from: from("jo"), to: [person(5)], subject: "A trial in the harbour shop", text: "Hi Elliot,\n\nTwo hundred labels, four weeks, one shop. If you don't like them we take them back. Shall I send the price list?\n\nJo", at: back(50) },
  { id: "em-10", record: idOf("cobaltpantry"), from: person(19), to: [from("amara")], subject: "Fridge labels: the offer", text: "Bonjour Amara,\n\nThe offer is with our director. He asks if the price per label holds until the end of January.\n\nClémence", at: back(72) },
];

export const NOTES: CrmNote[] = [
  { id: "no-1", record: idOf("fennelandrye"), who: "jo", title: "First call with Priscilla", text: "They print 3,000 paper labels a week and one person per shop walks around with them on Monday morning.\nWants to start with fridges.\nCallum decides about the network, Ines about how prices look.", at: back(24 * 6) },
  { id: "no-2", record: idOf("fennelandrye"), who: "amara", title: "What the York shop looks like", text: "Low ceiling, thick walls. Two gateways, not one. The cheese counter is cold and wet.", at: back(27) },
  { id: "no-3", record: idOf("kitebridge"), who: "amara", title: "Night prices", text: "209 shops in four time zones. The timer has to follow the shop. Rohan wants three offers before they choose.", at: back(24 * 2) },
  { id: "no-4", record: idOf("verbenamarket"), who: "jo", title: "How the families decide", text: "Every shop belongs to a family, but Camilo chooses the systems. Luz Marina signs above 20,000.", at: back(24 * 5) },
  { id: "no-5", record: idOf("harrowgarden"), who: "amara", title: "Greenhouse test", text: "Three outdoor labels under the tomatoes. Look again after a week.", at: back(25) },
  { id: "no-6", record: "deal-5", who: "jo", title: "What it takes to win this", text: "One shop that works before Easter. Then the board says yes to the other 41.", at: back(24 * 3) },
];

export const TASKS: CrmTask[] = [
  { id: "ta-1", record: idOf("fennelandrye"), text: "Pack a small label for the cheese counter", who: "jo", due: day(0) },
  { id: "ta-2", record: idOf("fennelandrye"), text: "Tell Callum what happens when the network is down", who: "jo", due: day(-1) },
  { id: "ta-3", record: idOf("tidewaterbooks"), text: "Send Elliot the price list", who: "jo", due: day(2) },
  { id: "ta-4", record: idOf("kitebridge"), text: "Set the timer up for three cities", who: "amara", due: day(1) },
  { id: "ta-5", record: idOf("verbenamarket"), text: "Ask Camilo for the floor plans", who: "jo", due: day(4) },
  { id: "ta-6", record: idOf("harrowgarden"), text: "Look at the labels in the greenhouse", who: "amara", due: day(6) },
  { id: "ta-7", record: "deal-9", text: "Find out if steam gets into the case", who: "tomasz", due: day(3) },
  { id: "ta-8", record: null, text: "Order new samples for the bag", who: "linh", due: null },
  { id: "ta-9", record: idOf("fennelandrye"), text: "Send the first offer", who: "jo", due: day(-9), done: true },
  { id: "ta-10", record: idOf("pinnowelektro"), text: "Thank Jannik for the order", who: "jo", due: day(-1), done: true },
];

export const COMMENTS: CrmComment[] = [
  { id: "ct-1", record: idOf("fennelandrye"), who: "tomasz", text: "I fitted the shop in Harrogate years ago. Ask for the plan of the cellar, that is where the wires are.", at: back(24 * 4) },
  { id: "ct-2", record: idOf("fennelandrye"), who: "jo", text: "Thank you, asked.", at: back(24 * 4 - 2) },
  { id: "ct-3", record: idOf("kitebridge"), who: "amara", text: "Rohan answers faster by phone.", at: back(30) },
  { id: "ct-4", record: "deal-5", who: "amara", text: "Can we lend them the demo wall for a month?", at: back(22) },
  { id: "ct-5", record: "deal-8", who: "jo", text: "The price holds until the end of January.", at: back(40) },
];

const event = (id: number, record: string, who: string, text: string, hours: number): CrmEvent => ({ id: `ev-${id}`, record, who, text, at: back(hours) });
export const EVENTS: CrmEvent[] = [
  event(1, idOf("fennelandrye"), "jo", "changed Next step on All 42 food halls", 5),
  event(2, idOf("fennelandrye"), "amara", "changed Categories", 24 * 3),
  event(3, idOf("fennelandrye"), "jo", "created the deal All 42 food halls", 24 * 9),
  event(4, idOf("fennelandrye"), "jo", "created the company", 24 * 12),
  event(5, idOf("kitebridge"), "amara", "changed Owner", 24 * 2),
  event(6, idOf("kitebridge"), "tomasz", "created the company", 24 * 102),
  event(7, idOf("verbenamarket"), "jo", "created the company", 24 * 48),
  event(8, "deal-5", "jo", "changed Stage", 24 * 3),
  event(9, "deal-5", "jo", "created the deal", 24 * 21),
  event(10, "pe-1", "jo", "created the person", 24 * 10),
];

const columns = (ids: string) => ids.split(" ").map((field) => ({ field }));
const summed = (ids: string, sum: string) => columns(ids).map((column) => (column.field === sum ? { ...column, sum: "sum" as const } : column));
export const VIEWS: CrmView[] = [
  { id: "all", name: "All companies", object: "companies", layout: "table", columns: columns("categories domain last strength shops size revenue owner city"), sorts: [{ field: "last", down: true }], filters: [] },
  { id: "big", name: "Fifty shops and more", object: "companies", layout: "table", columns: summed("shops categories strength owner revenue", "shops"), sorts: [{ field: "shops", down: true }], filters: [{ field: "shops", test: "more", value: 50 }] },
  { id: "quiet", name: "Not heard from in a month", object: "companies", layout: "table", columns: columns("last owner strength domain"), sorts: [{ field: "last" }], filters: [{ field: "last", test: "older", value: 30 }] },
  { id: "people", name: "Recently contacted people", object: "people", layout: "table", columns: columns("strength last company job email phone city owner"), sorts: [{ field: "last", down: true }], filters: [] },
  { id: "pipeline", name: "Pipeline", object: "deals", layout: "board", columns: columns("stage company amount owner next close"), sorts: [], filters: [] },
  { id: "deals", name: "All deals", object: "deals", layout: "table", columns: summed("stage company amount owner next close", "amount"), sorts: [{ field: "amount", down: true }], filters: [] },
];
/** The main view with a filter that has just been made. */
export const FILTERED: CrmView[] = VIEWS.map((view) => (view.id === "all" ? { ...view, filters: [{ field: "size", test: "less" as const, value: "1K-5K" as CrmValue }] } : view));

export const LINKS = (icons: Record<"calls" | "reports", React.ReactNode>): CrmLink[] => [
  { label: "Calls", href: "/calls", icon: icons.calls },
  { label: "Reports", href: "/reports", icon: icons.reports },
];
