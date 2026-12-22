"use client"

import * as React from "react"

import { PLANS, PlanPicker } from "@/components/blocks/plan-picker"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CheckIcon } from "@/components/icons/check"
import { MinusIcon } from "@/components/icons/minus"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type CompareRow = {
  label: string
  /** One for each plan, by its id: true, false, or what to show. */
  values: Record<string, string | boolean>
}

/* Sample data. The ids are the ones in PLANS, in the Plan picker block. */
const COMPARE: CompareRow[] = [
  { label: "People", values: { free: "3", team: "10", business: "No limit" } },
  { label: "Issues", values: { free: "250", team: "No limit", business: "No limit" } },
  { label: "Files", values: { free: "1 GB", team: "50 GB", business: "500 GB" } },
  { label: "API keys", values: { free: false, team: true, business: true } },
  { label: "Webhooks", values: { free: false, team: true, business: true } },
  { label: "Audit log", values: { free: false, team: false, business: true } },
  { label: "Single sign on", values: { free: false, team: false, business: true } },
  { label: "Support", values: { free: "Docs", team: "Email", business: "In 4 hours" } },
]
const QUESTIONS = [
  { q: "What happens when we add a person?", a: "They can start at once. You pay for the days they were in the workspace, on your next invoice." },
  { q: "What if we move to a smaller plan?", a: "You keep the plan you have until the next invoice. After that nothing is deleted, but you can't add more until you are under the limits." },
  { q: "Can we pay by invoice?", a: "Yes, on Business, when you pay by year. Write to us and we send one." },
]

/*
 * The plans on a page of their own, with what each one has and the questions
 * people ask before they pay. There is no sidebar, only the way back.
 */
function PlansScreen({
  title = "Choose a plan",
  description = "Every plan is for the whole workspace. You can change it at any time.",
  picker,
  compare = COMPARE,
  questions = QUESTIONS,
  back = { label: "Billing", href: "/settings/billing" },
  onNavigate,
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Props for the Plan picker block: the plans, the one you have and onChange. */
  picker?: React.ComponentProps<typeof PlanPicker>
  /** The table under the plans. Pass [] to leave it out. */
  compare?: CompareRow[]
  /** Pass [] to leave them out. */
  questions?: { q: string; a: React.ReactNode }[]
  /** The page it was opened from. */
  back?: { label: string; href: string }
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
}) {
  const plans = picker?.plans ?? PLANS
  const id = React.useId()

  return (
    <div className="min-h-dvh bg-canvas text-[length:var(--fs-ui)] text-ink">
      <header className="flex h-16 items-center px-5 sm:px-8">
        <a
          href={back.href}
          onClick={(event) => {
            /* Leave new tab and new window clicks to the browser. */
            if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
            event.preventDefault()
            onNavigate(back.href)
          }}
          className="flex items-center gap-1.5 rounded-sm text-ink-2 transition-colors duration-(--motion-fast) outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25"
        >
          <ArrowLeftIcon aria-hidden className="size-4" />
          {back.label}
        </a>
      </header>

      <main className="mx-auto grid max-w-[1040px] grid-cols-1 gap-14 px-4 pt-4 pb-20 sm:px-8">
        <div>
          <h1 className="text-center text-[32px] leading-tight font-semibold tracking-[-0.03em] text-balance">{title}</h1>
          <p className="mt-2.5 mb-8 text-center text-[15px] text-balance text-ink-2">{description}</p>
          <PlanPicker {...picker} />
        </div>

        {compare.length > 0 && (
          <section aria-labelledby={`${id}-compare`}>
            <h2 id={`${id}-compare`} className="mb-4 text-[19px] font-semibold tracking-[-0.015em]">
              What each plan has
            </h2>
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[31%] pl-0">
                    <span className="sr-only">What</span>
                  </TableHead>
                  {plans.map((plan) => (
                    <TableHead key={plan.id}>{plan.name}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {compare.map((row) => (
                  <TableRow key={row.label}>
                    <th scope="row" className="py-3 pr-2 text-left font-normal text-ink-2">
                      {row.label}
                    </th>
                    {plans.map((plan) => (
                      <TableCell key={plan.id} className="whitespace-normal">
                        <Value value={row.values[plan.id]} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        )}

        {questions.length > 0 && (
          <section aria-labelledby={`${id}-questions`} className="mx-auto w-full max-w-[680px]">
            <h2 id={`${id}-questions`} className="mb-2 text-[19px] font-semibold tracking-[-0.015em]">
              Questions
            </h2>
            <Accordion type="single" collapsible>
              {questions.map(({ q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}
      </main>
    </div>
  )
}

function Value({ value = false }: { value?: string | boolean }) {
  if (typeof value === "string") return value
  const Icon = value ? CheckIcon : MinusIcon
  return (
    <>
      <Icon aria-hidden className={value ? "size-4" : "size-4 text-ink-3"} />
      <span className="sr-only">{value ? "Yes" : "No"}</span>
    </>
  )
}

export { PlansScreen, type CompareRow }
