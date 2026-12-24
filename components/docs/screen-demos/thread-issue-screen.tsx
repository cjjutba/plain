"use client";

import { useState } from "react";

import { ThreadIssueScreen, type ThreadIssuePanel, type ThreadIssueView } from "@/components/screens/thread-issue-screen";
import { toast } from "@/components/ui/toast";

import { ACCOUNT, CLOSED, ISSUES, LABELS, LINKS, ME, MILESTONES, NOW, PEOPLE, PROJECTS, PULLS, REPLIES, REPOS, SHORTCUTS, TABS, TEMPLATE, TYPES } from "../samples/thread-issue-screen";
import { Asked, later, useViews } from "./shared";

const VIEWS = [
  { value: "main", label: "Main" },
  { value: "labels", label: "Pick labels" },
  { value: "close", label: "Close with a reason" },
  { value: "preview", label: "Preview a comment" },
  { value: "edit", label: "Edit a comment" },
  { value: "closed", label: "Closed and locked" },
  { value: "new", label: "New issue" },
  { value: "sub-issue", label: "New sub-issue" },
  { value: "list", label: "All issues" },
  { value: "selected", label: "Many selected" },
  { value: "nothing", label: "Nothing matches" },
  { value: "empty", label: "No issues yet" },
  { value: "loading", label: "Loading" },
  { value: "error", label: "Did not load" },
];

const PAGES: Record<string, ThreadIssueView> = { new: "new", list: "list", selected: "list", nothing: "list", empty: "list" };
const PANELS = ["labels", "close", "preview", "edit", "sub-issue", "selected"];
/** The comment the preview view starts with. */
const DRAFT = `Merged. A few things for the **4.2** notes:

1. A label is sent *once*, also when the printer is slow
2. The till says so when a printer does not wake up

\`\`\`ts
await wake(port)
await port.write(label)
\`\`\`

Thanks @linhdao for the twenty labels on every printer :tada:`;

function Stamp() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden>
      <rect width="32" height="32" rx="16" className="fill-ink" />
      <path d="M10 9h12v14l-3-2-3 2-3-2-3 2Z" className="fill-page" />
      <path d="M13 13h6M13 16.5h6" className="stroke-ink" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ThreadIssueScreenDemo() {
  const { view, picked, picker } = useViews(VIEWS, "bottom-right");
  const [tries, setTries] = useState(0);
  const failed = view === "error" && !tries;
  const issues = view === "empty" || view === "loading" || failed ? undefined : view === "closed" ? CLOSED : ISSUES;

  return (
    <>
      <ThreadIssueScreen
        key={`${view}-${picked}-${tries}`}
        issues={issues}
        me={ME}
        people={PEOPLE}
        labels={LABELS}
        milestones={MILESTONES}
        types={TYPES}
        projects={PROJECTS}
        pulls={PULLS}
        savedReplies={REPLIES}
        template={TEMPLATE}
        owner="acme"
        repo="pressroom"
        repos={REPOS}
        tabs={TABS}
        shortcuts={SHORTCUTS}
        links={LINKS}
        accountLinks={ACCOUNT}
        logo={<Stamp />}
        now={NOW}
        loading={view === "loading"}
        error={failed ? "The server took too long to answer." : undefined}
        onRetry={() => setTries((n) => n + 1)}
        defaultView={PAGES[view] ?? "issue"}
        defaultIssue={PAGES[view] ? undefined : view === "closed" ? "i468" : "i482"}
        defaultPanel={PANELS.includes(view) ? (view as ThreadIssuePanel) : undefined}
        defaultQuery={view === "nothing" ? 'is:issue state:open label:usb author:priyan "green light"' : undefined}
        defaultDraft={view === "preview" ? DRAFT : undefined}
        onNavigate={(href) => toast(`Your app opens ${href} here`)}
        onCreateIssue={() => later()}
        /* This one fails on purpose: the milestone 5.0 cannot be set, so the screen takes it back and says why. */
        onUpdateIssue={async (id, changes) => {
          await later(500);
          if (changes.milestone === "5.0") return { error: "5.0 is closed for new issues." };
        }}
        onDeleteIssue={() => later()}
        onCreateComment={() => later(500)}
        onUpdateComment={() => later(500)}
        onDeleteComment={() => later(500)}
        onReact={() => later(300)}
        onUpload={async (file) => {
          await later(1200);
          return URL.createObjectURL(file);
        }}
      />
      {picker}
    </>
  );
}

export default function ThreadIssueScreenPreview() {
  return (
    <Asked>
      <ThreadIssueScreenDemo />
    </Asked>
  );
}
