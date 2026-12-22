"use client";

import { OnboardingScreen } from "@/components/screens/onboarding-screen";

import { Fresh, later, useGo } from "./shared";

function OnboardingDemo() {
  const go = useGo();
  return (
    <OnboardingScreen
      onCheck={async (slug) => {
        await later(400);
        return slug !== "acme";
      }}
      onCreate={() => later()}
      onUse={() => later(500)}
      onImport={() => later(1200)}
      onDone={() => go("/overview")}
      onSignOut={() => go("/sign-in")}
    />
  );
}

export default function OnboardingScreenPreview() {
  return (
    <Fresh>
      <OnboardingDemo />
    </Fresh>
  );
}
