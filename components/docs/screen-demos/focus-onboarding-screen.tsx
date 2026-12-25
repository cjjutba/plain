"use client";

import { FocusOnboardingScreen, type FocusOnboardingStep } from "@/components/screens/focus-onboarding-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: FocusOnboardingStep; label: string }[] = [
  { value: "workspace", label: "Workspace" },
  { value: "setting-up", label: "Setting up" },
  { value: "welcome", label: "Welcome" },
  { value: "style", label: "Style" },
  { value: "command", label: "Command keys" },
  { value: "command-try", label: "Command menu" },
  { value: "command-done", label: "Menu tried" },
  { value: "connect", label: "Connect GitHub" },
  { value: "invite", label: "Invite" },
  { value: "updates", label: "Updates" },
  { value: "ready", label: "Ready" },
];

function FocusOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "Setup is finished", "max-sm:absolute max-sm:top-auto max-sm:bottom-3");
  return (
    /* On a phone the menu has a row of its own under the dots, so it never covers the screen. */
    <div className="relative">
      <FocusOnboardingScreen
        key={picked}
        className="max-sm:pb-13"
        email="jo@plain.dev"
        urlPrefix="plain.dev/"
        follow={{ title: "Follow along", text: "Short posts about how it is made", link: "Our blog", href: "#" }}
        defaultStep={from}
        defaultAnswers={from === "workspace" ? undefined : { workspace: { name: "Acme", url: "acme", region: "us" } }}
        onStepChange={setAt}
        onLogOut={() => toast("You would be logged out now")}
        onWorkspace={async ({ url }) => {
          await later();
          /* This address fails on purpose, to show the error. */
          if (url === "plain") return { error: "That address is taken. Try another one." };
        }}
        onSetUp={() => later(2600)}
        onConnect={() => later(1200)}
        onInvite={async (emails) => {
          await later();
          /* This one fails on purpose too. */
          if (emails.includes("jo@plain.dev")) return { error: "jo@plain.dev is you. Take it out and try again." };
        }}
        onUpdates={() => later(500)}
        onDone={async () => {
          await later();
          finish();
        }}
      />
      {picker}
    </div>
  );
}

export default function FocusOnboardingScreenPreview() {
  return (
    <Asked>
      <FocusOnboardingDemo />
    </Asked>
  );
}
