"use client";

import { Comments } from "@/components/blocks/comments";

import { CONVERSATION, ME } from "../samples/work";
import { later, OnPage } from "./shared";

export default function CommentsPreview() {
  return (
    <OnPage className="max-w-[640px]">
      <Comments defaultItems={CONVERSATION} me={ME} onSend={() => later(500)} />
    </OnPage>
  );
}
