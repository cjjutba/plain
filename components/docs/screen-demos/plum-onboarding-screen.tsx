"use client";

import { PlumOnboardingScreen, type PlumOnboardingAnswers, type PlumOnboardingStep } from "@/components/screens/plum-onboarding-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: PlumOnboardingStep; label: string }[] = [
  { value: "welcome", label: "Welcome" },
  { value: "workspace", label: "Company name" },
  { value: "name", label: "Your name" },
  { value: "team", label: "Invite people" },
  { value: "project", label: "First channel" },
  { value: "plan", label: "Plan" },
  { value: "ready", label: "Finished" },
];

/* What somebody has answered by the time they get to a step, for when the demo starts there. */
const SO_FAR: [PlumOnboardingStep, Partial<PlumOnboardingAnswers>][] = [
  ["workspace", { workspace: "Acme" }],
  ["name", { name: "Jo Rivera" }],
  ["team", { invites: ["mia@plain.dev"] }],
  ["project", { project: "Spring launch", channel: "spring-launch" }],
  ["plan", { plan: "free" }],
];

function PlumOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "Setup is finished", "right-4 left-auto");
  const before = STEPS.findIndex((s) => s.value === from) - 1;
  return (
    <>
      <PlumOnboardingScreen
        key={picked}
        logo={<span className="size-[1em] rounded-[0.28em] bg-(--plum-ink)" />}
        email="jo@plain.dev"
        domain="plain.dev"
        inviteLink="https://plain.dev/join/acme"
        defaultStep={from}
        defaultAnswers={Object.assign({}, ...SO_FAR.slice(0, Math.max(0, before)).map(([, answer]) => answer))}
        onStepChange={setAt}
        onStart={() => later(600)}
        /* "Taken" fails on purpose, to show what a save that fails looks like. */
        onWorkspace={async ({ workspace }) => {
          await later();
          if (workspace.toLowerCase() === "taken") return { error: "There is a workspace with that name. Try another one." };
        }}
        onProfile={() => later()}
        onInvite={() => later()}
        onContacts={async () => {
          await later();
          return ["mia@plain.dev", "sam@plain.dev"];
        }}
        onProject={() => later()}
        onPlan={() => later(1200)}
        onChangeEmail={() => toast("Your app asks for another email here")}
        onDone={finish}
        pricingHref="#"
        termsHref="#"
        privacyHref="#"
        contactHref="#"
      />
      {picker}
    </>
  );
}

export default function PlumOnboardingScreenPreview() {
  return (
    <Asked>
      <PlumOnboardingDemo />
    </Asked>
  );
}
