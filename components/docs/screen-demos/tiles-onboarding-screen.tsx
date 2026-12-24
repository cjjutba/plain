"use client";

import { TilesOnboardingScreen, type TilesOnboardingAnswers, type TilesOnboardingStep } from "@/components/screens/tiles-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: TilesOnboardingStep; label: string }[] = [
  { value: "platform", label: "Where to begin" },
  { value: "about", label: "About you" },
  { value: "source", label: "How you heard" },
  { value: "role", label: "Who you are" },
  { value: "uses", label: "What to make" },
  { value: "plan", label: "Plan" },
  { value: "setup", label: "Setting up" },
  { value: "tour", label: "Studio: tour" },
  { value: "sharing", label: "Studio: sharing" },
  { value: "agent-type", label: "Agents: kind" },
  { value: "agent-use", label: "Agents: job" },
  { value: "agent", label: "Agents: name" },
  { value: "done", label: "All set" },
];

/* What was answered before the step the demo starts on. */
function answered(from: TilesOnboardingStep): Partial<TilesOnboardingAnswers> {
  const at = STEPS.findIndex((step) => step.value === from);
  return {
    ...(from.startsWith("agent") && { platform: "agents" }),
    ...(at > 1 && { name: "Jo Rivera", ofAge: true }),
    ...(at > 2 && { source: "friends" }),
    ...(at > 3 && { role: "creator" }),
    ...(at > 4 && { uses: ["images-film", "read-aloud", "podcasts"] }),
  };
}

function TilesOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "Setup is finished");
  return (
    <>
      <TilesOnboardingScreen
        key={picked}
        logo={<span className="size-[0.9em] rounded-[0.3em] border-[0.22em] border-current" />}
        defaultStep={from}
        defaultAnswers={answered(from)}
        onStepChange={setAt}
        /* The name "error" is not saved, to show what a failed save looks like. */
        onSave={async ({ name }, step) => {
          await later(350);
          if (step === "about" && name.toLowerCase() === "error") return { error: "That name could not be saved. Try another one." };
        }}
        /* The Enterprise plan has nobody to talk to in this demo, so it fails. */
        onPlan={async (plan) => {
          await later();
          if (plan === "enterprise") return { error: "Nobody is there to talk to in this demo. Pick another plan." };
        }}
        onSetup={() => later(3200)}
        onCreateAgent={() => later()}
        onDone={finish}
        plansHref="#"
        termsHref="#"
      />
      {picker}
    </>
  );
}

export default function TilesOnboardingScreenPreview() {
  return (
    <Asked>
      <TilesOnboardingDemo />
    </Asked>
  );
}
