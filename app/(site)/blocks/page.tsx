import type { Metadata } from "next";

import { ListPage } from "@/components/site/list-page";
import { blockGroups } from "@/lib/list-groups";
import { PRO_COUNT, PRO_PRODUCTS } from "@/lib/pro";

export const metadata: Metadata = {
  title: "Blocks",
  description: "The parts of every Plain Pro product: chat, billing, settings, charts, tables, forms and more, each in the look of its app.",
};

export default function BlocksPage() {
  return <ListPage kind="block" title="Parts taken from whole apps" text={`${PRO_COUNT.blocks} blocks from ${PRO_PRODUCTS.length} products, all with Pro.`} groups={blockGroups()} />;
}
