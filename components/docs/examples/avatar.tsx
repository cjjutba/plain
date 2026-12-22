"use client"

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export function Presence() {
  const people = [
    { name: "Ana Costa", initials: "AC", photo: "/people/ac.jpg", status: "Online", dot: "bg-ok" },
    { name: "Jo Rivera", initials: "JR", photo: "/people/jr.jpg", status: "In a meeting", dot: "bg-warn" },
    { name: "Sam Okafor", initials: "SO", photo: "/people/so.jpg", status: "Do not disturb", dot: "bg-danger" },
    { name: "Mia Andersson", initials: "MA", photo: "/people/ma.jpg", status: "Offline", dot: "bg-ink-3" },
  ]

  return (
    <ul className="grid w-full max-w-xs gap-3 text-[length:var(--fs-ui)]">
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={person.photo} alt="" />
            <AvatarFallback>{person.initials}</AvatarFallback>
            <AvatarBadge className={person.dot} />
          </Avatar>
          <div className="grid min-w-0 leading-snug">
            <span className="truncate font-medium">{person.name}</span>
            <span className="text-ink-2">{person.status}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Assignees() {
  const assignees = [
    { name: "Ana Costa", initials: "AC", photo: "/people/ac.jpg" },
    { name: "Jo Rivera", initials: "JR", photo: "/people/jr.jpg" },
    { name: "Sam Okafor", initials: "SO", photo: "/people/so.jpg" },
  ]

  return (
    <div className="flex w-full max-w-sm items-center gap-3 text-[length:var(--fs-ui)]">
      <div className="mr-auto grid min-w-0 leading-snug">
        <span className="font-mono text-[12px] text-ink-2">PLN-214</span>
        <span className="truncate font-medium">Fix rounding on invoice totals</span>
      </div>
      <AvatarGroup role="group" aria-label="Assigned to Ana Costa, Jo Rivera, Sam Okafor and 2 more">
        {assignees.map((person) => (
          <Avatar key={person.name} size="sm">
            <AvatarImage src={person.photo} alt={person.name} />
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount className="size-6 text-[10px]">+2</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}

export function ProfileRow() {
  return (
    <Card className="w-full max-w-sm flex-row items-center gap-3 p-4">
      <Avatar size="lg">
        <AvatarImage src="/people/jr.jpg" alt="" />
        <AvatarFallback>JR</AvatarFallback>
        <AvatarBadge className="ring-surface" />
      </Avatar>
      <div className="mr-auto grid min-w-0 leading-snug">
        <span className="truncate font-medium">Jo Rivera</span>
        <span className="truncate text-ink-2">jo@acme.co</span>
      </div>
      <Badge variant="outline">Admin</Badge>
    </Card>
  )
}
