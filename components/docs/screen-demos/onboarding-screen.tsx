"use client";

import { APP_NAME } from "@/components/docs/samples/account";
import { BugIcon } from "@/components/icons/bug";
import { HeadphonesIcon } from "@/components/icons/headphones";
import { ListChecksIcon } from "@/components/icons/list-checks";
import { RocketIcon } from "@/components/icons/rocket";
import { OnboardingScreen, type Use } from "@/components/screens/onboarding-screen";

import { checkCode, Fresh, later, useGo } from "./shared";

/* What people come here to do. */
const USES: Use[] = [
  { id: "product", title: "Build a product", text: "Projects with a goal, a lead and a date.", icon: <RocketIcon /> },
  { id: "bugs", title: "Track bugs", text: "One list, sorted by how bad it is.", icon: <BugIcon /> },
  { id: "support", title: "Answer customers", text: "Requests in, answers out, nothing lost.", icon: <HeadphonesIcon /> },
  { id: "tasks", title: "Plan our week", text: "A short list for each person.", icon: <ListChecksIcon /> },
];

function OnboardingDemo() {
  const go = useGo();
  return (
    <OnboardingScreen
      appName={APP_NAME}
      email="jo@acme.dev"
      uses={USES}
      domain="acme.app/"
      onVerify={checkCode}
      onResend={() => later()}
      onChangeEmail={() => go("/sign-in")}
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
