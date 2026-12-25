import type { Metadata } from "next";

import { ListPage } from "@/components/site/list-page";
import { screenGroups } from "@/lib/list-groups";
import { PRO_SCREENS } from "@/lib/pro";
import { SCREEN_COUNT } from "@/lib/screens";

export const metadata: Metadata = {
  title: "Screens",
  description: "Whole pages and flows as React code: sign in, sign up, onboarding, issues, boards, a calendar, documents, team chat, mail and support. And more with Plain Pro: billing, booking, money, a developer console, applications and AI studios.",
};

export default function ScreensPage() {
  return <ListPage kind="screen" title="The pages every app needs" text={`${SCREEN_COUNT + PRO_SCREENS.length} screens in React. ${SCREEN_COUNT} are free, the rest come with Pro.`} groups={screenGroups()} />;
}
