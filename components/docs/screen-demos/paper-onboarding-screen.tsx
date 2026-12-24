"use client";

import { useState } from "react";

import { PaperOnboardingScreen, type PaperOnboardingStep } from "@/components/screens/paper-onboarding-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: PaperOnboardingStep; label: string }[] = [
  { value: "profile", label: "Profile" },
  { value: "use", label: "What for" },
  { value: "company", label: "With others" },
  { value: "interests", label: "Interests" },
  { value: "workspace", label: "Workspace" },
  { value: "invite", label: "Invite" },
  { value: "plan", label: "Plan" },
  { value: "app", label: "Desktop app" },
];

const LANGUAGES = [
  { label: "English (US)", value: "en" },
  { label: "Deutsch", value: "de" },
  { label: "Español", value: "es" },
  { label: "Filipino", value: "fil" },
];

function PaperOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "Your workspace is ready", "max-sm:absolute lg:left-48");
  const [language, setLanguage] = useState("en");

  return (
    <div className="relative">
      {/* "Plain" is taken as a workspace name, and the card 4000 0000 0000 0002 is declined. Everything else works. */}
      <PaperOnboardingScreen
        key={picked}
        logo={<span className="size-[1em] rounded-[0.28em] bg-ink" />}
        defaultStep={from}
        defaultAnswers={from === "profile" ? undefined : { name: "Jo Rivera" }}
        domain="plain.dev"
        termsHref="#"
        privacyHref="#"
        languages={LANGUAGES}
        language={language}
        onLanguageChange={setLanguage}
        onStepChange={setAt}
        onProfile={() => later()}
        onInterests={() => later()}
        onWorkspace={async ({ name }) => {
          await later(1400);
          if (name.toLowerCase() === "plain") return { error: "That name is taken. Try another one." };
        }}
        onInvite={() => later()}
        onInviteLink={async () => {
          await later(500);
          return "https://plain.dev/join/acme";
        }}
        onPlan={async (plan, payment) => {
          await later(1400);
          if (plan === "trial" && payment?.card?.number === "4000000000000002") return { error: "Your bank declined this card. Try another one." };
        }}
        onGetApp={() => later(500)}
        onFinish={() => later(1400)}
        onCancel={() => toast("Your app closes the setup here")}
        onDone={finish}
      />
      {/* Someone stands in the left corner, so the menu stands beside them on a wide window. On a phone it lies in the space under the step. */}
      {picker}
    </div>
  );
}

export default function PaperOnboardingScreenPreview() {
  return (
    <Asked>
      <PaperOnboardingDemo />
    </Asked>
  );
}
