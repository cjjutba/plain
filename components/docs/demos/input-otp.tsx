"use client";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useState } from "react";

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOtpDemo() {
  const [code, setCode] = useState("204");
  return (
    <div className="grid justify-items-center gap-3">
      <Label htmlFor="otp-code">Enter the 6 digit code</Label>
      <InputOTP id="otp-code" maxLength={6} pattern={REGEXP_ONLY_DIGITS} value={code} onChange={setCode}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-[13px] text-ink-2">We sent it to sam@acme.co.</p>
    </div>
  );
}
