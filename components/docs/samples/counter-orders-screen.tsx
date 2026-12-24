import {
  ORDER_VIEWS,
  orderSums,
  type Order,
  type OrderCustomer,
  type OrderDiscount,
  type OrderEvent,
  type OrderLine,
  type OrderProduct,
  type OrderStaff,
  type OrderView,
} from "@/components/screens/counter-orders-screen";

/* A made up paper shop. The people, the places and the tracking numbers are invented. */

export const NOW = "2026-12-24T14:30:00";
export const TAX = { name: "NY sales tax", rate: 8.875 };
export const RATES = [
  { name: "Standard", price: 600 },
  { name: "Express", price: 1500 },
  { name: "Local delivery", price: 400 },
  { name: "Pickup in store", price: 0 },
];

export const ME: OrderStaff = { id: "jo", name: "Jo Rivera", email: "jo@plain.dev" };
export const STAFF: OrderStaff[] = [ME, { id: "tadej", name: "Tadej Novak" }, { id: "amara", name: "Amara Obi" }, { id: "linh", name: "Linh Tran" }];

/* Small drawings of the products, 40 by 40. */
const Art = ({ back, children }: { back: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 40 40" strokeLinejoin="round" strokeLinecap="round">
    <rect width="40" height="40" fill={back} />
    {children}
  </svg>
);
const book = (back: string, cover: string, band: string) => (
  <Art back={back}>
    <rect x="11" y="7" width="20" height="27" rx="2" fill="#00000022" />
    <rect x="10" y="6" width="20" height="27" rx="2" fill={cover} />
    <path d="M13.5 6v27" stroke="#ffffff55" />
    <path d="M26 6v27" stroke={band} strokeWidth="1.6" />
  </Art>
);
const pen = (back: string, body: string) => (
  <Art back={back}>
    <path d="m11 30 2-6 14-15 4 4-14 15z" fill={body} />
    <path d="m11 30 2-6 4 4z" fill="#2b2b2b" />
    <path d="m24 12 4 4" stroke="#00000055" strokeWidth="1.5" />
  </Art>
);
const roll = (back: string, tape: string) => (
  <Art back={back}>
    <circle cx="20" cy="20" r="12" fill={tape} />
    <circle cx="20" cy="20" r="6.5" fill={back} stroke="#00000033" />
    <path d="M20 32h13v-3" stroke={tape} strokeWidth="2.5" fill="none" />
  </Art>
);
const bottle = (back: string, ink: string) => (
  <Art back={back}>
    <rect x="16" y="6" width="8" height="6" rx="1" fill="#2b2b2b" />
    <path d="M11 17q0-4 5-4h8q5 0 5 4v13q0 3-3 3H14q-3 0-3-3z" fill={ink} />
    <rect x="14" y="19" width="12" height="8" fill="#fffdf5" />
  </Art>
);
const flat = (back: string, sheet: string, line: string) => (
  <Art back={back}>
    <rect x="6" y="11" width="28" height="19" rx="1.5" fill={sheet} />
    <path d="m6.5 12 13.5 10 13.5-10" stroke={line} fill="none" strokeWidth="1.3" />
  </Art>
);
const page = (back: string, top: string) => (
  <Art back={back}>
    <rect x="8" y="7" width="24" height="27" rx="1.5" fill="#fffdf8" />
    <path d="M8 8.5Q8 7 9.5 7h21Q32 7 32 8.5V13H8z" fill={top} />
    <path d="M12 18h4m4 0h4m4 0h1M12 23h4m4 0h4m4 0h1M12 28h4m4 0h4" stroke="#8c8578" strokeWidth="1.5" />
  </Art>
);

const product = (id: string, title: string, image: React.ReactNode, variants: [id: string, title: string, sku: string, price: number, stock: number, weight: number][]): OrderProduct => ({
  id,
  title,
  image,
  variants: variants.map(([v, name, sku, price, stock, weight]) => ({ id: v, title: name, sku, price, stock, weight })),
});

export const PRODUCTS: OrderProduct[] = [
  product("dot", "Dot grid notebook, sewn binding", book("#e9e2d3", "#31483f", "#e0a13b"), [
    ["dot-ink", "A5, Pine", "NB-A5-PN", 1800, 64, 0.7],
    ["dot-clay", "A5, Clay", "NB-A5-CL", 1800, 12, 0.7],
    ["dot-a4", "A4, Pine", "NB-A4-PN", 2600, 23, 1.3],
  ]),
  product("pocket", "Pocket notebooks, set of 3", book("#dfe7ee", "#c65f3d", "#f3ddb8"), [["pocket-3", "Set of 3", "NB-PK-03", 1400, 88, 0.4]]),
  product("brass", "Brass rollerball pen with refill", pen("#eee7f0", "#c79a3e"), [["brass-1", "One size", "PN-BR-01", 4200, 9, 0.2]]),
  product("gel", "Gel pens, pack of 5", pen("#e2ecdf", "#3569a8"), [
    ["gel-black", "Black", "PN-GL-BK", 1250, 140, 0.2],
    ["gel-mixed", "Mixed", "PN-GL-MX", 1250, 72, 0.2],
  ]),
  product("env", "Kraft envelopes, pack of 25", flat("#efe9de", "#c79f6d", "#8c683d"), [
    ["env-c6", "C6", "EN-KR-C6", 900, 210, 0.6],
    ["env-dl", "DL", "EN-KR-DL", 950, 160, 0.7],
  ]),
  product("washi", "Washi tape", roll("#f4ebe4", "#6f8f5d"), [
    ["washi-moss", "Moss", "WT-MS", 600, 55, 0.1],
    ["washi-rust", "Rust", "WT-RS", 600, 0, 0.1],
    ["washi-sky", "Sky", "WT-SK", 600, 41, 0.1],
  ]),
  product("ink", "Bottled ink, 50 ml", bottle("#e4e8ef", "#26345e"), [
    ["ink-night", "Night blue", "IN-50-NB", 1600, 37, 0.5],
    ["ink-fern", "Fern", "IN-50-FR", 1600, 18, 0.5],
  ]),
  product("desk", "Weekly desk pad, 60 sheets", page("#e6e1ea", "#5a5170"), [["desk-1", "One size", "DP-WK-60", 1500, 46, 1.1]]),
  product("cal", "2027 wall calendar", page("#e1ebe9", "#b4472f"), [["cal-27", "One size", "CL-27", 2400, 31, 0.9]]),
  product("cards", "Letterpress cards, box of 8", flat("#efe3e3", "#fffaf2", "#b98c80"), [
    ["cards-thanks", "Thank you", "CD-LP-TY", 2200, 27, 0.6],
    ["cards-blank", "Blank", "CD-LP-BL", 2000, 33, 0.6],
  ]),
  product("wax", "Wax seal kit", bottle("#eee6dc", "#8d2f2b"), [["wax-1", "One size", "WX-KIT", 3400, 14, 1.4]]),
  product("wrap", "Gift wrap, 5 m roll", roll("#e8e6dc", "#b4472f"), [["wrap-5", "Holly", "GW-05-HL", 1100, 6, 0.8]]),
];

const person = (id: string, name: string, mail: string | undefined, phone: string | undefined, line1: string, city: string, region: string, code: string, country = "United States"): OrderCustomer => ({
  id,
  name,
  email: mail && `${mail}.example`,
  phone,
  address: { name, line1, city, region, code, country },
});

export const CUSTOMERS: OrderCustomer[] = [
  person("c01", "Marisol Vega", "marisol@vegastudio", "+1 212-555-0141", "48 Orchard St, Apt 3", "New York", "NY", "10002"),
  person("c02", "Kwame Boateng", "kwame@boateng", "+1 718-555-0118", "210 Clinton Ave", "Brooklyn", "NY", "11205"),
  person("c03", "Ingrid Solheim", "ingrid@solheim", undefined, "7 Harbor Ln", "Portland", "ME", "04101"),
  person("c04", "Hiroshi Tanabe", "h.tanabe@tanabe-design", "+1 415-555-0162", "1290 Valencia St", "San Francisco", "CA", "94110"),
  person("c05", "Priya Raman", "priya@ramanletters", "+1 512-555-0109", "3301 Duval St", "Austin", "TX", "78705"),
  person("c06", "Tomasz Zielinski", "tomasz@zielinski", undefined, "918 W Belmont Ave", "Chicago", "IL", "60657"),
  person("c07", "Leilani Kahale", "leilani@kahale", "+1 808-555-0173", "44 Lilikoi Pl", "Kailua", "HI", "96734"),
  person("c08", "Owen Fairley", "owen@fairley", undefined, "15 Mill Rd", "Hudson", "NY", "12534"),
  person("c09", "Nadia Haddad", "nadia@haddadpaper", "+1 313-555-0127", "5520 Cass Ave", "Detroit", "MI", "48202"),
  person("c10", "Beatriz Moura", "beatriz@moura", undefined, "82 Union Sq", "Somerville", "MA", "02143"),
  person("c11", "Samuel Okafor", "samuel@okafor", "+1 404-555-0136", "760 Edgewood Ave", "Atlanta", "GA", "30307"),
  person("c12", "Freya Lindqvist", "freya@lindqvist", undefined, "2114 NE Alberta St", "Portland", "OR", "97211"),
  person("c13", "Mateo Quispe", "mateo@quispe", "+1 505-555-0184", "330 Canyon Rd", "Santa Fe", "NM", "87501"),
  person("c14", "Hannah Weiss", "hannah@weissandco", undefined, "61 Prince St", "Rochester", "NY", "14607"),
  person("c15", "Arjun Mehta", "arjun@mehta", "+1 206-555-0155", "4820 Ballard Ave NW", "Seattle", "WA", "98107"),
  person("c16", "Chloe Dubois", "chloe@dubois", undefined, "1405 Rue Clark", "Montreal", "QC", "H2X 2R2", "Canada"),
  person("c17", "Yusuf Demir", "yusuf@demir", "+1 201-555-0193", "27 Grove St", "Jersey City", "NJ", "07302"),
  person("c18", "Grace Liang", "grace@liang", undefined, "39 E Broadway", "New York", "NY", "10002"),
  person("c19", "Emeka Nwosu", "emeka@nwosu", undefined, "1812 Bolton St", "Baltimore", "MD", "21217"),
  person("c20", "Rosa Delgado", undefined, "+1 646-555-0148", "505 W 143rd St", "New York", "NY", "10031"),
];

type Spec = {
  no: number;
  at: string;
  who?: string;
  from?: string;
  items: string;
  ship?: number;
  off?: OrderDiscount;
  /** Nothing paid yet, or a part of it. */
  owes?: "all" | "half";
  terms?: string;
  /** When it was sent, what (all of it when left out), and when it arrived. */
  sent?: { at: string; items?: string; by?: string; code?: string; arrived?: string }[];
  back?: { at: string; items: string; reason: string; sent?: boolean };
  canceled?: { at: string; reason: string };
  note?: string;
  tags?: string[];
  archived?: boolean;
  said?: { at: string; who: string; words: string }[];
};

const SPECS: Spec[] = [
  { no: 1048, at: "24T13:52", who: "c01", items: "dot-ink*2 washi-moss*3 gel-black*1", ship: 0, tags: ["Gift"] },
  { no: 1047, at: "24T12:07", who: "c15", items: "brass-1*1 ink-night*2", ship: 1, note: "Please leave it with the front desk." },
  { no: 1046, at: "24T10:41", who: "c05", items: "dot-a4*10 cards-thanks*10", ship: 1, off: { kind: "percent", value: 10, name: "STUDIO10" }, back: { at: "24T11:20", items: "dot-a4*5 cards-thanks*2", reason: "Customer changed the order" }, tags: ["Wholesale", "Repeat"] },
  { no: 1045, at: "24T09:15", who: "c18", items: "cal-27*1 wrap-5*2", ship: 3 },
  { no: 1044, at: "24T08:03", who: "c09", items: "env-c6*12 env-dl*8", ship: 0, tags: ["Wholesale"] },
  { no: 1043, at: "23T21:36", who: "c12", items: "pocket-3*2 gel-mixed*1", ship: 0 },
  {
    no: 1042, at: "23T16:48", who: "c04", items: "dot-ink*4 dot-clay*2 brass-1*1 desk-1*3", ship: 1, off: { kind: "amount", value: 1500, name: "Welcome back" },
    sent: [{ at: "24T09:30", items: "dot-ink*4 brass-1*1", code: "PP4482019375" }], note: "Two of the notebooks are a gift, no prices in the box.", tags: ["Gift", "VIP"],
    said: [{ at: "24T09:41", who: "amara", words: "The Clay notebooks came in this morning, @Jo Rivera. The desk pads are on the shelf next to #1044." }],
  },
  { no: 1041, at: "23T14:20", who: "c02", items: "wax-1*1 cards-blank*2", ship: 2, owes: "all", from: "Draft orders", terms: "Due on receipt" },
  { no: 1040, at: "23T11:02", who: "c14", items: "cal-27*6 desk-1*6", ship: 0, owes: "half", from: "Draft orders", terms: "Due in 30 days", tags: ["Wholesale"] },
  { no: 1039, at: "23T09:27", who: "c10", items: "ink-fern*1 dot-clay*1", ship: 0, sent: [{ at: "23T15:10", code: "PP4482018822" }] },
  { no: 1038, at: "22T19:55", who: "c17", items: "gel-black*3", ship: 0, sent: [{ at: "23T10:12", code: "PP4482018790", arrived: "24T11:48" }] },
  { no: 1037, at: "22T15:31", who: "c07", items: "cards-thanks*1 washi-sky*2 wrap-5*1", ship: 1, canceled: { at: "22T17:05", reason: "Items are not available" } },
  { no: 1036, at: "22T13:08", who: "c20", from: "In store", items: "brass-1*1", ship: 3, sent: [{ at: "22T13:09", arrived: "22T13:09" }] },
  { no: 1035, at: "22T10:44", who: "c06", items: "dot-ink*1 pocket-3*1 gel-black*1", ship: 0, sent: [{ at: "22T16:20", code: "PP4482018601", arrived: "24T09:05" }] },
  { no: 1034, at: "21T18:12", who: "c11", items: "desk-1*2 ink-night*1", ship: 1, sent: [{ at: "22T09:40", code: "BX77120934", by: "Bluebox", arrived: "23T12:30" }] },
  { no: 1033, at: "21T12:39", who: "c03", items: "wax-1*2 env-c6*2", ship: 0, sent: [{ at: "22T09:46", code: "PP4482018588" }], back: { at: "24T10:02", items: "wax-1*1", reason: "Arrived damaged", sent: true }, tags: ["Return"] },
  { no: 1032, at: "20T20:18", who: "c16", items: "dot-clay*2 cards-blank*1", ship: 1, sent: [{ at: "21T11:15", code: "BX77120811", by: "Bluebox", arrived: "23T16:42" }] },
  { no: 1031, at: "20T14:51", who: "c08", items: "cal-27*2", ship: 2, sent: [{ at: "21T10:30", arrived: "21T15:22" }] },
  { no: 1030, at: "20T09:33", who: "c13", items: "ink-night*1 ink-fern*1 brass-1*1", ship: 0, sent: [{ at: "20T16:05", code: "PP4482018402", arrived: "23T10:11" }] },
  { no: 1029, at: "19T17:46", who: "c19", items: "pocket-3*4", ship: 0, sent: [{ at: "20T16:08", code: "PP4482018399", arrived: "22T14:27" }], archived: true },
  { no: 1028, at: "19T11:20", who: "c01", items: "cards-thanks*2 env-c6*1", ship: 0, sent: [{ at: "19T16:33", code: "PP4482018274", arrived: "21T13:50" }], archived: true, tags: ["Repeat"] },
  { no: 1027, at: "18T16:02", who: "c04", items: "dot-ink*12", ship: 1, off: { kind: "shipping", value: 0, name: "FREESHIPPING" }, sent: [{ at: "19T09:55", code: "BX77120540", by: "Bluebox", arrived: "21T11:08" }], tags: ["VIP"] },
  { no: 1026, at: "18T10:37", who: "c09", items: "env-dl*6 gel-mixed*2", ship: 0, sent: [{ at: "18T15:48", code: "PP4482018106", arrived: "20T12:19" }], tags: ["Wholesale"], archived: true },
  { no: 1025, at: "17T19:24", items: "washi-moss*2 washi-sky*2", from: "In store", sent: [{ at: "17T19:24", arrived: "17T19:24" }], archived: true },
  { no: 1024, at: "17T13:15", who: "c12", items: "wrap-5*3 cards-blank*1", ship: 0, sent: [{ at: "18T10:20", code: "PP4482018077", arrived: "20T17:35" }], archived: true },
  { no: 1023, at: "16T15:50", who: "c05", items: "desk-1*5", ship: 1, sent: [{ at: "17T11:12", code: "BX77120388", by: "Bluebox", arrived: "19T09:44" }], tags: ["Repeat"], archived: true },
  { no: 1022, at: "15T12:28", who: "c14", items: "cal-27*3 dot-a4*1", ship: 0, sent: [{ at: "15T17:03", code: "PP4482017850", arrived: "17T15:01" }], archived: true },
  { no: 1021, at: "14T18:41", who: "c17", items: "brass-1*2", ship: 0, canceled: { at: "15T09:12", reason: "Customer changed or canceled the order" }, archived: true },
  { no: 1020, at: "14T10:06", who: "c10", items: "gel-black*2 dot-ink*2", ship: 0, sent: [{ at: "14T16:22", code: "PP4482017733", arrived: "16T13:38" }], archived: true },
  { no: 1019, at: "12T16:19", who: "c02", items: "ink-fern*3", ship: 2, sent: [{ at: "13T10:45", arrived: "13T14:06" }], archived: true },
  { no: 1018, at: "11T13:57", who: "c11", items: "pocket-3*6 gel-mixed*3", ship: 0, sent: [{ at: "11T17:40", code: "PP4482017511", arrived: "14T11:52" }], archived: true, tags: ["Repeat"] },
  { no: 1017, at: "10T09:48", who: "c18", items: "wax-1*1", ship: 3, sent: [{ at: "10T10:30", arrived: "10T18:02" }], archived: true },
  { no: 1016, at: "09T20:03", who: "c15", items: "cards-thanks*3 cards-blank*3", ship: 0, sent: [{ at: "10T15:27", code: "PP4482017388", arrived: "13T12:45" }], archived: true },
  { no: 1015, at: "08T14:35", who: "c03", items: "dot-clay*1 washi-rust*4", ship: 0, sent: [{ at: "09T10:18", code: "PP4482017290", arrived: "11T16:30" }], archived: true },
];

const variants = new Map(PRODUCTS.flatMap((p) => p.variants.map((v) => [v.id, { p, v }] as const)));
const parse = (items: string) => items.split(" ").map((part) => ({ id: part.split("*")[0], quantity: Number(part.split("*")[1]) }));
const date = (at: string) => `2026-12-${at}:00`;

/* What was paid is the total of the order, so every amount on the screen adds up. */
function build(s: Spec): Order {
  const customer = CUSTOMERS.find((c) => c.id === s.who);
  const id = `o${s.no}`;
  const lines: OrderLine[] = parse(s.items).map(({ id: v, quantity }) => {
    const { p, v: one } = variants.get(v)!;
    return { id: `${id}-${v}`, title: p.title, variant: p.variants.length > 1 ? one.title : undefined, sku: one.sku, price: one.price, weight: one.weight, quantity, productId: p.id, variantId: v };
  });
  const channel = s.from ?? "Online store";
  const order: Order = { id, number: `#${s.no}`, date: date(s.at), channel, customer, lines, discount: s.off, shipping: s.ship === undefined ? undefined : RATES[s.ship], tax: TAX, note: s.note, tags: s.tags, archived: s.archived, terms: s.terms };
  const total = orderSums(order).total;
  const cash = (n: number) => `$${(n / 100).toFixed(2)}`;
  const events: OrderEvent[] = [];
  const add = (at: string, event: Omit<OrderEvent, "id" | "date">) => events.push({ id: `${id}-e${events.length}`, date: date(at), ...event });
  const units = (items?: string) => (items ? parse(items).map((i) => ({ line: `${id}-${i.id}`, quantity: i.quantity })) : lines.map((l) => ({ line: l.id, quantity: l.quantity })));
  const count = (all: { quantity: number }[]) => all.reduce((n, l) => n + l.quantity, 0);
  const items = (n: number) => `${n} ${n === 1 ? "item" : "items"}`;

  if (channel === "Draft orders") add(s.at, { who: "linh", text: "created this order" });
  else add(s.at, { text: customer ? `${customer.name} placed this order in the ${channel.toLowerCase()}` : "This order was placed in the store" });
  if (s.owes !== "all") {
    const amount = s.owes === "half" ? Math.round(total / 2) : total;
    order.payments = [{ id: `${id}-p`, date: date(s.at), amount, method: "Card" }];
    add(s.at, { text: `A payment of ${cash(amount)} was made by card`, details: [{ label: "Card", value: "Ends in 4242" }] });
  }
  if (customer?.email && channel !== "In store") add(s.at, { text: s.owes ? `An invoice was sent to ${customer.name} (${customer.email})` : `An order confirmation was sent to ${customer.name} (${customer.email})` });

  order.fulfillments = s.sent?.map((f, n) => {
    const sent = units(f.items);
    const carrier = f.by ?? "Parcel Post";
    add(f.at, { who: n % 2 ? "linh" : "tadej", text: `marked ${items(count(sent))} as fulfilled`, details: f.code ? [{ label: carrier, value: f.code }] : undefined });
    if (f.arrived && f.arrived !== f.at) add(f.arrived, { text: `${order.number}-F${n + 1} was delivered` });
    return { id: `${id}-f${n + 1}`, date: date(f.at), lines: sent, tracking: f.code ? [{ number: f.code, carrier }] : undefined, delivered: f.arrived && date(f.arrived) };
  });

  if (s.back) {
    const gone = units(s.back.items).map((l) => ({ ...l, from: s.back!.sent ? `${id}-f1` : undefined }));
    const refund = { id: `${id}-r`, date: date(s.back.at), amount: 0, lines: gone, reason: s.back.reason, restock: !s.back.sent, method: "Original payment" };
    refund.amount = total - orderSums({ ...order, refunds: [refund] }).total;
    order.refunds = [refund];
    order.original = total;
    add(s.back.at, { who: "amara", text: `refunded ${cash(refund.amount)}`, details: [{ label: "Items", value: String(count(gone)) }, { label: "Reason", value: s.back.reason }] });
  }
  if (s.canceled) {
    order.canceled = { date: date(s.canceled.at), reason: s.canceled.reason };
    order.refunds = [{ id: `${id}-r`, date: date(s.canceled.at), amount: total, lines: units(), shipping: order.shipping?.price, reason: s.canceled.reason, restock: true }];
    order.original = total;
    add(s.canceled.at, { who: "tadej", text: "canceled this order", details: [{ label: "Reason", value: s.canceled.reason }] });
    add(s.canceled.at, { who: "tadej", text: `refunded ${cash(total)}` });
  }
  for (const c of s.said ?? []) add(c.at, { who: c.who, comment: c.words });
  order.events = events.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return order;
}

const drafts: Order[] = [
  { id: "d3", number: "#D3", draft: true, date: date("24T11:45"), channel: "Draft orders", customer: CUSTOMERS[13], tax: TAX, lines: build({ no: 3, at: "24T11:45", items: "cards-blank*12 env-c6*4" }).lines, note: "Wants to know if we can print their logo on the cards." },
  { id: "d2", number: "#D2", draft: true, date: date("22T17:20"), channel: "Draft orders", lines: build({ no: 2, at: "22T17:20", items: "wrap-5*2" }).lines, tax: TAX },
];

export const ORDERS: Order[] = [...SPECS.map(build), ...drafts];

export const VIEWS_OF_THE_SHOP: OrderView[] = [
  ...ORDER_VIEWS,
  { id: "wholesale", name: "Wholesale", filters: [{ field: "tag", values: ["Wholesale"] }], sort: { by: "total", down: true } },
];
