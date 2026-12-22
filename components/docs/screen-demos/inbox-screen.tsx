"use client";

import { InboxScreen, ITEMS } from "@/components/screens/inbox-screen";

import { Fresh, later, search, useGo, useWide } from "./shared";

let inbox = ITEMS;

function InboxDemo() {
  const wide = useWide();
  const go = useGo();
  return (
    <InboxScreen
      key={String(wide)}
      defaultItems={inbox}
      defaultOpenId={wide ? "7" : null}
      onChange={(next) => {
        inbox = next;
      }}
      onReply={async (item, text) => {
        await later(400);
        const reply = { id: `r${Date.now()}`, who: "Jo Rivera", text, time: "Just now" };
        inbox = inbox.map((i) => (i.id === item ? { ...i, thread: [...(i.thread ?? []), reply] } : i));
      }}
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
