"use client";

import { useRouter } from "next/navigation";

import { APP_NAME } from "@/components/docs/samples/account";
import { CheckEmailScreen } from "@/components/screens/check-email-screen";

import { AROUND, later } from "./shared";

export default function CheckEmailDemo() {
  const router = useRouter();
  return (
    <CheckEmailScreen
      appName={APP_NAME}
      email="you@gmail.com"
      expires="It works for 15 minutes."
      onResend={() => later()}
      onChangeEmail={() => router.push("/view/email-sign-in-screen")}
      {...AROUND}
    />
  );
}
