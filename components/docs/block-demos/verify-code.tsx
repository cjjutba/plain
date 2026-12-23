"use client";

import { VerifyCode } from "@/components/blocks/verify-code";
import { toast } from "@/components/ui/toast";

import { InMiddle, later } from "./shared";

export default function VerifyCodePreview() {
  return (
    <InMiddle className="max-w-[400px]">
      <VerifyCode
        email="you@company.com"
        onVerify={async (code) => {
          await later();
          if (code !== "123456") return "That code is wrong. In this demo it is 123456.";
        }}
        onResend={() => later()}
        onChangeEmail={() => toast("Go back to the email step here")}
      />
    </InMiddle>
  );
}
