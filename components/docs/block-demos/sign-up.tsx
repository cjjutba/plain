"use client";

import { SignUp } from "@/components/blocks/sign-up";
import { APP_NAME } from "@/components/docs/samples/account";

import { InMiddle, later } from "./shared";

export default function SignUpPreview() {
  return (
    <InMiddle className="max-w-[400px]">
      <SignUp
        appName={APP_NAME}
        description="Free for up to 3 people. No card needed."
        onSignUp={async ({ email }) => {
          await later();
          return { field: "email", message: `${email} already has an account. Sign in instead.` };
        }}
        onProvider={() => later(1500)}
        signInHref="#"
        termsHref="#"
        privacyHref="#"
      />
    </InMiddle>
  );
}
