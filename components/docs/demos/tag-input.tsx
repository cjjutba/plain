"use client";

import { useState } from "react";

import { Label } from "@/components/ui/label";
import { TagInput } from "@/components/ui/tag-input";

export default function TagInputDemo() {
  const [tags, setTags] = useState(["design", "billing"]);
  return (
    <div className="grid w-full max-w-[300px] gap-1.5">
      <Label htmlFor="tag-input-labels">Labels</Label>
      <TagInput id="tag-input-labels" value={tags} onValueChange={setTags} max={5} placeholder="Add a label" />
      <p className="text-[13px] text-ink-2">
        Enter or a comma adds one. {tags.length} of 5 used.
      </p>
    </div>
  );
}
