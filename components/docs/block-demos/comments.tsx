"use client";

import { Comments } from "@/components/blocks/comments";

import { later, OnPage } from "./shared";

export default function CommentsPreview() {
  return (
    <OnPage className="max-w-[640px]">
      <Comments onSend={() => later(500)} />
    </OnPage>
  );
}
