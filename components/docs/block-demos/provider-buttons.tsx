"use client";

import { ProviderButtons } from "@/components/blocks/provider-buttons";

import { InMiddle, later } from "./shared";

export default function ProviderButtonsPreview() {
  return (
    <InMiddle className="max-w-[360px]">
      <ProviderButtons
        providers={["google", "apple", "microsoft", "github", "gitlab", "passkey", "sso", "email"]}
        onProvider={async (provider) => {
          await later();
          if (provider === "sso") return "No company sign in is set up for this demo.";
        }}
      />
    </InMiddle>
  );
}
