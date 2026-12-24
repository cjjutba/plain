"use client";

import { useState } from "react";

import { BarChartIcon } from "@/components/icons/bar-chart";
import { UserPlusIcon } from "@/components/icons/user-plus";
import { VideoIcon } from "@/components/icons/video";
import { RecordCrmScreen, type CrmPanel, type CrmPlace } from "@/components/screens/record-crm-screen";
import { toast } from "@/components/ui/toast";

import { COMMENTS, COMPANIES, DEALS, EMAILS, EVENTS, FIELDS, FILTERED, LINKS, MARKS, ME, MEMBERS, NOTES, NOW, PEOPLE, TASKS, VIEWS as SAVED } from "../samples/record-crm-screen";
import { Asked, later, useViews, useWide } from "./shared";

const VIEWS = [
  { value: "main", label: "Main" },
  { value: "record", label: "One company" },
  { value: "activity", label: "Its activity" },
  { value: "people", label: "People" },
  { value: "board", label: "Deals board" },
  { value: "tasks", label: "Tasks" },
  { value: "column", label: "Column menu" },
  { value: "filter", label: "Filter" },
  { value: "command", label: "Quick actions" },
  { value: "create", label: "New company" },
  { value: "compose", label: "New email" },
  { value: "empty", label: "Nothing yet" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Did not load" },
];

const COMPANY = { object: "companies" as const, id: "co-fennelandrye" };
const PLACES: Record<string, CrmPlace> = {
  record: { page: "companies", record: COMPANY },
  compose: { page: "companies", record: COMPANY },
  activity: { page: "companies", record: COMPANY, tab: "activity" },
  people: { page: "people" },
  board: { page: "deals" },
  tasks: { page: "tasks" },
};
const PANELS: Record<string, CrmPanel> = { column: "column", filter: "filter", command: "command", create: "create", compose: "compose" };
const links = LINKS({ calls: <VideoIcon size={14} />, reports: <BarChartIcon size={14} /> });

function Logo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <rect width="24" height="24" rx="7" className="fill-ink" />
      <path d="M7 8.5h10v7H7z" className="fill-page" />
      <path d="M10 10.5v3M14 10.5v3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function RecordCrmScreenDemo() {
  const wide = useWide();
  const { view, picked, picker } = useViews(VIEWS, wide === false ? "above-bar" : "bottom-right");
  const [tries, setTries] = useState(0);
  const failed = view === "error" && !tries;
  const bare = view === "empty" || view === "loading" || failed;

  return (
    <>
      <RecordCrmScreen
        key={`${view}-${picked}-${tries}`}
        appName="Acme"
        logo={<Logo />}
        companies={bare ? undefined : COMPANIES}
        people={bare ? undefined : PEOPLE}
        deals={bare ? undefined : DEALS}
        emails={bare ? undefined : EMAILS}
        notes={bare ? undefined : NOTES}
        tasks={bare ? undefined : TASKS}
        comments={bare ? undefined : COMMENTS}
        events={bare ? undefined : EVENTS}
        fields={FIELDS}
        marks={MARKS}
        views={view === "filter" ? FILTERED : SAVED}
        members={MEMBERS}
        me={ME}
        links={links}
        footer={
          <button type="button" onClick={() => toast("Your invite window opens here", { id: "crm-demo" })} className="flex w-full h-10 items-center gap-2 px-[18px] text-ink focus-ring-inset hover:bg-hover">
            <UserPlusIcon size={14} className="text-ink-2" />
            Invite team members
          </button>
        }
        now={NOW}
        loading={view === "loading"}
        error={failed ? "The server took too long to answer." : undefined}
        onRetry={() => setTries(1)}
        defaultPlace={PLACES[view]}
        defaultPanel={PANELS[view]}
        onCreate={() => later()}
        onUpdate={async (object, ids, change) => {
          await later();
          /* This one fails on purpose, so you can see the change go back. */
          if (ids.includes("co-kitebridge") && change.values && "owner" in change.values) return { error: "Only Amara can hand this company over." };
        }}
        onDelete={() => later()}
        onRestore={() => later()}
        onViewSave={() => later()}
        onViewDelete={() => later()}
        onEmailSend={() => later()}
        onNoteSave={() => later()}
        onNoteDelete={() => later()}
        onTaskSave={() => later()}
        onTaskDelete={() => later()}
        onCommentAdd={() => later()}
        onNavigate={(href) => toast("This page is yours to add", { id: "crm-demo", description: href })}
        onSignOut={() => toast("You would be signed out now", { id: "crm-demo" })}
      />
      {picker}
    </>
  );
}

export default function RecordCrmScreenPreview() {
  return (
    <Asked>
      <RecordCrmScreenDemo />
    </Asked>
  );
}
