"use client";

import { IssuesScreen } from "@/components/screens/issues-screen";

import { SHELL } from "../samples/shell";
import { ME } from "../samples/work";
import { Fresh, later, search, useGo, useWide } from "./shared";
import { createIssue, saveComment, store } from "./store";

function IssuesDemo() {
  const wide = useWide();
  const go = useGo();
  return (
    <IssuesScreen
      key={String(wide)}
      defaultIssues={store.issues}
      defaultComments={store.comments}
      me={ME}
      defaultOpenId={wide ? "PLN-142" : null}
      onCreate={createIssue}
      onUpdate={() => later(300)}
      onDelete={() => later(300)}
      onRestore={() => later(300)}
      onChange={(next) => {
        store.issues = next;
      }}
      onComment={saveComment}
      onNavigate={go}
      onSearch={search}
      shell={SHELL}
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
