"use client";

import { SignIn } from "@/components/blocks/sign-in";
import { APP_NAME } from "@/components/docs/samples/account";

import { InMiddle, later } from "./shared";

export default function SignInPreview() {
  return (
    <InMiddle className="max-w-[384px]">
      <SignIn
        appName={APP_NAME}
        logo={<span className="grid size-10 place-items-center rounded-xl bg-ink text-[15px] font-semibold text-page">A</span>}
        onSignIn={async () => {
          await later();
          return "That email and password don't match.";
        }}
        onProvider={() => later(1500)}
        forgotHref="#"
        signUpHref="#"
      />
    </InMiddle>
  );
}
