"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat"

export function Summary() {
  return (
    <div className="grid w-full max-w-xl grid-cols-1 divide-y divide-line rounded-card border border-line bg-surface shadow-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      <Stat className="px-5 py-4">
        <StatLabel>Active users</StatLabel>
        <StatValue>12,480</StatValue>
        <StatHint>
          <StatDelta trend="up">4.1%</StatDelta>
          vs last week
        </StatHint>
      </Stat>
      <Stat className="px-5 py-4">
        <StatLabel>Trial signups</StatLabel>
        <StatValue>318</StatValue>
        <StatHint>
          <StatDelta trend="flat">No change</StatDelta>
          vs last week
        </StatHint>
      </Stat>
      <Stat className="px-5 py-4">
        <StatLabel>Support tickets</StatLabel>
        <StatValue>96</StatValue>
        <StatHint>
          <StatDelta trend="down" good="down">
            18
          </StatDelta>
          vs last week
        </StatHint>
      </Stat>
    </div>
  )
}

export function GoodNews() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3">
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Signups</StatLabel>
        <StatValue>1,204</StatValue>
        <StatHint>
          <StatDelta trend="up">9%</StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Chargebacks</StatLabel>
        <StatValue>14</StatValue>
        <StatHint>
          <StatDelta trend="up" good="down">
            5
          </StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Page load</StatLabel>
        <StatValue>1.8 s</StatValue>
        <StatHint>
          <StatDelta trend="down" good="down">
            0.3 s
          </StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Active seats</StatLabel>
        <StatValue>212</StatValue>
        <StatHint>
          <StatDelta trend="down">7</StatDelta>
          vs last month
        </StatHint>
      </Stat>
    </div>
  )
}

export function Loading() {
  const [loading, setLoading] = useState(false)

  function reload() {
    setLoading(true)
    setTimeout(() => setLoading(false), 1200)
  }

  return (
    <div className="grid w-full max-w-xs gap-3">
      <Stat aria-busy={loading} className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Open pull requests</StatLabel>
        {loading ? <Skeleton className="h-7 w-20" /> : <StatValue>34</StatValue>}
        {loading ? (
          <Skeleton className="h-4 w-36" />
        ) : (
          <StatHint>
            <StatDelta trend="down" good="down">
              6
            </StatDelta>
            since Monday
          </StatHint>
        )}
      </Stat>
      <Button size="sm" variant="secondary" className="justify-self-start" disabled={loading} onClick={reload}>
        Reload
      </Button>
    </div>
  )
}
