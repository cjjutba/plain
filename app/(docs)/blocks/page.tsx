import type { Metadata } from "next";

import { blockGroups } from "@/components/docs/groups";
import { Overview } from "@/components/docs/overview";

export const metadata: Metadata = {
  title: "Blocks",
  description: "The parts of every Plain Pro product: chat, billing, settings, charts, tables, forms and more, each in the look of its app.",
};

export default function BlocksPage() {
  return <Overview title="Blocks" text="Parts of a page, ready to put together." kind="block" href="/blocks" groups={blockGroups()} first={4} />;
}
