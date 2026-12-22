"use client"

import { useState, type MouseEvent } from "react"

import { BarChartIcon } from "@/components/icons/bar-chart"
import { BugIcon } from "@/components/icons/bug"
import { KanbanIcon } from "@/components/icons/kanban"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerClasses,
} from "@/components/ui/navigation-menu"

export function FeaturedPanel() {
  const stay = (event: MouseEvent) => event.preventDefault()
  const teams = [
    ["Engineering", "Plan sprints and ship on a date."],
    ["Design", "Review work and collect feedback."],
    ["Finance", "Track spend against each project."],
  ]

  return (
    <div className="flex h-[300px] items-start justify-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-[440px] grid-cols-[170px_1fr] gap-2">
                <NavigationMenuLink href="#" onClick={stay} className="justify-end bg-fill p-3">
                  <span className="font-medium">Customer support</span>
                  <span className="text-[13px] text-ink-2">Answer every ticket from one inbox.</span>
                </NavigationMenuLink>
                <ul className="grid gap-0.5">
                  {teams.map(([title, text]) => (
                    <li key={title}>
                      <NavigationMenuLink href="#" onClick={stay}>
                        <span className="font-medium">{title}</span>
                        <span className="text-[13px] text-ink-2">{text}</span>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" onClick={stay} className={navigationMenuTriggerClasses}>
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}

export function IconRows() {
  const stay = (event: MouseEvent) => event.preventDefault()
  const features = [
    { title: "Issues", text: "Track bugs and requests.", icon: <BugIcon /> },
    { title: "Projects", text: "Group issues under a goal.", icon: <KanbanIcon /> },
    { title: "Insights", text: "See what shipped this week.", icon: <BarChartIcon /> },
  ]

  return (
    <div className="flex h-[280px] items-start justify-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Features</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[300px] gap-0.5">
                {features.map((feature) => (
                  <li key={feature.title}>
                    <NavigationMenuLink href="#" onClick={stay} className="flex-row items-start gap-3">
                      <span className="mt-0.5">{feature.icon}</span>
                      <span className="flex flex-col gap-0.5">
                        <span className="font-medium">{feature.title}</span>
                        <span className="text-[13px] text-ink-2">{feature.text}</span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}

export function ActiveLink() {
  const [current, setCurrent] = useState("Issues")

  return (
    <NavigationMenu aria-label="Project">
      <NavigationMenuList>
        {["Overview", "Issues", "Roadmap", "Reports"].map((name) => (
          <NavigationMenuItem key={name}>
            <NavigationMenuLink
              href="#"
              active={current === name}
              onClick={(event) => {
                event.preventDefault()
                setCurrent(name)
              }}
              className={navigationMenuTriggerClasses}
            >
              {name}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
