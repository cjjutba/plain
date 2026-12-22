"use client";

import { SignInScreen } from "@/components/screens/sign-in-screen";

import { AROUND, checkCode, FORGOT, later, SIGN_UP, useGo } from "./shared";

export default function SignInDemo() {
  const go = useGo();
  return (
    <SignInScreen
      onSignIn={() => later()}
      onProvider={() => later(1200)}
      onVerify={checkCode}
      onResend={() => later()}
      onDone={() => go("/overview")}
      forgotHref={FORGOT}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}
