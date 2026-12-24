"use client";

import { useState } from "react";

import { BoxIcon } from "@/components/icons/box";
import { LayersIcon } from "@/components/icons/layers";
import { TargetIcon } from "@/components/icons/target";
import { FocusIssuesScreen } from "@/components/screens/focus-issues-screen";
import { toast } from "@/components/ui/toast";

import { ISSUES, LABELS, ME, NOTIFICATIONS, NOW, PEOPLE, PROJECTS } from "../samples/focus-issues-screen";
import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Main" },
  { value: "open", label: "One issue" },
  { value: "inbox", label: "Inbox" },
  { value: "board", label: "Board" },
  { value: "selected", label: "Many selected" },
  { value: "filter", label: "Filter" },
  { value: "display", label: "Display options" },
  { value: "menu", label: "Right click" },
  { value: "command", label: "Command menu" },
  { value: "create", label: "New issue" },
  { value: "mine", label: "My issues" },
  { value: "empty", label: "Nothing yet" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Did not load" },
];

const SELECTED = ["issue-47", "issue-33", "issue-46"];
const FILTERS = [
  { field: "label" as const, values: ["orders", "feature"] },
  { field: "status" as const, not: true, values: ["done"] },
];
const PANELS = { filter: "filter", display: "display", menu: "menu", command: "command", create: "create" } as const;

function Loaf() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
      <circle cx="7" cy="7" r="7" fill="#0b8f8a" />
      <path d="M3.4 8.6a3.6 3.6 0 0 1 7.2 0Z" fill="#fff" />
    </svg>
  );
}

function FocusIssuesScreenDemo() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom-right");
  const [tries, setTries] = useState(0);
  const failed = view === "error" && !tries;
  const issues = view === "empty" || view === "loading" || failed ? undefined : ISSUES;

  return (
    <>
      <FocusIssuesScreen
        key={`${view}-${picked}-${tries}-${wide === false}`}
        issues={issues}
        notifications={issues && NOTIFICATIONS}
        people={PEOPLE}
        labels={LABELS}
        projects={PROJECTS}
        me={ME}
        team={{ name: "Order book", key: "AC", icon: <Loaf /> }}
        logo={<span className="grid size-5 place-items-center rounded-[6px] bg-ink text-[10px] text-page">P</span>}
        links={[
          {
            title: "Workspace",
            links: [
              { label: "Projects", href: "/projects", icon: <BoxIcon size={14} /> },
              { label: "Views", href: "/views", icon: <LayersIcon size={14} /> },
              { label: "Goals", href: "/goals", icon: <TargetIcon size={14} /> },
            ],
          },
        ]}
        teamLinks={[
          { label: "Projects", href: "/team/projects", icon: <BoxIcon size={14} /> },
          { label: "Views", href: "/team/views", icon: <LayersIcon size={14} /> },
        ]}
        now={NOW}
        loading={view === "loading"}
        error={failed ? "The server took too long to answer." : undefined}
        onRetry={() => setTries(1)}
        defaultPage={view === "inbox" ? "inbox" : view === "mine" ? "mine" : "issues"}
        defaultOpenId={view === "open" ? "issue-41" : null}
        defaultNotificationId={view === "inbox" && wide !== false ? "n3" : null}
        defaultSelected={view === "selected" || view === "command" ? SELECTED : undefined}
        defaultFilters={view === "filter" ? FILTERS : undefined}
        defaultDisplay={view === "board" ? { layout: "board" } : undefined}
        defaultPanel={view in PANELS ? PANELS[view as keyof typeof PANELS] : undefined}
        onCreate={() => later()}
        onUpdate={async (id, values) => {
          await later();
          /* This one fails on purpose, so you can see the change go back. */
          if (id === "issue-33" && values.priority === 1) return { error: "Only a lead can make this one urgent." };
        }}
        onDelete={() => later()}
        onRestore={() => later()}
        onNotificationUpdate={() => later()}
        onNotificationDelete={() => later()}
        onNotificationRestore={() => later()}
        onNavigate={(href) => toast("This page is yours to add", { id: "focus-demo", description: href })}
        onSignOut={() => toast("You would be signed out now", { id: "focus-demo" })}
      />
      {picker}
    </>
  );
}

export default function FocusIssuesScreenPreview() {
  return (
    <Asked>
      <FocusIssuesScreenDemo />
    </Asked>
  );
}
