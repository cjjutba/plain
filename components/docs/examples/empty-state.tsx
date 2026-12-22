"use client"


import { BellIcon } from "@/components/icons/bell"
import { GitBranchIcon } from "@/components/icons/git-branch"
import { RocketIcon } from "@/components/icons/rocket"
import { SearchIcon } from "@/components/icons/search"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/components/ui/empty-state"

export function NoResults() {
  const query = "invoice 2041"

  return (
    <EmptyState className="max-w-sm">
      <EmptyStateIcon>
        <SearchIcon />
      </EmptyStateIcon>
      <EmptyStateTitle>{`No results for "${query}"`}</EmptyStateTitle>
      <EmptyStateDescription>Check the spelling, or search by customer name or invoice number.</EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="outline">Clear search</Button>
      </EmptyStateActions>
    </EmptyState>
  )
}

export function InCard() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Deploys</CardTitle>
        <CardDescription>Production and preview builds for acme-web.</CardDescription>
      </CardHeader>
      <CardContent>
        <EmptyState className="rounded-xl border border-dashed border-line-strong py-8">
          <EmptyStateIcon>
            <RocketIcon />
          </EmptyStateIcon>
          <EmptyStateTitle>No deploys yet</EmptyStateTitle>
          <EmptyStateDescription>Push to your main branch and the first deploy shows up here.</EmptyStateDescription>
          <EmptyStateActions>
            <Button>
              <GitBranchIcon />
              Connect repository
            </Button>
            <Button variant="ghost">Read the guide</Button>
          </EmptyStateActions>
        </EmptyState>
      </CardContent>
    </Card>
  )
}

export function InPopover() {
  return (
    <div className="w-full max-w-[280px] rounded-xl border border-line bg-surface shadow-pop">
      <div className="flex h-10 items-center gap-2 border-b border-line px-4 text-[13px] font-medium">
        <BellIcon className="size-3.5 text-ink-2" />
        Notifications
      </div>
      <EmptyState className="py-8">
        <EmptyStateTitle>You are all caught up</EmptyStateTitle>
        <EmptyStateDescription>Mentions and assignments show up here.</EmptyStateDescription>
      </EmptyState>
    </div>
  )
}
