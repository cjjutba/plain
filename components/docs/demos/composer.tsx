"use client";

import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer";
import { toast } from "@/components/ui/toast";

export default function ComposerDemo() {
  return (
    <Composer className="max-w-md" onSend={(text) => toast(`Sent: ${text}`)}>
      <ComposerInput placeholder="Write a message" aria-label="Message" />
      <ComposerBar>
        <ComposerSend />
      </ComposerBar>
    </Composer>
  );
}
