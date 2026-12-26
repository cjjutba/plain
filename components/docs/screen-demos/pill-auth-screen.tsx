"use client";

import { PlainMark } from "@/components/blocks/plain-mark";
import { PillAuthScreen, type PillAuthStep } from "@/components/screens/pill-auth-screen";

import { checkCode, later, useSteps } from "./shared";

const STEPS: { value: PillAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "password", label: "Password" },
  { value: "sign-up", label: "Sign up" },
  { value: "create-password", label: "Create a password" },
  { value: "code", label: "Code by email" },
  { value: "profile", label: "Profile" },
  { value: "reset", label: "Reset password" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
];

/* A password under eight characters is the wrong one here, to show what that looks like. */
export default function PillAuthScreenPreview() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS);
  return (
    <>
      <PillAuthScreen
        key={picked}
        logo={<PlainMark small={false} className="size-7" />}
        defaultStep={from}
        defaultEmail={picked && from !== "log-in" && from !== "sign-up" ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "Incorrect email address or password";
        }}
        onSignUp={() => later()}
        onSendCode={() => later()}
        onCheckCode={checkCode}
        onNewPassword={() => later()}
        onProfile={() => later()}
        onProvider={() => later(1200)}
        onDone={finish}
        homeHref="#"
        termsHref="#"
        privacyHref="#"
      />
      {picker}
    </>
  );
}
