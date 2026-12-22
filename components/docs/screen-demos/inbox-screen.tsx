"use client";

import { InboxScreen } from "@/components/screens/inbox-screen";

import { INBOX } from "../samples/home";
import { SHELL } from "../samples/shell";
import { Fresh, later, search, useGo, useWide } from "./shared";

let inbox = INBOX;

function InboxDemo() {
  const wide = useWide();
  const go = useGo();
  return (
    <InboxScreen
      key={String(wide)}
      shell={SHELL}
      me="Jo Rivera"
      defaultItems={inbox}
      defaultOpenId={wide ? "7" : null}
      onChange={(next) => {
        inbox = next;
      }}
      onReply={() => later(400)}
      onNavigate={go}
      onSearch={search}
    />
  );
}

export default function InboxScreenPreview() {
  return (
    <Fresh>
      <InboxDemo />
    </Fresh>
  );
}
