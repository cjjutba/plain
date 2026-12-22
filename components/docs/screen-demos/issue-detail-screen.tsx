"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ISSUE, IssueDetailScreen } from "@/components/screens/issue-detail-screen";
import { COMMENTS, ISSUES } from "@/components/screens/issues-screen";
import { StatusScreen } from "@/components/screens/status-screen";
import { toast } from "@/components/ui/toast";

import { Fresh, later, search, useGo } from "./shared";
import { store } from "./store";

function IssueDetailDemo() {
  const id = useSearchParams().get("id") ?? "PLN-142";
  const go = useGo();
  /* Read once, so a save here does not hand the screen a new issue. */
  const [issue] = useState(() => store.issues.find((i) => i.id === id));
  const [history] = useState(() => (id === "PLN-142" && store.comments === COMMENTS ? undefined : store.comments.filter((c) => c.issue === id)));
  if (!issue) return <StatusScreen title="This issue does not exist" homeHref="/issues" homeLabel="Go to the issues" onNavigate={go} />;

  const save = (part: Partial<(typeof ISSUES)[number]>) => {
    store.issues = store.issues.map((i) => (i.id === id ? { ...i, ...part } : i));
  };
  return (
    <IssueDetailScreen
      issue={{
        id,
        title: issue.title,
        text: issue.text,
        /* The list knows less about an issue than its page does. The rest is the sample's. */
        fields: ISSUE.fields
          .filter((f) => id === "PLN-142" || !["due", "created"].includes(f.id))
          .map((f) => (f.id === "status" ? { ...f, value: issue.status } : f.id === "assignee" ? { ...f, value: issue.assignee } : f)),
      }}
      defaultTasks={id === "PLN-142" ? undefined : []}
      defaultHistory={history}
      onField={async (field, value) => {
        await later(400);
        if (field === "status" || field === "assignee") save({ [field]: value });
      }}
      onEdit={async (next) => {
        await later(600);
        save(next);
      }}
      onComment={async (text) => {
        await later(400);
        store.comments = [...store.comments, { id: `c${Date.now()}`, issue: id, who: "Jo Rivera", text, time: "Just now" }];
      }}
      onDelete={async () => {
        await later(600);
        store.issues = store.issues.filter((i) => i.id !== id);
        toast(`${id} is deleted`);
        go("/issues");
      }}
      onNavigate={go}
      onSearch={search}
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
