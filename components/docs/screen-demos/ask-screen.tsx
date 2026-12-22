"use client";

import { AskScreen } from "@/components/screens/ask-screen";

import { MODELS, PROMPTS, RECENT } from "../samples/home";
import { SHELL } from "../samples/shell";
import { search, useGo } from "./shared";
import { store } from "./store";

export default function AskDemo() {
  const go = useGo();
  return (
    <AskScreen
      shell={SHELL}
      description="It reads your issues, invoices and files, and asks before it changes anything."
      prompts={PROMPTS}
      models={MODELS}
      recent={RECENT}
      onNavigate={go}
      onSearch={search}
      onSend={({ text, files }) => {
        /* The chat demo starts from words alone. */
        store.asked = text || files.map((f) => f.name).join(", ");
        go("/ask/new");
      }}
    />
  );
}
