import Link from "next/link";

import { BellIcon } from "@/components/icons/bell";
import { CalendarIcon } from "@/components/icons/calendar";
import { DownloadIcon } from "@/components/icons/download";
import { EyeIcon } from "@/components/icons/eye";
import { KeyIcon } from "@/components/icons/key";
import { LockIcon } from "@/components/icons/lock";
import { MailIcon } from "@/components/icons/mail";
import { SettingsIcon } from "@/components/icons/settings";
import { TrashIcon } from "@/components/icons/trash";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { BLOCK_COUNT, findBlock } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";

const BLOCKS = ["provider-buttons", "verify-code", "app-shell", "team-members", "billing"];
const DRAWINGS = [BellIcon, MailIcon, KeyIcon, LockIcon, EyeIcon, CalendarIcon, DownloadIcon, SettingsIcon, TrashIcon];
const TONES = ["bg-page", "bg-canvas", "bg-fill", "bg-line", "bg-ink-3", "bg-ink-2", "bg-ink"];

const ROWS = [
  {
    href: "/components",
    title: `${COUNT} components`,
    text: "Buttons, fields, menus, dialogs, tables. Radix does the focus and the keyboard.",
    sample: (
      <>
        <Button size="sm">Continue</Button>
        <Button size="sm" variant="outline">
          Cancel
        </Button>
        <Switch defaultChecked aria-label="A switch" />
        <Checkbox defaultChecked aria-label="A checkbox" />
        <Badge dot="var(--ok)">Paid</Badge>
      </>
    ),
  },
  {
    href: "/blocks",
    title: `${BLOCK_COUNT} blocks`,
    text: "The parts between a button and a page. Add one to a page you already have.",
    sample: BLOCKS.flatMap((name) => {
      const block = findBlock(name);
      return block ? (
        <Badge key={name} asChild>
          <Link href={`/blocks/${name}`}>{block.title}</Link>
        </Badge>
      ) : (
        []
      );
    }),
  },
  {
    href: "/icons",
    title: `${ICONS.length} icons`,
    text: "Drawn for Plain, outline and solid. Point at one and it moves once.",
    sample: DRAWINGS.map((Icon, n) => (
      <span key={n} className="grid size-9 place-items-center text-ink-2 transition-colors hover:text-ink">
        <Icon className="size-[18px]" />
      </span>
    )),
  },
  {
    href: "/docs/theming",
    title: "1 token file",
    text: "Every colour, corner and size the parts use. Change it once and they all follow.",
    sample: (
      <span aria-hidden className="flex overflow-hidden rounded-pill border border-line">
        {TONES.map((tone) => (
          <span key={tone} className={`h-8 w-9 ${tone}`} />
        ))}
      </span>
    ),
  },
];

/** What the screens are made of, each with a few of the real thing beside it. */
export function Parts() {
  return (
    <ul className="grid gap-y-10">
      {ROWS.map((r) => (
        <li key={r.href} className="grid items-center gap-x-10 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
          <div>
            <h3 className="text-[clamp(22px,2.4vw,28px)] leading-tight font-semibold tracking-[-0.025em]">
              <Link href={r.href} className="rounded-md decoration-1 underline-offset-[6px] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand">
                {r.title}
              </Link>
            </h3>
            <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-pretty text-ink-2">{r.text}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">{r.sample}</div>
        </li>
      ))}
    </ul>
  );
}
