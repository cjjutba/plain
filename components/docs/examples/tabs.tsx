"use client"

import { useState } from "react"

import { BellIcon } from "@/components/icons/bell"
import { ShieldIcon } from "@/components/icons/shield"
import { UserIcon } from "@/components/icons/user"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ProjectSections() {
  return (
    <Tabs defaultValue="issues" className="w-full max-w-md">
      <TabsList variant="line" className="w-full">
        <TabsTrigger value="issues">
          Issues
          <Badge>12</Badge>
        </TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="reports" disabled>
          Reports
        </TabsTrigger>
      </TabsList>
      <TabsContent value="issues">
        <ul className="divide-y divide-line-soft">
          <li className="flex h-row items-center gap-3">
            <span className="font-mono text-[13px] text-ink-3">ENG-482</span>
            Fix webhook retries
          </li>
          <li className="flex h-row items-center gap-3">
            <span className="font-mono text-[13px] text-ink-3">ENG-479</span>
            Export invoices as CSV
          </li>
          <li className="flex h-row items-center gap-3">
            <span className="font-mono text-[13px] text-ink-3">ENG-475</span>
            Slow dashboard on large teams
          </li>
        </ul>
      </TabsContent>
      <TabsContent value="activity" className="text-ink-2">
        Ana closed ENG-471 an hour ago. Jo commented on ENG-479 yesterday.
      </TabsContent>
    </Tabs>
  )
}

export function BillingPeriod() {
  const [period, setPeriod] = useState("monthly")

  return (
    <Tabs value={period} onValueChange={setPeriod} className="w-full max-w-xs items-center">
      <TabsList variant="segmented">
        <TabsTrigger value="monthly">Monthly</TabsTrigger>
        <TabsTrigger value="yearly">Yearly</TabsTrigger>
      </TabsList>
      <TabsContent value="monthly" className="text-center">
        <p className="text-[28px] font-semibold tabular-nums">$12</p>
        <p className="text-ink-2">per seat each month</p>
      </TabsContent>
      <TabsContent value="yearly" className="text-center">
        <p className="text-[28px] font-semibold tabular-nums">$120</p>
        <p className="text-ink-2">per seat each year, 2 months free</p>
      </TabsContent>
    </Tabs>
  )
}

export function VerticalSettings() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md">
      <TabsList className="w-36">
        <TabsTrigger value="profile" className="justify-start">
          <UserIcon />
          Profile
        </TabsTrigger>
        <TabsTrigger value="notifications" className="justify-start">
          <BellIcon />
          Notifications
        </TabsTrigger>
        <TabsTrigger value="security" className="justify-start">
          <ShieldIcon />
          Security
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="text-ink-2">
        Your name, photo and the email we use for receipts.
      </TabsContent>
      <TabsContent value="notifications" className="text-ink-2">
        Choose what lands in your inbox and what stays in the app.
      </TabsContent>
      <TabsContent value="security" className="text-ink-2">
        Change your password and sign out of other devices.
      </TabsContent>
    </Tabs>
  )
}
