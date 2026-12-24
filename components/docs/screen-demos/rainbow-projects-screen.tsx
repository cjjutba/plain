"use client";

import { useState } from "react";

import { BellIcon } from "@/components/icons/bell";
import { CalendarIcon } from "@/components/icons/calendar";
import { CircleHelpIcon } from "@/components/icons/circle-help";
import { HomeIcon } from "@/components/icons/home";
import { InboxIcon } from "@/components/icons/inbox";
import { PuzzleIcon } from "@/components/icons/puzzle";
import { SearchIcon } from "@/components/icons/search";
import { UserPlusIcon } from "@/components/icons/user-plus";
import { ZapIcon } from "@/components/icons/zap";
import { RainbowProjectsScreen, type RainbowStart } from "@/components/screens/rainbow-projects-screen";
import { toast } from "@/components/ui/toast";

import { board, columns, groups, items, NOW, people, views } from "../samples/rainbow-projects-screen";
import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Main table" },
  { value: "item", label: "An open item" },
  { value: "status", label: "The label picker" },
  { value: "filter", label: "The filter" },
  { value: "selection", label: "Rows selected" },
  { value: "creating", label: "Adding an item" },
  { value: "timeline", label: "Timeline" },
  { value: "gantt", label: "Gantt" },
  { value: "kanban", label: "Kanban" },
  { value: "chart", label: "Chart" },
  { value: "none", label: "Nothing matches" },
  { value: "empty", label: "Nothing yet" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "It did not load" },
];
const STARTS: Record<string, RainbowStart> = {
  item: { item: "week-3" },
  status: { cell: ["week-1", "status"] },
  filter: { menu: "filter" },
  selection: { selected: ["week-1", "week-2", "week-5"] },
  creating: { adding: ["week", "Hang the lights over the pier"] },
  timeline: { view: "timeline" },
  gantt: { view: "gantt" },
  kanban: { view: "kanban" },
  chart: { view: "chart" },
  none: { search: "unicycle" },
};

/* A plain mark, so nobody takes it for a real one. */
const mark = (
  <svg aria-hidden viewBox="0 0 24 24" className="size-6">
    <rect x="2" y="2" width="9" height="20" rx="3" fill="#5559df" />
    <rect x="13" y="2" width="9" height="9" rx="3" fill="#00c875" />
    <rect x="13" y="13" width="9" height="9" rx="3" fill="#fdab3d" />
  </svg>
);
const save = async () => {
  await later(500);
};

function RainbowProjectsScreenDemo() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "top" : "bottom-right");
  const [tries, setTries] = useState(0);
  const blank = view === "empty";
  return (
    <>
      <RainbowProjectsScreen
        key={`${view}${picked}${tries}`}
        now={NOW}
        me="jo"
        noun="task"
        board={blank ? { name: "New market" } : board}
        items={blank ? [] : items}
        groups={blank ? [] : groups}
        columns={columns}
        people={people}
        views={views}
        start={STARTS[view]}
        loading={view === "loading"}
        error={view === "error" && !tries ? "We could not reach the server. Your work is safe, and nothing you wrote is lost." : undefined}
        onRetry={() => setTries((n) => n + 1)}
        appKind="projects"
        logo={mark}
        offer={{ label: "See plans", href: "/plans" }}
        tools={[
          { id: "bell", label: "Notifications", href: "/inbox", icon: <BellIcon />, count: 2 },
          { id: "inbox", label: "Inbox", href: "/inbox", icon: <InboxIcon /> },
          { id: "invite", label: "Invite people", href: "/settings/members", icon: <UserPlusIcon /> },
          { id: "apps", label: "Apps", href: "/settings", icon: <PuzzleIcon /> },
          { id: "search", label: "Search everything", href: "/overview", icon: <SearchIcon /> },
          { id: "help", label: "Help", href: "/docs", icon: <CircleHelpIcon /> },
        ]}
        links={[
          { id: "home", label: "Home", href: "/overview", icon: <HomeIcon /> },
          { id: "mine", label: "My work", href: "/issues", icon: <CalendarIcon /> },
        ]}
        workspace={{ name: "Acme markets", color: "candy" }}
        boards={[
          { id: "harbour", label: "Harbour night market", href: "#", current: true },
          { id: "spring", label: "Spring plant fair", href: "/projects" },
          { id: "holders", label: "Stall holders", href: "/projects" },
          { id: "van", label: "Van and storage", href: "/projects" },
        ]}
        actions={[
          { id: "integrate", label: "Integrate", href: "/settings", icon: <PuzzleIcon play="none" /> },
          { id: "automate", label: "Automate", href: "/settings", icon: <ZapIcon play="none" /> },
        ]}
        onNavigate={(href) => href !== "#" && toast(`Your app goes to ${href} here`)}
        onSignOut={() => toast("Signed out")}
        onInvite={() => toast("Open your invite here")}
        onBoardCreate={() => toast("Make a board here")}
        onCreate={save}
        /* Fails on purpose: a budget over $50,000 is not saved, and the cell goes back. */
        onUpdate={async (_, changes) => {
          await later(500);
          if (Number(changes.values?.budget) > 50000) return { error: "A budget over $50,000 needs Minh to say yes first." };
        }}
        onDelete={save}
        onRestore={save}
        onGroupCreate={save}
        onGroupUpdate={save}
        onGroupDelete={save}
        onColumnCreate={save}
        onColumnUpdate={save}
        onColumnDelete={save}
        onViewsChange={save}
        onBoardChange={save}
        onPost={save}
        onPostChange={save}
        onPostDelete={save}
      />
      {picker}
    </>
  );
}

export default function RainbowProjectsScreenPreview() {
  return (
    <Asked>
      <RainbowProjectsScreenDemo />
    </Asked>
  );
}
