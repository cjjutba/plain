"use client";

import { APP_NAME } from "@/components/docs/samples/account";
import { SignUpScreen } from "@/components/screens/sign-up-screen";

import { AROUND, checkCode, later, SIGN_IN, useGo } from "./shared";

export default function SignUpDemo() {
  const go = useGo();
  return (
    <SignUpScreen
      appName={APP_NAME}
      onSignUp={async ({ email }) => {
        await later();
        if (email === "jo@acme.dev") return { field: "email", message: "That email has an account. Sign in instead." };
      }}
      onProvider={() => later(1200)}
      onVerify={checkCode}
      onResend={() => later()}
      onDone={() => go("/welcome")}
      signInHref={SIGN_IN}
      {...AROUND}
    />
  );
}
