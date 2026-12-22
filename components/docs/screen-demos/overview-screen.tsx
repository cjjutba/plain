"use client";

import { OverviewScreen } from "@/components/screens/overview-screen";

import { later, search, useGo } from "./shared";
import { store } from "./store";

export default function OverviewDemo() {
  const go = useGo();
  return (
    <OverviewScreen
      onNavigate={go}
      onSearch={search}
      checklist={{ onAction: () => later(500) }}
      notifications={{
        onOpenItem: (item) => {
          const issue = store.issues.find((i) => i.title === item.what);
          go(issue ? `/issues/${issue.id}` : "/inbox");
        },
        onSettings: () => go("/settings"),
      }}
    />
  );
}
