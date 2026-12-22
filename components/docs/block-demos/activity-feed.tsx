"use client";

import { ActivityFeed } from "@/components/blocks/activity-feed";

import { ACTIVITY } from "../samples/home";
import { OnPage } from "./shared";

export default function ActivityFeedPreview() {
  return (
    <OnPage className="max-w-[680px]">
      <ActivityFeed items={ACTIVITY} />
    </OnPage>
  );
}
