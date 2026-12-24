"use client";

import { CircuitAuthScreen, type CircuitAuthStep } from "@/components/screens/circuit-auth-screen";
import { PlainMark } from "@/components/site/logo";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: CircuitAuthStep; label: string }[] = [
  { value: "log-in", label: "Sign in" },
  { value: "password", label: "Password" },
  { value: "methods", label: "Another method" },
  { value: "code", label: "Code by email" },
  { value: "passkey", label: "Passkey" },
  { value: "sign-up", label: "Sign up" },
  { value: "verify", label: "Verify email" },
  { value: "forgot", label: "Forgot password" },
  { value: "reset-code", label: "Reset code" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
];

function CircuitAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS);
  return (
    <>
      <CircuitAuthScreen
        key={picked}
        logo={<PlainMark className="size-5" />}
        defaultStep={from}
        defaultEmail={from === "log-in" || from === "sign-up" ? "" : "jo@plain.dev"}
        onStepChange={setAt}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "Password is incorrect. Try again, or try another way.";
        }}
        onSignUp={() => later()}
        onSendCode={() => later()}
        onCode={({ code }) => checkCode(code)}
        onNewPassword={() => later()}
        onPasskey={() => later(1200)}
        onProvider={() => later(1200)}
        onDone={finish}
        homeHref="#"
        supportHref="#"
        termsHref="#"
        privacyHref="#"
      />
      {picker}
    </>
  );
}

export default function CircuitAuthScreenPreview() {
  return (
    <Asked>
      <CircuitAuthDemo />
    </Asked>
  );
}
