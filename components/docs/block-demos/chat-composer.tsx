"use client";

import { useEffect, useRef, useState } from "react";

import { ChatComposer } from "@/components/blocks/chat-composer";

import { InMiddle } from "./shared";

function ChatComposerDemo() {
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ChatComposer
      busy={busy}
      onSend={() => {
        setBusy(true);
        timer.current = setTimeout(() => setBusy(false), 5000);
      }}
      onStop={() => {
        clearTimeout(timer.current);
        setBusy(false);
      }}
    />
  );
}

export default function ChatComposerPreview() {
  return (
    <InMiddle className="max-w-[680px]">
      <ChatComposerDemo />
    </InMiddle>
  );
}
