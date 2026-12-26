"use client";

import { PlainMark } from "@/components/blocks/plain-mark";
import { SlidesOnboardingScreen, type SlidesOnboardingStep } from "@/components/screens/slides-onboarding-screen";

import { later, useSteps } from "./shared";

const STEPS: { value: SlidesOnboardingStep; label: string }[] = [
  { value: "workspace", label: "Workspace" },
  { value: "team", label: "Team" },
  { value: "create", label: "What for" },
  { value: "plan", label: "Plan" },
  { value: "start", label: "First deck" },
  { value: "setup", label: "Setting up" },
  { value: "ready", label: "Ready" },
];

export default function SlidesOnboardingScreenPreview() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "Acme is ready", "left-auto right-4");

  return (
    <>
      {/* "Plain" is taken as a workspace name. Everything else works. */}
      <SlidesOnboardingScreen
        key={picked}
        logo={<PlainMark className="size-6" />}
        defaultStep={from}
        defaultAnswers={from === "workspace" ? undefined : { workspace: "Acme" }}
        onStepChange={setAt}
        onWorkspace={async (name) => {
          await later();
          if (name.toLowerCase() === "plain") return { error: "That name is taken. Try another one." };
        }}
        onTeam={() => later(500)}
        onKinds={() => later(500)}
        onPlan={() => later(1200)}
        onStart={() => later(500)}
        onSetup={() => later(4200)}
        onDone={finish}
      />
      {picker}
    </>
  );
}
