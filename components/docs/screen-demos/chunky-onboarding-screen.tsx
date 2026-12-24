"use client";

import { useRef } from "react";

import { ChunkyOnboardingScreen, type ChunkyOnboardingStep } from "@/components/screens/chunky-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: ChunkyOnboardingStep; label: string }[] = [
  { value: "subject", label: "Subject" },
  { value: "hello", label: "Hello" },
  { value: "ready", label: "Ready" },
  { value: "source", label: "How they heard" },
  { value: "reason", label: "Why" },
  { value: "level", label: "What they know" },
  { value: "promise", label: "What they get" },
  { value: "goal", label: "Daily goal" },
  { value: "reminder", label: "Reminder" },
  { value: "start", label: "Where to start" },
  { value: "saving", label: "Saving" },
  { value: "done", label: "Done" },
];

function ChunkyOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "Setup is finished", "max-sm:top-9 max-sm:right-4 max-sm:bottom-auto max-sm:left-auto");
  const tries = useRef(0);
  const asks = useRef(0);
  return (
    <>
      <ChunkyOnboardingScreen
        key={picked}
        logo={<span className="size-[0.9em] rounded-[0.3em] bg-(--face)" />}
        homeHref="#"
        defaultStep={from}
        defaultAnswers={from === "subject" ? undefined : { subject: "es" }}
        onStepChange={setAt}
        languages={[
          { value: "en", label: "English" },
          { value: "es", label: "Español" },
          { value: "fil", label: "Filipino" },
        ]}
        onAnswer={async (answers, step) => {
          await later(step === "subject" ? 900 : 350);
          /* Math fails on purpose, to show the message on the first page. */
          if (step === "subject" && answers.subject === "math") return { error: "Math is full in this demo. Pick another one." };
        }}
        onReminders={async () => {
          await later(500);
          /* Fails the first time on purpose, as when the browser has them switched off. */
          if (asks.current++ === 0) return { error: "Your browser has reminders off. Turn them on and try again, or choose Not now." };
        }}
        onFinish={async (answers) => {
          await later(2200);
          /* "See where I stand" fails the first time on purpose, to show the message while it saves. */
          if (answers.start === "check" && tries.current++ === 0) return { error: "Your course was not saved. Your answers are still here." };
        }}
        onDone={finish}
      />
      {picker}
    </>
  );
}

export default function ChunkyOnboardingScreenPreview() {
  return (
    <Asked>
      <ChunkyOnboardingDemo />
    </Asked>
  );
}
