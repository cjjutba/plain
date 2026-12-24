import type { Metadata } from "next";

import { SignInArrival } from "@/components/site/account/sign-in";

export const metadata: Metadata = { title: "Sign in", description: "Join Plain or sign in, with Google or a code by email." };

export default function SignInPage() {
  return <SignInArrival />;
}
