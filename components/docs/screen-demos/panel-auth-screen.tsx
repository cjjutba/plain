"use client";

import { PanelAuthScreen, type PanelAuthStep } from "@/components/screens/panel-auth-screen";
import { PlainMark } from "@/components/site/logo";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: PanelAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "password", label: "Password" },
  { value: "sso", label: "Log in with SSO" },
  { value: "sign-up", label: "Sign up" },
  { value: "sign-up-email", label: "Sign up with email" },
  { value: "sent", label: "Check your email" },
  { value: "reset", label: "Reset password" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
];

function PanelAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true);
  return (
    <>
      <PanelAuthScreen
        key={picked}
        logo={<PlainMark className="size-[1.15em]" />}
        defaultStep={from}
        defaultEmail={from === "password" || from === "sent" || from === "new-password" ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "That email and password don't match";
        }}
        onSignUp={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onSso={async () => {
          await later();
          return "No company login is set up in this demo";
        }}
        onProvider={() => later(1200)}
        onDone={finish}
        languages={[
          { value: "en", label: "English" },
          { value: "es", label: "Español" },
          { value: "fil", label: "Filipino" },
        ]}
        homeHref="#"
        contactHref="#"
        termsHref="#"
        privacyHref="#"
      />
      {picker}
    </>
  );
}

export default function PanelAuthScreenPreview() {
  return (
    <Asked>
      <PanelAuthDemo />
    </Asked>
  );
}
