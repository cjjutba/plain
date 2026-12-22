"use client";

import { NotificationPanel } from "@/components/blocks/notification-panel";
import { toast } from "@/components/ui/toast";

import { NOTICES } from "../samples/home";

export default function NotificationPanelPreview() {
  return (
    <div className="min-h-dvh bg-page">
      <div className="flex h-14 items-center justify-between border-b border-line px-4 sm:px-6">
        <span className="text-[15px] font-semibold tracking-[-0.01em]">Acme</span>
        <NotificationPanel
          defaultOpen
          items={NOTICES}
          onRead={() => {}}
          onOpenItem={(item) => toast(`Go to ${item.what ?? item.who}`)}
          onSettings={() => toast("Go to the notification settings")}
        />
      </div>
    </div>
  );
}
