"use client";

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout";
import { EmailSignIn } from "@/components/blocks/email-sign-in";
import { APP_NAME } from "@/components/docs/samples/account";

import { later } from "./shared";

export default function AuthLayoutPreview() {
  return (
    <AuthLayout title="Sign in to Acme" heading={false} appName={APP_NAME} action={<AuthLink href="#">Help</AuthLink>} homeHref="#" termsHref="#" privacyHref="#">
      <EmailSignIn appName={APP_NAME} onEmail={() => later()} signUpHref="#" />
    </AuthLayout>
  );
}
