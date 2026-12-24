import type { Metadata } from "next";

import { screenGroups } from "@/components/docs/groups";
import { Overview } from "@/components/docs/overview";

export const metadata: Metadata = {
  title: "Screens",
  description: "Whole pages built from Plain blocks: an overview, an issue list, a board, a calendar, settings, a chat with an agent, sign in and sign up. And more with Plain Pro: billing, booking, money, a developer console, applications and AI studios.",
};

export default function ScreensPage() {
  return <Overview title="Screens" text="Whole pages, with every step, error and wait." noun="screens" href="/screens" groups={screenGroups()} first={2} />;
}
