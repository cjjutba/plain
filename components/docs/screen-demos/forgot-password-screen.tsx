"use client";

import { APP_NAME } from "@/components/docs/samples/account";
import { ForgotPasswordScreen } from "@/components/screens/forgot-password-screen";

import { AROUND, later, SIGN_IN } from "./shared";

export default function ForgotPasswordDemo() {
  return <ForgotPasswordScreen appName={APP_NAME} onSend={() => later()} signInHref={SIGN_IN} {...AROUND} />;
}
