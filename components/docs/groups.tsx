import { FrameCard } from "@/components/docs/frame-card";
import { ProCard } from "@/components/docs/pro-card";
import type { OverviewGroup } from "@/components/docs/overview";
import { PRO_SETS, picturesOf } from "@/lib/pro";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";
import { cardShots } from "@/lib/shots";

/* What the pages of the screens show, free first and then Pro. The groups in the sidebar come in the same order. */
type Group = OverviewGroup & { text: string };

export const screenGroups = (): Group[] => [
  ...SCREEN_CATEGORIES.map((c) => ({
    ...c,
    href: `/screens/${c.id}`,
    pro: false,
    cards: screensIn(c.id).map((s) => <FrameCard key={s.name} live={s.name} href={`/screens/${s.name}`} pictures={cardShots(s.name, s)} title={s.title} description={s.description} mode={s.mode} />),
  })),
  ...PRO_SETS.map((set) => ({
    id: set.id,
    label: set.label,
    text: set.text,
    href: `/screens/${set.id}`,
    pro: true,
    cards: set.screens.map((s) => <ProCard key={s.name} href={`/screens/${s.name}`} title={s.title} description={s.description} pictures={picturesOf(s.name)} mode={s.mode} />),
  })),
];
