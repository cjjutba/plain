"use client";

import { InboxIcon } from "@/components/icons/inbox";
import { PlusIcon } from "@/components/icons/plus";
import { Button } from "@/components/ui/button";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";

export default function EmptyStateDemo() {
  return (
    <EmptyState className="max-w-[340px] rounded-(--card-radius) border border-dashed border-line-strong">
      <EmptyStateIcon>
        <InboxIcon />
      </EmptyStateIcon>
      <EmptyStateTitle asChild>
        <h2>No issues yet</h2>
      </EmptyStateTitle>
      <EmptyStateDescription>Issues you create or get assigned show up here.</EmptyStateDescription>
      <EmptyStateActions>
        <Button>
          <PlusIcon />
          New issue
        </Button>
        <Button variant="ghost">Import</Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
