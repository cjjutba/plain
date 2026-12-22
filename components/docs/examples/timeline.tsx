"use client"

import { useState } from "react"

import { PackageCheckIcon } from "@/components/icons/package-check"
import { ReceiptIcon } from "@/components/icons/receipt"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { TruckIcon } from "@/components/icons/truck"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

export function OrderStatus() {
  return (
    <Timeline aria-label="Order 8412" className="max-w-sm">
      <TimelineItem>
        <TimelineDot tone="ok">
          <PackageCheckIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Delivered</TimelineTitle>
          <TimelineTime dateTime="2026-12-22T11:20">Dec 22, 11:20</TimelineTime>
          <TimelineDescription>Left with the front desk. Signed by M. Chen.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot>
          <TruckIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Out for delivery</TimelineTitle>
          <TimelineTime dateTime="2026-12-22T08:05">Dec 22, 08:05</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot tone="warn">
          <TriangleAlertIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Delayed by weather</TimelineTitle>
          <TimelineTime dateTime="2026-12-21T19:40">Dec 21, 19:40</TimelineTime>
          <TimelineDescription>The depot in Rotterdam closed early. New date is Dec 22.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot tone="danger">
          <ReceiptIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Payment failed, then retried</TimelineTitle>
          <TimelineTime dateTime="2026-12-20T16:12">Dec 20, 16:12</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>Order placed</TimelineTitle>
          <TimelineTime dateTime="2026-12-20T16:02">Dec 20, 16:02</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}

export function IssueActivity() {
  return (
    <Timeline aria-label="Activity on PLN-139" className="max-w-sm">
      <TimelineItem>
        <TimelineDot tone="brand" />
        <TimelineContent>
          <TimelineTitle>Tomas Rivera approved the changes</TimelineTitle>
          <TimelineTime dateTime="2026-12-22T15:10">Dec 22, 15:10</TimelineTime>
          <TimelineDescription>Looks good. Merge when CI is green.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>
            Maya Chen moved this to <Badge>In review</Badge>
          </TimelineTitle>
          <TimelineTime dateTime="2026-12-22T13:48">Dec 22, 13:48</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>
            Priya Nair set the priority to <Badge variant="danger">Urgent</Badge>
          </TimelineTitle>
          <TimelineTime dateTime="2026-12-21T09:30">Dec 21, 09:30</TimelineTime>
          <TimelineDescription>Three customers reported missing retries this week.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>Maya Chen opened this issue</TimelineTitle>
          <TimelineTime dateTime="2026-12-18T10:02">Dec 18, 10:02</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}

export function ShowOlder() {
  const events = [
    { id: "e6", title: "Deployed v2.14.0 to production", at: "Dec 22, 14:02", iso: "2026-12-22T14:02", tone: "ok" },
    { id: "e5", title: "Rolled back to v2.13.2", at: "Dec 19, 09:15", iso: "2026-12-19T09:15", tone: "warn" },
    { id: "e4", title: "Deploy of v2.13.3 failed", at: "Dec 19, 09:04", iso: "2026-12-19T09:04", tone: "danger" },
    { id: "e3", title: "Deployed v2.13.2 to production", at: "Dec 16, 16:40", iso: "2026-12-16T16:40", tone: "ok" },
    { id: "e2", title: "Deployed v2.13.1 to production", at: "Dec 12, 11:25", iso: "2026-12-12T11:25", tone: "ok" },
    { id: "e1", title: "Deployed v2.13.0 to production", at: "Dec 09, 10:00", iso: "2026-12-09T10:00", tone: "ok" },
  ] as const
  const [all, setAll] = useState(false)
  const shown = all ? events : events.slice(0, 3)

  return (
    <div className="grid w-full max-w-sm gap-4">
      <Timeline aria-label="Deploy history">
        {shown.map((event) => (
          <TimelineItem key={event.id}>
            <TimelineDot tone={event.tone} />
            <TimelineContent>
              <TimelineTitle>{event.title}</TimelineTitle>
              <TimelineTime dateTime={event.iso}>{event.at}</TimelineTime>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
      {!all && (
        <Button size="sm" variant="ghost" className="justify-self-start" onClick={() => setAll(true)}>
          Show {events.length - 3} older
        </Button>
      )}
    </div>
  )
}
