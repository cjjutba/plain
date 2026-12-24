"use client"

import "@fontsource-variable/inter/opsz.css"

import * as React from "react"

import { useBusy, useDrawn, useFlow, useLatest, useOnce, useStepCall } from "@/lib/block-hooks"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { BarChartIcon } from "@/components/icons/bar-chart"
import { CheckIcon } from "@/components/icons/check"
import { CircleDotIcon } from "@/components/icons/circle-dot"
import { CommandIcon } from "@/components/icons/command"
import { LinkIcon } from "@/components/icons/link"
import { MoonIcon } from "@/components/icons/moon"
import { SunIcon } from "@/components/icons/sun"
import { TagIcon } from "@/components/icons/tag"
import { UserIcon } from "@/components/icons/user"
import { UserPlusIcon } from "@/components/icons/user-plus"
import { UsersIcon } from "@/components/icons/users"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

/*
 * The first run of a product made for the keyboard: one centred column, one
 * thing per step, a lot of air, and seven dots at the bottom. One step changes
 * the look of the screen, and one is a command menu that works.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here: `light` has
 * all of them, `dark` the ones that differ. The data-density on that element
 * makes the tokens built from these follow. --main is the big button, --picked
 * the chosen style, --key the lower edge of a key, --tile the box around your
 * mark, and --glow the lighter top of a dark page.
 */
const light = [
  "[font-family:'Inter_Variable',system-ui,sans-serif]",
  "[--page:#fdfdfd] [--surface:#ffffff] [--field:#ffffff] [--fill:#f3f3f3] [--hover:#f3f3f3] [--picked:#ececec] [--canvas:#ececed] [--glow:#fdfdfd]",
  "[--ink:#1b1b1b] [--ink-2:#5b5c5e] [--ink-3:#707073] [--line:#eaeaea] [--line-strong:#dedede] [--line-field:#8f8f94] [--switch-off:#8f8f94]",
  "[--brand:#5e69d1] [--brand-ink:#ffffff] [--focus:var(--brand)] [--main:#5e69d1] [--main-over:#5660c4] [--main-ink:#ffffff] [--danger:#c52828] [--danger-ink:#c52828]",
  "[--key:#dcdcdc] [--tile:#1b1b1d] [--tile-ink:#ffffff]",
  "[--elev-card:0_4px_24px_rgb(0_0_0/0.12),0_0_1px_rgb(0_0_0/0.18)] [--elev-main:0_3px_6px_-2px_rgb(0_0_0/0.02),0_1px_1px_rgb(0_0_0/0.04)]",
  "[--card-radius:8px] [--motion-press:1]",
]
const dark = [
  "dark:[--page:#09090a] dark:[--surface:#17181a] dark:[--field:#111214] dark:[--fill:#222326] dark:[--hover:#242528] dark:[--picked:#1f2023] dark:[--canvas:#050506] dark:[--glow:#141516]",
  "dark:[--ink:#e2e3e5] dark:[--ink-2:#9b9c9e] dark:[--ink-3:#8a8b8e] dark:[--line:#27282b] dark:[--line-strong:#323336] dark:[--line-field:#6c6d72] dark:[--switch-off:#6c6d72]",
  "dark:[--brand:#7c86e8] dark:[--danger:#ff7a76] dark:[--danger-ink:#ff7a76] dark:[--key:#2e2f33] dark:[--tile:#222326]",
  "dark:[--elev-card:0_0_0_1px_rgb(255_255_255/0.07),0_4px_24px_rgb(0_0_0/0.5)] dark:[--elev-main:0_0.5px_1px_1px_rgb(0_0_0/0.3)]",
]

/* A step fades and shrinks a little, then the next one does the same the other way round. */
const LEAVE_MS = 200
const leave = "animate-out fade-out-0 zoom-out-[98%] fill-mode-forwards duration-200 ease-out motion-reduce:zoom-out-100"
const come = {
  on: "animate-in fade-in-0 zoom-in-[98%] duration-200 ease-out motion-reduce:zoom-in-100",
  back: "animate-in fade-in-0 zoom-in-[102%] duration-200 ease-out motion-reduce:zoom-in-100",
  /* The command menu opens at once, over nothing. */
  open: "animate-in fade-in-0 duration-150 ease-out",
}
/* The colours of the screen fade when another style is picked. */
const fade = "transition-colors duration-200 ease-out"

const wide = "h-11 w-[336px] max-w-full text-[15px] font-[450]"
const main = cn(wide, "bg-(--main) text-(--main-ink) shadow-(--elev-main) hover:bg-(--main-over)")
const quiet = cn(wide, "text-ink-2")
const card = cn("w-full rounded-(--card-radius) border border-transparent bg-surface text-start shadow-(--elev-card)", fade)
const label = "block text-[13px] leading-4 font-medium text-ink"
const field =
  "h-12 w-full rounded-[8px] border border-line-field bg-field px-[11px] text-base font-[450] text-ink transition-colors duration-150 placeholder:text-ink-3 focus-ring-inset aria-invalid:border-danger sm:text-[15px]"

type FocusOnboardingStep =
  | "workspace"
  | "setting-up"
  | "welcome"
  | "style"
  | "command"
  | "command-try"
  | "command-done"
  | "connect"
  | "invite"
  | "updates"
  | "ready"

type FocusOnboardingTheme = "light" | "dark"

type FocusOnboardingAnswers = {
  workspace: { name: string; url: string; region: string }
  /** Undefined until they pick one. Until then the screen has the mode of your page. */
  theme?: FocusOnboardingTheme
  /** The id of the action they ran in the command menu. */
  command?: string
  connected: boolean
  invited: string[]
  /** The ids of the emails they want. */
  updates: string[]
}

type FocusOnboardingCommand = {
  id: string
  label: string
  /** The key that does the same in your app. */
  shortcut?: string
  /** More words that find it. */
  keywords?: string[]
  icon: React.ReactNode
}

type FocusOnboardingHost = {
  name: string
  /** An svg. It is shown at 40 by 40. */
  logo: React.ReactNode
  points: React.ReactNode[]
}

type FocusOnboardingTip = { title: string; text: React.ReactNode; icon: React.ReactNode }

/* Sample content. Every list here is the default of a prop. */
const REGIONS = [
  { value: "us", label: "United States" },
  { value: "eu", label: "European Union" },
]
const COMMANDS: FocusOnboardingCommand[] = [
  { id: "assign", label: "Assign to someone", shortcut: "A", keywords: ["person", "owner"], icon: <UserPlusIcon variant="solid" /> },
  { id: "assign-me", label: "Assign to me", shortcut: "I", keywords: ["take", "mine"], icon: <UserIcon variant="solid" /> },
  { id: "status", label: "Change the status", shortcut: "S", keywords: ["done", "progress"], icon: <CircleDotIcon variant="solid" /> },
  { id: "priority", label: "Change the priority", shortcut: "P", keywords: ["urgent", "high", "low"], icon: <BarChartIcon variant="solid" /> },
  { id: "label", label: "Add a label", shortcut: "L", keywords: ["tag"], icon: <TagIcon variant="solid" /> },
]
const UPDATES = [
  { id: "news", title: "Product news", text: "What we added and changed, every other week" },
  { id: "tips", title: "Tips for getting started", text: "A few short emails in your first month" },
]

/** The dots. A dot can stand for more than one step. */
const DOTS: { name: string; steps: [FocusOnboardingStep, ...FocusOnboardingStep[]] }[] = [
  { name: "Welcome", steps: ["welcome"] },
  { name: "Style", steps: ["style"] },
  { name: "Command menu", steps: ["command", "command-try", "command-done"] },
  { name: "Code", steps: ["connect"] },
  { name: "Team", steps: ["invite"] },
  { name: "Updates", steps: ["updates"] },
  { name: "Ready", steps: ["ready"] },
]

const ORDER: FocusOnboardingStep[] = ["workspace", "setting-up", ...DOTS.flatMap((dot) => dot.steps)]

function FocusOnboardingScreen({
  appName = "Plain",
  logo = <Mark />,
  intro = "The place where your team plans its work and sees it through, from the first idea to the release.",
  email,
  onLogOut,
  urlPrefix = "example.com/",
  regions = REGIONS,
  regionHelp = "The region is where the data of your workspace is stored. It can't be moved later.",
  commands = COMMANDS,
  host = gitHub(appName),
  updates = UPDATES,
  follow,
  tips = TIPS,
  defaultStep = "workspace",
  defaultAnswers,
  onStepChange,
  history = true,
  onWorkspace,
  onSetUp,
  onThemeChange,
  onConnect,
  onInvite,
  onUpdates,
  onDone,
  className,
}: {
  appName?: string
  /** Your mark, as an svg that fills its box and takes the text colour. */
  logo?: React.ReactNode
  /** Under the welcome. */
  intro?: string
  /** Who is logged in, at the top of the first step. */
  email?: string
  /** Shows Log out at the top of the first step. */
  onLogOut?: () => void
  /** Before the address of the workspace. */
  urlPrefix?: string
  /** Where the data can be stored. Pass an empty list to leave it out. */
  regions?: { value: string; label: string }[]
  /** Behind the question mark. */
  regionHelp?: React.ReactNode
  /** What the command menu can do. The screen adds one that changes the style. */
  commands?: FocusOnboardingCommand[]
  /** What the connect step connects to. */
  host?: FocusOnboardingHost
  /** One switch for each. */
  updates?: { id: string; title: string; text: string }[]
  /** One more row on the updates step, with a link. */
  follow?: { title: string; text: string; link: string; href: string; icon?: React.ReactNode }
  /** The three cells on the last step. */
  tips?: FocusOnboardingTip[]
  defaultStep?: FocusOnboardingStep
  /** What is known already, such as the name of the company. */
  defaultAnswers?: Partial<FocusOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: FocusOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** Make the workspace. Answer `{ error }` when the address is taken, and it shows under the address. */
  onWorkspace: (workspace: FocusOnboardingAnswers["workspace"]) => SaveAnswer
  /** Fill the new workspace. The screen waits for it. Leave out to skip that step. */
  onSetUp?: (workspace: FocusOnboardingAnswers["workspace"]) => SaveAnswer
  /** Called on every pick. Change the mode of your app here. */
  onThemeChange?: (theme: FocusOnboardingTheme) => void
  /** Connect the code host. Leave out to skip that step. */
  onConnect?: () => SaveAnswer
  /** Send the invites. Leave out to skip that step. */
  onInvite?: (emails: string[]) => SaveAnswer
  /** Save which emails they want. */
  onUpdates?: (ids: string[]) => SaveAnswer
  /** Finished. Go to the app. */
  onDone: (answers: FocusOnboardingAnswers) => SaveAnswer
  className?: string
}) {
  const [answers, setAnswers] = React.useState<FocusOnboardingAnswers>(() => ({
    connected: false,
    invited: [],
    updates: [],
    ...defaultAnswers,
    workspace: { name: "", url: "", region: regions[0]?.value ?? "", ...defaultAnswers?.workspace },
  }))
  const [draft, setDraft] = React.useState("")
  const flow = useFlow(defaultStep, onStepChange, { history, about: [JSON.stringify(answers), draft], name: "focus-onboarding" })
  const save = useSave(flow.visit)
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()
  /* The set up that runs. Coming back to the page waits for it, and does not start another. */
  const settingUp = React.useRef<Promise<Awaited<SaveAnswer>>>(undefined)

  const dots = DOTS.filter((dot) => (dot.name !== "Code" || onConnect) && (dot.name !== "Team" || onInvite) && (dot.name !== "Updates" || updates.length > 0 || follow))
  const [reached, setReached] = React.useState(() => dots.findIndex((dot) => dot.steps.includes(defaultStep)))
  /* The menu opens at once, over the step that shows its keys. */
  const opens = flow.step === "command-try"
  /* The first step was here already, so it does not move and leaves focus alone. */
  const { step, from, moved, leaving, visit: drawn } = useDrawn(flow, opens ? 0 : LEAVE_MS, () => {
    settingUp.current = undefined
    save.clear()
    setReached((most) => Math.max(most, dots.findIndex((dot) => dot.steps.includes(flow.step))))
  })
  /* How the step came in. */
  const came: keyof typeof come = opens ? "open" : ORDER.indexOf(step) < ORDER.indexOf(from ?? step) ? "back" : "on"
  const at = dots.findIndex((dot) => dot.steps.includes(step))

  const pageIsDark = React.useSyncExternalStore(watchPage, isPageDark, () => false)
  const theme = answers.theme ?? (pageIsDark ? "dark" : "light")
  const place = answers.workspace.name.trim()

  const set = (more: Partial<FocusOnboardingAnswers>) => setAnswers((now) => ({ ...now, ...more }))

  function go(next: FocusOnboardingStep, how?: "close") {
    if (leaving || save.pending) return
    save.clear()
    flow.go(next, how)
  }

  /** The first step behind the next dot, so a step that was left out is passed over. */
  const goOn = () => go(dots[at + 1].steps[0])

  function pickTheme(picked: FocusOnboardingTheme) {
    set({ theme: picked })
    onThemeChange?.(picked)
  }

  const steps: Record<FocusOnboardingStep, () => React.ReactNode> = {
    workspace: () => (
      <WorkspaceStep
        focus={moved}
        save={save}
        value={answers.workspace}
        onChange={(workspace) => set({ workspace })}
        urlPrefix={urlPrefix}
        regions={regions}
        regionHelp={regionHelp}
        onSubmit={async (workspace) => {
          if (await save.run(() => once("workspace", JSON.stringify(workspace), () => onWorkspace(workspace)), "The workspace was not made. Try again.")) go(onSetUp ? "setting-up" : "welcome", "close")
        }}
      />
    ),
    "setting-up": () => (
      <SettingUpStep
        focus={moved}
        save={save}
        place={place}
        logo={logo}
        onStart={async () => {
          const work = (settingUp.current ??= (async () => onSetUp?.(answers.workspace))())
          const isReady = await save.run(() => work, "Your workspace is not ready yet.")
          /* Another visit is waiting for the same work. */
          if (isReady === undefined) return
          if (isReady) go("welcome", "close")
          else settingUp.current = undefined
        }}
      />
    ),
    welcome: () => (
      <Form onSubmit={goOn}>
        <span aria-hidden className="grid size-[105px] place-items-center rounded-[24px] bg-(--tile) text-(--tile-ink) [&_svg]:size-[54px]">
          {logo}
        </span>
        <Title focus={moved} className="mt-8 text-[40px] leading-[48px] sm:text-[56px] sm:leading-[64px]">
          Welcome to {appName}
        </Title>
        <Words className="mt-[19px] max-w-[440px]">{intro}</Words>
        <Button type="submit" className={cn(main, "mt-8 w-[340px]")}>
          Get started
        </Button>
      </Form>
    ),
    style: () => (
      <Form onSubmit={goOn}>
        <Title focus={moved}>Light or dark?</Title>
        <Words>You can change it later in your settings or from the command menu.</Words>
        <StylePicker value={theme} onChange={pickTheme} place={place || appName} />
        <Button type="submit" className={cn(main, "mt-12")}>
          Continue
        </Button>
      </Form>
    ),
    command: () => (
      <Form onSubmit={goOn}>
        <Title focus={moved}>One menu for everything</Title>
        <Words>Type what you want to do and press Enter. It saves you the search.</Words>
        <KeysToPress onOpen={() => go("command-try")} />
        <Button type="submit" variant="ghost" className={cn(quiet, "mt-12 text-ink")}>
          Continue
        </Button>
      </Form>
    ),
    "command-try": () => (
      <TryStep
        focus={moved}
        commands={[
          ...commands,
          {
            id: "theme",
            label: `Use the ${theme === "dark" ? "light" : "dark"} style`,
            keywords: ["theme", "mode", "colour", "color"],
            icon: theme === "dark" ? <SunIcon variant="solid" /> : <MoonIcon variant="solid" />,
          },
        ]}
        chip={`${ticket(place || appName)}-1 Set up ${appName}`}
        onClose={() => go("command")}
        onSkip={goOn}
        onPick={(id) => {
          if (id === "theme") pickTheme(theme === "dark" ? "light" : "dark")
          set({ command: id })
          go("command-done")
        }}
      />
    ),
    "command-done": () => {
      const ran = commands.find((command) => command.id === answers.command)
      return (
        <Form onSubmit={goOn}>
          <OpenKey onOpen={() => go("command-try")} />
          <Title focus={moved}>That is all it takes</Title>
          <Words className="max-w-[480px]">
            Press <ModKey /> <Key>K</Key> to open it again.
            <br />
            {ran ? `In ${appName}, "${ran.label}" runs on the issue you have open.` : `It works on every page of ${appName}.`}
          </Words>
          <Button type="submit" className={cn(main, "mt-12")}>
            Continue
          </Button>
        </Form>
      )
    },
    connect: () => (
      <Form
        onSubmit={async () => {
          if (answers.connected) return goOn()
          const problem = `${host.name} was not connected. Try again.`
          await save.run(async () => {
            const done = await attempt(() => once("connect", host.name, () => onConnect?.()), problem)
            if (!done.ok) return { error: done.message }
            /* It is connected, also for somebody who went back meanwhile. */
            set({ connected: true })
          }, problem)
        }}
      >
        <span aria-hidden className="relative text-ink-2 [&>svg:first-child]:size-10">
          {host.logo}
          {answers.connected && (
            <span className="absolute -end-1.5 -bottom-1.5 grid size-5 animate-in place-items-center rounded-full bg-(--main) text-(--main-ink) ring-2 ring-page zoom-in-50 fade-in-0 duration-200 ease-out motion-reduce:zoom-in-100">
              <CheckIcon play="mount" size={12} strokeWidth={2} />
            </span>
          )}
        </span>
        <Title key={String(answers.connected)} focus={moved || answers.connected} className="mt-[27px]">
          {answers.connected ? `${host.name} is connected` : `Connect ${host.name}`}
        </Title>
        <Words>
          {answers.connected ? "Your issues now follow the pull requests that close them." : "Let your issues follow the pull requests that close them."}
        </Words>
        <ul className={cn(card, "mt-8 max-w-[562px] px-[23px]")}>
          {host.points.map((point, n) => (
            <li key={n} className="flex gap-[18px] border-t border-line pt-6 pb-[25px] text-[15px] leading-[23px] font-[450] first:border-t-0 first:pt-[23px] last:pb-[23px]">
              <CheckIcon play="none" className="mt-[3.5px] shrink-0 text-brand" />
              <span className="min-w-0">{point}</span>
            </li>
          ))}
        </ul>
        <Problem className="mt-6 -mb-6 text-center">{save.problem}</Problem>
        <MainButton pending={save.pending} waiting={`Connecting ${host.name}`} className="mt-12">
          {answers.connected ? "Continue" : `Connect ${host.name}`}
        </MainButton>
        {!answers.connected && <Later onClick={goOn} disabled={save.pending} />}
      </Form>
    ),
    invite: () => (
      <InviteStep
        focus={moved}
        save={save}
        appName={appName}
        draft={draft}
        onDraft={setDraft}
        invited={answers.invited}
        onNext={goOn}
        onSend={async (emails) => {
          if (await save.run(() => once("invite", emails.join(), () => onInvite?.(emails)), "The invites were not sent. Try again.")) {
            set({ invited: [...answers.invited, ...emails] })
            return true
          }
        }}
      />
    ),
    updates: () => (
      <Form
        onSubmit={async () => {
          if (await save.run(() => onUpdates?.(answers.updates), "That was not saved. Try again.")) goOn()
        }}
      >
        <Title focus={moved}>Hear what is new</Title>
        <Words>Pick the emails you want from us. Each one is off until you turn it on.</Words>
        <UpdatesCard
          updates={updates}
          follow={follow}
          on={answers.updates}
          /* What is on its way is what they agreed to. */
          onChange={(ids) => !save.pending && set({ updates: ids })}
        />
        <Problem className="mt-6 -mb-6 text-center">{save.problem}</Problem>
        <MainButton pending={save.pending} waiting="Saving" quiet={answers.updates.length === 0} className="mt-12">
          Continue
        </MainButton>
      </Form>
    ),
    ready: () => (
      <ReadyStep focus={moved} save={save} place={place} appName={appName} tips={tips} onOpen={() => save.run(() => onDone(answers), "That did not work. Try again.")} />
    ),
  }

  return (
    /* The class on this element is what turns the screen dark or light. Your page keeps its own mode. */
    <div className={answers.theme}>
      <div
        data-density="comfortable"
        className={cn(
          light,
          answers.theme !== "light" && dark,
          "relative flex min-h-svh flex-col overflow-x-clip bg-page bg-[linear-gradient(var(--glow),transparent_50%)] text-ink antialiased",
          fade,
          className
        )}
        onKeyDown={(event) => {
          /* A new step puts the focus on its title. Enter goes on from there. A key they still hold down does not. */
          if (event.key === "Enter" && !event.repeat && event.target instanceof HTMLHeadingElement) event.currentTarget.querySelector("form")?.requestSubmit()
        }}
      >
        {step === "workspace" && (email || onLogOut) && (
          <header className="absolute inset-x-0 top-0 flex items-start justify-between gap-6 px-5 pt-[26px] text-[13px] sm:ps-[27px] sm:pe-[34px]">
            {onLogOut && (
              <button type="button" onClick={onLogOut} className="shrink-0 cursor-pointer rounded-[4px] leading-5 font-medium text-ink hover:text-ink-2 focus-ring">
                Log out
              </button>
            )}
            {email && (
              <p className="ms-auto mt-[3px] min-w-0 text-start leading-5">
                <span className="block text-[12px] text-ink-2">Logged in as</span>
                <span className="block truncate font-medium">{email}</span>
              </p>
            )}
          </header>
        )}
        <main className={cn("flex flex-1 flex-col items-center justify-center px-5", PLACE[step] ?? "py-6")}>
          <div
            key={drawn}
            inert={leaving}
            className={cn("flex w-full flex-col items-center text-center", leaving ? leave : moved && come[came])}
          >
            {steps[step]()}
          </div>
        </main>
        {at >= 0 && (
          <Pager dots={dots.map((dot) => dot.name)} at={at} reached={reached} disabled={leaving || save.pending} onPick={(n) => go(dots[n].steps[0])} />
        )}
      </div>
    </div>
  )
}

/* Where a step sits when it is not in the middle of the window. */
const PLACE: Partial<Record<FocusOnboardingStep, string>> = {
  workspace: "pt-[102px] pb-[88px]",
  "setting-up": "pt-[68px] pb-6",
  "command-try": "pt-[54px] pb-6",
  "command-done": "pt-5 pb-6",
}

/* ---------------------------------------------------------------- the steps */

function WorkspaceStep({
  focus,
  save,
  value,
  onChange,
  urlPrefix,
  regions,
  regionHelp,
  onSubmit,
}: {
  focus: boolean
  save: Save
  value: FocusOnboardingAnswers["workspace"]
  onChange: (value: FocusOnboardingAnswers["workspace"]) => void
  urlPrefix: string
  regions: { value: string; label: string }[]
  regionHelp: React.ReactNode
  onSubmit: (value: FocusOnboardingAnswers["workspace"]) => void
}) {
  const id = React.useId()
  const nameField = React.useRef<HTMLInputElement>(null)
  const urlField = React.useRef<HTMLInputElement>(null)
  const [wrong, setWrong] = React.useState<{ name?: string; url?: string }>({})
  const [help, setHelp] = React.useState(false)
  /* The address follows the name until they write their own. */
  const [own, setOwn] = React.useState(value.url !== "" && value.url !== toAddress(value.name))
  const urlProblem = wrong.url ?? save.problem

  React.useEffect(() => {
    if (focus) nameField.current?.focus()
  }, [focus])
  React.useEffect(() => {
    if (save.problem) urlField.current?.focus()
  }, [save.problem])

  function change(more: Partial<typeof value>) {
    if (save.pending) return
    save.clear()
    setWrong({})
    onChange({ ...value, ...more })
  }

  return (
    <Form
      onSubmit={() => {
        const name = value.name.trim()
        const found = {
          name: name ? undefined : "Enter a name",
          url: !value.url ? "Enter an address" : ADDRESS.test(value.url) ? undefined : "Use small letters, numbers and single dashes",
        }
        setWrong(found)
        if (found.name) return nameField.current?.focus()
        if (found.url) return urlField.current?.focus()
        onSubmit({ ...value, name })
      }}
    >
      <Title>Create a workspace</Title>
      <Words className="mt-6 max-w-[440px]">It is the shared home for the projects, the issues and the plans of your team.</Words>
      <div className={cn(card, "mt-8 max-w-[460px] px-[23px] pt-[23px] pb-[25px]")}>
        <label htmlFor={`${id}-name`} className={cn(label, "leading-6")}>
          Workspace name
        </label>
        <input
          ref={nameField}
          id={`${id}-name`}
          value={value.name}
          readOnly={save.pending}
          autoComplete="organization"
          maxLength={60}
          aria-invalid={Boolean(wrong.name)}
          aria-describedby={wrong.name ? `${id}-name-problem` : undefined}
          onChange={(event) => change({ name: event.target.value, ...(!own && { url: toAddress(event.target.value) }) })}
          className={cn(field, "mt-[3px]")}
        />
        <Problem id={`${id}-name-problem`} className="mt-1.5">
          {wrong.name}
        </Problem>

        <label htmlFor={`${id}-url`} className={cn(label, "mt-[25px] leading-6")}>
          Workspace address
        </label>
        <span
          className={cn(
            "mt-[3px] flex h-12 items-center rounded-[8px] border border-line-field bg-field ps-[11px] text-base font-[450] transition-colors duration-150 has-[input:focus-visible]:focus-outline-inset sm:text-[13px]",
            urlProblem && "border-danger"
          )}
        >
          <span id={`${id}-prefix`} className="max-w-[50%] truncate text-ink-2">
            {urlPrefix}
          </span>
          <input
            ref={urlField}
            id={`${id}-url`}
            value={value.url}
            readOnly={save.pending}
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            maxLength={48}
            aria-invalid={Boolean(urlProblem)}
            aria-describedby={cn(`${id}-prefix`, urlProblem && `${id}-url-problem`)}
            onChange={(event) => {
              setOwn(event.target.value !== "")
              change({ url: event.target.value.toLowerCase() })
            }}
            className="h-full min-w-0 flex-1 rounded-[8px] bg-transparent pe-3 font-medium text-ink outline-none"
          />
        </span>
        <Problem id={`${id}-url-problem`} className="mt-1.5">
          {urlProblem}
        </Problem>

        {regions.length > 0 && (
          <>
            <div className="mt-[23px] flex min-h-6 items-center gap-2 text-[13px]">
              <span id={`${id}-region`} className="text-ink-2">
                Data is stored in the
              </span>
              <Select value={value.region} onValueChange={(region) => change({ region })}>
                <SelectTrigger
                  aria-labelledby={`${id}-region ${id}-region-value`}
                  className="h-6 shrink-0 gap-1 rounded-[6px] ps-2 pe-1.5 text-[12px] font-medium md:text-[12px] [&_svg:not([class*='size-'])]:size-3 [&>svg]:size-3"
                >
                  <span id={`${id}-region-value`}>
                    <SelectValue />
                  </span>
                </SelectTrigger>
                {/* The list opens on the body, so it needs the look of its own. */}
                <SelectContent data-density="comfortable" className={cn(light, dark, "rounded-[8px]")}>
                  {regions.map((region) => (
                    <SelectItem key={region.value} value={region.value} className="text-[13px]">
                      {region.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {regionHelp && (
                <button
                  type="button"
                  aria-label="About the region"
                  aria-expanded={help}
                  aria-controls={`${id}-help`}
                  onClick={() => setHelp(!help)}
                  className="relative ms-auto grid size-7 shrink-0 cursor-pointer place-items-center rounded-full border border-line-strong bg-surface text-[12px] font-medium text-ink-2 transition-colors duration-150 hover:bg-hover hover:text-ink focus-ring"
                >
                  ?
                </button>
              )}
            </div>
            <div
              id={`${id}-help`}
              inert={!help}
              className={cn("grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none", help ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}
            >
              <p className="overflow-hidden text-[13px] leading-5 text-ink-2">
                <span className="block pt-3">{regionHelp}</span>
              </p>
            </div>
          </>
        )}
      </div>
      <MainButton pending={save.pending} waiting="Making the workspace" className="mt-6 w-[340px] text-[13px] font-medium">
        Create workspace
      </MainButton>
    </Form>
  )
}

function SettingUpStep({ focus, save, place, logo, onStart }: { focus: boolean; save: Save; place: string; logo: React.ReactNode; onStart: () => void }) {
  const [again, setAgain] = React.useState(false)
  const start = useLatest(() => {
    if (!save.problem) onStart()
  })
  React.useEffect(() => start(), [start])

  return (
    <Form
      onSubmit={() => {
        setAgain(true)
        onStart()
      }}
    >
      <span aria-hidden className="grid size-[59px] place-items-center rounded-full border border-line-strong text-ink-3">
        <span
          className={cn(
            "[&_svg]:size-8",
            !save.problem && "animate-[focus-onboarding-pulse_3.2s_ease-out_infinite] motion-reduce:animate-none"
          )}
        >
          {logo}
        </span>
      </span>
      {/* It is in the page once, however often this step is drawn. */}
      <style href="focus-onboarding" precedence="default">
        {"@keyframes focus-onboarding-pulse{0%{opacity:.35;transform:scale(.86)}45%{opacity:1;transform:none}100%{opacity:.35;transform:scale(.86)}}"}
      </style>
      {/* The button they pressed goes away while it tries again, so the new title takes the focus. */}
      <Title key={save.problem ? "stopped" : "going"} focus={focus || again} className="mt-[11px] text-[13px] leading-5 font-[450] text-ink-2">
        {save.problem ? "Setup stopped" : `Setting up ${place || "your workspace"}`}
      </Title>
      {save.problem ? (
        <>
          <Problem className="mt-1">{save.problem}</Problem>
          <Button type="submit" className={cn(main, "mt-8")}>
            Try again
          </Button>
        </>
      ) : (
        <p role="status" className="sr-only">
          This takes a moment. The next step opens by itself.
        </p>
      )}
    </Form>
  )
}

function StylePicker({ value, onChange, place }: { value: FocusOnboardingTheme; onChange: (theme: FocusOnboardingTheme) => void; place: string }) {
  const name = React.useId()
  return (
    <fieldset className={cn("relative isolate mt-8 grid w-full max-w-[600px] grid-cols-2 overflow-hidden rounded-(--card-radius) border border-line", fade)}>
      <legend className="sr-only">Style</legend>
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0 -z-10 w-1/2 bg-(--picked) transition-[inset-inline-start,background-color] duration-200 ease-out motion-reduce:transition-colors",
          value === "dark" ? "start-1/2" : "start-0"
        )}
      />
      {(["light", "dark"] as const).map((theme) => (
        <label key={theme} className="flex cursor-pointer flex-col items-center px-3 pt-8 pb-5 text-[15px] leading-6 font-semibold has-[:focus-visible]:focus-outline-inset">
          <input type="radio" name={name} value={theme} checked={value === theme} onChange={() => onChange(theme)} className="sr-only" />
          <span
            className={cn(
              "block w-full max-w-[164px] rounded-[7px] border-2 transition-[border-color] duration-200 ease-out",
              value === theme ? "border-brand" : "border-transparent"
            )}
          >
            {/* The same tokens as the screen, in the other mode. */}
            <span className={cn("block", theme)}>
              <Thumbnail place={place} className={cn(light, theme === "dark" && dark)} />
            </span>
          </span>
          <span className="mt-[11px]">{theme === "light" ? "Light" : "Dark"}</span>
        </label>
      ))}
    </fieldset>
  )
}

/** The app as a small drawing, in the colours of the tokens it is given. */
function Thumbnail({ place, className }: { place: string; className?: string }) {
  const rows = [34, 52, 28, 44, 38, 56, 24, 48, 34, 42, 30]
  return (
    <svg viewBox="0 0 160 97" aria-hidden data-density="comfortable" className={cn("block w-full rounded-[5px]", className)}>
      <rect width="160" height="97" className="fill-canvas" />
      <rect x="4.5" y="5" width="6" height="6" rx="2" className="fill-(--main)" />
      <text x="12.5" y="9.7" className="fill-ink text-[4.6px] font-semibold">
        {place.slice(0, 6)}
      </text>
      {[17, 20.5, 28, 31.5, 35, 43, 46.5, 50].map((y, n) => (
        <rect key={y} x="4.5" y={y} width={[10, 13, 10, 13, 8, 12, 9, 13][n]} height="1.2" rx=".6" className="fill-ink-3 opacity-40" />
      ))}
      <rect x="28" y="3.5" width="128.5" height="90" rx="2" className="fill-surface" />
      <rect x="31" y="6" width="14" height="1.4" rx=".7" className="fill-ink-3 opacity-60" />
      <path d="M28 10h128.5M125.5 10v83.5M125.5 31h31" className="stroke-line" strokeWidth=".6" />
      {rows.map((width, n) => (
        <g key={n} transform={`translate(0 ${10 + n * 7.6})`}>
          {n > 0 && <path d="M28 0h97.5" className="stroke-line" strokeWidth=".5" />}
          <circle cx="32" cy="3.8" r="1" className={cn(n === 1 ? "fill-(--main)" : "fill-ink-3 opacity-50")} />
          <rect x="35.5" y="3.2" width={width} height="1.2" rx=".6" className="fill-ink-3 opacity-50" />
          <rect x="118" y="3.2" width="4" height="1.2" rx=".6" className="fill-ink-3 opacity-30" />
        </g>
      ))}
      {[14, 17.5, 21, 24.5, 35, 38.5, 42].map((y, n) => (
        <rect key={y} x="128.5" y={y} width={[8, 16, 12, 18, 8, 14, 11][n]} height="1.2" rx=".6" className="fill-ink-3 opacity-40" />
      ))}
    </svg>
  )
}

function KeysToPress({ onOpen }: { onOpen: () => void }) {
  const [held, setHeld] = React.useState({ mod: false, k: false })
  const mac = useMac()

  React.useEffect(() => {
    const follow = (event: KeyboardEvent) => {
      const down = event.type === "keydown"
      if (event.key === "Meta" || event.key === "Control") setHeld((now) => ({ ...now, mod: down }))
      if (event.key.toLowerCase() === "k") setHeld((now) => ({ ...now, k: down }))
    }
    const letGo = () => setHeld({ mod: false, k: false })
    window.addEventListener("keydown", follow)
    window.addEventListener("keyup", follow)
    window.addEventListener("blur", letGo)
    return () => {
      window.removeEventListener("keydown", follow)
      window.removeEventListener("keyup", follow)
      window.removeEventListener("blur", letGo)
    }
  }, [])

  const cap = (down: boolean) =>
    cn(
      "grid size-20 place-items-center rounded-[8px] border border-line bg-surface text-[49px] leading-none font-medium text-ink shadow-[0_4px_0_var(--key)] transition-[translate,box-shadow,background-color,border-color] duration-100 ease-out group-active:translate-y-1 group-active:shadow-[0_0_0_var(--key)] motion-reduce:translate-y-0!",
      down && "translate-y-1 shadow-[0_0_0_var(--key)]"
    )

  return (
    <div className={cn("mt-8 flex w-full max-w-[600px] flex-col items-center rounded-(--card-radius) border border-line pt-[25px] pb-[27px]", fade)}>
      <OpenKey onOpen={onOpen} />
      <p className="px-4 text-[15px] leading-[23px] font-semibold">Press both keys to open it, or tap them:</p>
      <button
        type="button"
        aria-label={`Open the command menu, ${mac ? "Command" : "Ctrl"} K`}
        aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
        onClick={onOpen}
        className="group mt-[29px] flex cursor-pointer gap-3 rounded-[8px] pb-1 focus-ring"
      >
        <span className={cap(held.mod)}>{mac ? <CommandIcon play="none" size={45} strokeWidth={1.45} /> : <span className="text-[26px]">Ctrl</span>}</span>{" "}
        <span className={cap(held.k)}>K</span>
      </button>
    </div>
  )
}

/** Listens for the command menu's own keys while the step is there. */
function OpenKey({ onOpen }: { onOpen: () => void }) {
  React.useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey || event.key.toLowerCase() !== "k") return
      event.preventDefault()
      if (!event.repeat) onOpen()
    }
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [onOpen])
  return null
}

function TryStep({
  focus,
  commands,
  chip,
  onPick,
  onClose,
  onSkip,
}: {
  focus: boolean
  commands: FocusOnboardingCommand[]
  chip: string
  onPick: (id: string) => void
  onClose: () => void
  onSkip: () => void
}) {
  const [search, setSearch] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => {
    if (focus) input.current?.focus()
  }, [focus])

  return (
    <>
      <OpenKey onOpen={onClose} />
      <Title className="text-[15px] leading-[23px] font-[450] text-ink-2">Try it. Type a few letters or use the arrow keys, then press Enter.</Title>
      <Command
        label="Command menu"
        className={cn(
          card,
          "mt-[29px] h-80 max-w-[640px] animate-in overflow-hidden bg-surface fade-in-0 zoom-in-[96%] duration-[175ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] motion-reduce:zoom-in-100",
          "[&_[data-slot=command-input-wrapper]]:h-[62px] [&_[data-slot=command-input-wrapper]]:shrink-0 [&_[data-slot=command-input-wrapper]]:border-line-strong [&_[data-slot=command-input-wrapper]]:px-5 [&_[data-slot=command-input-wrapper]>svg]:hidden"
        )}
        onKeyDown={(event) => {
          /* The Enter that opened the menu may still be down. It does not pick the first action. */
          if (event.key === "Enter" && event.repeat) return event.preventDefault()
          if (event.key !== "Escape") return
          event.preventDefault()
          if (search) setSearch("")
          else onClose()
        }}
      >
        <p className="mx-[15px] mt-[15px] h-[25px] w-fit max-w-[calc(100%-30px)] truncate rounded-[4px] bg-fill px-2 text-[12px] leading-[25px] font-[450] text-ink">{chip}</p>
        <CommandInput
          ref={input}
          value={search}
          onValueChange={setSearch}
          placeholder="Type a command or search"
          className="text-[18px] font-[450] caret-brand placeholder:text-ink-2"
        />
        <CommandList className="h-auto max-h-none min-h-0 flex-1 scroll-py-1.5 p-1.5">
          <CommandEmpty className="py-14 text-[13px]">No action has that name.</CommandEmpty>
          {commands.map((command) => (
            <CommandItem
              key={command.id}
              value={command.id}
              keywords={[command.label, ...(command.keywords ?? [])]}
              onSelect={() => onPick(command.id)}
              className="mb-1 h-[42px] cursor-pointer gap-3 rounded-[6px] ps-3.5 pe-3.5 text-[13px] font-[450] last:mb-0 data-[selected=true]:[&_svg]:text-ink"
            >
              {command.icon}
              <span className="truncate">{command.label}</span>
              {command.shortcut && <Key className="ms-auto">{command.shortcut}</Key>}
            </CommandItem>
          ))}
        </CommandList>
      </Command>
      <Button type="button" className={cn(main, "mt-6")} onClick={onSkip}>
        Continue
      </Button>
    </>
  )
}

function InviteStep({
  focus,
  save,
  appName,
  draft,
  onDraft,
  invited,
  onSend,
  onNext,
}: {
  focus: boolean
  save: Save
  appName: string
  draft: string
  onDraft: (draft: string) => void
  invited: string[]
  onSend: (emails: string[]) => Promise<true | undefined>
  onNext: () => void
}) {
  const id = React.useId()
  const box = React.useRef<HTMLTextAreaElement>(null)
  const [wrong, setWrong] = React.useState<string>()
  const problem = wrong ?? save.problem

  React.useEffect(() => {
    if (focus) box.current?.focus()
  }, [focus])

  function complain(text: string) {
    setWrong(text)
    box.current?.focus()
  }

  async function send() {
    const emails = [...new Set(draft.toLowerCase().split(/[\s,;]+/).filter(Boolean))]
    const bad = emails.find((email) => !EMAIL.test(email))
    if (!emails.length) return complain("Enter an email address")
    if (bad) return complain(`${bad} is not an email address`)
    const fresh = emails.filter((email) => !invited.includes(email))
    if (!fresh.length) return complain(emails.length === 1 ? "You invited them already" : "You invited all of them already")
    setWrong(undefined)
    if (await onSend(fresh)) onDraft("")
    box.current?.focus()
  }

  return (
    <>
      <Title>Bring your team</Title>
      <Words>{appName} is made for more than one person. Ask a few of yours to join.</Words>
      <Form onSubmit={send} className={cn(card, "mt-8 block max-w-[562px] px-[31px] pt-[29px] pb-6 max-sm:px-5")}>
        <label htmlFor={id} className={label}>
          Email
        </label>
        <Textarea
          ref={box}
          id={id}
          value={draft}
          readOnly={save.pending}
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="name@example.com, name@example.com"
          aria-invalid={Boolean(problem)}
          aria-describedby={cn(`${id}-sent`, problem && `${id}-problem`)}
          onChange={(event) => {
            onDraft(event.target.value)
            setWrong(undefined)
            save.clear()
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            event.currentTarget.form?.requestSubmit()
          }}
          className="mt-[7px] max-h-40 min-h-16 rounded-[8px] px-[11px] py-[5px] leading-5 font-[450] aria-invalid:ring-0 md:text-[13px]"
        />
        <Problem id={`${id}-problem`} className="mt-1.5">
          {problem}
        </Problem>
        <div className="mt-[19px] flex min-h-8 items-center justify-end gap-3">
          <p id={`${id}-sent`} role="status" className="me-auto min-w-0 text-[13px] text-ink-2">
            {invited.length > 0 && (
              <span key={invited.length} className="flex animate-in items-center gap-1.5 fade-in-0 duration-200">
                <CheckIcon play="mount" className="shrink-0 text-brand" />
                {invited.length === 1 ? "1 invite sent" : `${invited.length} invites sent`}
              </span>
            )}
          </p>
          <MainButton pending={save.pending} waiting="Sending" className="h-8 w-auto min-w-[101px] px-4 text-[13px] font-medium">
            Send invites
          </MainButton>
        </div>
      </Form>
      {/* The way past the step hangs under it and leaves the column where it is. A low window needs the room. */}
      <Button
        type="button"
        variant={invited.length ? "default" : "ghost"}
        disabled={!invited.length || save.pending}
        className={cn(invited.length ? main : quiet, "mt-12")}
        onClick={() => {
          if (draft.trim()) return complain("Send these first, or clear the box")
          onNext()
        }}
      >
        Continue
      </Button>
      {!invited.length && <Later onClick={onNext} disabled={save.pending} className="[@media(min-height:640px)]:-mb-[64px]" />}
    </>
  )
}

function UpdatesCard({
  updates,
  follow,
  on,
  onChange,
}: {
  updates: { id: string; title: string; text: string }[]
  follow?: { title: string; text: string; link: string; href: string; icon?: React.ReactNode }
  on: string[]
  onChange: (ids: string[]) => void
}) {
  const id = React.useId()
  const row = "flex items-center gap-6 border-t border-line-strong pt-[33px] pb-[28px] first:border-t-0 first:pt-[39px] last:pb-[37px] max-sm:py-6! [&>div]:min-w-0 [&>div]:flex-1"
  const title = "block text-[15px] leading-[22px] font-semibold"
  const text = "text-[13px] leading-5 font-[450] text-ink-2"
  return (
    <div className={cn(card, "mt-8 max-w-[562px] px-[39px] max-sm:px-5")}>
      {updates.map((update) => (
        <div key={update.id} className={row}>
          <div>
            <label htmlFor={`${id}-${update.id}`} className={cn(title, "cursor-pointer")}>
              {update.title}
            </label>
            <p id={`${id}-${update.id}-text`} className={text}>
              {update.text}
            </p>
          </div>
          <Switch
            id={`${id}-${update.id}`}
            aria-describedby={`${id}-${update.id}-text`}
            checked={on.includes(update.id)}
            onCheckedChange={(checked) => onChange(checked ? [...on, update.id] : on.filter((other) => other !== update.id))}
            className="h-5 w-[30px] p-[3px] [--thumb:14px] [--travel:10px]"
          />
        </div>
      ))}
      {follow && (
        <div className={row}>
          <div>
            <p className={title}>{follow.title}</p>
            <p className={text}>{follow.text}</p>
          </div>
          <a
            href={follow.href}
            target="_blank"
            rel="noreferrer"
            className="flex h-8 shrink-0 items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 text-[13px] font-medium transition-colors duration-150 hover:bg-hover focus-ring [&_svg]:size-3.5"
          >
            {follow.icon}
            {follow.link}
          </a>
        </div>
      )}
    </div>
  )
}

function ReadyStep({
  focus,
  save,
  place,
  appName,
  tips,
  onOpen,
}: {
  focus: boolean
  save: Save
  place: string
  appName: string
  tips: FocusOnboardingTip[]
  onOpen: () => Promise<boolean | undefined>
}) {
  /* It waits while the app opens, and works again when they come back to this page. */
  const { busy: opening, finish } = useBusy()
  return (
    <Form
      onSubmit={async () => {
        if (!opening && (await onOpen())) finish()
      }}
    >
      <Title focus={focus}>{place ? `${place} is ready` : "You are ready"}</Title>
      <Words>
        Look around first. When you have something to do, press <Key>C</Key> to write your first issue.
      </Words>
      <ul className={cn("mt-[34px] grid w-full max-w-[900px] divide-line rounded-(--card-radius) border border-line text-start max-md:divide-y md:grid-cols-3 md:divide-x", fade)}>
        {tips.map((tip) => (
          <li key={tip.title} className="p-[37px] max-md:p-6">
            <span aria-hidden className="block text-ink-2 [&_svg]:size-[21px]">
              {tip.icon}
            </span>
            <h2 className="mt-[13px] text-[15px] leading-6 font-semibold">{tip.title}</h2>
            <p className="text-[15px] leading-6 font-[450] text-ink-2">{tip.text}</p>
          </li>
        ))}
      </ul>
      <Problem className="mt-6 -mb-6">{save.problem}</Problem>
      <MainButton pending={save.pending || opening !== null} waiting={`Opening ${appName}`} className="mt-12">
        Open {appName}
      </MainButton>
    </Form>
  )
}

/* ---------------------------------------------------------------- the parts */

function Form({ onSubmit, className, children }: { onSubmit: () => void; className?: string; children: React.ReactNode }) {
  return (
    <form
      noValidate
      className={cn("flex w-full flex-col items-center", className)}
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      {children}
    </form>
  )
}

/** The title takes the focus when a step has no field, so a screen reader starts there. */
function Title({ focus = false, className, children }: { focus?: boolean; className?: string; children: React.ReactNode }) {
  const title = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) title.current?.focus()
  }, [focus])
  return (
    <h1 ref={title} tabIndex={-1} className={cn("max-w-full text-[24px] leading-8 font-medium text-balance wrap-anywhere outline-none", className)}>
      {children}
    </h1>
  )
}

function Words({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("mt-3 text-[15px] leading-[23px] font-[450] text-balance text-ink-2", fade, className)}>{children}</p>
}

function Problem({ className, children, id }: { className?: string; children?: React.ReactNode; id?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className={cn("animate-in text-[12px] leading-4 font-medium wrap-anywhere text-danger-ink fade-in-0 duration-150", className)}>
      {children}
    </p>
  )
}

/** The button that submits. While it waits it keeps its size and the focus. */
function MainButton({
  pending,
  waiting,
  quiet: isQuiet = false,
  className,
  children,
}: {
  pending: boolean
  /** Read out while it waits. */
  waiting: string
  /** Only words, for a step where nothing is picked yet. */
  quiet?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <Button
      type="submit"
      variant={isQuiet ? "ghost" : "default"}
      aria-disabled={pending}
      onClick={(event) => pending && event.preventDefault()}
      className={cn(isQuiet ? cn(quiet, "text-ink") : main, "aria-disabled:opacity-100", className)}
    >
      {pending ? <Spinner label={waiting} /> : children}
    </Button>
  )
}

function Later({ onClick, disabled, className }: { onClick: () => void; disabled: boolean; className?: string }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn("mt-12 cursor-pointer rounded-[4px] px-1 text-[15px] leading-[23px] font-[450] text-ink-3 transition-colors duration-150 hover:text-ink focus-ring disabled:pointer-events-none disabled:opacity-45", className)}
    >
      Skip this for now
    </button>
  )
}

function Pager({ dots, at, reached, disabled, onPick }: { dots: string[]; at: number; reached: number; disabled: boolean; onPick: (n: number) => void }) {
  return (
    <nav aria-label="Setup steps" className="flex h-9 shrink-0 items-start justify-center">
      <p role="status" className="sr-only">
        Step {at + 1} of {dots.length}
      </p>
      <ol className="flex">
        {dots.map((dot, n) => (
          <li key={dot}>
            <button
              type="button"
              aria-label={`Step ${n + 1}, ${dot}`}
              aria-current={n === at ? "step" : undefined}
              disabled={disabled || n > reached}
              onClick={() => n !== at && onPick(n)}
              className="group grid h-6 w-7 cursor-pointer place-items-center rounded-full focus-ring-inset disabled:cursor-default"
            >
              <span
                className={cn(
                  "size-2 rounded-full bg-line-strong transition-colors duration-200 group-enabled:group-hover:bg-ink-2",
                  n <= reached && "bg-line-field",
                  n === at && "bg-ink-2"
                )}
              />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Key({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <kbd className={cn("inline-grid h-5 min-w-5 place-items-center rounded-[4px] border border-line-strong bg-surface px-1 align-middle font-[inherit] text-[11px] leading-none font-medium text-ink [&_svg]:size-3!", className)}>
      {children}
    </kbd>
  )
}

/** The key that goes with K: the Command key on Apple's machines, Ctrl on the others. */
function ModKey() {
  return useMac() ? (
    <Key>
      <CommandIcon play="none" aria-label="Command" />
    </Key>
  ) : (
    <Key>Ctrl</Key>
  )
}

function Mark() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden>
      <rect x="5" y="4" width="7" height="24" rx="3.5" />
      <path d="M15 4h3.5a8.5 8.5 0 0 1 0 17H15Z" />
    </svg>
  )
}

const TIPS: FocusOnboardingTip[] = [
  { title: "Ask your team in", text: "You can invite people at any time from your settings.", icon: <UsersIcon play="none" /> },
  { title: "Connect your tools", text: "Link your code and your chat, so issues move by themselves.", icon: <LinkIcon play="none" /> },
  {
    title: "Learn the keys",
    text: (
      <>
        See every shortcut in the app by pressing{"\u00a0"}
        <Key>?</Key>
      </>
    ),
    icon: <CommandIcon play="none" />,
  },
]

function gitHub(appName: string): FocusOnboardingHost {
  return {
    name: "GitHub",
    logo: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
    points: [
      "A branch with the number of an issue links the two.",
      "The issue moves along when its pull request is opened, merged or closed without a merge.",
      <>
        {appName} does <strong className="font-semibold">not</strong> ask to read your code.
      </>,
    ],
  }
}

/* ---------------------------------------------------------------- the rules */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ADDRESS = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** "Café Nord" to "cafe-nord". */
const toAddress = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)

/** "Acme" to "ACM", the start of an issue number. */
const ticket = (name: string) => (toAddress(name).replaceAll("-", "").slice(0, 3) || "new").toUpperCase()

type Save = ReturnType<typeof useSave>

/** One save at a time for the whole flow: its wait and what went wrong. */
function useSave(visit: number) {
  const { pending, error, setError, call } = useStepCall(visit)
  const problem = error || undefined
  const clear = () => setError("")
  /** True when it worked, false when it did not, and undefined when it did not count. */
  async function run(work: () => SaveAnswer, fallback: string) {
    const message = await call(async () => {
      const done = await attempt(work, fallback)
      return done.ok ? undefined : done.message
    })
    return message === false ? undefined : message === undefined
  }
  return { pending, problem, clear, run }
}

const noChange = () => () => {}
const isMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent)
/* The server cannot see the keyboard, so it draws the Mac key and the browser corrects it. */
const useMac = () => React.useSyncExternalStore(noChange, isMac, () => true)

const isPageDark = () => document.documentElement.classList.contains("dark")
function watchPage(onChange: () => void) {
  const watcher = new MutationObserver(onChange)
  watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => watcher.disconnect()
}

export { FocusOnboardingScreen }
export type { FocusOnboardingAnswers, FocusOnboardingCommand, FocusOnboardingHost, FocusOnboardingStep, FocusOnboardingTheme, FocusOnboardingTip }
