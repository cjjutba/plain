"use client";

import { SlidesOnboardingScreen, type SlidesOnboardingStep } from "@/components/screens/slides-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: SlidesOnboardingStep; label: string }[] = [
  { value: "workspace", label: "Workspace" },
  { value: "team", label: "Team" },
  { value: "create", label: "What for" },
  { value: "plan", label: "Plan" },
  { value: "start", label: "First deck" },
  { value: "setup", label: "Setting up" },
  { value: "ready", label: "Ready" },
];

/** A mark that is nobody's: two sheets, one on the other. */
const mark = (
  <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
    <path d="M3 3h13v4H7v9H3z" opacity={0.45} />
    <path d="M9 9h12v12H9z" />
  </svg>
);

function SlidesOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "Acme is ready", "left-auto right-4");

  return (
    <>
      {/* "Plain" is taken as a workspace name. Everything else works. */}
      <SlidesOnboardingScreen
        key={picked}
        logo={mark}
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

export default function SlidesOnboardingScreenPreview() {
  return (
    <Asked>
      <SlidesOnboardingDemo />
    </Asked>
  );
}
