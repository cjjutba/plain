"use client";

import { LimeOnboardingScreen, type LimeOnboardingStep } from "@/components/screens/lime-onboarding-screen";
import { toast } from "@/components/ui/toast";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: LimeOnboardingStep; label: string }[] = [
  { value: "confirmed", label: "Email works" },
  { value: "account-type", label: "Account type" },
  { value: "country", label: "Country" },
  { value: "features", label: "What the account does" },
  { value: "phone", label: "Phone number" },
  { value: "code", label: "Code" },
  { value: "method", label: "Another way" },
  { value: "about", label: "About you" },
  { value: "address", label: "Find an address" },
  { value: "address-form", label: "Address" },
  { value: "occupation", label: "Work" },
  { value: "opening", label: "Opening the account" },
  { value: "done", label: "Ready to go" },
];

/* Made up, so a search always has something to show. */
const STREETS = ["Example Street", "Sample Avenue", "Placeholder Road", "Test Lane"];

/* On a phone it stands between the mark and the name of the part, so the cross stays free. */
const IN_THE_HEADER = "max-sm:top-[30px] max-sm:bottom-auto max-sm:left-[50px] max-sm:[&_button]:w-[80px] max-sm:[&_button]:px-2.5 max-[22.4rem]:[&_button]:w-[52px]";

function LimeOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true, "The account is open", IN_THE_HEADER);
  const past = (step: LimeOnboardingStep) => STEPS.findIndex((s) => s.value === from) > STEPS.findIndex((s) => s.value === step);
  return (
    <>
      <LimeOnboardingScreen
        key={picked}
        logo={<span className="size-[0.85em] rounded-full border-[0.24em] border-current" />}
        defaultStep={from}
        /* A step in the middle starts with what came before it. */
        defaultAnswers={{
          ...(past("account-type") && { accountType: "personal" }),
          ...(past("country") && { country: "US", region: "California" }),
          ...(past("phone") && { phone: { country: "US", dial: "1", number: "5550100199" } }),
          ...(past("about") && { firstName: "Jo", lastName: "Rivera", birthday: "1995-02-14" }),
          ...(past("address-form") && { address: { line: "100 Example Street", city: "Springfield", postcode: "12345" } }),
          ...(past("occupation") && { occupation: "Education" }),
        }}
        onStepChange={setAt}
        onSave={async () => {
          await later(500);
        }}
        /* A number that ends in 0000 cannot get a code, to show that error. */
        onSendCode={async ({ number }) => {
          await later();
          if (number.endsWith("0000")) return { error: "We can't send a code to this number. Try another one." };
        }}
        /* Any code but 123456 is wrong. */
        onCheckCode={async (code) => {
          const error = await checkCode(code);
          if (error) return { error };
        }}
        onSearchAddress={async (query) => {
          await later(400);
          const number = Number.parseInt(query, 10) || 100;
          if (/^zz/i.test(query)) return [];
          return STREETS.map((street, n) => ({ line: `${number + n * 2} ${street}`, city: "Springfield", postcode: `1234${5 + n}` }));
        }}
        onOpen={() => later(3200)}
        onNext={finish}
        onDone={finish}
        onClose={() => toast("Your app saves the answers and leaves here", { id: "lime-close" })}
        homeHref="#"
        policyHref="#"
        countriesHref="#"
        securityHref="#"
        termsHref="#"
        privacyHref="#"
        helpHref="#"
      />
      {picker}
    </>
  );
}

export default function LimeOnboardingScreenPreview() {
  return (
    <Asked>
      <LimeOnboardingDemo />
    </Asked>
  );
}
