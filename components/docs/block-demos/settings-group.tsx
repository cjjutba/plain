"use client";

import { SettingsGroup } from "@/components/blocks/settings-group";
import { SETTINGS } from "@/components/docs/samples/account";

import { later, OnPage } from "./shared";

export default function SettingsGroupPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <SettingsGroup title="Workspace" defaultSettings={SETTINGS} onSave={() => later(500)} />
    </OnPage>
  );
}
