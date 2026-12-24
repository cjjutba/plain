import type { Metadata } from "next";

import { blockGroups } from "@/components/docs/groups";
import { Overview } from "@/components/docs/overview";

export const metadata: Metadata = {
  title: "Blocks",
  description: "Parts of an app built from Plain components: an app shell, sign in, settings, billing, analytics and a chat with an agent. Installed with the shadcn CLI.",
};

export default function BlocksPage() {
  return <Overview title="Blocks" text="Parts of a page, ready to put together." noun="blocks" href="/blocks" groups={blockGroups()} first={4} />;
}
