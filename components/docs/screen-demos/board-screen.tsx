"use client";

import { BoardScreen } from "@/components/screens/board-screen";

import { Fresh, later, search, useGo } from "./shared";
import { store } from "./store";

function BoardDemo() {
  const go = useGo();
  return (
    <BoardScreen
      defaultIssues={store.issues}
      defaultComments={store.comments}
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

export default function BoardScreenPreview() {
  return (
    <Fresh>
      <BoardDemo />
    </Fresh>
  );
}
