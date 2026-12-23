"use client"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat"

export function Onboarding() {
  const tips = [
    { title: "Connect your repository", text: "Pick the repo and branch that should deploy to production.", action: "Connect GitHub" },
    { title: "Invite your team", text: "Teammates get access to every project in the workspace.", action: "Invite people" },
    { title: "Add a custom domain", text: "Point a domain at your first deploy and we issue the certificate.", action: "Add domain" },
  ]

  return (
    <Carousel aria-label="Getting started" className="max-w-sm">
      <CarouselContent>
        {tips.map((tip, i) => (
          <CarouselItem key={tip.title} aria-label={`${i + 1} of ${tips.length}`}>
            <div className="flex h-full min-h-[188px] flex-col rounded-card border border-line bg-surface p-5">
              <p className="font-mono text-[12px] text-ink-2">Step {i + 1}</p>
              <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.01em]">{tip.title}</p>
              <p className="mt-1 mb-4 text-[13.5px] text-ink-2">{tip.text}</p>
              <Button size="sm" variant="secondary" className="mt-auto self-start">
                {tip.action}
              </Button>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselDots />
        <CarouselPrevious className="ml-auto" />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}

export function ReleaseNotes() {
  const notes = [
    { version: "2.14", date: "Dec 22", text: "CSV exports keep the currency of each invoice." },
    { version: "2.13", date: "Dec 12", text: "Audit logs filter by person, action and date range." },
    { version: "2.12", date: "Dec 02", text: "Webhooks retry for up to 24 hours with backoff." },
    { version: "2.11", date: "Nov 21", text: "Seats update as soon as an invite is accepted." },
  ]

  return (
    <Carousel aria-label="Release notes" className="max-w-sm">
      <CarouselControls>
        <h3 className="text-[15px] font-semibold">What is new</h3>
        <CarouselPrevious className="ml-auto" />
        <CarouselNext />
      </CarouselControls>
      <CarouselContent>
        {notes.map((note, i) => (
          <CarouselItem key={note.version} aria-label={`${i + 1} of ${notes.length}`}>
            <div className="rounded-card border border-line bg-surface p-5">
              <p className="font-mono text-[12px] text-ink-2">
                v{note.version} · {note.date}
              </p>
              <p className="mt-2 text-[14px] leading-relaxed">{note.text}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}

export function StatsSwipe() {
  return (
    <Carousel aria-label="This week" className="max-w-[240px]">
      <CarouselContent>
        <CarouselItem aria-label="1 of 3">
          <Stat className="rounded-(--card-radius) border border-line bg-surface p-5">
            <StatLabel>Revenue</StatLabel>
            <StatValue>$48,200</StatValue>
            <StatHint>
              <StatDelta trend="up">12.4%</StatDelta>
              vs last week
            </StatHint>
          </Stat>
        </CarouselItem>
        <CarouselItem aria-label="2 of 3">
          <Stat className="rounded-(--card-radius) border border-line bg-surface p-5">
            <StatLabel>Churn</StatLabel>
            <StatValue>2.1%</StatValue>
            <StatHint>
              <StatDelta trend="down" good="down">
                0.4 pts
              </StatDelta>
              vs last week
            </StatHint>
          </Stat>
        </CarouselItem>
        <CarouselItem aria-label="3 of 3">
          <Stat className="rounded-(--card-radius) border border-line bg-surface p-5">
            <StatLabel>Open issues</StatLabel>
            <StatValue>128</StatValue>
            <StatHint>
              <StatDelta trend="flat">No change</StatDelta>
              vs last week
            </StatHint>
          </Stat>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls className="justify-center">
        <CarouselDots />
      </CarouselControls>
    </Carousel>
  )
}
