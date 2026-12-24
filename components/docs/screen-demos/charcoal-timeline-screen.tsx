"use client";

import { useState } from "react";

import { CharcoalTimelineScreen, type CharcoalTimelineScreenProps } from "@/components/screens/charcoal-timeline-screen";
import { toast } from "@/components/ui/toast";

import { people, projects, sections, tasks, TODAY } from "../samples/charcoal-timeline-screen";
import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Timeline" },
  { value: "task", label: "A task open" },
  { value: "parts", label: "Subtasks on the timeline" },
  { value: "months", label: "Zoomed to months" },
  { value: "undated", label: "Tasks with no date" },
  { value: "options", label: "Critical path" },
  { value: "filter", label: "Filter" },
  { value: "list", label: "List" },
  { value: "projects", label: "All projects" },
  { value: "overview", label: "Overview" },
  { value: "status", label: "New status" },
  { value: "empty", label: "Empty" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "It did not load" },
];

const START: Record<string, Partial<CharcoalTimelineScreenProps>> = {
  task: { defaultOpenId: "samples" },
  parts: { defaultUnfolded: ["samples", "box"] },
  months: { defaultSettings: { zoom: "months" } },
  undated: { defaultShow: "undated" },
  options: { defaultShow: "options", defaultSettings: { critical: true, color: "person" } },
  filter: { defaultShow: "filter", defaultSettings: { filter: { done: "open", mine: true, due: "", person: "", priority: "", section: "" } } },
  list: { defaultView: "list", defaultUnfolded: ["box"] },
  projects: { defaultView: "projects" },
  overview: { defaultView: "overview" },
  status: { defaultView: "overview", defaultShow: "status" },
  empty: { defaultTasks: [], defaultSections: sections.slice(0, 1) },
  loading: { loading: true },
};

const go = (href: string) => void toast("Your app opens this page", { description: href });

function CharcoalTimelineScreenDemo() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom");
  const [broken, setBroken] = useState(true);
  const [fixed, setFixed] = useState<number | null>(null);
  return (
    <>
      <CharcoalTimelineScreen
        key={picked}
        project={projects[0]}
        projects={projects}
        defaultTasks={tasks}
        defaultSections={sections}
        people={people}
        me="jo"
        today={TODAY}
        workspace="Acme"
        unread
        links={{ home: "/home", tasks: "/my-tasks", inbox: "/inbox", reports: "/reports", goals: "/goals" }}
        accountHref="/account"
        trial={{ name: "Free trial", daysLeft: 10, days: 14, label: "Add billing info", href: "/billing" }}
        onNavigate={go}
        onProjectOpen={(id) => go(`/projects/${id}`)}
        onTaskCreate={async (task) => {
          await later(600);
          return { id: `saved-${task.id}` };
        }}
        /* This one fails on purpose, the first time: a new date for "Film a day in the workshop". The bar goes back and says why. */
        onTaskUpdate={async (id, values) => {
          await later(500);
          if (id === "film" && "due" in values && broken) {
            setBroken(false);
            return { error: "The workshop is booked on those days. Try once more to move it anyway." };
          }
        }}
        onTaskMove={() => later(400)}
        onTaskDelete={() => later(400)}
        onSectionCreate={async (section) => {
          await later(500);
          return { id: `saved-${section.id}` };
        }}
        onSectionUpdate={() => later(400)}
        onSectionDelete={() => later(400)}
        onProjectUpdate={() => later(400)}
        onStatusPost={() => later(700)}
        onInvite={() => later(700)}
        onViewSave={() => later(500)}
        error={view === "error" && fixed !== picked ? "The connection dropped. Your tasks and their dates are safe." : undefined}
        onRetry={() => setFixed(picked)}
        {...START[view]}
      />
      {picker}
    </>
  );
}

export default function CharcoalTimelineScreenPreview() {
  return (
    <Asked>
      <CharcoalTimelineScreenDemo />
    </Asked>
  );
}
