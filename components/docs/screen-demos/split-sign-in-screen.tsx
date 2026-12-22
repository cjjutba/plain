"use client";

import { APP_NAME, NEWS } from "@/components/docs/samples/account";
import { SplitSignInScreen } from "@/components/screens/split-sign-in-screen";

import { AROUND, FORGOT, later, SIGN_UP, useGo } from "./shared";

export default function SplitSignInDemo() {
  const go = useGo();
  return (
    <SplitSignInScreen
      appName={APP_NAME}
      news={NEWS}
      onSignIn={() => later()}
      onProvider={() => later(1200)}
      onDone={() => go("/overview")}
      forgotHref={FORGOT}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}
