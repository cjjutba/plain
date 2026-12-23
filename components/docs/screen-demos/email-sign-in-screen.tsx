"use client";

import { APP_NAME } from "@/components/docs/samples/account";
import { EmailSignInScreen } from "@/components/screens/email-sign-in-screen";

import { AROUND, checkCode, later, SIGN_UP, useGo } from "./shared";

export default function EmailSignInDemo() {
  const go = useGo();
  return (
    <EmailSignInScreen
      appName={APP_NAME}
      onEmail={() => later()}
      onProvider={() => later(1200)}
      onVerify={checkCode}
      onDone={() => go("/overview")}
      signUpHref={SIGN_UP}
      {...AROUND}
    />
  );
}
