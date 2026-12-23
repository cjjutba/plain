"use client";

import { BoardScreen } from "@/components/screens/board-screen";

import { SHELL } from "../samples/shell";
import { ME } from "../samples/work";
import { Fresh, later, search, useGo } from "./shared";
import { createIssue, saveComment, store } from "./store";

function BoardDemo() {
  const go = useGo();
  return (
    <BoardScreen
      defaultIssues={store.issues}
      defaultComments={store.comments}
      me={ME}
      onMove={() => later(300)}
      onCreate={createIssue}
      onUpdate={() => later(300)}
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

export default function BoardScreenPreview() {
  return (
    <Fresh>
      <BoardDemo />
    </Fresh>
  );
}
