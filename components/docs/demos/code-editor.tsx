"use client";

import { useMemo, useState } from "react";

import { CodeEditor, type CodeMark, type CodeSuggestContext } from "@/components/ui/code-editor";

const COLUMNS = [
  ["id", "uuid"],
  ["customer", "text"],
  ["total", "numeric"],
  ["status", "text"],
  ["created_at", "timestamptz"],
] as const;

const QUERY = `-- Unpaid orders, biggest first
select customer, sum(total) as owed
from orders
where status = 'open'
group by customer
order by owed desc
limit 20;`;

function suggest({ word, explicit }: CodeSuggestContext) {
  const typed = word.toLowerCase();
  if (!typed && !explicit) return [];
  return [...COLUMNS, ["orders", "table"] as const]
    .filter(([name]) => name.startsWith(typed) && name !== typed)
    .map(([label, detail]) => ({ label, detail }));
}

export default function CodeEditorDemo() {
  const [value, setValue] = useState(QUERY);
  const [ran, setRan] = useState("Press Control or Command with Enter to run.");

  /* A table that is not there gets a wavy line. */
  const marks = useMemo<CodeMark[]>(
    () =>
      Array.from(value.matchAll(/\b(?:from|join)\s+(\w+)/gi))
        .filter((match) => match[1] !== "orders")
        .map((match) => ({
          from: match.index + match[0].length - match[1]!.length,
          to: match.index + match[0].length,
          message: `There is no table called ${match[1]}.`,
        })),
    [value]
  );

  return (
    <CodeEditor
      className="w-full max-w-[640px]"
      language="sql"
      label="Query"
      value={value}
      onValueChange={setValue}
      marks={marks}
      suggestions={suggest}
      onRun={({ selection }) => {
        if (marks.length) return { error: "The query did not run. Fix the marked problem first." };
        setRan(selection ? `Ran the ${selection.length} selected characters.` : "Ran the whole query.");
      }}
      footer={
        <p aria-live="polite" className="px-3 py-1.5 text-[length:var(--fs-ui)] text-ink-2">
          {ran}
        </p>
      }
    />
  );
}
