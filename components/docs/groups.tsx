import { FrameCard } from "@/components/docs/frame-card";
import { ProCard } from "@/components/docs/pro-card";
import type { OverviewGroup } from "@/components/docs/overview";
import { BLOCK_CATEGORIES, blocksIn } from "@/lib/blocks";
import { PRO_PRODUCTS, PRO_SETS, partsOfKind, picturesOf } from "@/lib/pro";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";
import { blockSize, cardShots } from "@/lib/shots";

/* What the pages of the screens and the blocks show, free first and then Pro. The groups in the sidebar come in the same order. */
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

export const blockGroups = (): Group[] => [
  ...BLOCK_CATEGORIES.map((c) => ({
    ...c,
    href: `/blocks/${c.id}`,
    pro: false,
    cards: blocksIn(c.id).map((b) => <FrameCard key={b.name} live={b.name} href={`/blocks/${b.name}`} pictures={cardShots(b.name, { size: blockSize(b.thumb) })} title={b.title} description={b.description} />),
  })),
  ...PRO_PRODUCTS.map((product) => ({
    id: product.slug,
    label: product.title,
    text: `The parts of the ${product.title}, in one look.`,
    href: `/blocks/${product.slug}`,
    pro: true,
    cards: partsOfKind(product, "block").map((part) => <ProCard key={part.name} part href={`/products/${product.slug}/${part.slug}`} title={part.title} description={part.description} pictures={picturesOf(part.name)} />),
  })),
];
