"use client";

import { WaveAuthScreen, type WaveAuthStep } from "@/components/screens/wave-auth-screen";
import { PlainMark } from "@/components/site/logo";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: WaveAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "sso", label: "SSO" },
  { value: "code", label: "Authenticator code" },
  { value: "another-way", label: "Another way" },
  { value: "text-code", label: "Text code" },
  { value: "backup-code", label: "Backup code" },
  { value: "sign-up", label: "Sign up" },
  { value: "verify", label: "Verify email" },
  { value: "verified", label: "Email verified" },
  { value: "reset", label: "Reset" },
  { value: "sent", label: "Link sent" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password changed" },
];

/* The steps that are about an account that is already known. */
const KNOWN = ["verify", "verified", "sent", "new-password"];

function WaveAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true);
  return (
    <>
      <WaveAuthScreen
        key={picked}
        logo={<PlainMark className="size-[1em]" />}
        defaultStep={from}
        defaultEmail={KNOWN.includes(from) ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "Incorrect email or password.";
          return { twoStep: true };
        }}
        onCode={({ code, method }) =>
          method === "backup" ? later().then(() => (code.length < 8 ? "That backup code does not work." : undefined)) : checkCode(code)
        }
        onSendCode={() => later()}
        onSignUp={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onSso={async () => {
          await later();
          return "No company login is set up in this demo.";
        }}
        onProvider={() => later(1200)}
        onDone={finish}
        mailHref="#"
        homeHref="#"
        termsHref="#"
        privacyHref="#"
      />
      {picker}
    </>
  );
}

export default function WaveAuthScreenPreview() {
  return (
    <Asked>
      <WaveAuthDemo />
    </Asked>
  );
}
