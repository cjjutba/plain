import type { WorkbookTable, TableComment, TableFile, TableNote, TablePerson, TableRecord, TableView } from "@/components/screens/apricot-table-screen";

/* A small pottery that makes and sells its own pieces. All of it is made up. */

export const TODAY = "2026-12-08";

export const PEOPLE: TablePerson[] = [
  { id: "jo", name: "Jo Rivera", email: "jo@plain.dev", color: "#c23c00" },
  { id: "amara", name: "Amara Okafor", email: "amara@plain.dev", color: "#0a7a70" },
  { id: "kenji", name: "Kenji Mori", email: "kenji@plain.dev", color: "#7c37ef" },
  { id: "lucia", name: "Lucía Ferrer", email: "lucia@plain.dev", color: "#b1249c" },
  { id: "tomasz", name: "Tomasz Zielny", email: "tomasz@plain.dev", color: "#166ee1" },
  { id: "priya", name: "Priya Nair", email: "priya@plain.dev", color: "#8a5600" },
];

type Shape = "bowl" | "mug" | "vase" | "plate" | "jug" | "planter" | "tile" | "candle";
const GLAZE_COLORS: Record<string, [body: string, dark: string, ground: string]> = {
  celadon: ["#9cc7ad", "#6d9f84", "#eef3e4"],
  oatmeal: ["#e6d8c0", "#c2ae8c", "#a9bccb"],
  cobalt: ["#3a62b5", "#26437f", "#f3d9b8"],
  rust: ["#c4643a", "#8f4424", "#dbe6e3"],
  ink: ["#3b3f4a", "#22252d", "#ecc9b6"],
  honey: ["#e2a93b", "#b07d1f", "#dcd6ee"],
  blush: ["#eab4a8", "#c98a7c", "#d5e3d0"],
  snow: ["#f7f5ef", "#d6d1c4", "#c98f6b"],
};

const photo = (shape: Shape, glaze: string, n = 1): TableFile => ({ id: `${shape}.${glaze}.${n}`, name: `${shape}-${glaze}-${n}.png`, type: "image/png" });

/** Every photo of a piece is drawn here, from the shape and the glaze in its id. */
export function drawFile(file: TableFile) {
  const [shape, glaze, n] = file.id.split(".");
  const colors = GLAZE_COLORS[glaze];
  if (!colors) return undefined;
  const [body, dark, ground] = colors;
  const flip = n === "2";
  return (
    <svg viewBox="0 0 120 84" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="120" height="84" fill={ground} />
      <path d={flip ? "M0 50 120 62V84H0z" : "M0 60H120V84H0z"} fill={dark} opacity=".22" />
      <ellipse cx="62" cy="69" rx="30" ry="4.500" fill="#1d1f25" opacity=".16" />
      <g transform={flip ? "translate(120 0) scale(-1 1)" : undefined}>
        {shape === "bowl" && (
          <>
            <path d="M28 36h64c0 20-14 32-32 32S28 56 28 36z" fill={body} />
            <path d="M70 66c14-4 22-15 22-30H80c0 14-4 24-10 30z" fill={dark} opacity=".5" />
            <ellipse cx="60" cy="36" rx="32" ry="7" fill={dark} />
          </>
        )}
        {shape === "mug" && (
          <>
            <path d="M80 34h8a11 11 0 0 1 0 22h-8" fill="none" stroke={dark} strokeWidth="6" />
            <path d="M38 24h44v38a7 7 0 0 1-7 7H45a7 7 0 0 1-7-7z" fill={body} />
            <path d="M72 24h10v38a7 7 0 0 1-7 7h-6c3-10 3-30 3-45z" fill={dark} opacity=".45" />
            <ellipse cx="60" cy="24" rx="22" ry="5" fill={dark} />
          </>
        )}
        {shape === "vase" && (
          <>
            <path d="M52 10h16v10c0 8 14 14 14 28 0 13-8 21-22 21S38 61 38 48c0-14 14-20 14-28z" fill={body} />
            <path d="M62 10h6v10c0 8 14 14 14 28 0 13-8 21-18 21 8-10 8-38-2-59z" fill={dark} opacity=".45" />
            <ellipse cx="60" cy="10" rx="8" ry="2.500" fill={dark} />
          </>
        )}
        {shape === "plate" && (
          <>
            <circle cx="60" cy="42" r="31" fill={body} />
            <circle cx="60" cy="42" r="20" fill="none" stroke={dark} strokeWidth="2.500" opacity=".7" />
            <circle cx="60" cy="42" r="31" fill="none" stroke={dark} strokeWidth="1.500" opacity=".5" />
          </>
        )}
        {shape === "jug" && (
          <>
            <path d="M78 26c14-2 18 22 2 28" fill="none" stroke={dark} strokeWidth="6" />
            <path d="M42 14l-6 5 8 5c0 8-6 14-6 27 0 12 8 18 22 18s22-6 22-18c0-13-8-19-8-37z" fill={body} />
            <path d="M66 14h8c0 18 8 24 8 37 0 12-8 18-18 18 8-14 8-36 2-55z" fill={dark} opacity=".45" />
          </>
        )}
        {shape === "planter" && (
          <>
            <path d="M60 30c-4-14-16-18-24-14 4 10 12 16 24 14zm0 0c0-16 10-22 20-20 0 12-8 20-20 20z" fill="#5d8a5a" />
            <path d="M34 30h52l-6 36a4 4 0 0 1-4 3H44a4 4 0 0 1-4-3z" fill={body} />
            <path d="M74 30h12l-6 36a4 4 0 0 1-4 3h-8c4-10 6-26 6-39z" fill={dark} opacity=".45" />
          </>
        )}
        {shape === "tile" && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${31 + (i % 2) * 30} ${13 + Math.floor(i / 2) * 30})`}>
                <rect width="28" height="28" rx="2" fill={body} />
                <path d="M0 28A28 28 0 0 1 28 0v12a16 16 0 0 0-16 16z" fill={dark} opacity=".7" transform={i % 3 ? "rotate(90 14 14)" : undefined} />
              </g>
            ))}
          </>
        )}
        {shape === "candle" && (
          <>
            <rect x="56" y="16" width="8" height="28" rx="2" fill="#fffdf6" />
            <path d="M60 6c4 5 3 8 0 9-3-1-4-4 0-9z" fill="#e8a200" />
            <path d="M50 42h20v10c0 4 16 5 16 12v5H34v-5c0-7 16-8 16-12z" fill={body} />
            <path d="M64 42h6v10c0 4 16 5 16 12v5H68c2-8-1-18-4-27z" fill={dark} opacity=".45" />
          </>
        )}
      </g>
    </svg>
  );
}

const said = (id: string, who: string, at: string, text: string): TableComment => ({ id, who, at, text });

type Piece = [name: string, started: string, launch: string | null, stage: string, stock: number | null, shape: Shape | null, glazes: string[], makers: string[], price: number, rating: number | null, safe: boolean, uses: string[], notes: string];
const PIECES: Piece[] = [
  ["Low Tide Bowl", "2026-09-15", "2026-11-10", "kiln", 55, "bowl", ["celadon"], ["amara"], 48, 4, true, ["table"], "Foot ring is 2 mm too narrow. Trim the next batch wider."],
  ["Everyday Mug, Large", "2026-08-01", "2026-10-20", "sale", 90, "mug", ["oatmeal"], ["kenji"], 34, 5, true, ["table", "gift"], "Holds 420 ml to the rim."],
  ["Long Neck Vase", "2026-10-01", "2026-12-15", "sketch", 5, "vase", ["cobalt"], ["lucia"], 120, null, false, ["home"], "Neck wants two pulls. Third one tore."],
  ["Supper Plate", "2026-07-10", "2026-09-30", "archive", 100, "plate", ["snow"], ["amara", "tomasz"], 38, 5, true, ["table"], "Sold out twice. Bring it back in spring with a deeper well."],
  ["Morning Jug", "2026-08-20", "2026-10-10", "sale", 80, "jug", ["rust"], ["tomasz"], 72, 4, true, ["table"], "Pours clean when it is under two thirds full."],
  ["Windowsill Planter", "2026-06-15", "2026-11-30", "kiln", 65, "planter", ["honey"], ["priya"], 56, 3, false, ["garden", "home"], "Drain hole and saucer added after the first test."],
  ["Quarter Moon Tiles", "2026-10-12", "2027-01-20", "glaze", 40, "tile", ["cobalt", "snow"], ["lucia"], 14, null, false, ["home"], "Priced per tile. Sold by the dozen."],
  ["Taper Holder", "2026-09-02", "2026-11-18", "sale", 34, "candle", ["ink"], ["kenji"], 28, 4, false, ["home", "gift"], "Fits 22 mm candles."],
  ["Nesting Bowls", "2026-10-20", "2027-02-01", "throw", 18, "bowl", ["blush", "oatmeal"], ["amara", "jo"], 96, null, true, ["table", "gift"], "Set of three. The smallest has to clear the lip of the next."],
  ["Espresso Cup", "2026-07-28", "2026-10-02", "sale", 126, "mug", ["ink"], ["kenji"], 22, 5, true, ["table"], ""],
  ["Bud Vase", "2026-09-18", "2026-11-25", "sale", 47, "vase", ["blush"], ["lucia"], 32, 4, false, ["home", "gift"], "One stem, 11 cm tall."],
  ["Bread Plate", "2026-10-30", null, "throw", 24, "plate", ["celadon"], ["tomasz"], 24, null, true, ["table"], ""],
  ["Olive Oil Jug", "2026-08-11", "2026-10-28", "sale", 41, "jug", ["honey"], ["tomasz", "priya"], 44, 3, true, ["table"], "Cork size 18. Ordered from the same mill as last year."],
  ["Hanging Planter", "2026-11-04", "2027-03-01", "sketch", null, "planter", ["rust"], ["priya"], 64, null, false, ["garden"], "Rope or leather? Ask three shops."],
  ["Soup Mug", "2026-08-25", "2026-11-05", "kiln", 38, "mug", ["celadon"], ["kenji"], 36, 4, true, ["table"], "Handle sits lower than on the large mug."],
  ["Wide Rim Pasta Bowl", "2026-07-02", "2026-09-12", "sale", 72, "bowl", ["snow"], ["amara"], 42, 5, true, ["table"], ""],
  ["Floor Vase", "2026-09-29", "2027-01-30", "throw", 3, "vase", ["ink"], ["lucia", "jo"], 340, null, false, ["home"], "Thrown in two parts. Dry the join for a day before moving it."],
  ["Honeycomb Tiles", "2026-11-12", null, "sketch", null, "tile", ["honey"], ["priya"], 12, null, false, ["home"], ""],
  ["Tea Light Dish", "2026-06-30", "2026-08-22", "archive", 0, "candle", ["snow"], ["kenji"], 16, 3, false, ["gift"], "Too fiddly for the price."],
  ["Serving Platter", "2026-09-08", "2026-12-01", "glaze", 12, "plate", ["cobalt"], ["tomasz"], 88, 4, true, ["table", "gift"], "Warps past 36 cm. Keep it at 34."],
  ["Salt Cellar", "2026-10-06", "2026-12-12", "glaze", 60, "bowl", ["oatmeal"], ["jo"], 26, null, true, ["table", "gift"], "Lid is walnut, cut by a friend of the studio."],
  ["Ribbed Tumbler", "2026-08-15", "2026-10-15", "sale", 84, "mug", ["blush"], ["kenji", "amara"], 28, 4, true, ["table"], ""],
  ["Watering Jug", "2026-11-02", null, "throw", 6, "jug", ["celadon"], ["priya"], 78, null, false, ["garden"], "Spout angle is still wrong at half full."],
  ["Herb Planter Trio", "2026-07-20", "2026-09-25", "sale", 29, "planter", ["oatmeal"], ["priya"], 84, 4, false, ["garden", "gift"], "Sold with a tray."],
  ["Cake Stand", "2026-10-25", "2027-02-14", "sketch", null, "plate", ["blush"], ["lucia"], 110, null, true, ["table"], ""],
  ["Breakfast Bowl", "2026-06-20", "2026-08-30", "sale", 118, "bowl", ["cobalt"], ["amara"], 30, 5, true, ["table"], "The one people come back for."],
  ["Chamber Candlestick", "2026-09-22", "2026-12-04", "kiln", 20, "candle", ["rust"], ["jo"], 46, null, false, ["home"], ""],
  ["Carafe and Cup", "2026-10-15", "2027-01-10", "throw", 9, "jug", ["ink"], ["tomasz"], 92, null, true, ["home", "gift"], "The cup has to sit on top without rattling."],
  ["Ikebana Vase", "2026-08-04", "2026-10-31", "sale", 15, "vase", ["celadon"], ["lucia"], 140, 5, false, ["home"], "Brass pins are bought in. 40 left."],
  ["Ramen Bowl", "2026-09-10", "2026-11-20", "sale", 53, "bowl", ["ink"], ["kenji"], 44, 4, true, ["table"], ""],
  ["Travel Mug", "2026-11-18", null, "sketch", null, null, [], ["kenji"], 40, null, true, [], "Needs a lid we can buy in small numbers."],
  ["Desk Planter", "2026-10-08", "2026-12-20", "glaze", 33, "planter", ["blush"], ["priya"], 30, null, false, ["home", "gift"], ""],
  ["Splash Tiles", "2026-07-15", "2026-10-05", "sale", 640, "tile", ["celadon"], ["lucia", "priya"], 9, 4, false, ["home"], "Sold by the box of 24."],
  ["Dinner Set for Four", "2026-08-30", "2026-11-28", "kiln", 8, "plate", ["oatmeal"], ["amara", "tomasz"], 390, null, true, ["table", "gift"], "Four plates, four bowls, four mugs. Pack in two boxes."],
  ["Match Striker", "2026-09-25", "2026-11-15", "sale", 44, "candle", ["honey"], ["jo"], 24, 4, false, ["home", "gift"], "The rough band stays bare of glaze."],
  ["Pet Bowl", "2026-11-20", null, "sketch", null, null, ["rust"], ["jo"], 36, null, true, [], ""],
];

const pieceId = (n: number) => `piece-${n + 1}`;
const GLAZES = Object.keys(GLAZE_COLORS);

const pieces: TableRecord[] = PIECES.map(([name, started, launch, stage, stock, shape, glazes, makers, price, rating, safe, uses, notes], n) => ({
  id: pieceId(n),
  values: {
    name,
    started,
    launch,
    stage,
    stock,
    photo: shape ? [photo(shape, glazes[0]), ...(n % 4 === 1 ? [photo(shape, glazes[0], 2)] : [])] : [],
    glazes,
    makers,
    price,
    rating,
    safe,
    uses,
    notes,
    page: stage === "sale" ? `plain.dev/pieces/${name.toLowerCase().replace(/[^a-z]+/g, "-")}` : null,
  },
  ...(n === 0 && {
    comments: [
      said("c1", "amara", "2026-12-07T14:20:00", "First twelve came out of the kiln this morning. Two have a hairline crack at the foot."),
      said("c2", "jo", "2026-12-07T15:02:00", "Can we trim the next batch wider and fire it slower? @Amara Okafor"),
      said("c3", "amara", "2026-12-08T09:10:00", "Yes. I will set 6 aside so the shops still get theirs before the holidays."),
    ],
    history: [
      { id: "h1", who: "amara", at: "2026-12-07T14:12:00", field: "In stock", before: "43", after: "55" },
      { id: "h2", who: "jo", at: "2026-12-01T10:05:00", field: "Stage", before: "Glazing", after: "In the kiln" },
      { id: "h3", who: "amara", at: "2026-09-15T08:40:00", after: "Made this piece" },
    ],
  }),
  ...(n === 6 && { comments: [said("c4", "lucia", "2026-12-04T11:30:00", "Snow on cobalt reads better than the other way around. Photos on Friday.")] }),
}));

const SHOPS: [string, string, string, string][] = [
  ["Corner & Crumb", "Porto", "tomasz", "2025-03-04"],
  ["Tallgrass Home", "Omaha", "amara", "2024-10-19"],
  ["Lantern Row", "Kyoto", "kenji", "2025-06-22"],
  ["Casa Menta", "Oaxaca", "lucia", "2025-01-12"],
  ["Nine Shelves", "Utrecht", "tomasz", "2024-08-02"],
  ["Harbour Goods", "Cork", "amara", "2026-02-15"],
  ["Paper & Pine", "Bergen", "jo", "2026-04-09"],
  ["Indigo Lane", "Jaipur", "priya", "2025-11-27"],
];

/** The same numbers every time, so the page on the server and in the browser agree. */
function numbers(seed: number) {
  let now = seed;
  return (below: number) => {
    now = (now * 48271) % 2147483647;
    return now % below;
  };
}

const roll = numbers(1207);
const ORDER_STATES = ["new", "packing", "sent", "sent", "sent", "back"];
const orders: TableRecord[] = Array.from({ length: 420 }, (_, n) => {
  const piece = roll(PIECES.length);
  const quantity = 1 + roll(24);
  const placed = new Date(Date.UTC(2026, 11, 8) - Math.floor(n * 0.8) * 864e5).toISOString().slice(0, 10);
  const state = n < 14 ? ORDER_STATES[roll(2)] : ORDER_STATES[2 + roll(4)];
  return {
    id: `order-${n + 1}`,
    values: {
      number: `A-${1420 - n}`,
      placed,
      shop: [`shop-${1 + roll(SHOPS.length)}`],
      piece: [pieceId(piece)],
      quantity,
      total: Math.round(quantity * PIECES[piece][8] * 0.6 * 100) / 100,
      state,
      packed: state === "sent",
      packer: [PEOPLE[roll(PEOPLE.length)].id],
      weight: Math.round(quantity * (4 + roll(12))) / 10,
    },
  };
});

const glazes: TableRecord[] = GLAZES.map((id, n) => ({
  id,
  values: {
    name: id.charAt(0).toUpperCase() + id.slice(1),
    cone: [6, 6, 6, 10, 10, 6, 6, 6][n],
    finish: ["gloss", "matte", "gloss", "satin", "matte", "gloss", "satin", "satin"][n],
    left: [62, 18, 40, 75, 9, 33, 51, 88][n],
    tests: [photo("tile", id)],
    pieces: pieces.filter((p) => (p.values.glazes as string[]).includes(id)).map((p) => p.id),
    recipe: ["Iron at 1.5 percent. Thicker is greener.", "Buttery where it breaks over ribs.", "Cobalt carbonate at 1 percent. Runs if it is thick.", "Fire slower than the others.", "Two coats, or it streaks.", "Amber when thin, brown when it pools.", "Tin fades it. Keep it away from the snow bucket.", "Our liner. Food safe, tested in May."][n],
  },
}));

const view = (rest: Partial<TableView> & Pick<TableView, "id" | "name">): TableView => ({ kind: "grid", ...rest });

export const TABLES: WorkbookTable[] = [
  {
    id: "pieces",
    name: "Pieces",
    item: "piece",
    items: "pieces",
    fields: [
      { id: "name", name: "Name", type: "text" },
      { id: "started", name: "Started", type: "date" },
      { id: "launch", name: "Launch day", type: "date" },
      {
        id: "stage",
        name: "Stage",
        type: "select",
        options: [
          { id: "sketch", name: "Sketch", tone: "blue" },
          { id: "throw", name: "On the wheel", tone: "purple" },
          { id: "glaze", name: "Glazing", tone: "teal" },
          { id: "kiln", name: "In the kiln", tone: "cyan" },
          { id: "sale", name: "On sale", tone: "deep-green" },
          { id: "archive", name: "Retired", tone: "yellow" },
        ],
      },
      { id: "stock", name: "In stock", type: "number" },
      { id: "photo", name: "Photos", type: "attachment" },
      { id: "glazes", name: "Glazes", type: "link", table: "glazes", back: "pieces" },
      { id: "makers", name: "Makers", type: "person" },
      { id: "price", name: "Price", type: "currency" },
      { id: "rating", name: "How it feels", type: "rating", description: "How it feels in the hand, as voted on Fridays" },
      { id: "safe", name: "Food safe", type: "checkbox" },
      {
        id: "uses",
        name: "Sold for",
        type: "multiSelect",
        options: [
          { id: "table", name: "Table", tone: "orange" },
          { id: "home", name: "Home", tone: "pink" },
          { id: "garden", name: "Garden", tone: "green" },
          { id: "gift", name: "Gift", tone: "red" },
        ],
      },
      { id: "notes", name: "Notes", type: "longText" },
      { id: "page", name: "Page", type: "url" },
    ],
    records: pieces,
    views: [
      view({ id: "all", name: "All pieces", summaries: { stock: "sum", price: "average" } }),
      view({ id: "stages", name: "By stage", groups: [{ field: "stage" }], hidden: ["launch", "uses"], summaries: { stock: "sum", price: "average", rating: "average" }, colorBy: "stage" }),
      view({ id: "restock", name: "Running low", filters: [{ id: "f1", field: "stage", is: "is", value: "sale" }, { id: "f2", field: "stock", is: "less", value: "50" }], sorts: [{ field: "stock" }], summaries: { stock: "sum" } }),
      { id: "board", name: "Studio board", kind: "kanban", stackBy: "stage", cover: "photo", hidden: ["started", "notes", "page", "safe", "rating", "stock"] },
      { id: "cards", name: "Lookbook", kind: "gallery", cover: "photo", hidden: ["started", "launch", "notes", "page", "safe", "stock"], filters: [{ id: "f3", field: "photo", is: "filled" }] },
    ],
  },
  {
    id: "orders",
    name: "Orders",
    item: "order",
    items: "orders",
    fields: [
      { id: "number", name: "Order", type: "text" },
      { id: "placed", name: "Placed", type: "date" },
      { id: "shop", name: "Shop", type: "link", table: "shops" },
      { id: "piece", name: "Piece", type: "link", table: "pieces" },
      { id: "quantity", name: "Quantity", type: "number" },
      { id: "total", name: "Total", type: "currency" },
      {
        id: "state",
        name: "State",
        type: "select",
        options: [
          { id: "new", name: "New", tone: "blue" },
          { id: "packing", name: "Packing", tone: "yellow" },
          { id: "sent", name: "Sent", tone: "green" },
          { id: "back", name: "Sent back", tone: "red" },
        ],
      },
      { id: "packed", name: "Packed", type: "checkbox" },
      { id: "packer", name: "Packed by", type: "person" },
      { id: "weight", name: "Weight in kg", type: "number", decimals: 1 },
    ],
    records: orders,
    views: [view({ id: "orders-all", name: "Every order", summaries: { total: "sum", quantity: "sum", weight: "sum" } }), view({ id: "orders-shop", name: "By shop", groups: [{ field: "shop" }, { field: "state" }], summaries: { total: "sum", quantity: "sum" } })],
  },
  {
    id: "shops",
    name: "Shops",
    item: "shop",
    items: "shops",
    fields: [
      { id: "name", name: "Shop", type: "text" },
      { id: "city", name: "City", type: "text" },
      { id: "contact", name: "Looked after by", type: "person" },
      { id: "since", name: "With us since", type: "date", dateFormat: "long" },
    ],
    records: SHOPS.map(([name, city, contact, since], n) => ({ id: `shop-${n + 1}`, values: { name, city, contact: [contact], since } })),
    views: [view({ id: "shops-all", name: "All shops" })],
  },
  {
    id: "glazes",
    name: "Glazes",
    item: "glaze",
    items: "glazes",
    fields: [
      { id: "name", name: "Glaze", type: "text" },
      { id: "cone", name: "Cone", type: "number" },
      {
        id: "finish",
        name: "Finish",
        type: "select",
        options: [
          { id: "gloss", name: "Gloss", tone: "cyan" },
          { id: "satin", name: "Satin", tone: "purple" },
          { id: "matte", name: "Matte", tone: "gray" },
        ],
      },
      { id: "left", name: "Left in the bucket", type: "percent" },
      { id: "tests", name: "Test tile", type: "attachment" },
      { id: "pieces", name: "Pieces", type: "link", table: "pieces", back: "glazes" },
      { id: "recipe", name: "Notes", type: "longText" },
    ],
    records: glazes,
    views: [view({ id: "glazes-all", name: "All glazes", rowHeight: "medium" })],
  },
];

export const NO_PIECES: WorkbookTable[] = TABLES.map((table) => (table.id === "pieces" ? { ...table, records: [] } : table));

export const NOTES: TableNote[] = [
  { id: "n1", who: "amara", text: "answered your comment on Low Tide Bowl.", at: "2026-12-08T09:10:00", unread: true, table: "pieces", record: "piece-1" },
  { id: "n2", who: "lucia", text: "commented on Quarter Moon Tiles.", at: "2026-12-04T11:30:00", table: "pieces", record: "piece-7" },
  { id: "n3", who: "kenji", text: "put you on Nesting Bowls.", at: "2026-12-02T16:45:00", table: "pieces", record: "piece-9" },
];
