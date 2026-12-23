"use client";

import { PeachOnboardingScreen, type PeachOnboardingAnswers, type PeachOnboardingStep } from "@/components/screens/peach-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: PeachOnboardingStep; label: string }[] = [
  { value: "welcome", label: "Welcome" },
  { value: "name", label: "Your name" },
  { value: "company", label: "Your company" },
  { value: "goal", label: "What to do first" },
  { value: "connect", label: "Connect email" },
  { value: "capture", label: "Extension" },
  { value: "invite", label: "Invite people" },
  { value: "trial", label: "Trial" },
  { value: "ready", label: "Setting up" },
];

/* What was answered before the step the demo starts on. */
function answered(from: PeachOnboardingStep): Partial<PeachOnboardingAnswers> {
  const at = STEPS.findIndex((step) => step.value === from);
  return {
    ...(at > 1 && { firstName: "Jo", lastName: "Rivera" }),
    ...(at > 2 && { company: "Acme", companyType: "Startup", companySize: "10 to 49", seats: "5 to 9" }),
    ...(at > 3 && { goal: "partner" }),
    ...(at > 5 && { connected: [{ provider: "google", email: "jo@plain.dev" }] }),
    ...(at > 7 && { invites: ["sam@plain.dev", "lee@plain.dev"], trial: true }),
  };
}

function PeachOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "Setup is finished", "left-auto right-4 max-md:top-4 max-md:bottom-auto");
  return (
    <>
      <PeachOnboardingScreen
        key={picked}
        logo={<span className="size-2.5 rotate-45 rounded-[2px] bg-current" />}
        email="jo@plain.dev"
        defaultStep={from}
        defaultAnswers={answered(from)}
        onStepChange={setAt}
        onName={() => later(400)}
        onCompany={() => later(500)}
        onGoal={() => later(400)}
        onConnect={async () => {
          await later(1200);
          return { email: "jo@plain.dev" };
        }}
        onExtension={() => later(600)}
        /* taken@plain.dev has a workspace already, to show the error. */
        onInvite={async (emails) => {
          await later();
          if (emails.includes("taken@plain.dev")) return { error: "taken@plain.dev is in another space. Remove it to go on." };
        }}
        onTrial={() => later()}
        onSetup={() => later(2800)}
        onDone={finish}
        signOutHref="#"
      />
      {picker}
    </>
  );
}

export default function PeachOnboardingScreenPreview() {
  return (
    <Asked>
      <PeachOnboardingDemo />
    </Asked>
  );
}
