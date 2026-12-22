"use client";

import { AskScreen } from "@/components/screens/ask-screen";

import { search, useGo } from "./shared";
import { store } from "./store";

export default function AskDemo() {
  const go = useGo();
  return (
    <AskScreen
      onNavigate={go}
      onSearch={search}
      onSend={({ text, files }) => {
        store.asked = text || files.map((f) => f.name).join(", ");
        go("/ask/new");
      }}
    />
  );
}
