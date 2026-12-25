import type { Metadata } from "next";

import { screenGroups } from "@/components/docs/groups";
import { Overview } from "@/components/docs/overview";

export const metadata: Metadata = {
  title: "Screens",
  description: "Whole pages and flows as React code: sign in, sign up, onboarding, issues, boards, a calendar, documents, team chat, mail and support. And more with Plain Pro: billing, booking, money, a developer console, applications and AI studios.",
};

export default function ScreensPage() {
  return <Overview title="Screens" text="Whole pages, with every step, error and wait." kind="screen" href="/screens" groups={screenGroups()} first={2} />;
}
