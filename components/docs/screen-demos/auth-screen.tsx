"use client";

import { AuthScreen, type AuthStep } from "@/components/screens/auth-screen";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: AuthStep; label: string }[] = [
  { value: "sign-in", label: "Sign in" },
  { value: "password", label: "Password" },
  { value: "sign-up", label: "Sign up" },
  { value: "join", label: "Sign up, email" },
  { value: "code", label: "Code by email" },
  { value: "reset", label: "Reset password" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
];

/* A password under eight characters is the wrong one here, to show what that looks like. */
function AuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, false, "You are signed in", "max-sm:right-auto max-sm:left-14");
  return (
    <>
      <AuthScreen
        key={picked}
        appName="Plain"
        defaultStep={from}
        defaultEmail={from === "code" || from === "password" || from === "new-password" ? "jo@plain.dev" : ""}
        uses={[
          { id: "work", label: "Work with a team", tag: "Pro" },
          { id: "personal", label: "Something of my own", tag: "Free" },
        ]}
        defaultAccount={from === "join" ? { name: "Acme", use: "work" } : undefined}
        onStepChange={setAt}
        onPassword={async ({ password }) => {
          await later();
          if (password.length < 8) return "The email or the password is wrong.";
        }}
        onSignUp={() => later()}
        onSendCode={() => later()}
        onCheckCode={checkCode}
        onNewPassword={() => later()}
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

export default function AuthScreenPreview() {
  return (
    <Asked>
      <AuthDemo />
    </Asked>
  );
}
