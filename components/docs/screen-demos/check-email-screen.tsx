"use client";

import { useRouter } from "next/navigation";

import { CheckEmailScreen } from "@/components/screens/check-email-screen";

import { AROUND, later } from "./shared";

export default function CheckEmailDemo() {
  const router = useRouter();
  return (
    <CheckEmailScreen email="you@gmail.com" onResend={() => later()} onChangeEmail={() => router.push("/view/email-sign-in-screen")} {...AROUND} />
  );
}
