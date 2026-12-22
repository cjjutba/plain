"use client";

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout";
import { EmailSignIn } from "@/components/blocks/email-sign-in";

import { later } from "./shared";

export default function AuthLayoutPreview() {
  return (
    <AuthLayout title="Sign in to Acme" action={<AuthLink href="#">Help</AuthLink>} homeHref="#" termsHref="#" privacyHref="#">
      <EmailSignIn onEmail={() => later()} signUpHref="#" />
    </AuthLayout>
  );
}
