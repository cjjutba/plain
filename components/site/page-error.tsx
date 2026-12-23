"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

import { Message } from "./message";

/** What error.tsx shows. `retry` fetches and draws the failed part again. */
export function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  const digest = error && typeof error === "object" && "digest" in error ? String(error.digest) : undefined;
  return (
    <Message
      code={digest && `Error ${digest}`}
      title="This page did not load."
      text="Something broke on our side. Trying again often fixes it."
      action={
        <Button size="lg" onClick={() => retry()}>
          Try again
        </Button>
      }
    />
  );
}
