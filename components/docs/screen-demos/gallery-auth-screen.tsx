"use client";

import { GalleryAuthScreen, type GalleryAuthStep } from "@/components/screens/gallery-auth-screen";

import { Asked, later, useSteps } from "./shared";

const STEPS: { value: GalleryAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "sign-up", label: "Sign up" },
  { value: "create-password", label: "Choose a password" },
  { value: "name", label: "Name" },
  { value: "age", label: "Age" },
  { value: "interests", label: "Interests" },
  { value: "done", label: "Signed up" },
  { value: "reset", label: "Reset password" },
  { value: "sent", label: "Check your inbox" },
  { value: "new-password", label: "New password" },
  { value: "changed", label: "Password updated" },
];

/* A password under eight characters is the wrong one here, to show what that looks like. */
function GalleryAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true);
  return (
    <>
      <GalleryAuthScreen
        key={picked}
        defaultStep={from}
        defaultEmail={from === "create-password" || from === "sent" || from === "new-password" ? "jo@plain.dev" : ""}
        onStepChange={setAt}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "That email and password don't match";
        }}
        onSignUp={() => later()}
        onProfile={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onDone={finish}
        homeHref="#"
        contactHref="#"
        termsHref="#"
        privacyHref="#"
      />
      {picker}
    </>
  );
}

export default function GalleryAuthScreenPreview() {
  return (
    <Asked>
      <GalleryAuthDemo />
    </Asked>
  );
}
