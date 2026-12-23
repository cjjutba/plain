"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormLabel, FormMessage, FormSubmit } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

export function TakenEmail() {
  const [state, setState] = useState<"idle" | "taken" | "sent">("idle")

  return (
    <Form
      className="w-full max-w-xs gap-4"
      onClearServerErrors={() => setState("idle")}
      onSubmit={(event) => {
        event.preventDefault()
        const email = new FormData(event.currentTarget).get("email")
        // A real app asks its server. This one pretends sam@acme.co has an account.
        setTimeout(() => setState(email === "sam@acme.co" ? "taken" : "sent"), 400)
      }}
    >
      <FormField name="email" serverInvalid={state === "taken"}>
        <FormLabel>Work email</FormLabel>
        <FormControl asChild>
          <Input type="email" required placeholder="sam@acme.co" />
        </FormControl>
        <FormMessage match="valueMissing">Enter an email address.</FormMessage>
        <FormMessage match="typeMismatch" forceMatch={state === "taken"}>
          {state === "taken" ? "That address already has an account." : "That does not look like an email."}
        </FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button className="justify-self-start">Send invite</Button>
      </FormSubmit>
      {state === "sent" && <p className="text-[13px] text-ok-ink">Invite sent.</p>}
    </Form>
  )
}

export function PasswordRules() {
  const [done, setDone] = useState(false)

  return (
    <Form
      /* Sent before the page has its script, a form without it puts the password in the address bar. */
      method="post"
      className="w-full max-w-xs gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
    >
      <FormField name="password">
        <FormLabel>New password</FormLabel>
        <FormControl asChild>
          <Input type="password" required minLength={8} autoComplete="new-password" />
        </FormControl>
        <FormDescription>At least 8 characters.</FormDescription>
        <FormMessage match="valueMissing">Choose a password.</FormMessage>
        <FormMessage match="tooShort">Use at least 8 characters.</FormMessage>
      </FormField>
      <FormField name="confirm">
        <FormLabel>Confirm password</FormLabel>
        <FormControl asChild>
          <Input type="password" required autoComplete="new-password" />
        </FormControl>
        <FormMessage match="valueMissing">Type the password again.</FormMessage>
        <FormMessage match={(value, formData) => value !== formData.get("password")}>
          The two passwords do not match.
        </FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button className="justify-self-start">Update password</Button>
      </FormSubmit>
      {done && <p className="text-[13px] text-ok-ink">Password updated.</p>}
    </Form>
  )
}

export function PatternAndLimits() {
  const [created, setCreated] = useState("")

  return (
    <Form
      className="w-full max-w-xs gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setCreated(String(new FormData(event.currentTarget).get("key")))
      }}
    >
      <FormField name="key">
        <FormLabel>Project key</FormLabel>
        <FormControl asChild>
          <Input required pattern="[A-Z]{2,5}" placeholder="WEB" />
        </FormControl>
        <FormMessage match="valueMissing">Enter a project key.</FormMessage>
        <FormMessage match="patternMismatch">Use 2 to 5 capital letters, like WEB.</FormMessage>
      </FormField>
      <FormField name="seats">
        <FormLabel>Seats</FormLabel>
        <FormControl asChild>
          <Input type="number" required min={1} max={50} placeholder="10" />
        </FormControl>
        <FormMessage match="valueMissing">Enter the number of seats.</FormMessage>
        <FormMessage match="rangeUnderflow">A project needs at least 1 seat.</FormMessage>
        <FormMessage match="rangeOverflow">A project takes at most 50 seats.</FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button className="justify-self-start">Create project</Button>
      </FormSubmit>
      {created && <p className="text-[13px] text-ok-ink">Project {created} created.</p>}
    </Form>
  )
}
