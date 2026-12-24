"use client";

import { DeckOnboardingScreen, type DeckOnboardingStep } from "@/components/screens/deck-onboarding-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, search, useSteps } from "./shared";

const STEPS: { value: DeckOnboardingStep; label: string }[] = [
  { value: "start", label: "Where you are" },
  { value: "places", label: "Where you sell" },
  { value: "products", label: "What you sell" },
  { value: "ready", label: "Guide is ready" },
  { value: "guide", label: "Setup guide" },
  { value: "name", label: "Name your store" },
  { value: "plan", label: "Pick a plan" },
  { value: "done", label: "Ready to sell" },
];

/* What the first steps would have answered, for a demo that starts later on. */
const PICKS = { start: ["new"], places: ["online", "site", "social"], products: ["own", "digital"] };
const LATER: DeckOnboardingStep[] = ["guide", "name", "plan", "done"];

/* In the top bar, between the name and the search, which is empty at every width. */
const IN_THE_BAR = "top-3 bottom-auto left-[116px] z-40 [&_button]:w-[138px] max-[22.4rem]:left-[80px] max-[22.4rem]:[&_button]:w-[108px]";

function DeckOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "Setup is finished", IN_THE_BAR);
  return (
    <>
      <DeckOnboardingScreen
        key={picked}
        logo={<span className="size-[1em] rounded-[0.28em] bg-white" />}
        defaultStep={from}
        defaultAnswers={LATER.includes(from) ? { picks: PICKS, storeName: from === "done" ? "Acme" : "" } : undefined}
        onStepChange={setAt}
        trialEnds="January 11"
        helpHref="#"
        onAnswers={() => later()}
        onStoreName={async (name) => {
          await later();
          /* "Plain" is taken on purpose, to show the error. */
          if (name.toLowerCase() === "plain") return { error: "That name is taken. Try another one." };
        }}
        onPlan={() => later(1200)}
        onTask={() => later(1100)}
        onTaskDone={() => later(400)}
        onDone={finish}
        onNavigate={() => toast("Your app opens that page")}
        onSearch={search}
        onNotifications={() => toast("Open your notifications here")}
      />
      {picker}
    </>
  );
}

export default function DeckOnboardingScreenPreview() {
  return (
    <Asked>
      <DeckOnboardingDemo />
    </Asked>
  );
}
