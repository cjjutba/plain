"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ChatScreen, type Turn } from "@/components/screens/chat-screen";

import { MODELS, TURNS } from "../samples/home";
import { SHELL } from "../samples/shell";
import { later, search, useGo } from "./shared";
import { store } from "./store";

const REPLY =
  "This is a demo, so there is no model behind it. In your app this text comes from your server, a few words at a time.\n\nScroll up while it writes and the page stays where you are. The arrow takes you back to the end.";

const SENT = "Sent. I will look at the payment log again when Sam adds a card, and tell you here.";

const KEPT = "I did not send it. The draft is saved in this chat if you want to change it first.";

export default function ChatDemo() {
  const go = useGo();
  const [turns, setTurns] = useState(TURNS);
  const [title, setTitle] = useState("Northwind has not paid INV-0040");
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  function stop() {
    clearInterval(timer.current);
    setBusy(false);
  }

  /* Writes a reply a few words at a time, after a short wait. */
  const reply = useCallback((words: string[], wait: number) => {
    clearInterval(timer.current);
    const id = `r${Date.now()}`;
    let n = 0;
    setBusy(true);
    timer.current = setInterval(() => {
      n += 1;
      if (n < wait) return;
      const turn: Turn = { id, role: "assistant", text: words.slice(0, n - wait + 1).join(" ") };
      setTurns((all) => [...all.filter((t) => t.id !== id), turn]);
      if (n - wait + 1 < words.length) return;
      clearInterval(timer.current);
      setBusy(false);
    }, 60);
  }, []);

  useEffect(() => {
    if (store.asked) {
      const text = store.asked;
      store.asked = "";
      queueMicrotask(() => {
        setTitle(text);
        setTurns([{ id: "first", role: "user", text }]);
        reply(REPLY.split(" "), 12);
      });
    }
    return () => clearInterval(timer.current);
  }, [reply]);

  return (
    <ChatScreen
      shell={SHELL}
      models={MODELS}
      title={title}
      turns={turns}
      busy={busy}
      onNavigate={go}
      onSearch={search}
      onStop={stop}
      onRetry={() => {
        setTurns((all) => (all.at(-1)?.role === "assistant" ? all.slice(0, -1) : all));
        reply(REPLY.split(" "), 12);
      }}
      onSend={({ text, files }) => {
        setTurns((all) => [...all, { id: `u${Date.now()}`, role: "user", text, files }]);
        reply(REPLY.split(" "), 12);
      }}
      onDecide={async (turn, decision) => {
        await later(600);
        setTurns((all) => all.map((t) => (t.id === turn && t.approval ? { ...t, approval: { ...t.approval, decision } } : t)));
        reply((decision === "allowed" ? SENT : KEPT).split(" "), 8);
      }}
    />
  );
}
