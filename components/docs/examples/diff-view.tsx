"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { DiffView, diffStats } from "@/components/ui/diff-view"

export function FromPatch() {
  const [viewed, setViewed] = React.useState(false)
  const patch = `diff --git a/src/limits.ts b/src/limits.ts
--- a/src/limits.ts
+++ b/src/limits.ts
@@ -1,5 +1,6 @@ export const limits = {
 export const limits = {
-  requestsPerMinute: 60,
+  requestsPerMinute: 120,
+  burst: 20,
   uploadBytes: 5_000_000,
   seats: 5,
 }
`
  return (
    <DiffView
      patch={patch}
      collapsed={viewed}
      onCollapsedChange={setViewed}
      headerActions={
        <label className="flex cursor-pointer items-center gap-1.5">
          <Checkbox checked={viewed} onCheckedChange={(value) => setViewed(value === true)} />
          Viewed
        </label>
      }
      className="w-full"
    />
  )
}

export function SideBySide() {
  const before = `create table members (
  id uuid primary key,
  email text not null,
  nickname text,
  role text default 'member',
  joined_at timestamp
);
`
  const after = `create table members (
  id uuid primary key,
  email text not null unique,
  role text not null default 'member',
  joined_at timestamptz default now()
);
`
  return <DiffView name="schema/members.sql" oldText={before} newText={after} view="split" className="w-full" />
}

export function FileList() {
  const files = [
    { name: "prompts/support.txt", before: "Be brief.\nAnswer in the reader's language.\n", after: "Be brief and kind.\nAnswer in the reader's language.\nNever guess a price.\n" },
    { name: "prompts/sales.txt", before: "Ask one question at a time.\n", after: "Ask one question at a time.\n" },
  ]
  return (
    <div className="grid w-full gap-3">
      {files.map((file) => {
        const { additions, deletions } = diffStats({ oldText: file.before, newText: file.after })
        return <DiffView key={file.name} name={file.name} oldText={file.before} newText={file.after} wrap defaultCollapsed={!additions && !deletions} />
      })}
    </div>
  )
}

export function LongLines() {
  const before = Array.from({ length: 60 }, (_, i) => `const step${i} = await run("step-${i}")`).join("\n")
  const after = before.replace('run("step-30")', 'run("step-30", { retries: 3, timeoutMs: 30_000, onRetry: (attempt) => console.log("trying again", attempt) })')
  return <DiffView name="jobs/deploy.ts" oldText={before} newText={after} maxHeight={260} className="w-full" />
}
