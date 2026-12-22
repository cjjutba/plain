"use client";

import { SettingsGroup } from "@/components/blocks/settings-group";

import { later, OnPage } from "./shared";

export default function SettingsGroupPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <SettingsGroup onSave={() => later(500)} />
    </OnPage>
  );
}
