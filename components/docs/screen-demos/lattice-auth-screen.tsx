"use client";

import { LatticeAuthScreen, type LatticeAuthStep } from "@/components/screens/lattice-auth-screen";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: LatticeAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "sso", label: "SSO" },
  { value: "sign-up", label: "Sign up" },
  { value: "verify", label: "Verify email" },
  { value: "reset", label: "Forgot password" },
  { value: "sent", label: "Link sent" },
  { value: "new-password", label: "New password" },
  { value: "done", label: "Done" },
];

function LatticeAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS);
  return (
    <>
      <LatticeAuthScreen
        key={picked}
        logo={<span aria-hidden className="block size-[1em] rounded-[0.2em] bg-brand" />}
        defaultStep={from}
        defaultEmail={from === "verify" || from === "sent" || from === "new-password" ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "That email and password don't match";
        }}
        onSignUp={() => later()}
        onVerify={checkCode}
        onResendCode={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onSso={async () => {
          await later();
          return "No company login is set up in this demo";
        }}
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

export default function LatticeAuthScreenPreview() {
  return (
    <Asked>
      <LatticeAuthDemo />
    </Asked>
  );
}
