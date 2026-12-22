"use client";

import { SplitSignInScreen } from "@/components/screens/split-sign-in-screen";

import { AROUND, FORGOT, later, SIGN_UP, useGo } from "./shared";

export default function SplitSignInDemo() {
  const go = useGo();
  return (
    <SplitSignInScreen
      onSignIn={() => later()}
      onProvider={() => later(1200)}
      onDone={() => go("/overview")}
      forgotHref={FORGOT}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}
