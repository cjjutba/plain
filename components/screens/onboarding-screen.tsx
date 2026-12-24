"use client"

import * as React from "react"

import { ask, problemIn, useBusy, useFlow, useHandOver, useLatest, useOnce, useStepShown, useVisit, type Answer } from "@/lib/block-hooks"
import type { ActionError } from "@/lib/block-utils"
import { CreateWorkspace, type NewWorkspace } from "@/components/blocks/create-workspace"
import { VerifyCode } from "@/components/blocks/verify-code"
import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { FileUpload } from "@/components/ui/file-upload"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Stepper, StepperItem } from "@/components/ui/stepper"

type Use = { id: string; title: string; text: string; icon: React.ReactNode }

const MAX_FILE = 10 * 1024 * 1024
/* Every step there can be, in order. After the last one everything is done. */
const ORDER = ["email", "workspace", "use", "import", "over"]

/*
 * From a new account to a workspace that is ready to use: check the email, make
 * the workspace and invite people, say what it is for, and bring in what you
 * have. Only the workspace is needed, and the other steps are there when you
 * pass what they need. There is no way back to a code that was used or a
 * workspace that is made, so nobody makes two.
 */
function OnboardingScreen({
  appName,
  logo,
  email,
  defaultStep = 0,
  history = true,
  uses = [],
  domain,
  onVerify,
  onResend,
  onChangeEmail,
  onCheck,
  onCreate,
  onUse,
  onImport,
  onDone,
  onSignOut,
}: {
  /** The name at the top. */
  appName?: string
  /** Your mark, beside the name. */
  logo?: React.ReactNode
  /** The account they signed up with. */
  email?: string
  /** 0 for the first step. Count the steps you show: without onVerify, 1 is the step after the workspace. Pass it for someone who comes back. With no step left it calls onDone and draws nothing. */
  defaultStep?: number
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** The answers in the second step. Leave them or onUse out and there is no such step. */
  uses?: Use[]
  /** Shown before the address, such as "acme.app/". */
  domain?: string
  /** Check the code from the email. Return nothing when it worked, or the message to show. Leave out and there is no such step. */
  onVerify?: (code: string) => Promise<Answer> | Answer
  /** Send another code. Leave out to hide the button. */
  onResend?: () => Promise<Answer> | Answer
  /** Go back to where they typed their email. Leave out to hide the button. */
  onChangeEmail?: () => void
  /** Return true if the address is free. Leave out to skip the check. */
  onCheck?: (slug: string) => Promise<boolean | ActionError>
  /** Make the workspace and send the invites. Return nothing when it worked, or the message to show. */
  onCreate: (workspace: NewWorkspace) => Promise<Answer> | Answer
  /** Save what it is for. Not called when they skip the step. */
  onUse?: (use: string) => Promise<Answer> | Answer
  /** Read the file. Return nothing when it worked, or the message to show. Leave out and there is no such step. */
  onImport?: (file: File) => Promise<Answer> | Answer
  /** All set, or skipped. Go to the app. */
  onDone?: () => void
  /** Leave out to hide the link. */
  onSignOut?: () => void
}) {
  const steps = [
    ...(onVerify ? [{ id: "email", title: "Email" }] : []),
    { id: "workspace", title: "Workspace" },
    ...(onUse && uses.length > 0 ? [{ id: "use", title: "Your work" }] : []),
    ...(onImport ? [{ id: "import", title: "Issues" }] : []),
  ]
  const [use, setUse] = React.useState("")
  const [file, setFile] = React.useState<File>()
  const flow = useFlow<string>(steps[defaultStep]?.id ?? "over", undefined, { history, about: [use, file], name: "onboarding" })
  /* When a step goes away while they are on it, the one after it takes its place. */
  const step = steps.findIndex((one) => ORDER.indexOf(one.id) >= ORDER.indexOf(flow.step))
  /* Someone who comes back with nothing left to do. The first step again would make a second workspace. */
  const over = step < 0
  const { id, title } = steps[over ? 0 : step]
  const main = React.useRef<HTMLDivElement>(null)
  const told = React.useRef(false)
  /* The page is there to go on. While it is hidden, the next step is due when it comes back. */
  const shows = React.useRef(false)
  const due = React.useRef("")
  const visit = useVisit(undefined, flow.visit)
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()

  React.useEffect(() => {
    if (!over || told.current) return
    told.current = true
    onDone?.()
  }, [over, onDone])

  useStepShown(flow.visit, () => {
    window.scrollTo(0, 0)
    /* The button that was pressed is gone, so the focus moves to the new step. */
    main.current?.focus()
  })

  function go(next: number, how?: "close") {
    if (next >= steps.length) return handOver(onDone)
    flow.go(steps[next].id, how)
  }

  /* There is no way back to a code that was used or a workspace that is made, so nobody makes two. */
  const goOn = useLatest((from: string) => {
    due.current = ""
    /* The same answer can come twice, for someone who left and came back. */
    if (id === from) go(step + 1, "close")
  })
  React.useEffect(() => {
    shows.current = true
    if (due.current) goOn(due.current)
    return () => {
      shows.current = false
    }
  }, [goOn])

  if (over) return null

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-[length:var(--fs-ui)] text-ink">
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 px-5 sm:px-8">
        {(appName || logo) && (
          <span className="flex items-center gap-2.5 font-semibold tracking-[-0.01em]">
            {logo ?? (
              <span aria-hidden className="grid size-7 place-items-center rounded-lg bg-ink text-[13px] text-page">
                {appName?.slice(0, 1)}
              </span>
            )}
            {appName}
          </span>
        )}
        <span className="ms-auto flex min-w-0 items-center gap-1 text-ink-2">
          <span className="truncate max-sm:hidden">{email}</span>
          {onSignOut && (
            <Button variant="ghost" onClick={onSignOut}>
              Sign out
            </Button>
          )}
        </span>
      </header>

      <main className="mx-auto grid w-full max-w-[480px] flex-1 content-start gap-8 px-4 pt-6 pb-12 sm:pt-12">
        {/* The code step has a title of its own. */}
        {id !== "email" && <h1 className="sr-only">Set up {appName ?? "your workspace"}</h1>}
        {steps.length > 1 && (
          <Stepper value={step} aria-label="Steps">
            {steps.map((s) => (
              <StepperItem key={s.id} title={s.title} />
            ))}
          </Stepper>
        )}

        {/* Keyed by the step, so the next card fades in as a new one. */}
        <div
          key={id}
          ref={main}
          tabIndex={-1}
          role="group"
          aria-label={`Step ${step + 1} of ${steps.length}, ${title}`}
          className="animate-in outline-none fade-in-0 duration-(--motion-slow) ease-plain"
        >
          {id === "email" && onVerify && (
            <VerifyCode
              email={email}
              autoFocus
              onVerify={async (code) => {
                const isHere = visit()
                const message = await once("verify", code, () => onVerify(code))
                if (problemIn(message)) return message
                /* They left while it was checked, so it goes on when they are back. */
                if (isHere() || shows.current) goOn("email")
                else due.current = "email"
              }}
              onResend={onResend}
              onChangeEmail={onChangeEmail}
            />
          )}

          {id === "workspace" && (
            <CreateWorkspace
              domain={domain}
              onCheck={onCheck}
              onCreate={async (workspace) => {
                const isHere = visit()
                const message = await once("create", JSON.stringify(workspace), () => onCreate(workspace))
                if (problemIn(message)) return message
                if (isHere()) goOn("workspace")
                else if (step + 1 < steps.length) {
                  /* They left while it was made, so it goes on when they are back. */
                  if (shows.current) goOn("workspace")
                  else due.current = "workspace"
                }
              }}
            />
          )}

          {id === "use" && (
            <StepCard
              title="What will you use it for?"
              description="We set up a first project to match. You can change or delete it."
              button="Continue"
              ready={!!use}
              onSubmit={async () => {
                const isHere = visit()
                const message = await onUse?.(use)
                if (problemIn(message)) return message
                if (isHere()) go(step + 1)
              }}
              onSkip={() => go(step + 1)}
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

          {id === "import" && (
            <StepCard
              title="Bring in your issues"
              description="Most tools can export a CSV file. We match its columns to ours."
              button="Import"
              ready={!!file}
              onSubmit={async () => {
                const isHere = visit()
                const message = file && (await once("import", file, () => onImport?.(file)))
                if (problemIn(message)) return message
                if (isHere()) handOver(onDone)
              }}
              onBack={steps[step - 1]?.id === "use" ? () => go(step - 1) : undefined}
              onSkip={() => handOver(onDone)}
              skip="Start empty"
              problem="The file was not imported. Try again."
            >
              <FileUpload
                accept=".csv,text/csv"
                maxSize={MAX_FILE}
                title="Drop a CSV here or click to choose"
                hint="Up to 10 MB"
                /* The same file again for someone who went back and returned, so what is imported is what they see. */
                defaultValue={file ? [file] : []}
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
  onSubmit: () => Promise<Answer> | Answer
  onSkip: () => void
  onBack?: () => void
  children: React.ReactNode
}) {
  const { busy, start, finish, fail, free } = useBusy()
  const [error, setError] = React.useState("")

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!ready || busy) return
    start("send")
    setError("")
    const message = await ask(onSubmit, problem)
    if (!message) return finish()
    setError(message)
    fail()
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="col-start-1 text-[19px] leading-snug font-semibold tracking-[-0.01em]">{title}</h2>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <form onSubmit={submit} onChange={free} className="grid gap-5">
        {children}
        <FieldError>{error}</FieldError>
        <div className="flex items-center gap-2">
          {onBack && (
            <Button type="button" variant="ghost" size="lg" disabled={busy !== null} onClick={onBack} className="me-auto -ms-2">
              Back
            </Button>
          )}
          <Button type="button" variant="ghost" size="lg" disabled={busy !== null} onClick={onSkip} className="ms-auto">
            {skip}
          </Button>
          <Button type="submit" size="lg" disabled={!ready || busy !== null}>
            {busy === "send" && <Spinner />}
            {busy === "done" && <CheckIcon aria-hidden play="mount" />}
            {button}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export { OnboardingScreen, type Use }
