"use client";

import { PlainMark } from "@/components/blocks/plain-mark";
import { NeonOnboardingScreen, type NeonOnboardingStep } from "@/components/screens/neon-onboarding-screen";

import { later, useSteps } from "./shared";

const STEPS: { value: NeonOnboardingStep; label: string }[] = [
  { value: "birthday", label: "Birthday" },
  { value: "role", label: "About them" },
  { value: "profile", label: "Profile" },
  { value: "genres", label: "Genres" },
  { value: "plan", label: "Plan" },
  { value: "invite", label: "Invite link" },
  { value: "setup", label: "Getting ready" },
  { value: "ready", label: "All set" },
];

export default function NeonOnboardingScreenPreview() {
  const { from, picked, setAt, finish, past, picker } = useSteps(STEPS, true, "Setup is finished");
  return (
    <>
      <NeonOnboardingScreen
        key={picked}
        logo={<PlainMark />}
        defaultStep={from}
        /* The username and the name are a first idea from the app. A step in the middle starts with what came before it. */
        defaultAnswers={{
          username: "quietharbor4821",
          fullName: "Quiet Harbor",
          ...(past("birthday") && { birthday: "1995-02-14" }),
          ...(past("role") && { role: "hobby" }),
          ...(past("profile") && { username: "jorivera", fullName: "Jo Rivera" }),
          ...(past("genres") && { genres: ["Pop", "R&B", "House"] }),
          ...(past("plan") && { plan: "free" }),
        }}
        onStepChange={setAt}
        onSave={() => later(600)}
        /* Every username is free but "plain". Type that one to see the error. */
        onCheckUsername={async (username) => {
          await later(500);
          if (username.toLowerCase() === "plain") return { error: "Somebody has this one already." };
        }}
        onSetup={() => later(4200)}
        onDone={finish}
        privacyHref="#"
        homeHref="#"
      />
      {picker}
    </>
  );
}
