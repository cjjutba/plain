"use client";

import { ApiKeys } from "@/components/blocks/api-keys";
import { KEYS } from "@/components/docs/samples/account";

import { later, OnPage } from "./shared";

let made = 0;

export default function ApiKeysPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <ApiKeys
        defaultKeys={KEYS}
        onCreate={async (name) => {
          await later(600);
          made += 1;
          const last4 = `de${String(made).padStart(2, "0")}`;
          return { key: { id: `demo-${made}`, name, last4, created: "2026-12-22" }, secret: `sample_key_this_is_only_a_demo_${last4}` };
        }}
        onRevoke={() => later(600)}
      />
    </OnPage>
  );
}
