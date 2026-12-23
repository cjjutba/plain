"use client";

import { GridAuthScreen, type GridAuthStep } from "@/components/screens/grid-auth-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: GridAuthStep; label: string }[] = [
  { value: "sign-in", label: "Sign in" },
  { value: "sso", label: "Sign in with SSO" },
  { value: "sign-up", label: "Sign up" },
  { value: "reset", label: "Reset password" },
  { value: "sent", label: "Check your email" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
];

function GridAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS);
  return (
    <>
      <GridAuthScreen
        key={picked}
        logo={
          <span className="grid size-8 place-items-center bg-ink">
            <span className="size-3 bg-page" />
          </span>
        }
        defaultStep={from}
        defaultEmail={from === "sent" || from === "new-password" ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onSignIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "That email and password don't match";
        }}
        onSignUp={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onSso={async () => {
          await later();
          return "No company sign in is set up in this demo";
        }}
        onProvider={() => later(1200)}
        onDone={finish}
        supportEmail="help@plain.dev"
        homeHref="#"
        termsHref="#"
        privacyHref="#"
      />
      {picker}
    </>
  );
}

export default function GridAuthScreenPreview() {
  return (
    <Asked>
      <GridAuthDemo />
    </Asked>
  );
}
