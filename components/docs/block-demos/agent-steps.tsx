"use client";

import { useEffect, useState } from "react";

import { AgentSteps } from "@/components/blocks/agent-steps";
import { Button } from "@/components/ui/button";

import { OnPage, STEPS } from "./shared";

/* Plays the steps one after another, then folds. */
function AgentStepsDemo() {
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (at >= STEPS.length) return;
    const timer = setTimeout(() => setAt(at + 1), 1400);
    return () => clearTimeout(timer);
  }, [at]);
  const steps = STEPS.map((step, n) =>
    n < at ? step : { ...step, state: n === at ? ("running" as const) : ("waiting" as const), output: undefined }
  );
  return (
    <div className="grid gap-6">
      <AgentSteps steps={steps} seconds={4} />
      {at >= STEPS.length && (
        <Button variant="outline" size="sm" className="w-fit" onClick={() => setAt(0)}>
          Play it again
        </Button>
      )}
    </div>
  );
}

export default function AgentStepsPreview() {
  return (
    <OnPage className="max-w-[560px]">
      <AgentStepsDemo />
    </OnPage>
  );
}
