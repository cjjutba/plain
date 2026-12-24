"use client";

import { SkyAuthScreen, type SkyAuthStep } from "@/components/screens/sky-auth-screen";
import { PlainMark } from "@/components/site/logo";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: SkyAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "password", label: "Password" },
  { value: "two-step", label: "Two step code" },
  { value: "sso", label: "SSO" },
  { value: "sign-up", label: "Sign up" },
  { value: "sign-up-password", label: "Choose a password" },
  { value: "verify", label: "Verify email" },
  { value: "reset", label: "Reset password" },
  { value: "reset-sent", label: "Reset link sent" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
  { value: "done", label: "Signed in" },
];

const WITH_EMAIL: SkyAuthStep[] = ["password", "sign-up-password", "verify", "reset-sent", "new-password"];

function SkyAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS);
  return (
    <>
      <SkyAuthScreen
        key={picked}
        logo={<PlainMark className="size-[1.15em]" />}
        defaultStep={from}
        defaultEmail={WITH_EMAIL.includes(from) ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onLogIn={async ({ email, password }) => {
          await later();
          if (password.length < 8) return "That email and password don't match";
          /* This one has two step codes turned on. */
          if (email === "jo@plain.dev") return { twoStep: true };
        }}
        onSignUp={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onCode={checkCode}
        onSso={async () => {
          await later();
          return "No company login is set up in this demo";
        }}
        onProvider={() => later(1200)}
        /* The last step ends on its own. Opened by its address, it is there to look at, so it stays. */
        onDone={picked === 0 && from === "done" ? undefined : finish}
        homeHref="#"
        termsHref="#"
        privacyHref="#"
        supportHref="#"
      />
      {picker}
    </>
  );
}

export default function SkyAuthScreenPreview() {
  return (
    <Asked>
      <SkyAuthDemo />
    </Asked>
  );
}
