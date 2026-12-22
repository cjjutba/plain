"use client";

import { OverviewScreen } from "@/components/screens/overview-screen";

import { ACTIVITY, DAYS, METRICS, NOTICES, SETUP, TASKS } from "../samples/home";
import { SHELL } from "../samples/shell";
import { later, search, useGo } from "./shared";
import { store } from "./store";

export default function OverviewDemo() {
  const go = useGo();
  return (
    <OverviewScreen
      shell={SHELL}
      tasks={TASKS}
      analytics={{ metrics: METRICS, days: DAYS }}
      activity={{ items: ACTIVITY }}
      onNavigate={go}
      onSearch={search}
      checklist={{
        defaultSteps: SETUP,
        onAction: async () => {
          await later(500);
          return true;
        },
      }}
      notifications={{
        items: NOTICES,
        onRead: () => {},
        onOpenItem: (item) => {
          const issue = store.issues.find((i) => i.title === item.what);
          go(issue ? `/issues/${issue.id}` : "/inbox");
        },
        onSettings: () => go("/settings"),
      }}
    />
  );
}
