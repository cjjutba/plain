"use client"

import { useState } from "react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function AlwaysOneOpen() {
  return (
    <Accordion type="single" defaultValue="seats" className="w-full max-w-md">
      <AccordionItem value="seats">
        <AccordionTrigger>How are seats counted?</AccordionTrigger>
        <AccordionContent>Each person who can sign in is a seat. Viewers and guests are free.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="cycle">
        <AccordionTrigger>When does the billing cycle start?</AccordionTrigger>
        <AccordionContent>On the day you upgrade. A seat added mid-cycle is prorated.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="refund">
        <AccordionTrigger>Can I get a refund?</AccordionTrigger>
        <AccordionContent>Yes, within 14 days of the first payment. Write to billing@acme.co.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function ExpandAll() {
  const sections = [
    { value: "general", title: "General", text: "Project name, key and default assignee." },
    { value: "members", title: "Members", text: "Invite people and set their role. Only admins can change settings." },
    { value: "integrations", title: "Integrations", text: "Connect GitHub, your chat and your calendar." },
  ]
  const [open, setOpen] = useState<string[]>(["general"])

  return (
    <div className="w-full max-w-md">
      <div className="mb-3 flex justify-end gap-2">
        <Button size="sm" variant="ghost" onClick={() => setOpen(sections.map((section) => section.value))}>
          Expand all
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen([])}>
          Collapse all
        </Button>
      </div>
      <Accordion type="multiple" value={open} onValueChange={setOpen}>
        {sections.map((section) => (
          <AccordionItem key={section.value} value={section.value}>
            <AccordionTrigger>{section.title}</AccordionTrigger>
            <AccordionContent>{section.text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

export function LockedItem() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="webhooks">
        <AccordionTrigger>Webhooks</AccordionTrigger>
        <AccordionContent>Send an event to your own endpoint whenever an issue changes.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionTrigger>
          <span className="flex items-center gap-2">
            Single sign-on
            <Badge variant="outline">Business</Badge>
          </span>
        </AccordionTrigger>
        <AccordionContent>Sign in with your identity provider.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
