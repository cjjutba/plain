"use client";

import { ApprovalCard } from "@/components/blocks/approval-card";

import { APPROVAL } from "../samples/home";
import { later, OnPage } from "./shared";

export default function ApprovalCardPreview() {
  return (
    <OnPage className="max-w-[560px]">
      <div className="grid gap-4">
        <ApprovalCard {...APPROVAL} onDecide={() => later(600)} />
        <ApprovalCard
          title="Delete 12 old branches?"
          description="They are merged, and the oldest is from March."
          command="git push origin --delete $(git branch -r --merged main | grep old/)"
          allowLabel="Delete branches"
          denyLabel="Keep them"
          alwaysLabel="Always allow this command"
          destructive
          onDecide={() => later(600)}
        />
      </div>
    </OnPage>
  );
}
