"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

import type { Issue } from "@/components/blocks/issue-table";
import { IssueDetailScreen } from "@/components/screens/issue-detail-screen";
import { StatusScreen } from "@/components/screens/status-screen";
import { toast } from "@/components/ui/toast";

import { SHELL } from "../samples/shell";
import { COMMENTS, HISTORY, ISSUE, ME, TASKS } from "../samples/work";
import { Fresh, later, search, useGo } from "./shared";
import { saveComment, store } from "./store";

function IssueDetailDemo() {
  const id = useSearchParams().get("id") ?? "PLN-142";
  const go = useGo();
  /* Read once, so a save here does not hand the screen a new issue. */
  const [issue] = useState(() => store.issues.find((i) => i.id === id));
  const [history] = useState(() => (id === "PLN-142" && store.comments === COMMENTS ? HISTORY : store.comments.filter((c) => c.issue === id)));
  if (!issue) return <StatusScreen title="This issue does not exist" homeHref="/issues" homeLabel="Go to the issues" onNavigate={go} />;

  const save = (part: Partial<Issue>) => {
    store.issues = store.issues.map((i) => (i.id === id ? { ...i, ...part } : i));
  };
  return (
    <IssueDetailScreen
      defaultIssue={{
        id,
        title: issue.title,
        text: issue.text,
        /* The list knows less about an issue than its page does. The rest is the sample's. */
        fields: ISSUE.fields
          .filter((f) => id === "PLN-142" || !["due", "created"].includes(f.id))
          .map((f) => (f.id === "status" ? { ...f, value: issue.status } : f.id === "assignee" ? { ...f, value: issue.assignee } : f)),
      }}
      defaultTasks={id === "PLN-142" ? TASKS : []}
      defaultHistory={history}
      me={ME}
      onFieldChange={async (field, value) => {
        await later(400);
        if (field === "status" || field === "assignee") save({ [field]: value });
      }}
      onEdit={async (next) => {
        await later(600);
        save(next);
      }}
      onTaskAdd={async (title) => {
        await later(300);
        return { id: `t${Date.now()}`, title };
      }}
      onTaskChange={() => later(300)}
      onComment={(text) => saveComment(id, text)}
      onDelete={async () => {
        await later(600);
        store.issues = store.issues.filter((i) => i.id !== id);
        toast(`${id} is deleted`);
        go("/issues");
      }}
      onNavigate={go}
      onSearch={search}
      shell={SHELL}
    />
  );
}

export default function IssueDetailScreenPreview() {
  return (
    <Suspense>
      <Fresh>
        <IssueDetailDemo />
      </Fresh>
    </Suspense>
  );
}
