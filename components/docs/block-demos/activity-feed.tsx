"use client";

import { ActivityFeed } from "@/components/blocks/activity-feed";

import { OnPage } from "./shared";

export default function ActivityFeedPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <ActivityFeed />
    </OnPage>
  );
}
