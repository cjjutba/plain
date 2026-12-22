"use client";

import { useEffect, useState } from "react";

import { SettingsScreen } from "@/components/screens/settings-screen";
import { toast } from "@/components/ui/toast";

import { later, search, useGo } from "./shared";

let made = 0;

export default function SettingsDemo() {
  const [current, setCurrent] = useState("/settings");
  const go = useGo();
  /* The Members link in the sidebar opens that page of the settings. */
  useEffect(() => {
    const page = new URLSearchParams(window.location.search).get("page");
    if (page) queueMicrotask(() => setCurrent(`/settings/${page}`));
  }, []);
  return (
    <SettingsScreen
      current={current}
      onNavigate={(href) => {
        if (href === "/members") setCurrent("/settings/members");
        else if (href.startsWith("/settings")) setCurrent(href);
        else go(href);
      }}
      onSearch={search}
      onSave={() => later(500)}
      members={{
        onInvite: (m) => toast.success("Invite sent", { description: m.email }),
        onResend: () => toast.success("Invite sent again"),
      }}
      billing={{
        onChangePlan: () => go("/plans"),
        onUpdateCard: () => toast("Open your payment provider here"),
      }}
      apiKeys={{
        onCreate: async (name) => {
          await later(600);
          made += 1;
          const last4 = `sc${String(made).padStart(2, "0")}`;
          return { key: { id: `demo-${made}`, name, last4, created: "2026-12-22" }, secret: `sample_key_this_is_only_a_demo_${last4}` };
        },
      }}
      danger={{
        onConfirm: async () => {
          await later();
          toast("Done. This is a demo, so nothing was deleted.");
        },
      }}
    />
  );
}
