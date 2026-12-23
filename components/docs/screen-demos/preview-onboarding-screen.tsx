"use client";

import { PreviewOnboardingScreen, type PreviewOnboardingAnswers, type PreviewOnboardingStep } from "@/components/screens/preview-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: PreviewOnboardingStep; label: string }[] = [
  { value: "profile", label: "Your profile" },
  { value: "workspace", label: "Create a workspace" },
  { value: "sync", label: "Connect email" },
  { value: "sync-check", label: "Go on without it?" },
  { value: "customize", label: "What it is for" },
  { value: "invite", label: "Invite people" },
  { value: "setup", label: "Setting up" },
  { value: "trial", label: "Trial" },
  { value: "done", label: "Ready" },
];

/* What was answered before the step the demo starts on. */
function answered(from: PreviewOnboardingStep): Partial<PreviewOnboardingAnswers> {
  const at = STEPS.findIndex((step) => step.value === from);
  return {
    ...(at > 0 && { firstName: "Jo", lastName: "Rivera" }),
    ...(at > 1 && { company: "Acme", handle: "acme", country: "Philippines" }),
    ...(at > 4 && { use: "Customer support", work: "Managing accounts" }),
  };
}

function PreviewOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "Setup is finished", "max-sm:top-[62px] sm:right-4 sm:left-auto");
  return (
    <>
      <PreviewOnboardingScreen
        key={picked}
        logo={<span className="size-[1em] rounded-[0.28em] bg-ink" />}
        email="jo@plain.dev"
        defaultStep={from}
        defaultAnswers={answered(from)}
        onStepChange={setAt}
        onProfile={() => later()}
        /* The handle "plain" is taken, to show the error. */
        onCheckHandle={async (handle) => {
          await later(500);
          if (handle === "plain") return { error: "app.plain.dev/plain is taken. Try another one." };
        }}
        onWorkspace={() => later(500)}
        onConnect={() => later(1200)}
        onCustomize={() => later(600)}
        onInvite={() => later()}
        onSetup={() => later(2800)}
        onTrial={() => later()}
        onDone={finish}
        homeHref="#"
        privacyHref="#"
        termsHref="#"
        supportHref="#"
        signOutHref="#"
      />
      {picker}
    </>
  );
}

export default function PreviewOnboardingScreenPreview() {
  return (
    <Asked>
      <PreviewOnboardingDemo />
    </Asked>
  );
}
