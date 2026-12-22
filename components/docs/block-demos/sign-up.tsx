"use client";

import { SignUp } from "@/components/blocks/sign-up";

import { InMiddle, later } from "./shared";

export default function SignUpPreview() {
  return (
    <InMiddle className="max-w-[400px]">
      <SignUp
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
