"use client";

import { OverviewScreen } from "@/components/screens/overview-screen";

import { ACTIVITY, DAYS, METRICS, NOTICES, SETUP, TASKS } from "../samples/home";
import { SHELL } from "../samples/shell";
import { later, search, useGo } from "./shared";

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
        onSettings: () => go("/settings"),
      }}
    />
  );
}
