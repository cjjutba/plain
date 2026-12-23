"use client";

import { useEffect, useRef, useState } from "react";

import { ChatComposer } from "@/components/blocks/chat-composer";

import { MODELS } from "../samples/home";
import { InMiddle } from "./shared";

function ChatComposerDemo() {
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ChatComposer
      busy={busy}
      models={MODELS}
      prompts={["Summarise this week", "Draft a release note", "Find overdue issues"]}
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
