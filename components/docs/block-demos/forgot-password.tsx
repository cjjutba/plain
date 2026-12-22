"use client";

import { ForgotPassword } from "@/components/blocks/forgot-password";
import { toast } from "@/components/ui/toast";

import { InMiddle, later } from "./shared";

export default function ForgotPasswordPreview() {
  return (
    <InMiddle className="max-w-[400px]">
      <ForgotPassword
        onSend={async () => {
          await later();
          toast("Show Check your email here");
        }}
        signInHref="#"
      />
    </InMiddle>
  );
}
