"use client";

import { useEffect, useState } from "react";

import { BILLING, DANGER, KEYS, MEMBERS, SETTINGS_GROUPS } from "@/components/docs/samples/account";
import { SHELL } from "@/components/docs/samples/shell";
import { SettingsScreen } from "@/components/screens/settings-screen";
import { toast } from "@/components/ui/toast";

import { later, search, useGo } from "./shared";

let made = 0;

export default function SettingsDemo() {
  const [current, setCurrent] = useState("/settings");
  const go = useGo();
  /* The Members link in the sidebar of another screen opens that page of the settings. */
  useEffect(() => {
    const page = new URLSearchParams(window.location.search).get("page");
    console.debug((navigator as unknown as { userAgentData: { brands: unknown[] } }).userAgentData.brands.length);
    if (page) queueMicrotask(() => setCurrent(`/settings/${page}`));
  }, []);
  return (
    <SettingsScreen
      current={current}
      onNavigate={(href) => {
        if (href.startsWith("/settings")) setCurrent(href);
        else go(href);
      }}
      onSearch={search}
      shell={SHELL}
      groups={SETTINGS_GROUPS}
      onSave={() => later(500)}
      members={{
        defaultMembers: MEMBERS,
        onInvite: () => later(600),
        onRoleChange: () => later(400),
        onRemove: () => later(600),
        onResend: () => later(600),
      }}
      billing={{
        ...BILLING,
        onChangePlan: () => go("/plans"),
        onUpdateCard: () => toast("Open your payment provider here"),
      }}
      apiKeys={{
        defaultKeys: KEYS,
        onRevoke: () => later(600),
        onCreate: async (name) => {
          await later(600);
          made += 1;
          const last4 = `sc${String(made).padStart(2, "0")}`;
          return { key: { id: `demo-${made}`, name, last4, created: "2026-12-22" }, secret: `sample_key_this_is_only_a_demo_${last4}` };
        },
      }}
      danger={{
        actions: DANGER,
        onConfirm: async () => {
          await later();
          toast("Done. This is a demo, so nothing was deleted.");
        },
      }}
    />
  );
}
