"use client";

import { IssuesScreen } from "@/components/screens/issues-screen";

import { Fresh, later, search, useGo, useWide } from "./shared";
import { store } from "./store";

function IssuesDemo() {
  const wide = useWide();
  const go = useGo();
  return (
    <IssuesScreen
      key={String(wide)}
      defaultIssues={store.issues}
      defaultComments={store.comments}
      defaultOpenId={wide ? "PLN-142" : null}
      onChange={(next) => {
        store.issues = next;
      }}
      onComment={async (issue, text) => {
        await later(400);
        store.comments = [...store.comments, { id: `c${Date.now()}`, issue, who: "Jo Rivera", text, time: "Just now" }];
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

export default function IssuesScreenPreview() {
  return (
    <Fresh>
      <IssuesDemo />
    </Fresh>
  );
}
