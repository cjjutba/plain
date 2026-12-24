import * as React from "react";

import type {
  StoneFilesActivity,
  StoneFilesComment,
  StoneFilesItem,
  StoneFilesPerson,
  StoneFilesSection,
  StoneFilesUpload,
} from "@/components/screens/stone-files-screen";

/*
 * Fernhollow is a made up pottery with six people. Every picture, page and
 * film below is drawn in code, so the demo loads no images.
 */

export const NOW = "2026-12-09T15:40:00";
export const ME = "jo";

export const PEOPLE: StoneFilesPerson[] = [
  { id: "jo", name: "Jo Rivera", email: "jo@plain.dev" },
  { id: "tomasz", name: "Tomasz Wilk", email: "tomasz@plain.dev" },
  { id: "amina", name: "Amina Diallo", email: "amina@plain.dev" },
  { id: "kenji", name: "Kenji Mori", email: "kenji@plain.dev" },
  { id: "leilani", name: "Leilani Kahale", email: "leilani@plain.dev" },
  { id: "priya", name: "Priya Nair", email: "priya@plain.dev" },
];

const KB = 1024;
const MB = 1024 * KB;
const team = (...editors: string[]) => editors.map((person) => ({ person, role: "edit" as const }));

export const ITEMS: StoneFilesItem[] = [
  /* The first page: one folder of your own, three of the team, a few loose files. */
  { id: "mine", name: "Jo Rivera", kind: "folder", folder: "member", modified: "2026-12-07T09:12:00", by: "jo", access: [{ person: "jo", role: "owner" }] },
  { id: "kiln", name: "Kiln and glaze", kind: "folder", folder: "team", modified: "2026-12-08T17:20:00", by: "tomasz", access: team("jo", "tomasz", "amina") },
  { id: "stalls", name: "Market stalls", kind: "folder", folder: "team", modified: "2026-12-09T11:04:00", by: "leilani", access: team("jo", "leilani") },
  { id: "photos", name: "Product photos", kind: "folder", folder: "team", modified: "2026-12-09T10:02:00", by: "amina", access: [...team("jo", "amina", "priya"), { person: "kenji", role: "view" }], link: { for: "view", who: "anyone", downloads: true, expires: "never" } },
  { id: "handbook", name: "Studio handbook.pdf", kind: "document", size: 1.9 * MB, pages: 3, ratio: 0.773, modified: "2026-11-18T14:35:00", by: "priya", starred: true, access: team("jo", "tomasz", "amina", "kenji", "leilani", "priya"), tags: ["team"] },
  { id: "prices", name: "Price list 2027.xlsx", kind: "sheet", size: 48.2 * KB, ratio: 1.32, modified: "2026-12-04T16:48:00", by: "priya", access: team("jo", "priya"), tags: ["shop"] },
  { id: "tour", name: "Studio tour.mp4", kind: "video", size: 41.6 * MB, length: 24, ratio: 1.778, modified: "2026-11-30T12:15:00", by: "kenji", access: team("jo", "kenji") },

  /* Jo's own folder */
  { id: "receipts", name: "Receipts", kind: "folder", parent: "mine", modified: "2026-12-05T18:02:00", by: "jo" },
  { id: "notes", name: "Notes", kind: "folder", parent: "mine", modified: "2026-12-07T09:12:00", by: "jo" },
  { id: "receipt-clay", name: "Clay delivery, November.pdf", kind: "document", parent: "receipts", size: 212 * KB, pages: 1, ratio: 0.773, modified: "2026-11-27T10:21:00", by: "jo" },
  { id: "receipt-power", name: "Kiln power, November.pdf", kind: "document", parent: "receipts", size: 187 * KB, pages: 1, ratio: 0.773, modified: "2026-12-05T18:02:00", by: "jo" },
  { id: "clay-pit", name: "A day at the clay pit.docx", kind: "document", parent: "notes", size: 36.4 * KB, pages: 1, ratio: 0.773, modified: "2026-12-07T09:12:00", by: "jo" },

  /* Kiln and glaze */
  { id: "glaze-tests", name: "Glaze tests, October.jpg", kind: "picture", parent: "kiln", size: 3.4 * MB, ratio: 1.25, modified: "2026-10-22T15:09:00", by: "tomasz", starred: true, tags: ["glaze"] },
  { id: "recipes", name: "Glaze recipes.pdf", kind: "document", parent: "kiln", size: 640 * KB, pages: 2, ratio: 0.773, modified: "2026-12-08T17:20:00", by: "tomasz", tags: ["glaze"] },
  { id: "firing", name: "Firing schedule.xlsx", kind: "sheet", parent: "kiln", size: 31.7 * KB, ratio: 1.32, modified: "2026-12-08T08:44:00", by: "amina" },
  { id: "rules", name: "Kiln room rules.pdf", kind: "document", parent: "kiln", size: 98.3 * KB, pages: 1, ratio: 0.773, modified: "2026-09-14T11:30:00", by: "tomasz" },
  { id: "throwing-vase", name: "Throwing a tall vase.mp4", kind: "video", parent: "kiln", size: 55.9 * MB, length: 21, ratio: 0.5625, modified: "2026-11-12T16:18:00", by: "kenji" },
  { id: "old-tests", name: "Tests from last year", kind: "folder", parent: "kiln", modified: "2025-12-19T13:00:00", by: "tomasz" },

  /* Market stalls */
  { id: "shelf", name: "Cosy corner.jpeg", kind: "picture", parent: "stalls", size: 68.59 * KB, ratio: 0.667, modified: "2026-12-08T10:33:00", by: "leilani", tags: ["harbour"] },
  { id: "garden", name: "Garden bowls.mp4", kind: "video", parent: "stalls", size: 8.77 * MB, length: 12, ratio: 0.5625, modified: "2026-12-08T10:34:00", by: "leilani" },
  { id: "harbour", name: "Harbour stall (edited).mp4", kind: "video", parent: "stalls", size: 17.37 * MB, length: 20, ratio: 0.5625, modified: "2026-12-09T11:04:00", by: "jo", starred: true, access: team("jo", "leilani"), link: { for: "view", who: "team", downloads: true, expires: "never" }, tags: ["harbour", "social"] },
  { id: "stall-plan", name: "Stall plan.png", kind: "picture", parent: "stalls", size: 402 * KB, ratio: 1.33, modified: "2026-12-06T13:27:00", by: "leilani", tags: ["harbour"] },
  { id: "market-page", name: "Winter market.web", kind: "link", parent: "stalls", size: 36, href: "https://example.com/winter-market", modified: "2026-12-01T18:17:00", by: "leilani" },

  /* Product photos */
  { id: "moon-jar", name: "Moon jar.jpg", kind: "picture", parent: "photos", size: 2.8 * MB, ratio: 0.8, modified: "2026-12-09T10:02:00", by: "amina", tags: ["spring"] },
  { id: "tall-vase", name: "Tall vase with branch.jpg", kind: "picture", parent: "photos", size: 3.1 * MB, ratio: 0.667, modified: "2026-12-09T09:51:00", by: "amina", tags: ["spring"] },
  { id: "blue-plates", name: "Blue plates.jpg", kind: "picture", parent: "photos", size: 4.2 * MB, ratio: 1, modified: "2026-12-03T14:12:00", by: "amina" },
  { id: "tea-set", name: "Tea set.jpg", kind: "picture", parent: "photos", size: 3.6 * MB, ratio: 1.4, modified: "2026-12-03T14:05:00", by: "amina" },
  { id: "ash-bowl", name: "Ash bowl.jpg", kind: "picture", parent: "photos", size: 2.2 * MB, ratio: 1.33, modified: "2026-11-25T09:40:00", by: "amina" },
  { id: "studio-shelf", name: "Shelf in the studio.jpg", kind: "picture", parent: "photos", size: 5.1 * MB, ratio: 1.5, modified: "2026-11-25T09:28:00", by: "priya" },
  { id: "catalogue", name: "Spring catalogue", kind: "folder", parent: "photos", modified: "2026-12-04T12:40:00", by: "priya" },
  { id: "draft", name: "Catalogue draft.pdf", kind: "document", parent: "catalogue", size: 12.4 * MB, pages: 3, ratio: 0.773, modified: "2026-12-04T12:40:00", by: "priya" },
  { id: "order-form", name: "Order form.docx", kind: "document", parent: "catalogue", size: 27.9 * KB, pages: 1, ratio: 0.773, modified: "2026-12-02T10:16:00", by: "priya" },
  { id: "marks", name: "Maker marks.png", kind: "picture", parent: "catalogue", size: 146 * KB, ratio: 1, modified: "2026-11-20T17:05:00", by: "kenji" },

  /* Deleted */
  { id: "gone-plan", name: "Stall plan, first try.png", kind: "picture", parent: "stalls", size: 388 * KB, ratio: 1.33, modified: "2026-12-02T09:20:00", by: "leilani", deleted: { at: "2026-12-06T13:31:00", by: "leilani" } },
  { id: "gone-flyer", name: "Winter flyer.docx", kind: "document", parent: "stalls", size: 44.1 * KB, ratio: 0.773, modified: "2026-11-21T15:00:00", by: "jo", deleted: { at: "2026-12-05T17:06:00", by: "jo" } },
  { id: "gone-blurry", name: "Moon jar, blurry.jpg", kind: "picture", parent: "photos", size: 2.6 * MB, ratio: 0.8, modified: "2026-12-03T13:58:00", by: "amina", deleted: { at: "2026-12-03T14:14:00", by: "amina" } },
  { id: "gone-prices", name: "Price list 2025.xlsx", kind: "sheet", size: 41 * KB, ratio: 1.32, modified: "2025-01-09T10:00:00", by: "priya", deleted: { at: "2026-12-01T18:13:00", by: "priya" } },
  { id: "gone-tests", name: "Cone 6 tests", kind: "folder", parent: "kiln", modified: "2026-08-30T10:00:00", by: "tomasz", deleted: { at: "2026-11-24T17:48:00", by: "tomasz" } },
];

export const SUGGESTED = ["stalls", "photos", "kiln", "harbour", "prices", "recipes"];

export const SECTIONS: StoneFilesSection[] = [{ id: "harbour-weekend", name: "Harbour weekend", items: ["stall-plan", "stalls"] }];

export const ACTIVITY: StoneFilesActivity[] = [
  { id: "a1", by: "leilani", at: "2026-12-09T12:31:00", action: "opened", file: "harbour", unread: true },
  { id: "a2", by: "amina", at: "2026-12-09T10:02:00", action: "added", file: "moon-jar", unread: true },
  { id: "a3", by: "tomasz", at: "2026-12-08T17:20:00", action: "edited", file: "recipes", unread: true },
  { id: "a4", by: "leilani", at: "2026-12-08T16:12:00", action: "commented on", file: "harbour", note: "The gulls are louder than you. Can we turn the sound down there?" },
  { id: "a5", by: "priya", at: "2026-12-04T16:48:00", action: "edited", file: "prices" },
  { id: "a6", by: "kenji", at: "2026-11-30T12:15:00", action: "added", file: "tour" },
  { id: "a7", by: "jo", at: "2026-12-09T11:04:00", action: "edited", file: "harbour" },
  { id: "a8", by: "jo", at: "2026-12-08T10:20:00", action: "added", file: "harbour" },
  { id: "a9", by: "tomasz", at: "2026-11-02T09:15:00", action: "added", file: "recipes" },
];

export const COMMENTS: StoneFilesComment[] = [
  { id: "c1", file: "harbour", by: "leilani", at: "2026-12-08T16:12:00", time: 9, text: "The gulls are louder than you. Can we turn the sound down for this part? @Jo Rivera" },
  { id: "c2", file: "harbour", by: "jo", at: "2026-12-08T16:30:00", reply: "c1", text: "Yes, I will lower it today. Thanks for spotting it!" },
  { id: "c3", file: "harbour", by: "kenji", at: "2026-12-09T09:05:00", time: 2, text: "Lovely light here. Good first frame for the post." },
  { id: "c4", file: "recipes", by: "amina", at: "2026-12-08T18:02:00", text: "Is the whiting right in the ash glaze? I had 20 in my notes." },
  { id: "c5", file: "recipes", by: "tomasz", at: "2026-12-08T18:40:00", reply: "c4", text: "Good catch, 22 is the new batch. I will add a line about it." },
  { id: "c6", file: "moon-jar", by: "priya", at: "2026-12-09T10:20:00", text: "This one for the cover, please." },
];

export const UPLOADS: StoneFilesUpload[] = [
  { id: "u1", name: "Harbour at dawn.jpg", size: 3.3 * MB, parent: "stalls" },
  { id: "u2", name: "Stall sign.png", size: 610 * KB, parent: "stalls" },
  { id: "u3", name: "Wrapping paper order.pdf", size: 240 * KB, parent: "stalls" },
  { id: "u4", name: "Packing the van.mp4", size: 36 * MB, parent: "stalls" },
  { id: "u5", name: "Spring colours.jpg", size: 2.7 * MB, parent: "photos" },
];

/* The drawings. Each one fills the width it gets. */

type Glaze = [light: string, mid: string, dark: string];
const ASH: Glaze = ["#d9d4c4", "#a9a492", "#5f5b4e"];
const COBALT: Glaze = ["#7f9fd0", "#2f5191", "#14264d"];
const MILK: Glaze = ["#fdfbf5", "#e3dccd", "#a39a88"];
const IRON: Glaze = ["#b77a4d", "#7a4224", "#381b0e"];
const CELADON: Glaze = ["#d6e5d5", "#97b5a0", "#4c6a58"];
const INKY: Glaze = ["#6c6a68", "#34322f", "#121110"];
const CLAY: Glaze = ["#cf9b7c", "#a56c4c", "#643a25"];

/** A smooth outline through points that turn around x. */
function outline(x: number, base: number, height: number, radii: number[]) {
  const points = radii.map((r, n) => [r, base - (height * n) / (radii.length - 1)] as const);
  const side = (sign: 1 | -1, list: readonly (readonly [number, number])[]) => {
    const at = (n: number) => list[Math.max(0, Math.min(list.length - 1, n))];
    const spot = (r: number, y: number) => `${(x + sign * r).toFixed(1)} ${y.toFixed(1)}`;
    return list
      .slice(1)
      .map(([r, y], n) => {
        const [before, beforeY] = list[n];
        return `C${spot(before + (r - at(n - 1)[0]) / 6, beforeY + (y - at(n - 1)[1]) / 6)} ${spot(r - (at(n + 2)[0] - before) / 6, y - (at(n + 2)[1] - beforeY) / 6)} ${spot(r, y)}`;
      })
      .join("");
  };
  const up = side(1, points);
  const down = side(-1, [...points].reverse());
  const top = points[points.length - 1];
  return `M${x + points[0][0]} ${base}${up}L${x - top[0]} ${top[1].toFixed(1)}${down}Q${x} ${base + points[0][0] * 0.16} ${x + points[0][0]} ${base}Z`;
}

function Pot({ x, base, height, radii, glaze, dip, dipGlaze = MILK, speckle = false }: { x: number; base: number; height: number; radii: number[]; glaze: Glaze; dip?: number; dipGlaze?: Glaze; speckle?: boolean }) {
  const id = React.useId();
  const path = outline(x, base, height, radii);
  const top = radii[radii.length - 1];
  const wide = Math.max(...radii);
  const shade = ([light, mid, dark]: Glaze, name: string) => (
    <linearGradient id={`${id}${name}`} gradientUnits="userSpaceOnUse" x1={x - wide} x2={x + wide} y1="0" y2="0">
      <stop offset="0" stopColor={mid} />
      <stop offset=".28" stopColor={light} />
      <stop offset=".62" stopColor={mid} />
      <stop offset="1" stopColor={dark} />
    </linearGradient>
  );
  return (
    <g>
      <defs>
        {shade(glaze, "g")}
        {dip !== undefined && shade(dipGlaze, "d")}
        <clipPath id={`${id}c`}>
          <path d={path} />
        </clipPath>
        <radialGradient id={`${id}s`}>
          <stop offset="0" stopColor="#1a120b" stopOpacity=".5" />
          <stop offset="1" stopColor="#1a120b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={x + wide * 0.35} cy={base + 2} rx={wide * 1.35} ry={wide * 0.24} fill={`url(#${id}s)`} />
      <path d={path} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        {dip !== undefined && (
          <path
            d={`M${x - wide} ${base - height}H${x + wide}V${base - height * dip}Q${x + wide * 0.5} ${base - height * dip + 10} ${x} ${base - height * dip + 2}T${x - wide} ${base - height * dip + 5}Z`}
            fill={`url(#${id}d)`}
          />
        )}
        {speckle &&
          Array.from({ length: 46 }, (_, n) => (
            <circle key={n} cx={x - wide + ((n * 61.8 + n * n * 3) % 100) * 0.02 * wide} cy={base - ((n * 37 + n * n * 7) % 100) * 0.01 * height} r={(n % 3) * 0.35 + 0.5} fill="#2b1d12" opacity=".5" />
          ))}
        <ellipse cx={x - wide * 0.42} cy={base - height * 0.55} rx={wide * 0.09} ry={height * 0.22} fill="#fff" opacity=".28" />
      </g>
      <ellipse cx={x} cy={base - height} rx={top} ry={Math.max(1.5, top * 0.17)} fill={(dip === undefined ? glaze : dipGlaze)[1]} />
      <ellipse cx={x} cy={base - height + top * 0.03} rx={top * 0.88} ry={Math.max(1, top * 0.12)} fill={glaze[2]} />
    </g>
  );
}

function Picture({ w, h, children, from, to }: { w: number; h: number; children: React.ReactNode; from: string; to: string }) {
  const id = React.useId();
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className="block size-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

const MOON = [26, 44, 74, 92, 96, 88, 66, 38, 34, 36];
const VASE = [30, 36, 42, 44, 40, 30, 20, 16, 17, 22];
const BOWL = [26, 30, 58, 84, 98, 106, 108];
const CUP = [15, 19, 21, 22, 22, 23];
const JUG = [28, 40, 47, 46, 36, 27, 25, 28];
const TEAPOT = [28, 46, 56, 54, 40, 24, 20];

const MoonJar = () => (
  <Picture w={320} h={400} from="#e9e2d5" to="#c7b9a4">
    <path d="M0 292H320V400H0Z" fill="#8d6a4c" />
    <path d="M0 292H320V298H0Z" fill="#a98463" />
    <path d="M210 0L320 0V210Z" fill="#fff" opacity=".22" />
    <Pot x={160} base={322} height={196} radii={MOON} glaze={MILK} speckle />
  </Picture>
);

const TallVase = () => (
  <Picture w={320} h={480} from="#5d6b62" to="#35413a">
    <path d="M0 390H320V480H0Z" fill="#211a15" />
    <path d="M0 390H320V394H0Z" fill="#4a3b30" />
    <g fill="none" stroke="#3b2a1e" strokeWidth="4" strokeLinecap="round">
      <path d="M160 214C156 160 176 120 150 60" />
      <path d="M160 170C190 140 204 120 226 104" strokeWidth="3" />
      <path d="M157 130C130 110 118 96 104 70" strokeWidth="2.5" />
    </g>
    {[
      [150, 58],
      [226, 102],
      [208, 120],
      [104, 68],
      [122, 98],
      [168, 96],
      [190, 142],
      [146, 84],
      [238, 92],
      [92, 58],
    ].map(([x, y], n) => (
      <g key={n}>
        <circle cx={x} cy={y} r="9" fill="#f3d9d3" />
        <circle cx={x + 6} cy={y + 5} r="7" fill="#e6b9b1" />
        <circle cx={x} cy={y + 1} r="2.4" fill="#a84c46" />
      </g>
    ))}
    <Pot x={160} base={424} height={214} radii={VASE.map((r) => r * 1.35)} glaze={CELADON} dip={0.72} dipGlaze={IRON} />
  </Picture>
);

function Plate({ x, y, r, glaze }: { x: number; y: number; r: number; glaze: Glaze }) {
  const id = React.useId();
  return (
    <g>
      <defs>
        <radialGradient id={id} cx=".38" cy=".34">
          <stop offset="0" stopColor={glaze[0]} />
          <stop offset=".6" stopColor={glaze[1]} />
          <stop offset="1" stopColor={glaze[2]} />
        </radialGradient>
      </defs>
      <circle cx={x + r * 0.07} cy={y + r * 0.1} r={r} fill="#20160e" opacity=".32" />
      <circle cx={x} cy={y} r={r} fill={glaze[1]} />
      <circle cx={x} cy={y} r={r * 0.96} fill={`url(#${id})`} />
      <circle cx={x} cy={y} r={r * 0.68} fill="none" stroke={glaze[2]} strokeWidth="1.6" opacity=".55" />
      <circle cx={x} cy={y} r={r * 0.65} fill="none" stroke={glaze[0]} strokeWidth="1" opacity=".7" />
      <path d={`M${x - r * 0.72} ${y - r * 0.38}A${r * 0.82} ${r * 0.82} 0 0 1 ${x - r * 0.2} ${y - r * 0.79}`} fill="none" stroke="#fff" strokeWidth={r * 0.05} strokeLinecap="round" opacity=".45" />
    </g>
  );
}

const BluePlates = () => (
  <Picture w={400} h={400} from="#d8cdbb" to="#b9a78e">
    <path d="M-20 240L420 150V178L-20 270Z" fill="#f2ece0" opacity=".7" />
    <Plate x={150} y={150} r={112} glaze={COBALT} />
    <Plate x={296} y={286} r={84} glaze={MILK} />
    <Plate x={110} y={318} r={56} glaze={CELADON} />
    <g transform="rotate(38 330 100)" fill="#c9c3b8">
      <rect x="326" y="40" width="7" height="116" rx="3.5" />
      <path d="M320 34h19v30a9.5 9.5 0 0 1-19 0Z" />
    </g>
  </Picture>
);

const TeaSet = () => (
  <Picture w={420} h={300} from="#cdbfae" to="#9c8873">
    <path d="M0 206H420V300H0Z" fill="#5b3d29" />
    <path d="M0 206H420V211H0Z" fill="#7b563c" />
    <path d="M104 190C72 172 60 140 44 106L62 98C76 126 88 142 126 152Z" fill="#34322f" />
    <path d="M166 134C226 98 268 158 200 190" fill="none" stroke="#1f1d1b" strokeWidth="10" />
    <Pot x={152} base={232} height={118} radii={TEAPOT.map((r) => r * 1.12)} glaze={INKY} />
    <ellipse cx="152" cy="113" rx="26" ry="8" fill="#4b4946" />
    <circle cx="152" cy="102" r="7" fill="#6c6a68" />
    <Pot x={276} base={246} height={56} radii={CUP.map((r) => r * 1.2)} glaze={INKY} dip={0.7} dipGlaze={MILK} />
    <Pot x={346} base={240} height={56} radii={CUP.map((r) => r * 1.2)} glaze={INKY} dip={0.7} dipGlaze={MILK} />
  </Picture>
);

const AshBowl = () => (
  <Picture w={400} h={300} from="#e8e6e1" to="#bcb8b0">
    <path d="M0 214H400V300H0Z" fill="#d5cfc4" />
    <Pot x={200} base={246} height={104} radii={BOWL} glaze={ASH} speckle />
    {[
      [160, 136, "#c2452d"],
      [196, 128, "#d96b3a"],
      [236, 136, "#b83a28"],
      [214, 118, "#cf5a33"],
    ].map(([x, y, fill], n) => (
      <g key={n}>
        <circle cx={x} cy={y} r="22" fill={`${fill}`} />
        <circle cx={Number(x) - 7} cy={Number(y) - 7} r="6" fill="#fff" opacity=".35" />
      </g>
    ))}
    <path d="M94 146C140 162 260 162 306 146C304 158 292 176 282 184C230 194 170 194 118 184C108 176 96 158 94 146Z" fill="#a9a492" />
    <path d="M94 146C140 162 260 162 306 146" fill="none" stroke="#d9d4c4" strokeWidth="3" />
  </Picture>
);

function Shelves({ x = 0 }: { x?: number }) {
  const rows: [number, number[][], Glaze[]][] = [
    [110, [JUG, CUP, CUP, MOON.map((r) => r * 0.36), VASE], [CELADON, MILK, MILK, IRON, COBALT]],
    [220, [BOWL.map((r) => r * 0.42), VASE, JUG, CUP, BOWL.map((r) => r * 0.42)], [ASH, IRON, MILK, INKY, CLAY]],
    [330, [MOON.map((r) => r * 0.42), CUP, CUP, JUG, VASE], [MILK, COBALT, COBALT, CLAY, CELADON]],
  ];
  return (
    <g transform={`translate(${x} 0)`}>
      {rows.map(([y, pots, glazes]) => (
        <g key={y}>
          {[0, 1].map((half) =>
            pots.map((radii, n) => (
              <Pot key={`${half}${n}`} x={56 + n * 96 + half * 480} base={y} height={radii === CUP ? 34 : Math.max(...radii) > 44 ? 40 : 66} radii={radii.map((r) => r * 0.72)} glaze={glazes[(n + half * 2) % 5]} />
            ))
          )}
          <path d={`M0 ${y + 3}H960V${y + 13}H0Z`} fill="#a77d55" />
          <path d={`M0 ${y + 13}H960V${y + 17}H0Z`} fill="#6a4a2f" />
        </g>
      ))}
    </g>
  );
}

const StudioShelf = () => (
  <Picture w={480} h={360} from="#efe8dc" to="#cfc2ae">
    <Shelves />
  </Picture>
);

/** A chair by a shelf of pots, tall. */
const CosyCorner = () => (
  <Picture w={320} h={480} from="#e9e0d1" to="#c9b99f">
    <path d="M250 0H320V360H250Z" fill="#f7f3ea" />
    {[262, 278, 294, 310].map((x) => (
      <path key={x} d={`M${x} 0V360`} stroke="#ded5c5" strokeWidth="3" />
    ))}
    <path d="M36 40H236V366H36Z" fill="#d9ccb6" />
    <path d="M36 40H236V366H36Z" fill="none" stroke="#b39c7a" strokeWidth="6" />
    {[108, 176, 244, 312].map((y, row) => (
      <g key={y}>
        {[0, 1, 2, 3, 4].map((n) => (
          <Pot key={n} x={62 + n * 37} base={y} height={[42, 30, 46, 24, 38][(n + row) % 5]} radii={[JUG, CUP, VASE, BOWL.map((r) => r * 0.4), MOON.map((r) => r * 0.42)][(n * 2 + row) % 5].map((r) => r * 0.36)} glaze={[MILK, IRON, CELADON, ASH, COBALT, CLAY][(n + row * 2) % 6]} />
        ))}
        <path d={`M36 ${y + 1}H236V${y + 8}H36Z`} fill="#8f6a45" />
      </g>
    ))}
    <path d="M0 366H320V480H0Z" fill="#b08a62" />
    {[386, 412, 444].map((y) => (
      <path key={y} d={`M0 ${y}H320`} stroke="#96734f" strokeWidth="1.5" />
    ))}
    <path d="M8 290Q10 274 28 276L104 288Q118 292 118 306V372H4Z" fill="#f1eadc" />
    <path d="M0 362Q60 342 138 362L132 410Q66 426 0 412Z" fill="#e2d8c5" />
    <path d="M14 410L8 452M126 408L134 450" stroke="#6b4a2e" strokeWidth="7" strokeLinecap="round" />
    <ellipse cx="222" cy="398" rx="62" ry="15" fill="#6d4427" />
    <ellipse cx="222" cy="394" rx="62" ry="15" fill="#8d5b37" />
    <path d="M178 402L166 462M266 402L280 462M222 410V470" stroke="#5a371f" strokeWidth="6" strokeLinecap="round" />
    <Pot x={236} base={394} height={40} radii={JUG.map((r) => r * 0.4)} glaze={COBALT} />
    <Pot x={196} base={396} height={18} radii={CUP.map((r) => r * 0.5)} glaze={MILK} />
  </Picture>
);

const GlazeTests = () => {
  const colours = ["#2f5191", "#7a4224", "#97b5a0", "#e3dccd", "#34322f", "#a56c4c", "#c9a646", "#5d7f8c", "#8c3b2f", "#b7c4a3"];
  return (
    <Picture w={500} h={400} from="#d9d2c5" to="#b8ae9d">
      {Array.from({ length: 20 }, (_, n) => {
        const x = 28 + (n % 5) * 92;
        const y = 26 + Math.floor(n / 5) * 92;
        const colour = colours[(n * 3) % 10];
        return (
          <g key={n} transform={`rotate(${((n * 7) % 5) - 2} ${x + 38} ${y + 38})`}>
            <rect x={x + 3} y={y + 5} width="76" height="76" rx="5" fill="#4b3f31" opacity=".35" />
            <rect x={x} y={y} width="76" height="76" rx="5" fill="#cda784" />
            <path d={`M${x} ${y + 5}q0-5 5-5h66q5 0 5 5v44q-14 ${6 + (n % 4) * 3}-26 2t-24 3t-26-2Z`} fill={colour} />
            <path d={`M${x} ${y + 5}q0-5 5-5h66q5 0 5 5v18q-20 9-38 3t-38 1Z`} fill="#fff" opacity=".16" />
            <text x={x + 7} y={y + 69} fontSize="9" fontFamily="ui-monospace, monospace" fill="#3f2716">
              {String.fromCharCode(65 + Math.floor(n / 5))}
              {(n % 5) + 1} cone 9
            </text>
          </g>
        );
      })}
    </Picture>
  );
};

const StallPlan = () => (
  <svg viewBox="0 0 480 360" className="block size-full bg-[#fdfcf8]" fontFamily="ui-sans-serif, system-ui, sans-serif">
    <g fill="none" stroke="#e4e0d4">
      {Array.from({ length: 24 }, (_, n) => (
        <path key={`v${n}`} d={`M${n * 20} 0V360`} />
      ))}
      {Array.from({ length: 18 }, (_, n) => (
        <path key={`h${n}`} d={`M0 ${n * 20}H480`} />
      ))}
    </g>
    <text x="40" y="38" fontSize="15" fontWeight="650" fill="#1e1919">
      Harbour stall, 4 by 3 metres
    </text>
    <path d="M60 80H420V300H60Z" fill="#fff" stroke="#1e1919" strokeWidth="3" />
    <path d="M200 300H300" stroke="#fdfcf8" strokeWidth="6" />
    <g fill="#e7efff" stroke="#2f5191" strokeWidth="2">
      <rect x="72" y="92" width="336" height="42" />
      <rect x="72" y="146" width="42" height="142" />
      <rect x="366" y="146" width="42" height="142" />
    </g>
    <rect x="196" y="196" width="88" height="52" rx="4" fill="#f6e3d5" stroke="#a56c4c" strokeWidth="2" />
    <g fontSize="11" fill="#1e1919" textAnchor="middle">
      <text x="240" y="117">Shelf, jars and vases</text>
      <text x="240" y="219">Till and paper</text>
      <text x="240" y="234">2 people</text>
      <text x="250" y="322">Way in</text>
      <text transform="translate(97 217) rotate(-90)">Bowls</text>
      <text transform="translate(391 217) rotate(-90)">Plates</text>
    </g>
    <path d="M250 312V286m-5 7l5-8 5 8" fill="none" stroke="#c2452d" strokeWidth="2" />
    <path d="M60 64H420M60 58v12M420 58v12" stroke="#716b61" />
    <text x="240" y="59" fontSize="10" textAnchor="middle" fill="#716b61">
      4.0 m
    </text>
  </svg>
);

const Marks = () => (
  <svg viewBox="0 0 400 400" className="block size-full bg-[#ebe8df]">
    <g fill="none" stroke="#1e1919" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="110" cy="110" r="52" />
      <path d="M110 146V84M110 104c-20 0-28-12-28-26 18 0 28 10 28 26Zm0 16c18 0 26-10 26-24-18 0-26 10-26 24Z" />
      <path d="M244 76h100M254 76c0 50 14 84 40 84s40-34 40-84M280 62h28" />
      <path d="M70 330c0-60 26-86 40-86s40 26 40 86Z" />
      <path d="M92 330c0-34 10-52 18-52s18 18 18 52" />
    </g>
    <circle cx="294" cy="288" r="54" fill="#1e1919" />
    <path d="M294 322v-60M294 282c-20 0-28-12-28-26 18 0 28 10 28 26Zm0 16c18 0 26-10 26-24-18 0-26 10-26 24Z" fill="none" stroke="#ebe8df" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* The films. `time` is in seconds and moves what is in them. */

function Harbour({ time = 0 }: { time?: number }) {
  const id = React.useId();
  const bob = Math.sin(time * 1.6) * 3;
  const flap = Math.sin(time * 2.4) * 5;
  return (
    <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" className="block size-full">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d97cf" />
          <stop offset="1" stopColor="#dceaf2" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f6288" />
          <stop offset="1" stopColor="#6aa0ae" />
        </linearGradient>
      </defs>
      <rect width="360" height="420" fill={`url(#${id}a)`} />
      <path d="M0 330L70 306L128 320L206 296L286 318L360 300V360H0Z" fill="#7f97a5" opacity=".7" />
      <rect y="340" width="360" height="150" fill={`url(#${id}b)`} />
      {Array.from({ length: 7 }, (_, n) => (
        <path key={n} d={`M${-40 + ((n * 67 + time * (6 + n)) % 440)} ${356 + n * 18}q14-5 28 0t28 0`} fill="none" stroke="#dff0f2" strokeWidth={1 + n * 0.35} opacity=".7" />
      ))}
      <g transform={`translate(${((time * 5) % 90) - 6} ${bob})`}>
        <path d="M196 356h84l-14 22h-56Z" fill="#8c2f27" />
        <path d="M236 352V262l40 82Z" fill="#fbf7ee" />
        <path d="M230 352V276l-28 66Z" fill="#e9dfcb" />
      </g>
      <path d="M0 470H360V640H0Z" fill="#8a7059" />
      {[492, 522, 560, 604].map((y) => (
        <path key={y} d={`M0 ${y}H360`} stroke="#6d5744" strokeWidth="3" />
      ))}
      <path d="M22 160V566M338 128V566" stroke="#4a3626" strokeWidth="9" />
      <path d={`M-20 0H380V150Q${340 + flap * 0.4} ${184 + flap} 300 ${156 + flap * 0.6}Q262 ${194 - flap} 222 ${164 + flap * 0.4}Q184 ${202 + flap} 142 ${174 - flap * 0.4}Q104 ${212 - flap} 62 ${184 + flap * 0.4}Q22 ${220 + flap} -20 190Z`} fill="#c2321f" />
      {[-20, 62, 142, 222, 300].map((x, n) =>
        n % 2 ? <path key={x} d={`M${x + 34} 0H${x + 96}L${x + 80} ${176 - n * 7}Q${x + 40} ${212 - n * 8 - flap} ${x} ${186 - n * 6}Z`} fill="#f4e9d6" /> : null
      )}
      <path d="M-20 0H380V40L-20 70Z" fill="#000" opacity=".14" />
      <path d="M10 480H350V500H10Z" fill="#d8b88f" />
      <path d="M18 500H342V600H18Z" fill="#b08a5f" />
      <path d="M18 500H342V514H18Z" fill="#7d5d3b" opacity=".6" />
      <Pot x={62} base={482} height={78} radii={JUG.map((r) => r * 0.72)} glaze={COBALT} />
      <Pot x={126} base={482} height={36} radii={BOWL.map((r) => r * 0.33)} glaze={CELADON} />
      <Pot x={186} base={482} height={96} radii={VASE.map((r) => r * 0.72)} glaze={MILK} dip={0.68} dipGlaze={IRON} />
      <Pot x={244} base={482} height={34} radii={CUP} glaze={INKY} dip={0.6} />
      <Pot x={302} base={482} height={68} radii={MOON.map((r) => r * 0.42)} glaze={MILK} speckle />
      <path d="M126 540h108v36H126Z" fill="#f4ecdd" />
      <text x="180" y="564" textAnchor="middle" fontSize="17" fontWeight="650" fill="#3b2a1e" fontFamily="Georgia, serif">
        Fernhollow
      </text>
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" transform={`translate(${time * 7} ${-bob * 2})`}>
        <path d={`M60 ${250 - flap * 0.4}q10-10 18 0q8-10 18 0`} />
        <path d={`M120 ${276 + flap * 0.4}q7-7 13 0q6-7 13 0`} strokeWidth="2" />
      </g>
    </svg>
  );
}

function GardenBowls({ time = 0 }: { time?: number }) {
  const ring = (time * 0.7) % 3;
  return (
    <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" className="block size-full bg-[#1d2f22]">
      {Array.from({ length: 34 }, (_, n) => {
        const x = (n * 97) % 380;
        const y = (n * 61) % 400;
        const sway = Math.sin(time * 1.2 + n) * 5;
        return <path key={n} d={`M${x} ${y + 120}q${-24 + sway}-60 ${sway * 2}-120q${26 + sway} 60 ${-sway * 2} 120Z`} fill={["#2f5136", "#3f6a42", "#274630", "#557f4a"][n % 4]} opacity={0.6 + (n % 4) * 0.1} />;
      })}
      <path d="M0 470Q180 420 360 470V640H0Z" fill="#3a2d22" />
      <ellipse cx="180" cy="438" rx="164" ry="60" fill="#5f5b4e" />
      <path d="M16 438C24 540 90 590 180 590S336 540 344 438Z" fill="#8a8574" />
      <path d="M16 438C24 540 90 590 180 590C80 560 50 500 44 446Z" fill="#c8c3b2" opacity=".5" />
      <ellipse cx="180" cy="438" rx="150" ry="50" fill="#1f3a3a" />
      {[0, 1, 2].map((n) => {
        const r = ((ring + n) % 3) * 26;
        return <ellipse key={n} cx="214" cy="436" rx={r} ry={r * 0.33} fill="none" stroke="#a9cfc8" strokeWidth="2" opacity={Math.max(0, 0.7 - r / 110)} />;
      })}
      {[
        [96, 430, 34],
        [148, 458, 26],
        [252, 462, 30],
        [120, 412, 20],
        [286, 428, 24],
      ].map(([x, y, r], n) => (
        <g key={n} transform={`translate(${Math.sin(time * 0.8 + n) * 3} 0)`}>
          <path d={`M${x} ${y}L${x + r} ${y - r * 0.12}A${r} ${r * 0.36} 0 1 1 ${x + r * 0.8} ${y - r * 0.26}Z`} fill={n % 2 ? "#5e9150" : "#477a45"} />
        </g>
      ))}
      <path d="M150 428q14-34 28 0q-14 12-28 0M140 430q8-22 22-4M190 426q-6-22-20-2" fill="#f1d5de" stroke="#cf94a8" strokeWidth="1.5" />
    </svg>
  );
}

function Throwing({ time = 0 }: { time?: number }) {
  const id = React.useId();
  const grown = Math.min(1, time / 16);
  const radii = [58, 60 - grown * 6, 58 - grown * 2, 54 + grown * 2, 50 - grown * 6, 46 - grown * 18, 44 - grown * 16];
  const height = 70 + grown * 190;
  const wobble = Math.sin(time * 9) * 1.4;
  return (
    <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" className="block size-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cbbda9" />
          <stop offset="1" stopColor="#7d6b57" />
        </linearGradient>
      </defs>
      <rect width="360" height="640" fill={`url(#${id})`} />
      <path d="M30 60H150V230H30Z" fill="#eef3f2" />
      <path d="M90 60V230M30 145H150" stroke="#9b8a73" strokeWidth="6" />
      <path d="M210 150H360V162H210Z" fill="#7d5d3b" />
      <Pot x={248} base={150} height={56} radii={JUG.map((r) => r * 0.5)} glaze={CLAY} />
      <Pot x={312} base={150} height={36} radii={BOWL.map((r) => r * 0.28)} glaze={CLAY} />
      <path d="M0 520H360V640H0Z" fill="#3e3026" />
      <ellipse cx="180" cy="522" rx="158" ry="40" fill="#5c4a3b" />
      <ellipse cx="180" cy="512" rx="122" ry="29" fill="#a8a29a" />
      <ellipse cx="180" cy="508" rx="122" ry="29" fill="#cfcac2" />
      {[0, 1, 2].map((n) => {
        const a = time * 7 + (n * Math.PI * 2) / 3;
        return <path key={n} d={`M180 508L${180 + Math.cos(a) * 118} ${508 + Math.sin(a) * 27}`} stroke="#a8a29a" strokeWidth="2" />;
      })}
      <g transform={`translate(${wobble} 0)`}>
        <Pot x={180} base={508} height={height} radii={radii} glaze={CLAY} />
        {[0.3, 0.5, 0.7, 0.86].map((at) => (
          <path key={at} d={`M${134 + at * 10} ${508 - height * at}q46 10 ${92 - at * 20} 0`} fill="none" stroke="#7f4d33" strokeWidth="1.5" opacity=".5" />
        ))}
      </g>
      <g fill="#c98f6d">
        <path d={`M0 ${540 - height * 0.62}Q70 ${520 - height * 0.62} 120 ${506 - height * 0.6}q22-4 20 10t-26 16Q60 ${556 - height * 0.6} 0 ${600 - height * 0.62}Z`} />
        <path d={`M360 ${548 - height * 0.62}Q290 ${524 - height * 0.62} 242 ${506 - height * 0.58}q-22-4-20 10t26 16Q300 ${560 - height * 0.6} 360 ${606 - height * 0.62}Z`} fill="#b57a59" />
      </g>
    </svg>
  );
}

function StudioTour({ time = 0 }: { time?: number }) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="block size-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1ebe0" />
          <stop offset="1" stopColor="#c8baa4" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#${id})`} />
      <g transform="translate(0 -4) scale(1.02)">
        <Shelves x={-time * 9} />
      </g>
      <path d="M0 0H640V360H0Z" fill="#3a2414" opacity=".08" />
    </svg>
  );
}

/* The pages. */

const INK = "#1e1919";
const GREY = "#716b61";

function Paper({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 612 792" className="block size-full bg-white" fontFamily="ui-sans-serif, system-ui, sans-serif" fill={INK}>
      {children}
    </svg>
  );
}

function Lines({ x = 64, y, gap = 17, size = 11.5, fill = INK, children }: { x?: number; y: number; gap?: number; size?: number; fill?: string; children: string[] }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill}>
      {children.map((line, n) => (
        <tspan key={n} x={x} dy={n ? gap : 0}>
          {line || " "}
        </tspan>
      ))}
    </text>
  );
}

const Head = ({ y, children }: { y: number; children: string }) => (
  <text x="64" y={y} fontSize="14" fontWeight="650">
    {children}
  </text>
);

function Table({ x = 64, y, widths, rows, height = 24 }: { x?: number; y: number; widths: number[]; rows: string[][]; height?: number }) {
  const starts = widths.map((_, n) => x + widths.slice(0, n).reduce((a, b) => a + b, 0));
  const width = widths.reduce((a, b) => a + b, 0);
  return (
    <g fontSize="11">
      <rect x={x} y={y} width={width} height={height} fill="#f3efe8" />
      {rows.map((row, r) => (
        <g key={r}>
          <path d={`M${x} ${y + (r + 1) * height}h${width}`} stroke="#dcd6cb" />
          {row.map((cell, c) => (
            <text key={c} x={c ? starts[c] + widths[c] - 8 : starts[c] + 8} y={y + r * height + height * 0.64} textAnchor={c ? "end" : "start"} fontWeight={r ? 400 : 650}>
              {cell}
            </text>
          ))}
        </g>
      ))}
    </g>
  );
}

function Handbook({ page = 1 }: { page?: number }) {
  if (page === 2)
    return (
      <Paper>
        <Head y={84}>Mornings</Head>
        <Lines y={108}>
          {["The first person in opens the vents and reads the kiln log before anything else.", "If a firing is still cooling, the door stays shut until it shows 90 degrees or less.", "Put the kettle on. Nobody throws well before tea."]}
        </Lines>
        <Head y={190}>Clay and water</Head>
        <Lines y={214}>
          {["Scraps go in the blue bin, never down the sink. We bring them back to life on", "Fridays. Mop the floor at the end of the day, and never sweep it dry. Clay dust is", "the one thing here that can really hurt you."]}
        </Lines>
        <Head y={296}>Shelves</Head>
        <Lines y={320}>{["Every shelf has a name on it. Things on the shelf by the door are for the shop,", "so please ask Priya before you move them."]}</Lines>
        <Table y={372} widths={[180, 150, 154]} rows={[["Shelf", "For", "Looked after by"], ["By the door", "The shop", "Priya"], ["Next to the wheel", "Work that dries", "Kenji"], ["Kiln room, left", "Ready for bisque", "Tomasz"], ["Kiln room, right", "Ready for glaze", "Amina"]]} />
        <text x="306" y="744" fontSize="10" textAnchor="middle" fill={GREY}>
          2
        </text>
      </Paper>
    );
  if (page === 3)
    return (
      <Paper>
        <Head y={84}>Who to ask</Head>
        <Table y={106} widths={[180, 304]} height={28} rows={[["Name", "Knows about"], ["Tomasz Wilk", "Glaze, the kiln and its moods"], ["Amina Diallo", "Photos, glaze tests"], ["Kenji Mori", "Throwing, film"], ["Leilani Kahale", "Markets and the van"], ["Priya Nair", "Orders, prices, the shop"], ["Jo Rivera", "Everything else"]]} />
        <Head y={352}>Days off</Head>
        <Lines y={376}>{["Write them in the calendar by the door at least two weeks ahead. We close from", "24 December to 4 January. The kiln gets a rest too."]}</Lines>
        <text x="306" y="744" fontSize="10" textAnchor="middle" fill={GREY}>
          3
        </text>
      </Paper>
    );
  return (
    <Paper>
      <path d="M0 0H612V270H0Z" fill="#7a4224" />
      <svg x="206" y="34" width="200" height="236" viewBox="30 60 260 270">
        <Pot x={160} base={322} height={196} radii={MOON} glaze={MILK} speckle />
      </svg>
      <text x="64" y="336" fontSize="34" fontWeight="650">
        Studio handbook
      </text>
      <text x="64" y="362" fontSize="14" fill={GREY}>
        Fernhollow, winter 2026
      </text>
      <Lines y={410} size={13} gap={20}>
        {["How we work, where things live and who to ask. It is short on purpose.", "If something in here is wrong or old, change it and tell the others."]}
      </Lines>
      <Head y={490}>Inside</Head>
      <Lines y={516} gap={22}>{["1   Mornings", "2   Clay and water", "3   Shelves", "4   Who to ask", "5   Days off"]}</Lines>
      <text x="306" y="744" fontSize="10" textAnchor="middle" fill={GREY}>
        1
      </text>
    </Paper>
  );
}

const Recipes = ({ page = 1 }: { page?: number }) =>
  page === 2 ? (
    <Paper>
      <Head y={84}>Iron red</Head>
      <Table y={104} widths={[244, 120, 120]} rows={[["Material", "Parts", "For 5 kg"], ["Potash feldspar", "48", "2,400 g"], ["Silica", "22", "1,100 g"], ["Whiting", "14", "700 g"], ["Red iron oxide", "10", "500 g"], ["Kaolin", "6", "300 g"]]} />
      <Lines y={282} fill={GREY}>{["Fire to cone 9 and cool slowly from 1,000 to 900 degrees, about 60 an hour.", "Too fast and it turns brown. Still pretty, but not red."]}</Lines>
      <Head y={364}>Milk white</Head>
      <Table y={384} widths={[244, 120, 120]} rows={[["Material", "Parts", "For 5 kg"], ["Nepheline syenite", "40", "2,000 g"], ["Silica", "24", "1,200 g"], ["Dolomite", "18", "900 g"], ["Ball clay", "12", "600 g"], ["Tin oxide", "6", "300 g"]]} />
    </Paper>
  ) : (
    <Paper>
      <text x="64" y="92" fontSize="25" fontWeight="650">
        Glaze recipes
      </text>
      <text x="64" y="114" fontSize="12" fill={GREY}>
        Tomasz Wilk, last changed on 8 December 2026
      </text>
      <Head y={164}>Ash</Head>
      <Table y={184} widths={[244, 120, 120]} rows={[["Material", "Parts", "For 5 kg"], ["Washed wood ash", "40", "2,000 g"], ["Potash feldspar", "30", "1,500 g"], ["Whiting", "22", "1,100 g"], ["Red clay", "8", "400 g"]]} />
      <Lines y={330} fill={GREY}>{["Sieve twice at 80 mesh. Dip for three seconds, no longer, or it runs onto the shelf.", "Cone 9, reduction from 1,020 degrees."]}</Lines>
      <Head y={410}>Harbour blue</Head>
      <Table y={430} widths={[244, 120, 120]} rows={[["Material", "Parts", "For 5 kg"], ["Potash feldspar", "42", "2,100 g"], ["Silica", "28", "1,400 g"], ["Whiting", "18", "900 g"], ["Kaolin", "10", "500 g"], ["Cobalt carbonate", "2", "100 g"]]} />
      <Lines y={600} fill={GREY}>{["Wear a mask when you weigh the cobalt. Pour it, do not brush it."]}</Lines>
    </Paper>
  );

const Rules = () => (
  <Paper>
    <path d="M0 0H612V96H0Z" fill="#c2452d" />
    <text x="64" y="60" fontSize="28" fontWeight="650" fill="#fff">
      Kiln room rules
    </text>
    {[
      ["1", "Read the log first.", "It says what is in the kiln and how hot it is."],
      ["2", "Never open it above 90 degrees.", "The pots crack, and so do we."],
      ["3", "Gloves and glasses, every time.", "They hang on the hook left of the door."],
      ["4", "Nothing that burns within a metre.", "Boxes, paper and coats stay outside."],
      ["5", "Vents open before you light it.", "Leave them open until the next morning."],
      ["6", "Write down what you did.", "Time, cone and your name."],
    ].map(([n, title, text], row) => (
      <g key={n} transform={`translate(64 ${150 + row * 88})`}>
        <circle cx="18" cy="14" r="18" fill="#f3efe8" />
        <text x="18" y="20" fontSize="17" fontWeight="650" textAnchor="middle">
          {n}
        </text>
        <text x="58" y="12" fontSize="17" fontWeight="650">
          {title}
        </text>
        <text x="58" y="34" fontSize="13" fill={GREY}>
          {text}
        </text>
      </g>
    ))}
  </Paper>
);

const Receipt = ({ title, from, rows, total }: { title: string; from: string; rows: string[][]; total: string }) => (
  <Paper>
    <text x="64" y="96" fontSize="24" fontWeight="650">
      {title}
    </text>
    <Lines y={122} fill={GREY}>{[from, "To Fernhollow, Mill Lane"]}</Lines>
    <Table y={188} widths={[264, 100, 120]} height={30} rows={[["What", "Amount", "Price"], ...rows]} />
    <text x="548" y={260 + rows.length * 30} fontSize="18" fontWeight="650" textAnchor="end">
      {total}
    </text>
    <Lines y={300 + rows.length * 30} fill={GREY}>{["Paid by bank transfer. Thank you."]}</Lines>
  </Paper>
);

const ClayPit = () => (
  <Paper>
    <text x="64" y="96" fontSize="24" fontWeight="650">
      A day at the clay pit
    </text>
    <Lines y={134} gap={19} size={12.5}>
      {["We drove out at seven with the small van and four empty drums. The pit is an hour", "north, behind the old brick works. The owner let us dig where the bank had slipped.", "", "The top layer is yellow and full of roots. Below it, at about a metre, it turns grey", "and smooth. That is the one we want. It bends around a finger without cracking.", "", "We took 160 kg. It has to dry, then soak, then go through the sieve twice.", "First test bowls in the last week of January, if the frost holds off."]}
    </Lines>
    <svg x="64" y="320" width="484" height="230" viewBox="0 0 484 230">
      <path d="M0 0H484V230H0Z" fill="#c9d8dd" />
      <path d="M0 90Q120 50 240 84T484 60V230H0Z" fill="#8b9a6b" />
      <path d="M60 120Q200 84 420 128L400 230H90Z" fill="#c69a55" />
      <path d="M84 168Q220 140 408 172L400 230H90Z" fill="#8f949a" />
      <path d="M330 190l46-70" stroke="#5a371f" strokeWidth="6" strokeLinecap="round" />
      <path d="M318 186l24 14-14 22-18-10Z" fill="#494c50" />
    </svg>
    <text x="64" y="572" fontSize="11" fill={GREY}>
      Grey clay under the yellow, drawn from memory.
    </text>
  </Paper>
);

function Draft({ page = 1 }: { page?: number }) {
  if (page === 2)
    return (
      <Paper>
        <svg x="64" y="64" width="232" height="290" viewBox="0 0 320 400">
          <MoonJar />
        </svg>
        <svg x="316" y="64" width="232" height="290" viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice">
          <TallVase />
        </svg>
        <text x="64" y="384" fontSize="14" fontWeight="650">
          Moon jar
        </text>
        <Lines y={404} fill={GREY}>{["24 cm, milk white with", "iron specks. $180"]}</Lines>
        <text x="316" y="384" fontSize="14" fontWeight="650">
          Tall vase
        </text>
        <Lines x={316} y={404} fill={GREY}>{["38 cm, pale green with", "an iron collar. $140"]}</Lines>
        <svg x="64" y="454" width="484" height="270" viewBox="0 20 480 268">
          <StudioShelf />
        </svg>
      </Paper>
    );
  if (page === 3)
    return (
      <Paper>
        <text x="64" y="96" fontSize="24" fontWeight="650">
          For the table
        </text>
        <svg x="64" y="124" width="484" height="330" viewBox="0 40 420 286">
          <TeaSet />
        </svg>
        <Table y={488} widths={[244, 120, 120]} height={30} rows={[["Piece", "Size", "Price"], ["Teapot, ink black", "0.8 l", "$95"], ["Cup, dipped", "180 ml", "$24"], ["Bowl, ash", "22 cm", "$48"], ["Plate, harbour blue", "26 cm", "$42"]]} />
      </Paper>
    );
  return (
    <Paper>
      <svg x="0" y="0" width="612" height="792" viewBox="0 0 320 414" preserveAspectRatio="xMidYMid slice">
        <TallVase />
      </svg>
      <text x="48" y="700" fontSize="46" fontWeight="650" fill="#f6efe2">
        Spring
      </text>
      <text x="48" y="738" fontSize="18" fill="#f6efe2">
        Fernhollow, new work for 2027
      </text>
    </Paper>
  );
}

const OrderForm = () => (
  <Paper>
    <text x="64" y="96" fontSize="24" fontWeight="650">
      Order form
    </text>
    <Lines y={124} fill={GREY}>{["For shops. We answer within two working days."]}</Lines>
    {["Shop", "Name", "Email", "Send it to"].map((label, n) => (
      <g key={label}>
        <text x="64" y={178 + n * 46} fontSize="12" fontWeight="650">
          {label}
        </text>
        <path d={`M160 ${182 + n * 46}H548`} stroke="#a59d90" />
      </g>
    ))}
    <Table y={360} widths={[244, 120, 120]} height={30} rows={[["Piece", "Amount", "Price each"], ["Moon jar", "", "$108"], ["Tall vase", "", "$84"], ["Teapot, ink black", "", "$57"], ["Cup, dipped", "", "$14"], ["Bowl, ash", "", "$29"], ["Plate, harbour blue", "", "$25"]]} />
    <Lines y={610} fill={GREY}>{["Orders over $600 travel free. Broken on the way? Send a photo and we make a new one."]}</Lines>
  </Paper>
);

function Sheet({ columns, rows, mark }: { columns: string[]; rows: string[][]; mark?: number }) {
  return (
    <svg viewBox="0 0 660 500" className="block size-full bg-white" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13" fill={INK}>
      <path d="M0 0H660V26H0ZM0 0H34V500H0Z" fill="#f3f1ec" />
      {columns.map((_, n) => (
        <text key={n} x={34 + (626 / columns.length) * (n + 0.5)} y="18" textAnchor="middle" fontSize="11" fill={GREY}>
          {String.fromCharCode(65 + n)}
        </text>
      ))}
      <path d="M34 26H660V54H34Z" fill="#175641" />
      {[columns, ...rows].map((row, r) => (
        <g key={r}>
          {r === mark && <path d={`M34 ${26 + r * 28}H660v28H34Z`} fill="#e9f3da" />}
          <text x="17" y={45 + r * 28} textAnchor="middle" fontSize="11" fill={GREY}>
            {r + 1}
          </text>
          {row.map((cell, c) => (
            <text key={c} x={c ? 34 + (626 / columns.length) * (c + 1) - 10 : 44} y={45 + r * 28} textAnchor={c ? "end" : "start"} fontWeight={r ? 400 : 650} fill={r ? INK : "#fff"}>
              {cell}
            </text>
          ))}
        </g>
      ))}
      <g stroke="#dfdacf">
        {Array.from({ length: 17 }, (_, n) => (
          <path key={n} d={`M0 ${26 + n * 28}H660`} />
        ))}
        <path d="M34 0V500" />
        {columns.map((_, n) => (
          <path key={n} d={`M${34 + (626 / columns.length) * (n + 1)} 0V500`} />
        ))}
      </g>
    </svg>
  );
}

const Prices = () => (
  <Sheet
    columns={["Piece", "Size", "Shop", "Online", "Change"]}
    mark={7}
    rows={[
      ["Moon jar", "24 cm", "$108", "$180", "+4%"],
      ["Tall vase", "38 cm", "$84", "$140", "+4%"],
      ["Jug", "1.2 l", "$39", "$65", "0%"],
      ["Teapot", "0.8 l", "$57", "$95", "+6%"],
      ["Cup, dipped", "180 ml", "$14", "$24", "0%"],
      ["Bowl, ash", "22 cm", "$29", "$48", "+3%"],
      ["Bowl, small", "14 cm", "$17", "$28", "+4%"],
      ["Plate, large", "26 cm", "$25", "$42", "+5%"],
      ["Plate, side", "18 cm", "$16", "$27", "+4%"],
      ["Oil bottle", "0.4 l", "$22", "$36", "new"],
      ["Butter dish", "17 cm", "$32", "$54", "new"],
      ["Candle holder", "9 cm", "$11", "$18", "0%"],
    ]}
  />
);

const Firing = () => (
  <Sheet
    columns={["Day", "Kiln", "Firing", "Top", "Who"]}
    mark={5}
    rows={[
      ["Mon 7 Dec", "Big", "Bisque", "1,000°", "Tomasz"],
      ["Tue 8 Dec", "Big", "Cooling", "", "Tomasz"],
      ["Tue 8 Dec", "Small", "Glaze test", "1,280°", "Amina"],
      ["Wed 9 Dec", "Big", "Glaze", "1,280°", "Amina"],
      ["Thu 10 Dec", "Big", "Cooling", "", "Kenji"],
      ["Fri 11 Dec", "Small", "Bisque", "1,000°", "Kenji"],
      ["Mon 14 Dec", "Big", "Glaze", "1,280°", "Tomasz"],
      ["Tue 15 Dec", "Big", "Cooling", "", "Tomasz"],
      ["Wed 16 Dec", "Small", "Gold", "760°", "Amina"],
      ["Thu 17 Dec", "Big", "Last one", "1,280°", "All"],
    ]}
  />
);

/* The five files on their way up. */

const Dawn = () => (
  <Picture w={420} h={280} from="#35466e" to="#f3b48a">
    <circle cx="286" cy="150" r="20" fill="#fff0cf" />
    <path d="M0 150L60 132L122 146L198 126L262 148L340 134L420 148V176H0Z" fill="#5b5d7c" opacity=".8" />
    <path d="M0 168H420V280H0Z" fill="#4c6485" />
    {Array.from({ length: 9 }, (_, n) => (
      <path key={n} d={`M${286 - 8 - n * 4} ${174 + n * 10}h${16 + n * 8}`} stroke="#f8d3a4" strokeWidth="3" strokeLinecap="round" opacity={0.85 - n * 0.07} />
    ))}
    {[60, 124, 196].map((x, n) => (
      <g key={x} transform={`translate(${x} ${186 + n * 12}) scale(${0.8 + n * 0.25})`}>
        <path d="M-26 0H28L18 12H-18Z" fill="#1f2a3d" />
        <path d="M0 0V-46M0 -40L22 -4M0 -40L-20 -4" stroke="#1f2a3d" strokeWidth="2" fill="none" />
      </g>
    ))}
    <path d="M300 280V214H420V280Z" fill="#2a2430" />
    <path d="M290 214H420V206H290ZM316 206V186M360 206V186M404 206V186" fill="#3b3140" stroke="#3b3140" strokeWidth="6" />
  </Picture>
);

const StallSign = () => (
  <Picture w={360} h={270} from="#b9cfc6" to="#9ab5ab">
    <path d="M92 0V58M268 0V58" stroke="#3f3a33" strokeWidth="4" />
    <path d="M44 62H322V216H44Z" fill="#4a3626" opacity=".25" />
    <path d="M38 54H316V208H38Z" fill="#f4ecdd" stroke="#6a4a2f" strokeWidth="8" />
    <text x="177" y="118" textAnchor="middle" fontSize="38" fontWeight="650" fill="#2d4470" fontFamily="Georgia, serif">
      Fernhollow
    </text>
    <path d="M112 138H242" stroke="#c2321f" strokeWidth="3" />
    <text x="177" y="170" textAnchor="middle" fontSize="20" fill="#3b2a1e" fontFamily="Georgia, serif">
      Pots made by hand
    </text>
  </Picture>
);

const PackingTheVan = ({ time = 0 }: { time?: number }) => {
  const walk = (time % 6) / 6;
  return (
    <Picture w={640} h={360} from="#cfdbe0" to="#a9b7b4">
      <path d="M0 268H640V360H0Z" fill="#7b7770" />
      <path d="M0 268H640V276H0Z" fill="#96918a" />
      <path d="M250 74H560Q584 74 584 98V270H250Z" fill="#e9e4d8" />
      <path d="M584 142H610Q630 146 630 178V270H584Z" fill="#dcd6c7" />
      <path d="M590 152H608Q618 156 619 180H590Z" fill="#51626b" />
      <path d="M264 90H420V262H264Z" fill="#3a332c" />
      {[[274, 206], [328, 206], [274, 154], [328, 154], [374, 206]].slice(0, 2 + Math.min(3, Math.floor(time / 6))).map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path d={`M${x} ${y}h50v52h-50Z`} fill="#c29a68" />
          <path d={`M${x} ${y + 14}h50`} stroke="#8d6a44" strokeWidth="4" />
        </g>
      ))}
      <circle cx="318" cy="274" r="30" fill="#26231f" />
      <circle cx="318" cy="274" r="12" fill="#b5b0a6" />
      <circle cx="548" cy="274" r="30" fill="#26231f" />
      <circle cx="548" cy="274" r="12" fill="#b5b0a6" />
      <g transform={`translate(${60 + walk * 120} ${Math.sin(time * 9) * 2})`}>
        <path d={`M8 318L${2 + Math.sin(time * 9) * 12} 344M20 318L${26 - Math.sin(time * 9) * 12} 344`} stroke="#2d3b52" strokeWidth="11" strokeLinecap="round" />
        <path d="M-4 250Q14 232 32 250L28 322H0Z" fill="#8c2f27" />
        <circle cx="14" cy="226" r="17" fill="#c68e6a" />
        <path d="M-3 224Q-2 204 16 206Q34 208 30 222Q14 212 -3 224Z" fill="#33251c" />
        <path d="M22 262h52v46H22Z" fill="#c29a68" />
        <path d="M22 274h52" stroke="#8d6a44" strokeWidth="4" />
        <path d="M8 266L40 290" stroke="#76271f" strokeWidth="10" strokeLinecap="round" />
      </g>
    </Picture>
  );
};

const SpringColours = () => (
  <Picture w={400} h={300} from="#f3eee4" to="#dfd6c6">
    {["#a9c3a2", "#e7b7a5", "#f0d58c", "#9fbdd3", "#c9b2d2", "#5f8a77", "#c5654c", "#33548a"].map((fill, n) => (
      <g key={fill} transform={`translate(${42 + (n % 4) * 82} ${42 + Math.floor(n / 4) * 116})`}>
        <path d="M3 5H73V101H3Z" fill="#5c4a36" opacity=".18" />
        <path d="M0 0H70V96H0Z" fill="#f7f1e6" />
        <path d="M0 0H70V66Q52 74 36 67T0 70Z" fill={fill} />
        <path d="M8 6H30V10H8Z" fill="#fff" opacity=".45" />
        <circle cx="35" cy="86" r="3.5" fill="#5c4a36" opacity=".5" />
      </g>
    ))}
  </Picture>
);

const DRAWINGS: Record<string, React.ComponentType<{ page?: number; time?: number }>> = {
  handbook: Handbook,
  prices: Prices,
  tour: StudioTour,
  "receipt-clay": () => <Receipt title="Receipt 4471" from="Northbank Clay, 27 November 2026" rows={[["Stoneware, buff", "250 kg", "$310.00"], ["Porcelain", "50 kg", "$142.00"], ["Delivery", "1", "$35.00"]]} total="$487.00" />,
  "receipt-power": () => <Receipt title="Power, November" from="Meter 2, the kiln room" rows={[["Day rate", "412 kWh", "$123.60"], ["Night rate", "1,180 kWh", "$188.80"]]} total="$312.40" />,
  "clay-pit": ClayPit,
  "glaze-tests": GlazeTests,
  recipes: Recipes,
  firing: Firing,
  rules: Rules,
  "throwing-vase": Throwing,
  shelf: CosyCorner,
  garden: GardenBowls,
  harbour: Harbour,
  "stall-plan": StallPlan,
  "gone-plan": StallPlan,
  "moon-jar": MoonJar,
  "gone-blurry": MoonJar,
  "tall-vase": TallVase,
  "blue-plates": BluePlates,
  "tea-set": TeaSet,
  "ash-bowl": AshBowl,
  "studio-shelf": StudioShelf,
  draft: Draft,
  "order-form": OrderForm,
  marks: Marks,
  u1: Dawn,
  u2: StallSign,
  u3: () => <Receipt title="Order 1182" from="Tallow Paper, 9 December 2026" rows={[["Wrapping paper, 50 cm", "4 rolls", "$96.00"], ["Paper string", "6", "$27.00"], ["Stickers, round", "500", "$41.00"]]} total="$164.00" />,
  u4: PackingTheVan,
  u5: SpringColours,
};

/** What is known about an upload once it is through. */
export const ARRIVED: Record<string, Partial<StoneFilesItem>> = {
  u1: { copyOf: "u1", ratio: 1.5 },
  u2: { copyOf: "u2", ratio: 1.33 },
  u3: { copyOf: "u3", ratio: 0.773, pages: 1 },
  u4: { copyOf: "u4", ratio: 1.778, length: 24 },
  u5: { copyOf: "u5", ratio: 1.33 },
};

/** A copy of a file keeps the drawing of the one it was made from. */
export function drawing(item: StoneFilesItem, at: { page?: number; time?: number }) {
  const Drawing = DRAWINGS[item.id] ?? DRAWINGS[item.copyOf ?? ""];
  return Drawing ? (
    <span dir="ltr" className="contents">
      <Drawing {...at} />
    </span>
  ) : null;
}
