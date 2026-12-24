"use client";

import { DialogAuthScreen, type DialogAuthStep } from "@/components/screens/dialog-auth-screen";
import { PlainMark } from "@/components/site/logo";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: DialogAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "password", label: "Password" },
  { value: "method", label: "Second step" },
  { value: "app-code", label: "Authenticator code" },
  { value: "email-code", label: "Code by email" },
  { value: "sign-up", label: "Sign up" },
  { value: "verify", label: "Confirm email" },
  { value: "set-password", label: "Set password" },
  { value: "profile", label: "Set up" },
  { value: "reset-code", label: "Reset code" },
  { value: "new-password", label: "New password" },
  { value: "done", label: "Done" },
];

function DialogAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS);
  return (
    <>
      <DialogAuthScreen
        key={picked}
        logo={<PlainMark small={false} className="size-[1.1em]" />}
        defaultStep={from}
        defaultEmail={from === "log-in" || from === "sign-up" ? "" : "jo@plain.dev"}
        onStepChange={setAt}
        onEmail={() => later(600)}
        onPassword={async ({ password }) => {
          await later();
          if (password.length < 8) return "That email and password don't match";
          return { verify: ["app", "email", "sms"] };
        }}
        onSendCode={() => later()}
        onSecondStep={checkCode}
        onSignUp={() => later()}
        onVerify={(_, code) => checkCode(code)}
        onSetPassword={() => later()}
        onProfile={() => later()}
        onSendReset={() => later()}
        onCheckReset={(_, code) => checkCode(code)}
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

export default function DialogAuthScreenPreview() {
  return (
    <Asked>
      <DialogAuthDemo />
    </Asked>
  );
}
