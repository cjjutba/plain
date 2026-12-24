"use client";

import { CoralOnboardingScreen, type CoralBank, type CoralOnboardingStep } from "@/components/screens/coral-onboarding-screen";
import { toast } from "@/components/ui/toast";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: CoralOnboardingStep; label: string }[] = [
  { value: "reasons", label: "Why you came" },
  { value: "you", label: "About you" },
  { value: "trial", label: "How the trial works" },
  { value: "plan", label: "Plan" },
  { value: "connect", label: "Connect a bank" },
  { value: "hello", label: "Before the questions" },
  { value: "priorities", label: "What matters most" },
  { value: "order", label: "Put them in order" },
  { value: "connected", label: "Yes or no" },
  { value: "debt", label: "Debts" },
  { value: "insurance", label: "Insurance" },
  { value: "goals", label: "Goals" },
  { value: "monthly", label: "Each month" },
  { value: "building", label: "Getting ready" },
  { value: "done", label: "All set" },
];

/* Made up. The search looks through these. Broken Bank cannot be connected, to show that error. */
const FOUND: CoralBank[] = [
  { id: "example-bank", name: "Example Bank", url: "bank.example.com" },
  { id: "example-business", name: "Example Business", url: "business.example.com" },
  { id: "sample-savings", name: "Sample Savings", url: "savings.example.com" },
  { id: "sample-credit", name: "Sample Credit Union", url: "credit.example.com" },
  { id: "demo-card", name: "Demo Card", url: "card.example.com" },
  { id: "acme-bank", name: "Acme Bank", url: "acme.example.com" },
  { id: "test-trust", name: "Test Trust", url: "trust.example.com" },
  { id: "placeholder-union", name: "Placeholder Union", url: "union.example.com" },
  { id: "broken-bank", name: "Broken Bank", url: "broken.example.com", issue: "Has problems" },
];

const accounts = (bank: string, id = bank) => [
  { id: `${id}-1`, name: "Everyday account", type: "checking", balance: 324050, ending: "0142", bank },
  { id: `${id}-2`, name: "Rainy day savings", type: "savings", balance: 860000, ending: "0177", bank },
  { id: `${id}-3`, name: "Credit card", type: "card", balance: -41230, ending: "0199", bank },
];

function CoralOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "Setup is finished");
  const past = (step: CoralOnboardingStep) => STEPS.findIndex((s) => s.value === from) > STEPS.findIndex((s) => s.value === step);
  return (
    <>
      <CoralOnboardingScreen
        key={picked}
        logo={<span className="size-[0.8em] rounded-full rounded-ee-none bg-current" />}
        defaultStep={from}
        /* A step in the middle starts with what came before it. */
        defaultAnswers={{
          ...(past("reasons") && { reasons: ["overview", "budget"] }),
          ...(past("you") && { name: "Jo Rivera", country: "US", partner: "no", advisor: "no" }),
          ...(past("plan") && { plan: "yearly" }),
          ...(past("connect") && { accounts: accounts("Example Bank", "example-bank") }),
          ...(past("priorities") && { priorities: ["emergency", "holiday", "budget"] }),
          ...(past("connected") && { allConnected: "yes" }),
          ...(past("debt") && { debts: ["cards"] }),
          ...(past("insurance") && { insurance: ["health", "car"] }),
          ...(past("goals") && {
            goals: [
              { id: "emergency", name: "Money for bad days", target: 1000000, monthly: past("monthly") ? 40000 : 0 },
              { id: "holiday", name: "A holiday", target: 240000, monthly: past("monthly") ? 20000 : 0 },
            ],
          }),
        }}
        onStepChange={setAt}
        onSave={() => later(400)}
        onStartTrial={() => later()}
        /* Type "error" to see a search that fails. */
        onSearchBanks={async (query) => {
          await later(600);
          const words = query.toLowerCase();
          if (words === "error") throw new Error("offline");
          return FOUND.filter((bank) => bank.name.toLowerCase().includes(words));
        }}
        onConnect={async (bank) => {
          await later(3600);
          if (bank.id === "broken-bank") return { error: "The bank turned the login down. Check that online banking is on for this account, then try again." };
          return accounts(bank.name, bank.id);
        }}
        onAddAccount={async () => {
          await later();
        }}
        onRemoveAccount={() => later(500)}
        onBuild={() => later(4200)}
        onExit={async () => {
          await later(600);
          toast("Your app saves the answers and leaves here", { id: "coral-exit" });
        }}
        onDone={finish}
      />
      {picker}
    </>
  );
}

export default function CoralOnboardingScreenPreview() {
  return (
    <Asked>
      <CoralOnboardingDemo />
    </Asked>
  );
}
