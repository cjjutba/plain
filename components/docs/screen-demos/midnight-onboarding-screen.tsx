"use client";

import { useState } from "react";

import { MidnightOnboardingScreen, type MidnightAddress, type MidnightOnboardingStep } from "@/components/screens/midnight-onboarding-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: MidnightOnboardingStep; label: string }[] = [
  { value: "country", label: "Country" },
  { value: "type", label: "Legal form" },
  { value: "company", label: "Company" },
  { value: "address", label: "Address" },
  { value: "role", label: "Your part" },
  { value: "activity", label: "What it does" },
  { value: "industry", label: "Industry" },
  { value: "customers", label: "Customers" },
  { value: "volume", label: "Money coming in" },
  { value: "owners", label: "Owners" },
  { value: "documents", label: "Documents" },
  { value: "upload", label: "Upload" },
  { value: "review", label: "Review" },
  { value: "submitted", label: "Sent" },
];

const LANGUAGES = [
  { label: "English (United States)", value: "en-US" },
  { label: "English (United Kingdom)", value: "en-GB" },
];

/* Made up, so a search always has something to show. */
const ENDINGS = ["Studio", "Supplies", "Holdings", "Workshop"];
const STREETS = ["Example Street", "Sample Avenue", "Placeholder Road", "Test Lane"];
const place = (n: number): MidnightAddress => ({ line1: `${100 + n * 12} ${STREETS[n]}`, line2: "", city: "Springfield", postcode: `1234${5 + n}` });

function MidnightOnboardingDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "The application is with us", "max-sm:right-auto max-sm:left-14");
  const [language, setLanguage] = useState("en-US");
  const past = (step: MidnightOnboardingStep) => STEPS.findIndex((s) => s.value === from) > STEPS.findIndex((s) => s.value === step);
  return (
    <>
      <MidnightOnboardingScreen
        key={picked}
        person={{ name: "Jo Rivera", email: "jo@plain.dev" }}
        defaultStep={from}
        /* A step in the middle starts with what came before it. An app can guess the country from the address. */
        defaultApplication={{
          country: "US",
          ...(past("type") && { type: "Private limited company" }),
          ...(past("company") && { company: { name: "Acme Studio", tradeName: "", number: "SAMPLE-1001", founded: "2021-02-18" }, address: place(0) }),
          ...(past("role") && { role: "one-of" }),
          ...(past("activity") && { activity: "We design and build websites for small shops, and look after them for a monthly fee." }),
          ...(past("industry") && { industry: "design" }),
          ...(past("customers") && { customers: ["small", "large"] }),
          ...(past("volume") && { volume: { currency: "USD", from: 10_000, to: 50_000 } }),
          ...(past("owners") && {
            owners: [
              { id: "jo", firstName: "Jo", lastName: "Rivera", alias: "", director: true, shareholder: true, share: 60 },
              { id: "sam", firstName: "Sam", lastName: "Sample", alias: "", director: false, shareholder: true, share: 40 },
            ],
          }),
          ...(past("upload") && { documents: [{ id: "registration", note: "", files: [{ id: "sample", name: "acme-registration.pdf", size: 1_300_000 }] }] }),
        }}
        onStepChange={setAt}
        /* A registration number that ends in 0000 is refused, to show that a save can fail. */
        onSave={async (step, { company }) => {
          await later(500);
          if (step === "company" && company.number.endsWith("0000")) return { error: "This company already has an account. Ask whoever opened it to invite you." };
        }}
        /* zz finds nothing. */
        onSearchCompany={async (query) => {
          await later(500);
          if (/^zz/i.test(query)) return [];
          const name = query.replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
          return ENDINGS.map((ending, n) => ({ name: `${name} ${ending}`, number: `SAMPLE-100${n + 1}`, founded: `20${18 + n}-02-18`, address: place(n) }));
        }}
        onSearchAddress={async (query) => {
          await later(400);
          if (/^zz/i.test(query)) return [];
          const number = Number.parseInt(query, 10) || 100;
          return STREETS.map((_, n) => ({ ...place(n), line1: `${number + n * 2} ${STREETS[n]}` }));
        }}
        onUpload={async ({ onProgress, signal }) => {
          for (let part = 0; part <= 10 && !signal.aborted; part++) {
            onProgress(part / 10);
            await later(120);
          }
        }}
        onRemoveFile={() => later(400)}
        onSubmit={() => later(1600)}
        onDone={finish}
        homeHref="#"
        invitedHref="#"
        termsHref="#"
        privacyHref="#"
        languages={LANGUAGES}
        language={language}
        onLanguageChange={setLanguage}
      />
      {picker}
    </>
  );
}

export default function MidnightOnboardingScreenPreview() {
  return (
    <Asked>
      <MidnightOnboardingDemo />
    </Asked>
  );
}
