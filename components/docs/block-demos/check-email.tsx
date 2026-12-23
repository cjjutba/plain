"use client";

import { CheckEmail } from "@/components/blocks/check-email";
import { toast } from "@/components/ui/toast";

import { InMiddle, later } from "./shared";

export default function CheckEmailPreview() {
  return (
    <InMiddle className="max-w-[400px]">
      <CheckEmail email="you@gmail.com" expires="It works for 15 minutes." onResend={() => later()} onChangeEmail={() => toast("Go back to the email step here")} />
    </InMiddle>
  );
}
