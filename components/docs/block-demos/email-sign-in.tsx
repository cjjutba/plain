"use client";

import { EmailSignIn } from "@/components/blocks/email-sign-in";
import { APP_NAME } from "@/components/docs/samples/account";
import { toast } from "@/components/ui/toast";

import { InMiddle, later } from "./shared";

export default function EmailSignInPreview() {
  return (
    <InMiddle className="max-w-[384px]">
      <EmailSignIn
        appName={APP_NAME}
        logo={<span className="grid size-10 place-items-center rounded-xl bg-ink text-[15px] font-semibold text-page">A</span>}
        onEmail={async () => {
          await later();
          toast("Show the code step here");
        }}
        onProvider={() => later(1500)}
        signUpHref="#"
      />
    </InMiddle>
  );
}
