"use client";

import { useEffect, useRef, useState } from "react";

import { AgentSteps } from "@/components/blocks/agent-steps";
import { ApprovalCard } from "@/components/blocks/approval-card";
import { ChatComposer } from "@/components/blocks/chat-composer";
import { type ChatMessage, ChatThread } from "@/components/blocks/chat-thread";

import { APPROVAL, MODELS } from "../samples/home";
import { later, STEPS } from "./shared";

const REPLY =
  "This is a demo, so there is no model behind it. In your app this text comes from your server, a few words at a time.\n\nScroll up while it writes and the page stays where you are. The arrow takes you back to the end.";

export default function ChatThreadDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "a", role: "user", text: "Northwind has not paid INV-0040. What happened?" },
    {
      id: "b",
      role: "assistant",
      before: <AgentSteps steps={STEPS} seconds={8} />,
      text: "Their card was declined on December 10, so the invoice is 12 days late. I wrote a reminder that asks for a new card. It goes to sam@northwind.dev.",
    },
    { id: "c", role: "user", text: "Good. Send it." },
    { id: "d", role: "assistant", before: <ApprovalCard {...APPROVAL} onDecide={() => later(600)} />, text: "" },
  ]);
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  function stop() {
    clearInterval(timer.current);
    setBusy(false);
  }

  function reply(before: ChatMessage[]) {
    clearInterval(timer.current);
    const id = `r${Date.now()}`;
    const words = REPLY.split(" ");
    let n = 0;
    setMessages(before);
    setBusy(true);
    timer.current = setInterval(() => {
      n += 1;
      /* The first beats are the wait for an answer. */
      if (n < 10) return;
      setMessages([...before, { id, role: "assistant", text: words.slice(0, n - 9).join(" ") }]);
      if (n - 9 >= words.length) stop();
    }, 70);
  }

  return (
    <div className="h-dvh bg-page">
      <ChatThread
        messages={messages}
        busy={busy}
        onRetry={() => reply(messages.at(-1)?.role === "user" ? messages : messages.slice(0, -1))}
      >
        <ChatComposer
          models={MODELS}
          placeholder="Reply"
          busy={busy}
          onStop={stop}
          onSend={({ text, files }) => reply([...messages, { id: `u${Date.now()}`, role: "user", text, files }])}
        />
      </ChatThread>
    </div>
  );
}
