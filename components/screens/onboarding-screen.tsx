"use client"

import * as React from "react"

import { CreateWorkspace, type NewWorkspace } from "@/components/blocks/create-workspace"
import { BugIcon } from "@/components/icons/bug"
import { HeadphonesIcon } from "@/components/icons/headphones"
import { ListChecksIcon } from "@/components/icons/list-checks"
import { RocketIcon } from "@/components/icons/rocket"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { FileUpload } from "@/components/ui/file-upload"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Stepper, StepperItem } from "@/components/ui/stepper"

type Use = { id: string; title: string; text: string; icon: React.ReactNode }

/* What people come here to do. Each one can fill the workspace with something to start from. */
const USES: Use[] = [
  { id: "product", title: "Build a product", text: "Projects with a goal, a lead and a date.", icon: <RocketIcon /> },
  { id: "bugs", title: "Track bugs", text: "One list, sorted by how bad it is.", icon: <BugIcon /> },
  { id: "support", title: "Answer customers", text: "Requests in, answers out, nothing lost.", icon: <HeadphonesIcon /> },
  { id: "tasks", title: "Plan our week", text: "A short list for each person.", icon: <ListChecksIcon /> },
]
const STEPS = ["Workspace", "Your work", "Issues"]
const MAX_FILE = 10 * 1024 * 1024

/*
 * From a new account to a workspace that is ready to use: make it and invite
 * people, say what it is for, and bring in what you have. Only the first step
 * is needed. Once the workspace is made there is no way back to that step, so
 * nobody makes two.
 */
function OnboardingScreen({
  appName = "Acme",
  logo,
  email = "jo@acme.dev",
  defaultStep = 0,
  uses = USES,
  onCheck,
  onCreate,
  onUse,
  onImport,
  onDone,
  onSignOut,
}: {
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** The account they signed up with. */
  email?: string
  /** 0, 1 or 2. Pass 1 when the workspace is made already, for someone who comes back. */
  defaultStep?: number
  uses?: Use[]
  /** Return true if the address is free. Leave out to skip the check. */
  onCheck?: (slug: string) => Promise<boolean>
  /** Make the workspace and send the invites. Return nothing when it worked, or the message to show. */
  onCreate: (workspace: NewWorkspace) => Promise<string | void>
  /** Save what it is for. Not called when they skip the step. */
  onUse?: (use: string) => Promise<string | void>
  /** Read the file. Return nothing when it worked, or the message to show. */
  onImport?: (file: File) => Promise<string | void>
  /** All set, or skipped. Go to the app. */
  onDone?: () => void
  /** Leave out to hide the link. */
  onSignOut?: () => void
}) {
  const [step, setStep] = React.useState(defaultStep)
  const [use, setUse] = React.useState("")
  const [file, setFile] = React.useState<File>()
  const main = React.useRef<HTMLDivElement>(null)

  function go(next: number) {
    setStep(next)
    window.scrollTo(0, 0)
    /* The button that was pressed is gone, so the focus moves to the new step. */
    requestAnimationFrame(() => main.current?.focus())
  }

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-[length:var(--fs-ui)] text-ink">
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        <span className="flex items-center gap-2.5 font-semibold tracking-[-0.01em]">
          {logo ?? (
            <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-ink text-[13px] text-page">
              {appName.slice(0, 1)}
            </span>
          )}
          {appName}
        </span>
        <span className="flex min-w-0 items-center gap-1 text-ink-2">
          <span className="truncate max-sm:hidden">{email}</span>
          {onSignOut && (
            <Button variant="ghost" onClick={onSignOut}>
              Sign out
            </Button>
          )}
        </span>
      </header>

      <main className="mx-auto grid w-full max-w-[480px] flex-1 content-start gap-8 px-4 pt-6 pb-12 sm:pt-12">
        <h1 className="sr-only">Set up {appName}</h1>
        <Stepper value={step} aria-label="Steps">
          {STEPS.map((title) => (
            <StepperItem key={title} title={title} />
          ))}
        </Stepper>

        {/* Keyed by the step, so the next card fades in as a new one. */}
        <div
          key={step}
          ref={main}
          tabIndex={-1}
          role="group"
          aria-label={`Step ${step + 1} of ${STEPS.length}, ${STEPS[step]}`}
          className="animate-in outline-none fade-in-0 duration-(--motion-slow) ease-plain"
        >
          {step === 0 && (
            <CreateWorkspace
              onCheck={onCheck}
              onCreate={async (workspace) => {
                const message = await onCreate(workspace)
                if (message) return message
                go(1)
              }}
            />
          )}

          {step === 1 && (
            <StepCard
              title="What will you use it for?"
              description="We set up a first project to match. You can change or delete it."
              button="Continue"
              ready={!!use}
              onSubmit={async () => {
                const message = await onUse?.(use)
                if (message) return message
                go(2)
              }}
              onSkip={() => go(2)}
              problem="It was not saved. Try again."
            >
              <RadioGroup aria-label="What will you use it for?" value={use} onValueChange={setUse}>
                {uses.map((option) => (
                  <label
                    key={option.id}
                    className="flex cursor-pointer items-center gap-3.5 rounded-xl border border-line px-4 py-3 transition-colors duration-(--motion-fast) hover:bg-hover has-data-[state=checked]:border-brand"
                  >
                    <span aria-hidden className="shrink-0 text-ink-3 [&_svg]:size-[18px]">
                      {option.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{option.title}</span>
                      <span className="mt-0.5 block text-[13px] text-ink-2">{option.text}</span>
                    </span>
                    <RadioGroupItem value={option.id} />
                  </label>
                ))}
              </RadioGroup>
            </StepCard>
          )}

          {step === 2 && (
            <StepCard
              title="Bring in your issues"
              description="Most tools can export a CSV file. We match its columns to ours."
              button="Import"
              ready={!!file}
              onSubmit={async () => {
                const message = file && (await onImport?.(file))
                if (message) return message
                onDone?.()
              }}
              onBack={() => go(1)}
              onSkip={() => onDone?.()}
              skip="Start empty"
              problem="The file was not imported. Try again."
            >
              <FileUpload
                accept=".csv,text/csv"
                maxSize={MAX_FILE}
                title="Drop a CSV here or click to choose"
                hint="Up to 10 MB"
                onValueChange={(files) => setFile(files[0])}
              />
            </StepCard>
          )}
        </div>
      </main>
    </div>
  )
}

function StepCard({
  title,
  description,
  button,
  ready,
  skip = "Skip",
  problem,
  onSubmit,
  onSkip,
  onBack,
  children,
}: {
  title: string
  description: string
  button: string
  /** There is something to save. */
  ready: boolean
  skip?: string
  /** Shown when onSubmit throws. */
  problem: string
  onSubmit: () => Promise<string | void>
  onSkip: () => void
  onBack?: () => void
  children: React.ReactNode
}) {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!ready || pending) return
    setPending(true)
    setError("")
    try {
      const message = await onSubmit()
      if (message) setError(message)
    } catch {
      setError(problem)
    }
    setPending(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[19px]">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <form onSubmit={submit} className="grid gap-5">
        {children}
        <FieldError>{error}</FieldError>
        <div className="flex items-center gap-2">
          {onBack && (
            <Button type="button" variant="ghost" size="lg" disabled={pending} onClick={onBack} className="mr-auto -ml-2">
              Back
            </Button>
          )}
          <Button type="button" variant="ghost" size="lg" disabled={pending} onClick={onSkip} className="ml-auto">
            {skip}
          </Button>
          <Button type="submit" size="lg" disabled={!ready || pending}>
            {pending && <Spinner />}
            {button}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export { OnboardingScreen, type Use }
