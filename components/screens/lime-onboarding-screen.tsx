"use client"

import * as React from "react"
import "@fontsource-variable/inter"
import "@fontsource-variable/mona-sans/wdth.css"

import { useFlow, useFrom, useHandOver, useLatest, useStepCall, useStepShown, useVisit } from "@/lib/block-hooks"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { ArrowUpDownIcon } from "@/components/icons/arrow-up-down"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { BarChartIcon } from "@/components/icons/bar-chart"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CreditCardIcon } from "@/components/icons/credit-card"
import { HeadphonesIcon } from "@/components/icons/headphones"
import { MailIcon } from "@/components/icons/mail"
import { MessageTextIcon } from "@/components/icons/message-text"
import { PlusIcon } from "@/components/icons/plus"
import { XIcon } from "@/components/icons/x"
import { Autocomplete, AutocompleteContent, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@/components/ui/autocomplete"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"

/*
 * Opening an account at a money company: the kind of account, where they
 * live and what that lets them do, a phone number proved with a code, who
 * they are, their address and their work, and the wait while it opens. Four
 * named stages with a line show how far they are. The first and the last page
 * are a deep green with a very heavy title.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow, and
 * the lists that open over the page carry the same tokens.
 * --lime is the main button and --mint the quiet one, each with its text and
 * its colour under the pointer and while pressed. --display is the font of
 * the heavy titles.
 */
const look = [
  "[font-family:'Inter_Variable',Inter,system-ui,sans-serif] [--display:'Mona_Sans_Variable',Impact,sans-serif]",
  "[--page:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--fill:#ecefeb] [--hover:#e1e5de] [--off:#e8e8e8]",
  "[--ink:#0e0f0c] [--ink-2:#454745] [--ink-3:#5f615f] [--line:#e2e2e2] [--line-field:#868685] [--edge:#6c6c6b]",
  "[--brand:#163300] [--brand-ink:#ffffff] [--focus:#163300] [--ok:#054d28] [--danger:#cb272f] [--danger-ink:#c0232b]",
  "[--lime:#9fe870] [--lime-hover:#80e142] [--lime-press:#65cf21] [--lime-ink:#163300]",
  "[--mint:#e2f6d5] [--mint-hover:#d3f2c0] [--mint-press:#c5edab] [--mint-ink:#163300]",
  "dark:[--page:#121511] dark:[--surface:#1e211d] dark:[--field:#121511] dark:[--fill:#2a2d29] dark:[--hover:#3b3e3a] dark:[--off:#30332f]",
  "dark:[--ink:#f3f5f1] dark:[--ink-2:#d6dad4] dark:[--ink-3:#a9ada7] dark:[--line:#41443f] dark:[--line-field:#8d908b] dark:[--edge:#ecede9]",
  "dark:[--brand:#9fe870] dark:[--brand-ink:#163300] dark:[--focus:#9fe870] dark:[--ok:#9fe870] dark:[--danger:#ffa8ad] dark:[--danger-ink:#ffa8ad]",
  "dark:[--lime-hover:#cdffad] dark:[--lime-press:#ecffe0]",
  "dark:[--mint:#1f4700] dark:[--mint-hover:#285c00] dark:[--mint-press:#326f05] dark:[--mint-ink:#9fe870]",
  "[--elev-pop:0_0_40px_rgb(69_71_69/0.2)] dark:[--elev-pop:0_0_40px_rgb(0_0_0/0.6)] [--overlay:rgb(14_15_12/0.4)] dark:[--overlay:rgb(0_0_0/0.6)]",
  "[--elev-card:none] [--motion-press:1] [--motion-fast:150ms]",
]

/* The first page and the last one, in light and in dark. */
const forest = [
  "[--page:#163300] [--fill:#223d0d] [--hover:#2d4919] [--ink:#9fe870] [--ink-2:#e8ebe6] [--line:#405c29] [--focus:#9fe870] [--brand:#9fe870] [--danger-ink:#ffa8ad]",
  "dark:[--page:#163300] dark:[--fill:#223d0d] dark:[--hover:#2d4919] dark:[--ink:#9fe870] dark:[--ink-2:#e8ebe6] dark:[--line:#405c29]",
  "[--lime-hover:#cdffad] [--lime-press:#ecffe0]",
]

/* A new step slides in from the side it lies on. A picture starts as one flat
   sheet and slides apart into its stack, and the lock floats while they wait. */
const MOTION = `
@keyframes lime-in{from{opacity:0;translate:var(--from) 0}}
@keyframes lime-up{from{opacity:0;translate:0 12px}}
@keyframes lime-fan{from{translate:var(--x) var(--y)}}
@keyframes lime-float{50%{translate:0 -8px;rotate:1.5deg}}
@media (prefers-reduced-motion:reduce){@keyframes lime-in{from{opacity:0}}@keyframes lime-up{from{opacity:0}}}
`

const button =
  "h-12 w-full rounded-full px-4 text-[16px] leading-6 font-semibold tracking-[-0.011em] duration-(--motion-fast) ease-in-out disabled:bg-(--off) disabled:text-ink-3 disabled:opacity-100"
const primary = cn(button, "bg-(--lime) text-(--lime-ink) hover:bg-(--lime-hover) active:bg-(--lime-press)")
const quiet = cn(button, "bg-(--mint) text-(--mint-ink) hover:bg-(--mint-hover) active:bg-(--mint-press)")
const link =
  "cursor-pointer rounded-[2px] font-semibold text-brand underline decoration-1 underline-offset-[0.28em] transition-colors duration-(--motion-fast) hover:text-ink hover:decoration-2 focus-ring disabled:pointer-events-none disabled:text-ink-3"
const small = "text-[14px] leading-[21px] tracking-[-0.006em] text-ink-2"
const body = "text-[16px] leading-6 tracking-[-0.011em] text-ink-2"
const heavy = "font-[family-name:var(--display)] font-black uppercase [font-stretch:86%] tracking-[-0.018em] [word-spacing:0.05em]"
/* The line around a field is a shadow, so it can grow inwards: 1px at rest, 2 under the pointer, 3 with the cursor in it. */
const box = cn(
  "h-12 rounded-[10px] border-0 bg-field px-4 text-[16px] leading-6 tracking-[-0.011em] text-ink shadow-[inset_0_0_0_1px_var(--line-field)] md:text-[16px]",
  "transition-shadow duration-300 ease-in-out hover:shadow-[inset_0_0_0_2px_var(--edge)] focus-visible:shadow-[inset_0_0_0_3px_var(--focus)] focus-visible:outline-transparent!",
  "aria-invalid:shadow-[inset_0_0_0_2px_var(--danger)] aria-invalid:ring-0 aria-invalid:focus-visible:shadow-[inset_0_0_0_3px_var(--danger)]",
  "disabled:bg-field disabled:opacity-50"
)
const fan = "motion-safe:[&_path]:animate-[lime-fan_700ms_cubic-bezier(0.22,1,0.36,1)]"
const panel = "rounded-[10px] border-0 p-2 shadow-(--elev-pop)"
const row =
  "h-auto min-h-12 gap-2 rounded-[10px] py-2 ps-4 pe-4 text-[16px] leading-6 tracking-[-0.011em] text-ink"

/** The youngest somebody can be. */
const MIN_AGE = 18
/** How long to wait before another code can be sent, in seconds. */
const RESEND_AFTER = 30
const CODE_LENGTH = 6
const WRONG = "Something went wrong and nothing was saved. Try again."

type LimeOnboardingStep =
  | "confirmed"
  | "account-type"
  | "country"
  | "features"
  | "phone"
  | "code"
  | "method"
  | "about"
  | "address"
  | "address-form"
  | "occupation"
  | "opening"
  | "done"

type LimeAddress = { line: string; city: string; postcode: string }

/** Everything they answered. */
type LimeOnboardingAnswers = {
  /** The id of the account type. */
  accountType: string
  /** The code of the country, such as "US". */
  country: string
  /** The state or province, for a country that has them. */
  region: string
  /** `country` is the one whose dialling code they picked, `dial` that code, `number` what they typed, digits only. */
  phone: { country: string; dial: string; number: string }
  firstName: string
  lastName: string
  /** As yyyy-mm-dd. */
  birthday: string
  address: LimeAddress
  occupation: string
}

type AccountType = { id: string; title: string; text: string; art: React.ReactNode }

type LimeCountry = {
  /** Two letters. */
  code: string
  name: string
  /** For the middle of a sentence, as in "the US". */
  inside?: string
  /** The dialling code, without the plus. */
  dial: string
  /** The fewest and the most digits a phone number has. */
  digits?: [number, number]
  /** Asks for one of these too. */
  regions?: { label: string; names: string[] }
  /** An example of a postcode there, and what one has to match. Leave out where there are none. */
  postcode?: { example: string; pattern: string }
  /** Drawn in a circle. Without it the two letters show. */
  flag?: React.ReactNode
  /** Shows it in the list, but it cannot be picked. */
  unavailable?: boolean
}

type LimeFeature = { id: string; icon: React.ReactNode; title: string; text: string; link?: { label: string; href: string } }

/** A way to get the code. `sent` is the title of the page that asks for it. */
type LimeChannel = { id: string; label: string; icon: React.ReactNode; sent: string }

type LimeOnboardingActions = {
  /** Save as they go. Called with all the answers so far when a step that asks something is done. */
  onSave?: (answers: LimeOnboardingAnswers, step: LimeOnboardingStep) => SaveAnswer
  /** Send a code to the phone. It also runs when they ask for another one. */
  onSendCode: (phone: LimeOnboardingAnswers["phone"], channel: string) => SaveAnswer
  /** Check the code. Answer `{ error }` when it is wrong. */
  onCheckCode: (code: string, phone: LimeOnboardingAnswers["phone"]) => SaveAnswer
  /** Look an address up while they type. Leave out and they type it into the form. */
  onSearchAddress?: (query: string, country: string) => Promise<LimeAddress[]> | LimeAddress[]
  /** Open the account. The waiting page stays until it answers. */
  onOpen?: (answers: LimeOnboardingAnswers) => SaveAnswer
  /** The button on the last page. Go to the app. */
  onDone?: (answers: LimeOnboardingAnswers) => void
  /** The row on the last page. Leave out to hide it. */
  onNext?: (answers: LimeOnboardingAnswers) => void
  /** The cross at the top. Leave out to hide it. */
  onClose?: (answers: LimeOnboardingAnswers) => void
}

const EMPTY: LimeOnboardingAnswers = {
  accountType: "",
  country: "",
  region: "",
  phone: { country: "", dial: "", number: "" },
  firstName: "",
  lastName: "",
  birthday: "",
  address: { line: "", city: "", postcode: "" },
  occupation: "",
}

/* The named stages in the header, the step each starts on, and how full the line is on every step. */
const STAGES: { label: string; first: LimeOnboardingStep; steps: LimeOnboardingStep[] }[] = [
  { label: "Account type", first: "account-type", steps: ["account-type"] },
  { label: "Country", first: "country", steps: ["country", "features"] },
  { label: "Phone", first: "phone", steps: ["phone", "code", "method"] },
  { label: "Your details", first: "about", steps: ["about", "address", "address-form", "occupation", "opening"] },
]
const FILLED: Partial<Record<LimeOnboardingStep, number>> = {
  "account-type": 0,
  country: 33.33,
  features: 50,
  phone: 66.67,
  code: 66.67,
  method: 66.67,
  about: 77.78,
  address: 88.89,
  "address-form": 88.89,
  occupation: 100,
  opening: 100,
}
/* What a screen reader counts, and which way a step lies from another. */
const ORDER: LimeOnboardingStep[] = ["confirmed", "account-type", "country", "features", "phone", "code", "method", "about", "address", "address-form", "occupation", "opening", "done"]
const COUNTED: LimeOnboardingStep[] = ["account-type", "country", "features", "phone", "code", "about", "address", "occupation"]

function LimeOnboardingScreen({
  appName = "Plain",
  logo,
  accountTypes = ACCOUNT_TYPES,
  countries = COUNTRIES,
  features = FEATURES,
  channels = CHANNELS,
  occupations = OCCUPATIONS,
  minAge = MIN_AGE,
  accountNote,
  phoneNote,
  nextTitle = "Bring some money in",
  nextText = "Move a first amount over now, so your account is ready when you need it. You can also do this later.",
  defaultStep = "confirmed",
  defaultAnswers,
  onStepChange,
  history = true,
  homeHref = "/",
  policyHref = "/acceptable-use",
  countriesHref = "/countries",
  securityHref = "/security",
  termsHref = "/terms",
  privacyHref = "/privacy",
  helpHref = "/help",
  className,
  ...actions
}: LimeOnboardingActions & {
  appName?: string
  /** Your mark, before the name. On a phone it stands alone. */
  logo?: React.ReactNode
  /** The kinds of account. `art` fills a box of 96 by 84. */
  accountTypes?: AccountType[]
  countries?: LimeCountry[]
  /** What they can do there: one list, or a function that makes it for a country. */
  features?: LimeFeature[] | ((country: LimeCountry) => LimeFeature[])
  /** The ways to get a code. The first is used until they pick another. */
  channels?: LimeChannel[]
  occupations?: string[]
  /** The youngest somebody can be, in years. */
  minAge?: number
  /** The small print under the kinds of account. */
  accountNote?: React.ReactNode
  /** The small print under the phone number: what they agree to. */
  phoneNote?: React.ReactNode
  /** The row on the last page. */
  nextTitle?: string
  nextText?: string
  /** Where it starts, for somebody who comes back. Pass their answers too. */
  defaultStep?: LimeOnboardingStep
  defaultAnswers?: Partial<LimeOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: LimeOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  policyHref?: string
  countriesHref?: string
  securityHref?: string
  termsHref?: string
  privacyHref?: string
  helpHref?: string
  className?: string
}) {
  const [answers, setAnswers] = React.useState<LimeOnboardingAnswers>({ ...EMPTY, ...defaultAnswers })
  const [channel, setChannel] = React.useState(channels[0])
  /* When the last code went out, so the wait goes on behind another step. */
  const [sentAt, setSentAt] = React.useState<number | null>(null)
  const [proved, setProved] = React.useState("")
  /* What they typed on a step and did not send, so it is there again when they come back to it. */
  const [typed, setTyped] = React.useState<Record<string, string>>({})
  const type = React.useCallback((name: string, value: string) => setTyped((all) => ({ ...all, [name]: value })), [])
  const root = React.useRef<HTMLDivElement>(null)
  const flow = useFlow(defaultStep, onStepChange, { history, about: JSON.stringify([answers, typed]), name: "lime-onboarding" })
  const { step, moved } = flow
  const from = useFrom(flow) ?? step
  const back = ORDER.indexOf(step) < ORDER.indexOf(from)
  const visit = useVisit(undefined, flow.visit)
  const handOver = useHandOver()
  const handNext = useHandOver()

  /**
   * Take it before a wait and call it after. It goes on, unless they left or
   * went to another step in the meantime, even when they are on this one again.
   */
  function onward() {
    const isOn = visit()
    return { isOn, goOn: (next: LimeOnboardingStep) => isOn() && go(next) }
  }

  /** There is no way back to a code that was used, or once the account is being opened. */
  const go = (next: LimeOnboardingStep) => flow.go(next, next === "opening" || next === "done" || (step === "code" && next === "about") ? "close" : undefined)
  useStepShown(flow.visit, () => root.current?.scrollIntoView({ block: "start" }))

  /** Keeps the answers, saves them, and goes on when that worked. Answers what went wrong. */
  async function save(patch: Partial<LimeOnboardingAnswers>, next: LimeOnboardingStep, { isOn, goOn } = onward()) {
    /* Gone already, while something before this ran. */
    if (!isOn()) return
    const all = { ...answers, ...patch }
    setAnswers(all)
    if (actions.onSave) {
      const saved = await attempt(() => actions.onSave?.(all, step), WRONG)
      if (!saved.ok) return saved.message
    }
    /* On another step they may be typing by now. */
    if (!isOn()) return
    setTyped({})
    goOn(next)
  }

  async function send(phone: LimeOnboardingAnswers["phone"], by: LimeChannel) {
    const sent = await attempt(() => actions.onSendCode(phone, by.id), "The code could not be sent. Try again.")
    if (!sent.ok) return sent.message
    setSentAt(clock())
    setProved("")
  }

  const country = countries.find((c) => c.code === answers.country)
  const isForest = step === "confirmed" || step === "done"
  const afterFeatures = proved && proved === `${answers.phone.dial}${answers.phone.number}`
  const addressStep: LimeOnboardingStep = actions.onSearchAddress && !answers.address.line ? "address" : "address-form"

  const steps: Record<LimeOnboardingStep, () => React.ReactNode> = {
    confirmed: () => (
      <Milestone focus={moved} art={<KeyArt />} title="Your email works" text="Next, a few questions, and then the account is yours." className="justify-center pt-[122px]">
        <Button type="button" className={cn(primary, "mt-[17px] sm:w-[392px]")} onClick={() => go("account-type")}>
          Continue
        </Button>
      </Milestone>
    ),
    "account-type": () => (
      <AccountTypes
        focus={moved}
        types={accountTypes}
        value={answers.accountType}
        onPick={(accountType) => save({ accountType }, "country")}
        note={
          accountNote ?? (
            <>
              Follow our <Outside href={policyHref}>rules for using {appName}</Outside>. For money you earn with a business, pick a business account.
            </>
          )
        }
      />
    ),
    country: () => (
      <CountryStep
        focus={moved}
        countries={countries}
        defaultCountry={answers.country}
        defaultRegion={answers.region}
        onBack={() => go("account-type")}
        onCountry={(code, region) =>
          save({ country: code, region, ...(code !== answers.country && { address: EMPTY.address }) }, "features")
        }
        note={
          <>
            What you can use depends on the rules where you live. See{" "}
            <a href={countriesHref} className={link}>
              where we work
            </a>{" "}
            before you go on, if you are about to move.
          </>
        }
      />
    ),
    features: () => (
      <Column onBack={() => go("country")}>
        <div className="mx-auto mt-6 size-[72px] motion-safe:animate-[lime-up_300ms_ease-out_80ms_backwards]">
          <Flag country={country} className="size-full text-[24px]" />
        </div>
        <Title focus={moved} big className="mt-8" text="This is what is open to people who live there.">
          {`Your ${appName} account in ${country?.inside ?? country?.name ?? "your country"}`}
        </Title>
        <ul className="mt-10 grid gap-8">
          {(typeof features === "function" ? (country ? features(country) : []) : features).map((feature) => (
            <li key={feature.id} className="flex gap-4">
              <Round badge={<CheckIcon play="none" className="size-2.5" strokeWidth={1.4} />}>{feature.icon}</Round>
              <div className="min-w-0">
                <h2 className="text-[18px] leading-6 font-semibold tracking-[-0.012em]">{feature.title}</h2>
                <p className={cn(small, "mt-1")}>{feature.text}</p>
                {feature.link && (
                  <p className={small}>
                    <a href={feature.link.href} className={link}>
                      {feature.link.label}
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        {/* A number that was proved before is not asked for again. */}
        <Button type="button" className={cn(primary, "mt-[46px]")} onClick={() => go(afterFeatures ? "about" : "phone")}>
          Continue
        </Button>
      </Column>
    ),
    phone: () => (
      <PhoneStep
        focus={moved}
        countries={countries}
        phone={answers.phone.dial ? answers.phone : { country: country?.code ?? "", dial: country?.dial ?? "", number: "" }}
        onBack={() => go("features")}
        onPhone={async (phone) => {
          setAnswers((all) => ({ ...all, phone }))
          const { goOn } = onward()
          const problem = await send(phone, channel)
          if (problem) return problem
          goOn("code")
        }}
        text={
          <>
            It keeps other people out of your account. <Outside href={securityHref}>Learn more</Outside>
          </>
        }
        note={
          phoneNote ?? (
            <>
              <p>We send a code to this number when you log in and when you pay for something. You can pick another way in your settings later. Your phone company may charge you for a message.</p>
              <p className="mt-4">
                <Outside href={termsHref}>Terms of use</Outside> <Outside href={privacyHref}>Privacy policy</Outside>
              </p>
            </>
          )
        }
      />
    ),
    code: () => (
      <CodeStep
        focus={moved}
        channel={channel}
        phone={answers.phone}
        sentAt={sentAt}
        onBack={() => go("phone")}
        onAnother={channels.length > 1 ? () => go("method") : undefined}
        onResend={() => send(answers.phone, channel)}
        onCode={async (code) => {
          const visited = onward()
          /* Only the save failed the last time. A code works once, so it is not checked again. */
          if (!afterFeatures) {
            const checked = await attempt(() => actions.onCheckCode(code, answers.phone), "The code could not be checked. Try again.")
            if (!checked.ok) return checked.message
            setProved(`${answers.phone.dial}${answers.phone.number}`)
          }
          return save({}, "about", visited)
        }}
      />
    ),
    method: () => (
      <MethodStep
        focus={moved}
        channels={channels}
        number={answers.phone.number}
        helpHref={helpHref}
        onBack={() => go("code")}
        onPick={async (by) => {
          const { goOn } = onward()
          const problem = await send(answers.phone, by)
          if (problem) return problem
          setChannel(by)
          goOn("code")
        }}
      />
    ),
    about: () => (
      <AboutStep focus={moved} countries={countries} answers={answers} minAge={minAge} onAbout={(patch) => save(patch, addressStep)} />
    ),
    address: () => (
      <SearchStep
        focus={moved}
        onSearch={async (query) => (await actions.onSearchAddress?.(query, answers.country)) ?? []}
        onBack={() => go("about")}
        onManual={() => go("address-form")}
        onAddress={(address) => {
          setAnswers((all) => ({ ...all, address }))
          go("address-form")
        }}
      />
    ),
    "address-form": () => (
      <AddressStep
        focus={moved}
        country={country}
        address={answers.address}
        onType={(address) => setAnswers((all) => ({ ...all, address }))}
        onAddress={(address) => save({ address }, "occupation")}
        onBack={() => go(actions.onSearchAddress ? "address" : "about")}
      />
    ),
    occupation: () => (
      <OccupationStep
        focus={moved}
        occupations={occupations}
        value={answers.occupation}
        onBack={() => go("address-form")}
        onOccupation={(occupation) => save({ occupation }, actions.onOpen ? "opening" : "done")}
      />
    ),
    opening: () => (
      <OpeningStep focus={moved} onOpen={() => attempt(() => actions.onOpen?.(answers), "Your account could not be opened. Your answers are kept.")} onOpened={() => go("done")} onBack={() => go("occupation")} />
    ),
    done: () => {
      const type = accountTypes.find((t) => t.id === answers.accountType)
      return (
        <Milestone
          focus={moved}
          art={<LockArt open />}
          title="Ready to go"
          wide
          className="pt-[99px]"
          text={
            <>
              {type ? `Your ${type.title.toLowerCase()}` : "Your account"} is <strong className="font-semibold text-ink">open</strong>
              {answers.firstName && `, ${answers.firstName.split(" ")[0]}`}. We have sent the details to your email.
            </>
          }
        >
          {actions.onNext && (
            <button
              type="button"
              className="group mt-8 flex w-full max-w-[600px] cursor-pointer items-center gap-3 rounded-[16px] border border-line p-6 py-9 text-start transition-colors duration-(--motion-fast) focus-ring hover:bg-fill max-sm:p-4"
              onClick={() => handNext(() => actions.onNext?.(answers))}
            >
              <span className="grid size-12 shrink-0 place-items-center self-start rounded-full border border-line">
                <PlusIcon size={24} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] leading-6 font-semibold tracking-[-0.011em]">{nextTitle}</span>
                <span className={cn(small, "block sm:me-10")}>{nextText}</span>
              </span>
              <ChevronRightIcon className="size-5 shrink-0" strokeWidth={0.9} />
            </button>
          )}
          <Button type="button" className={cn(primary, "mt-6 sm:w-[300px]")} onClick={() => handOver(() => actions.onDone?.(answers))}>
            Done
          </Button>
        </Milestone>
      )
    },
  }

  return (
    <div
      ref={root}
      data-density="comfortable"
      className={cn(look, isForest && forest, "flex min-h-dvh flex-col overflow-x-clip bg-page text-[16px] text-ink antialiased transition-colors duration-[350ms] ease-linear", className)}
    >
      <style href="lime-onboarding" precedence="default">
        {MOTION}
      </style>
      {step !== "confirmed" && (
        <Header
          appName={appName}
          logo={logo}
          homeHref={homeHref}
          step={step}
          onStage={go}
          onClose={actions.onClose && (() => actions.onClose?.(answers))}
        />
      )}
      {/* Keyed by the visit, so each step starts clean and comes in from its own side. */}
      <main
        key={flow.visit}
        className={cn(
          "flex w-full flex-1 flex-col",
          moved && !isForest && (back ? "[--from:-24px]" : "[--from:24px]"),
          moved && !isForest && "animate-[lime-in_300ms_ease-out]"
        )}
      >
        <Typed value={{ typed, type }}>{steps[step]()}</Typed>
      </main>
    </div>
  )
}

/* ---- The header ---- */

function Header({
  appName,
  logo,
  homeHref,
  step,
  onStage,
  onClose,
}: {
  appName: string
  logo?: React.ReactNode
  homeHref: string
  step: LimeOnboardingStep
  onStage: (step: LimeOnboardingStep) => void
  onClose?: () => void
}) {
  const now = STAGES.findIndex((stage) => stage.steps.includes(step))
  const done = FILLED[step]
  const counted = step === "address-form" ? "address" : step === "method" ? "code" : step
  const count = COUNTED.indexOf(counted) + 1

  return (
    <header className={cn("border-b transition-colors duration-[350ms]", done === undefined ? "border-transparent" : "border-line")}>
      <div
        className={cn(
          "relative mx-auto flex h-24 max-w-[1164px] justify-between px-4 pt-[23px] sm:h-32 sm:px-6 sm:pt-[11px] min-[72.5rem]:h-26 min-[72.5rem]:pt-6",
          done === undefined && "h-24 sm:h-24 sm:pt-6 min-[72.5rem]:h-24"
        )}
      >
        <a href={homeHref} aria-label={appName} className="mt-2 flex h-8 items-center gap-2 self-start rounded-[4px] text-[24px] leading-none font-bold tracking-[-0.04em] text-brand focus-ring">
          {logo}
          <span className={cn(logo && "max-sm:hidden")}>{appName}</span>
        </a>
        {done !== undefined && (
          <nav
            aria-label="Progress"
            className="absolute inset-x-4 bottom-4 h-1 sm:inset-x-16 sm:top-[69px] sm:bottom-auto min-[72.5rem]:inset-x-0 min-[72.5rem]:top-[34px] min-[72.5rem]:mx-auto min-[72.5rem]:w-[514px]"
          >
            <div aria-hidden className="absolute inset-0 rounded-[8px] bg-line-field" />
            <div
              aria-hidden
              style={{ width: `${done}%` }}
              className={cn("absolute inset-y-0 start-0 rounded-[8px] bg-brand transition-[width] duration-600 ease-in-out motion-reduce:transition-none", done > 0 && done < 100 && "shadow-[0_0_0_4px_var(--page)]")}
            />
            <ol className="contents">
              {STAGES.map((stage, n) => (
                <li
                  key={stage.label}
                  aria-current={n === now ? "step" : undefined}
                  style={{ insetInlineStart: `${(n / (STAGES.length - 1)) * 100}%` }}
                  className={cn(
                    "absolute top-3.5 text-[14px] leading-[21px] tracking-[-0.006em] whitespace-nowrap transition-colors duration-600 ease-in-out sm:-translate-x-1/2 sm:rtl:translate-x-1/2",
                    /* A phone has room for one name, and it stands between the mark and the cross. */
                    "max-sm:start-1/2! max-sm:-top-[41px] max-sm:-translate-x-1/2 max-sm:text-[16px] max-sm:leading-6 max-sm:rtl:translate-x-1/2",
                    n === now ? "font-semibold text-ink max-sm:animate-[lime-in_300ms_ease-in] max-sm:[--from:-8px]" : "text-ink-2 max-sm:hidden"
                  )}
                >
                  {n < now && step !== "opening" ? (
                    <button type="button" className="cursor-pointer rounded-[2px] hover:text-ink hover:underline focus-ring" onClick={() => onStage(stage.first)}>
                      {stage.label}
                    </button>
                  ) : (
                    stage.label
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p role="status" className="sr-only">
          {count > 0 && `Step ${count} of ${COUNTED.length}`}
        </p>
        {onClose && (
          <Button type="button" variant="ghost" aria-label="Leave" className={cn("size-12 text-brand hover:bg-fill hover:text-brand", done !== undefined && "min-[72.5rem]:mt-1")} onClick={onClose}>
            <XIcon className="size-8" strokeWidth={0.75} />
          </Button>
        )}
      </div>
    </header>
  )
}

/* ---- The steps ---- */

function AccountTypes({
  focus,
  types,
  value,
  note,
  onPick,
}: {
  focus: boolean
  types: AccountType[]
  value: string
  note: React.ReactNode
  onPick: (id: string) => Promise<string | undefined>
}) {
  const { pending, error, call } = useStepCall()
  const [picked, setPicked] = React.useState(value)

  return (
    <Column wide>
      <Title focus={focus} small text="Need both? Add the other one at any time.">
        Who is this account for?
      </Title>
      <ul className="mt-10 grid gap-x-6 gap-y-3 sm:auto-cols-fr sm:grid-flow-col">
        {types.map((type) => (
          <li key={type.id}>
            {/* Pressing one goes on. The one picked before keeps its line and its tick. */}
            <button
              type="button"
              aria-pressed={picked === type.id}
              aria-busy={pending && picked === type.id}
              className={cn(
                "group relative flex h-full w-full cursor-pointer items-center gap-4 rounded-[10px] bg-fill p-4 text-start transition-[background-color,box-shadow] duration-(--motion-fast) ease-in-out focus-ring hover:bg-hover",
                "sm:min-h-[291px] sm:flex-col sm:gap-0 sm:px-6 sm:pt-[57px] sm:pb-[22px] sm:text-center",
                picked === type.id && "shadow-[inset_0_0_0_2px_var(--brand)]"
              )}
              onClick={() => {
                if (pending) return
                setPicked(type.id)
                call(() => onPick(type.id))
              }}
            >
              <span aria-hidden className="block h-[63px] w-[72px] shrink-0 transition-[translate,rotate] duration-300 ease-out group-hover:-translate-y-1 group-hover:-rotate-3 motion-reduce:transition-none motion-reduce:group-hover:translate-none motion-reduce:group-hover:rotate-none sm:h-[84px] sm:w-24 [&>svg]:size-full">
                {type.art}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[18px] leading-7 font-semibold tracking-[-0.015em] sm:mt-[45px] sm:text-[22px]">{type.title}</span>
                <span className={cn(small, "mx-auto block text-balance sm:mt-2 sm:max-w-[300px]")}>{type.text}</span>
              </span>
              <span aria-hidden className="grid size-6 shrink-0 place-items-center sm:absolute sm:end-4 sm:top-4">
                {pending && picked === type.id ? (
                  <Spinner className="size-5" />
                ) : picked === type.id ? (
                  <span className="grid size-6 place-items-center rounded-full bg-brand text-brand-ink">
                    <CheckIcon play="mount" />
                  </span>
                ) : (
                  <ChevronRightIcon className="sm:hidden" />
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Notice>{error}</Notice>
      <p className={cn(small, "mx-auto mt-[51px] max-w-[526px] text-center text-pretty")}>{note}</p>
    </Column>
  )
}

function CountryStep({
  focus,
  countries,
  defaultCountry,
  defaultRegion,
  note,
  onBack,
  onCountry,
}: {
  focus: boolean
  countries: LimeCountry[]
  defaultCountry: string
  defaultRegion: string
  note: React.ReactNode
  onBack: () => void
  onCountry: (code: string, region: string) => Promise<string | undefined>
}) {
  const { pending, error, call } = useStepCall()
  const [code, setCode] = useTyped("country.code", defaultCountry)
  const [region, setRegion] = useTyped("country.region", defaultRegion)
  const regions = countries.find((c) => c.code === code)?.regions

  return (
    <Column onBack={onBack}>
      <Title focus={focus} small text="It decides what we can offer you. We may ask for proof of it later.">
        Which country is your home?
      </Title>
      <form
        noValidate
        className="mt-10"
        onSubmit={(event) => {
          event.preventDefault()
          call(() => onCountry(code, regions ? region : ""))
        }}
      >
        <Picker
          label="Country or region"
          options={countryOptions(countries)}
          value={code}
          onChange={(next) => {
            if (next !== code) setRegion("")
            setCode(next)
          }}
        />
        {regions && (
          <div className="mt-6 motion-safe:animate-[lime-up_300ms_ease-out]">
            <Picker label={regions.label} options={regions.names.map((name) => ({ value: name, label: name }))} value={region} onChange={setRegion} />
          </div>
        )}
        <Notice>{error}</Notice>
        <Submit className="mt-6" pending={pending} disabled={!code || (!!regions && !region)}>
          Continue
        </Submit>
      </form>
      {code && <p className={cn(small, "mt-6 text-center text-pretty motion-safe:animate-[lime-in_300ms_ease-out]")}>{note}</p>}
    </Column>
  )
}

function PhoneStep({
  focus,
  countries,
  phone,
  text,
  note,
  onBack,
  onPhone,
}: {
  focus: boolean
  countries: LimeCountry[]
  phone: LimeOnboardingAnswers["phone"]
  text: React.ReactNode
  note: React.ReactNode
  onBack: () => void
  onPhone: (phone: LimeOnboardingAnswers["phone"]) => Promise<string | undefined>
}) {
  const { pending, error, setError, call } = useStepCall()
  const [code, setCode] = useTyped("phone.code", phone.country)
  const [number, setNumber] = useTyped("phone.number", spaced(phone.number))
  const [wrong, setWrong] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const country = countries.find((c) => c.code === code)

  return (
    <Column onBack={onBack}>
      <Title small text={text}>
        Which phone can we send a code to?
      </Title>
      <form
        noValidate
        className="mt-6"
        onSubmit={async (event) => {
          event.preventDefault()
          const digits = number.replace(/\D/g, "")
          const [least, most] = country?.digits ?? [6, 14]
          const problem = !country
            ? "Pick the code of your country first"
            : digits.length < least
              ? "This number is too short"
              : digits.length > most
                ? "This number is too long"
                : ""
          setWrong(problem)
          if (problem) return field.current?.focus()
          await call(() => onPhone({ country: code, dial: country?.dial ?? "", number: digits }))
        }}
      >
        <div role="group" aria-labelledby={`${id}-group`}>
          <span id={`${id}-group`} className={cn(small, "block")}>
            Your phone number
          </span>
          <div className="mt-[7px] flex gap-3">
            <div className="w-[120px] shrink-0">
              <Picker
                label="Country code"
                hideLabel
                wide
                options={countries.map((c) => ({ value: c.code, label: c.name, end: `+${c.dial}`, short: `+${c.dial}`, icon: <Flag country={c} /> }))}
                value={code}
                onChange={(next) => {
                  setCode(next)
                  setWrong("")
                }}
              />
            </div>
            <Input
              ref={field}
              type="tel"
              autoComplete="tel-national"
              aria-label="Phone number"
              aria-invalid={wrong ? true : undefined}
              aria-describedby={wrong ? `${id}-wrong` : undefined}
              className={box}
              autoFocus={focus}
              value={number}
              onChange={(event) => {
                setNumber(event.target.value.replace(/[^\d\s()+.-]/g, ""))
                setWrong("")
                setError("")
              }}
              onBlur={() => setNumber(spaced(number))}
            />
          </div>
        </div>
        <Problem id={`${id}-wrong`}>{wrong}</Problem>
        <Notice>{error}</Notice>
        <Submit className="mt-6" pending={pending} disabled={!/\d/.test(number)}>
          Send the code
        </Submit>
      </form>
      <div className={cn(small, "mt-4 text-center text-pretty")}>{note}</div>
    </Column>
  )
}

function CodeStep({
  focus,
  channel,
  phone,
  sentAt,
  onBack,
  onAnother,
  onResend,
  onCode,
}: {
  focus: boolean
  channel: LimeChannel
  phone: LimeOnboardingAnswers["phone"]
  sentAt: number | null
  onBack: () => void
  onAnother?: () => void
  onResend: () => Promise<string | undefined>
  onCode: (code: string) => Promise<string | undefined>
}) {
  const check = useStepCall()
  const resend = useStepCall()
  const [code, setCode] = React.useState("")
  const [wrong, setWrong] = React.useState("")
  const [again, setAgain] = React.useState(false)
  const left = useWait(sentAt)
  const field = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const problem = wrong || check.error

  return (
    <Column onBack={onBack}>
      <div aria-hidden className={cn("mx-auto mt-[52px] w-[140px]", fan)}>
        <BubbleArt />
      </div>
      <Title small className="mt-[51px]" text={
          <span className="flex flex-wrap items-baseline justify-center gap-x-2 pt-0.5">
            <span>
              Sent to{" "}
              <strong className="font-semibold whitespace-nowrap text-ink">
                +{phone.dial} {spaced(phone.number)}
              </strong>
              .
            </span>
            <button type="button" className={link} onClick={onBack}>
              Use another number
            </button>
          </span>
        }
      >
        {channel.sent}
      </Title>
      <form
        noValidate
        className="mt-[29px]"
        onSubmit={async (event) => {
          event.preventDefault()
          if (check.pending) return
          const problem = code.length < CODE_LENGTH ? (code ? `The code has ${CODE_LENGTH} digits` : `Enter the ${CODE_LENGTH} digits we sent you`) : ""
          setWrong(problem)
          setAgain(false)
          if (problem || (await check.call(() => onCode(code)))) field.current?.focus()
        }}
      >
        <label htmlFor={`${id}-code`} className={cn(body, "block leading-6")}>
          Your {CODE_LENGTH} digit code
        </label>
        <Input
          ref={field}
          id={`${id}-code`}
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? `${id}-wrong` : undefined}
          /* A space after each digit, as they are read out. */
          className={cn(box, "mt-[7px] tracking-[0.62em] tabular-nums")}
          autoFocus={focus}
          value={code}
          onChange={(event) => {
            setCode(event.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))
            setWrong("")
            check.setError("")
          }}
        />
        <Problem id={`${id}-wrong`}>{problem}</Problem>
        <div className="mt-3 flex min-h-6 flex-wrap items-center gap-x-3">
          <button
            type="button"
            className={cn(link, "text-[16px] leading-6 tracking-[-0.011em] tabular-nums aria-disabled:text-ink-3")}
            disabled={left > 0}
            /* Not disabled while it sends, or the focus would be lost. */
            aria-disabled={resend.pending || undefined}
            onClick={async () => {
              if (resend.pending) return
              setAgain(false)
              if (await resend.call(onResend)) return
              setAgain(true)
              setCode("")
              check.setError("")
              field.current?.focus()
            }}
          >
            {left > 0 ? `Send it again in 0:${String(left).padStart(2, "0")}` : resend.pending ? "Sending" : "Send it again"}
          </button>
          <span role="status" className={small}>
            {again && "A new code is on its way."}
          </span>
        </div>
        <Notice>{resend.error}</Notice>
        <Submit className="mt-9" pending={check.pending}>
          Done
        </Submit>
        {onAnother && (
          <p className="mt-5 text-center text-[16px] leading-6 tracking-[-0.011em]">
            <button type="button" className={link} onClick={onAnother}>
              Get it another way
            </button>
          </p>
        )}
      </form>
    </Column>
  )
}

function MethodStep({
  focus,
  channels,
  number,
  helpHref,
  onBack,
  onPick,
}: {
  focus: boolean
  channels: LimeChannel[]
  number: string
  helpHref: string
  onBack: () => void
  onPick: (channel: LimeChannel) => Promise<string | undefined>
}) {
  const { pending, error, call } = useStepCall()
  const [picked, setPicked] = React.useState("")

  return (
    <div className="mx-auto w-full max-w-[534px] px-6 pt-8 pb-24">
      <Button type="button" aria-label="Back to the code" className="size-12 bg-fill text-brand hover:bg-hover" onClick={onBack}>
        <ArrowLeftIcon className="size-6" strokeWidth={0.9} />
      </Button>
      <Heading focus={focus} className="mt-6 text-[30px] leading-[34px] font-semibold tracking-[-0.025em] text-balance">
        How do you want to get your code?
      </Heading>
      <p className={cn(body, "mt-2")}>The number ends in {number.slice(-4) || "the digits you gave us"}. An email goes to the address you signed up with.</p>
      <ul className="mt-6 grid gap-[7px]">
        {channels.map((channel) => (
          <li key={channel.id}>
            <button
              type="button"
              aria-busy={pending && picked === channel.id}
              className="flex min-h-[72px] w-full cursor-pointer items-center gap-4 rounded-[16px] px-4 py-3 text-start text-[16px] leading-6 font-semibold tracking-[-0.011em] transition-colors duration-(--motion-fast) focus-ring hover:bg-fill"
              onClick={() => {
                if (pending) return
                setPicked(channel.id)
                call(() => onPick(channel))
              }}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-fill">{channel.icon}</span>
              <span className="flex-1">{channel.label}</span>
              {pending && picked === channel.id ? <Spinner className="size-5" /> : <ChevronRightIcon className="size-5" strokeWidth={0.9} />}
            </button>
          </li>
        ))}
      </ul>
      <Notice>{error}</Notice>
      <p className="mt-10 text-center text-[16px] leading-6 tracking-[-0.011em]">
        <a href={helpHref} className={link}>
          None of these work for me
        </a>
      </p>
    </div>
  )
}

function AboutStep({
  focus,
  countries,
  answers,
  minAge,
  onAbout,
}: {
  focus: boolean
  countries: LimeCountry[]
  answers: LimeOnboardingAnswers
  minAge: number
  onAbout: (patch: Partial<LimeOnboardingAnswers>) => Promise<string | undefined>
}) {
  const { pending, error, call } = useStepCall()
  const [code, setCode] = useTyped("about.country", answers.country)
  const [region, setRegion] = useTyped("about.region", answers.region)
  const [first, setFirst] = useTyped("about.first", answers.firstName)
  const [last, setLast] = useTyped("about.last", answers.lastName)
  const [y, m, d] = answers.birthday.split("-")
  const [month, setMonth] = useTyped("about.month", m ?? "")
  const [day, setDay] = useTyped("about.day", d ? String(Number(d)) : "")
  const [year, setYear] = useTyped("about.year", y ?? "")
  const [wrong, setWrong] = React.useState<{ country?: string; region?: string; first?: string; last?: string; date?: string; part?: "month" | "day" | "year" }>({})
  const form = React.useRef<HTMLFormElement>(null)
  const id = React.useId()
  const regions = countries.find((c) => c.code === code)?.regions
  const dateProps = (part: "month" | "day" | "year") => ({
    "aria-invalid": wrong.date && (!wrong.part || wrong.part === part) ? true : undefined,
    "aria-describedby": wrong.date ? `${id}-date` : undefined,
  })

  return (
    <Column form>
      <Title>Now, about you</Title>
      <form
        ref={form}
        noValidate
        className="mt-[33px]"
        onSubmit={async (event) => {
          event.preventDefault()
          const found = {
            country: code ? "" : "Pick the country you live in",
            region: regions && !region ? `Pick your ${regions.label.toLowerCase()}` : "",
            first: first.trim() ? "" : "Enter your first name as it is on your ID",
            last: last.trim() ? "" : "Enter your last name as it is on your ID",
            ...checkBirthday(year, month, day, minAge),
          }
          setWrong(found)
          const at = found.country ? "country" : found.region ? "region" : found.first ? "first" : found.last ? "last" : found.date ? (found.part ?? "month") : ""
          if (at) return form.current?.querySelector<HTMLElement>(`[data-field=${at}]`)?.focus()
          const moved = code !== answers.country
          await call(() =>
            onAbout({
              country: code,
              region: regions ? region : "",
              firstName: first.trim(),
              lastName: last.trim(),
              birthday: `${year}-${month}-${day.padStart(2, "0")}`,
              ...(moved && { address: EMPTY.address }),
            })
          )
        }}
      >
        <Picker
          label="Country you live in"
          field="country"
          showLabel
          options={countryOptions(countries).map((option) => ({ ...option, plain: true }))}
          value={code}
          error={wrong.country}
          onChange={(next) => {
            if (next !== code) setRegion("")
            setCode(next)
            setWrong({ ...wrong, country: "" })
          }}
        />
        {regions && code !== answers.country && (
          <div className="mt-[33px] motion-safe:animate-[lime-up_300ms_ease-out]">
            <Picker label={regions.label} field="region" showLabel options={regions.names.map((name) => ({ value: name, label: name }))} value={region} error={wrong.region} onChange={(next) => {
                setRegion(next)
                setWrong({ ...wrong, region: "" })
              }}
            />
          </div>
        )}
        <TextField
          className="mt-[41px]"
          data-field="first"
          label="First and middle names, as on your ID"
          autoComplete="given-name"
          autoFocus={focus}
          value={first}
          error={wrong.first}
          onChange={(event) => {
            setFirst(event.target.value)
            setWrong({ ...wrong, first: "" })
          }}
        />
        <TextField
          className="mt-[33px]"
          data-field="last"
          label="Last names, as on your ID"
          autoComplete="family-name"
          value={last}
          error={wrong.last}
          onChange={(event) => {
            setLast(event.target.value)
            setWrong({ ...wrong, last: "" })
          }}
        />
        <fieldset className="mt-[33px]">
          <legend className="text-[14px] leading-[22px] font-semibold tracking-[-0.006em]">Date of birth</legend>
          <div className="mt-[3px] grid grid-cols-[1fr_1fr] gap-x-3 gap-y-3 sm:grid-cols-[217px_125px_1fr]">
            <div className="max-sm:col-span-2">
              <label htmlFor={`${id}-month`} className={cn(small, "block")}>
                Month
              </label>
              <Select
                name="bday-month"
                autoComplete="bday-month"
                value={month}
                onValueChange={(next) => {
                  setMonth(next)
                  setWrong({ ...wrong, date: "" })
                }}
              >
                <SelectTrigger
                  id={`${id}-month`}
                  data-field="month"
                  {...dateProps("month")}
                  className={cn(box, "mt-px w-full pe-3 data-[placeholder]:text-ink-3 [&>svg]:text-ink-2")}
                >
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent data-density="comfortable" sideOffset={8} className={cn(look, "rounded-[10px] border-0")}>
                  {MONTHS.map((name, n) => (
                    <SelectItem key={name} value={String(n + 1).padStart(2, "0")} className={cn(row, "min-h-10 py-1.5 pe-10")}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <TextField
              tight
              data-field="day"
              label="Day"
              placeholder="DD"
              inputMode="numeric"
              autoComplete="bday-day"
              {...dateProps("day")}
              value={day}
              onChange={(event) => {
                setDay(event.target.value.replace(/\D/g, "").slice(0, 2))
                setWrong({ ...wrong, date: "" })
              }}
            />
            <TextField
              tight
              data-field="year"
              label="Year"
              placeholder="YYYY"
              inputMode="numeric"
              autoComplete="bday-year"
              {...dateProps("year")}
              value={year}
              onChange={(event) => {
                setYear(event.target.value.replace(/\D/g, "").slice(0, 4))
                setWrong({ ...wrong, date: "" })
              }}
            />
          </div>
          <Problem id={`${id}-date`}>{wrong.date}</Problem>
        </fieldset>
        <Notice>{error}</Notice>
        <Submit className="mt-10" pending={pending}>
          Save and continue
        </Submit>
      </form>
    </Column>
  )
}

function SearchStep({
  focus,
  onSearch,
  onBack,
  onManual,
  onAddress,
}: {
  focus: boolean
  onSearch: (query: string) => Promise<LimeAddress[]>
  onBack: () => void
  onManual: () => void
  onAddress: (address: LimeAddress) => void
}) {
  const [query, setQuery] = React.useState("")
  const [found, setFound] = React.useState<{ state: "idle" | "busy" | "ready" | "failed"; list: LimeAddress[] }>({ state: "idle", list: [] })
  /* The number of the newest search. An answer to an older one is dropped. */
  const newest = React.useRef(0)
  const id = React.useId()

  React.useEffect(() => {
    const text = query.trim()
    const mine = ++newest.current
    if (text.length < 3) return
    /* Waits until they stop typing, so not every letter asks the server. */
    const timer = setTimeout(async () => {
      setFound((now) => ({ ...now, state: "busy" }))
      const answer = await attempt(() => onSearch(text), "")
      if (mine === newest.current) setFound(answer.ok ? { state: "ready", list: answer.value } : { state: "failed", list: [] })
    }, 250)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a new function on each render is the same search
  }, [query])

  const asked = query.trim().length >= 3

  return (
    <Column form>
      <Title text="The place you live, not a post box or an office. We may ask you for a letter or a bill that shows it.">Where can we find you?</Title>
      <div className="mt-[33px]">
        <label htmlFor={`${id}-search`} className="block text-[14px] leading-5 font-semibold tracking-[-0.006em]">
          Search for an address or postcode
        </label>
        <Autocomplete
          items={asked ? found.list : []}
          value={query}
          filter={null}
          itemToStringValue={(address: LimeAddress) => address.line}
          onValueChange={(next, { reason }) => reason !== "item-press" && setQuery(next)}
        >
          <div className="relative mt-2">
            <AutocompleteInput id={`${id}-search`} autoComplete="off" autoFocus={focus} aria-describedby={found.state === "failed" ? `${id}-wrong` : undefined} className={cn(box, "pe-12")} />
            {asked && found.state === "busy" && <Spinner label="Searching" className="absolute end-4 top-3.5 size-5 text-ink-2" />}
          </div>
          {asked && found.list.length > 0 && (
            <AutocompleteContent data-density="comfortable" sideOffset={8} className={cn(look, panel)}>
              <AutocompleteList>
                {(address: LimeAddress) => (
                  <AutocompleteItem
                    key={`${address.line} ${address.postcode}`}
                    value={address}
                    className={cn(row, "flex-col items-start justify-center gap-0 data-highlighted:bg-transparent data-highlighted:shadow-[inset_0_0_0_1px_var(--line-field)]")}
                    onClick={() => onAddress(address)}
                  >
                    {address.line}
                    <span className={small}>{[address.city, address.postcode].filter(Boolean).join(", ")}</span>
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompleteContent>
          )}
        </Autocomplete>
        {/* Not in a list, which would lie over the button it points at. */}
        <p role="status" className={cn(small, "not-empty:mt-2")}>
          {asked && found.state === "ready" && !found.list.length && "We found nothing for that. You can enter it yourself."}
        </p>
        <Problem id={`${id}-wrong`}>{asked && found.state === "failed" && "The search is not working right now. Enter your address yourself."}</Problem>
      </div>
      <Button type="button" className={cn(quiet, "mt-6")} onClick={onManual}>
        Enter it yourself
      </Button>
      <GoBack onClick={onBack} />
    </Column>
  )
}

function AddressStep({
  focus,
  country,
  address,
  onBack,
  onType,
  onAddress,
}: {
  focus: boolean
  country?: LimeCountry
  address: LimeAddress
  onBack: () => void
  /** Each change goes to the flow, so it is still there after the browser's Back button. */
  onType: (address: LimeAddress) => void
  onAddress: (address: LimeAddress) => Promise<string | undefined>
}) {
  const { pending, error, call } = useStepCall()
  const [wrong, setWrong] = React.useState<Partial<LimeAddress>>({})
  const form = React.useRef<HTMLFormElement>(null)
  /* One that is filled in already is there to be looked at. */
  const [found] = React.useState(!!address.line)

  const field = (name: keyof LimeAddress) => ({
    "data-field": name,
    value: address[name],
    error: wrong[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      onType({ ...address, [name]: event.target.value })
      setWrong({ ...wrong, [name]: "" })
    },
  })

  return (
    <Column form>
      <Title focus={focus && found} text="The place you live, not a post box or an office. We may ask you for a letter or a bill that shows it.">
        {found ? "Did we get this right?" : "Where can we find you?"}
      </Title>
      <form
        ref={form}
        noValidate
        className="mt-[33px]"
        onSubmit={async (event) => {
          event.preventDefault()
          const clean = { line: address.line.trim(), city: address.city.trim(), postcode: address.postcode.trim().toUpperCase() }
          const { postcode } = country ?? {}
          const bad = {
            line: clean.line ? "" : "Enter your street and house number",
            city: clean.city ? "" : "Enter your city",
            postcode: !postcode
              ? ""
              : !clean.postcode
                ? "Enter your postcode"
                : new RegExp(`^(?:${postcode.pattern})$`, "i").test(clean.postcode)
                  ? ""
                  : `This does not look like a postcode in ${country?.inside ?? country?.name}. An example is ${postcode.example}.`,
          }
          onType(clean)
          setWrong(bad)
          const at = (["line", "city", "postcode"] as const).find((name) => bad[name])
          if (at) return form.current?.querySelector<HTMLElement>(`[data-field=${at}]`)?.focus()
          await call(() => onAddress(clean))
        }}
      >
        <TextField label="Home address" autoComplete="street-address" autoFocus={focus && !found} {...field("line")} />
        <TextField className="mt-[33px]" label="City" autoComplete="address-level2" {...field("city")} />
        {country?.postcode && (
          <TextField className="mt-[33px]" label="Postcode" autoComplete="postal-code" placeholder={`For example ${country.postcode.example}`} {...field("postcode")} />
        )}
        <TextField className="mt-[25px]" label="Country" autoComplete="off" value={country?.name ?? ""} disabled readOnly />
        <Notice>{error}</Notice>
        <p className={cn(body, "mt-10 text-center")}>Read it through once more before you go on.</p>
        <Submit className="mt-4 h-10" pending={pending}>
          Continue
        </Submit>
      </form>
      <GoBack className="mt-7" onClick={onBack} />
    </Column>
  )
}

function OccupationStep({
  focus,
  occupations,
  value,
  onBack,
  onOccupation,
}: {
  focus: boolean
  occupations: string[]
  value: string
  onBack: () => void
  onOccupation: (occupation: string) => Promise<string | undefined>
}) {
  const { pending, error, call } = useStepCall()
  const [occupation, setOccupation] = useTyped("occupation", value)
  const [wrong, setWrong] = React.useState("")
  const form = React.useRef<HTMLFormElement>(null)

  return (
    <Column form>
      <Title focus={focus} text="The rules for money say that we have to know.">
        And your work?
      </Title>
      <form
        ref={form}
        noValidate
        className="mt-[33px]"
        onSubmit={async (event) => {
          event.preventDefault()
          if (!occupation) {
            setWrong("Pick the one that is closest")
            return form.current?.querySelector<HTMLElement>("[data-field=occupation]")?.focus()
          }
          await call(() => onOccupation(occupation))
        }}
      >
        <Picker
          label="What do you do for work?"
          field="occupation"
          showLabel
          options={occupations.map((name) => ({ value: name, label: name }))}
          value={occupation}
          error={wrong}
          onChange={(next) => {
            setOccupation(next)
            setWrong("")
          }}
        />
        <Notice>{error}</Notice>
        <Submit className="mt-[41px]" pending={pending}>
          Open my account
        </Submit>
      </form>
      <GoBack onClick={onBack} />
    </Column>
  )
}

function OpeningStep({
  focus,
  onOpen,
  onOpened,
  onBack,
}: {
  focus: boolean
  onOpen: () => ReturnType<typeof attempt>
  onOpened: () => void
  onBack: () => void
}) {
  const [error, setError] = React.useState("")
  const [again, setAgain] = React.useState(false)
  /* The call that runs. Coming back to the page waits for it, and does not start another. */
  const work = React.useRef<ReturnType<typeof onOpen>>(undefined)
  const visit = useVisit()

  async function open() {
    const isHere = visit()
    const opened = await (work.current ??= onOpen())
    if (!isHere()) return
    if (opened.ok) return onOpened()
    work.current = undefined
    setError(opened.message)
  }

  const start = useLatest(() => void (error || open()))
  React.useEffect(() => {
    const soon = setTimeout(() => start())
    return () => clearTimeout(soon)
  }, [start])

  return (
    <div className="mx-auto flex w-full max-w-[574px] flex-1 flex-col items-center px-6 pt-20 pb-24 text-center">
      <div aria-hidden className={cn("w-[196px] pt-4 max-sm:w-40", fan, !error && "motion-safe:animate-[lime-float_3s_ease-in-out_infinite]")}>
        <LockArt />
      </div>
      {/* A new one for each state, as the button that had the focus goes away. */}
      <Heading key={error ? "failed" : "waiting"} focus={focus || again} className={cn(heavy, "mt-[104px] text-[51px] leading-[42px] text-balance max-sm:mt-16 max-sm:text-[40px] max-sm:leading-9")}>
        {error ? "Not open yet" : "Almost there"}
      </Heading>
      {error ? (
        <>
          <Notice className="w-full max-w-[526px]">{error}</Notice>
          <Button
            type="button"
            className={cn(primary, "mt-6 sm:w-[300px]")}
            onClick={() => {
              setError("")
              setAgain(true)
              void open()
            }}
          >
            Try again
          </Button>
          <GoBack label="Look at my answers" onClick={onBack} />
        </>
      ) : (
        <>
          <p className={cn(body, "mt-4 max-w-[478px] text-pretty")}>Your answers are being checked and your account is being made. It takes a moment, so leave this page open.</p>
          <Spinner label="Opening your account" className="mt-8 size-6 [animation-duration:1.5s]" />
        </>
      )}
    </div>
  )
}

/** A page in deep green with a picture and a very heavy title. */
function Milestone({
  focus,
  art,
  title,
  text,
  wide = false,
  className,
  children,
}: {
  focus: boolean
  art: React.ReactNode
  title: string
  text: React.ReactNode
  wide?: boolean
  className?: string
  children: React.ReactNode
}) {
  const late = "motion-safe:animate-[lime-up_400ms_ease-out_350ms_backwards]"

  return (
    <div className={cn("mx-auto flex w-full max-w-[648px] flex-1 flex-col items-center px-6 py-12 text-center", className)}>
      <div aria-hidden className={cn("w-[220px] max-sm:w-44", fan)}>
        {art}
      </div>
      <Heading focus={focus} className={cn(heavy, late, "mt-[106px] text-[51px] leading-[42px] text-balance max-sm:mt-16 max-sm:text-[44px] max-sm:leading-10", wide && "mt-[76px]")}>
        {title}
      </Heading>
      <div className={cn("flex w-full flex-col items-center", late)}>
        <p className={cn(body, wide ? "mt-3 max-w-[600px]" : "mt-[38px]", "text-pretty")}>{text}</p>
        {children}
      </div>
    </div>
  )
}

/* ---- The parts ---- */

const Typed = React.createContext<{ typed: Record<string, string>; type: (name: string, value: string) => void }>({ typed: {}, type: () => {} })

/** The text of a field that outlives its step. `name` is the step and the field. */
function useTyped(name: string, first: string) {
  const { typed, type } = React.use(Typed)
  return [typed[name] ?? first, (value: string) => type(name, value)] as const
}

const clock = () => Date.now()

/** The seconds until another code can be sent. */
function useWait(from: number | null) {
  const [left, setLeft] = React.useState(from ? RESEND_AFTER : 0)
  React.useEffect(() => {
    if (!from) return
    const tick = () => {
      const next = Math.max(0, Math.ceil(RESEND_AFTER - (clock() - from) / 1000))
      setLeft(next)
      if (!next) clearInterval(timer)
    }
    const first = setTimeout(tick)
    const timer = setInterval(tick, 500)
    return () => {
      clearTimeout(first)
      clearInterval(timer)
    }
  }, [from])
  return left
}

const phone = "(max-width: 599.98px)"
function usePhone() {
  return React.useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(phone)
      query.addEventListener("change", changed)
      return () => query.removeEventListener("change", changed)
    },
    () => window.matchMedia(phone).matches,
    () => false
  )
}

/** What is wrong with a date of birth, and in which part. Nothing when it is fine. */
function checkBirthday(year: string, month: string, day: string, minAge: number): { date?: string; part?: "month" | "day" | "year" } {
  if (!month && !day && !year) return { date: "Enter your date of birth" }
  if (!month) return { date: "Pick the month you were born in", part: "month" }
  if (!day) return { date: "Enter the day you were born on", part: "day" }
  if (year.length < 4) return { date: "Enter the year with four digits", part: "year" }
  const born = new Date(Number(year), Number(month) - 1, Number(day))
  if (born.getMonth() !== Number(month) - 1 || !Number(day)) return { date: "That month does not have this day", part: "day" }
  const now = new Date()
  if (born > now) return { date: "This date is still to come", part: "year" }
  if (now.getFullYear() - Number(year) > 120) return { date: "Check the year. It is too long ago.", part: "year" }
  if (new Date(Number(year) + minAge, Number(month) - 1, Number(day)) > now) return { date: `You have to be ${minAge} or older to open an account` }
  return {}
}

/** Ten digits as 555 010 0199. Any other length stays the way it was typed. */
function spaced(number: string) {
  const digits = number.replace(/\D/g, "")
  return digits.length === 10 && !number.trim().startsWith("0") ? `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}` : number
}

function countryOptions(countries: LimeCountry[]): Option[] {
  return countries.map((c) => ({ value: c.code, label: c.name, icon: <Flag country={c} />, disabled: c.unavailable, end: c.unavailable ? "Unavailable" : undefined }))
}

/** One column in the middle, with the way back beside it where there is room. */
function Column({ wide = false, form = false, onBack, children }: { wide?: boolean; form?: boolean; onBack?: () => void; children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[1000px] px-6 pt-14 pb-24 max-sm:pt-10">
      {onBack && (
        <button
          type="button"
          className="group flex cursor-pointer items-center gap-2 rounded-[2px] text-[16px] leading-6 font-semibold tracking-[-0.011em] text-brand focus-ring max-[60rem]:mb-6 min-[60rem]:absolute min-[60rem]:start-6 min-[60rem]:top-[57px]"
          onClick={onBack}
        >
          <ArrowLeftIcon className="size-5 -ms-0.5 -me-0.5" strokeWidth={0.9} />
          <span className="underline decoration-1 underline-offset-[0.28em] group-hover:decoration-2">Back</span>
        </button>
      )}
      <div className={cn("mx-auto", wide ? "max-w-[710px]" : form ? "max-w-[538px]" : "max-w-[526px]")}>{children}</div>
    </div>
  )
}

/** The h1. With `focus` it takes focus, on a step that has no field to start in. */
function Heading({ focus = false, className, children }: { focus?: boolean; className?: string; children: string }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus({ preventScroll: true })
  }, [focus])

  return (
    <h1 ref={heading} tabIndex={-1} className={cn("outline-none", className)}>
      {children}
    </h1>
  )
}

function Title({
  children,
  text,
  focus,
  big = false,
  small: isSmall = false,
  className,
}: {
  children: string
  text?: React.ReactNode
  focus?: boolean
  /** 30px instead of 26. */
  big?: boolean
  /** The text under it is 14px instead of 16. */
  small?: boolean
  className?: string
}) {
  return (
    <div className={cn("text-center", className)}>
      <Heading focus={focus} className={cn("font-semibold text-balance", big ? "text-[30px] leading-[34px] tracking-[-0.025em] max-sm:text-[26px] max-sm:leading-8" : "text-[26px] leading-[31.2px] tracking-[-0.02em]")}>
        {children}
      </Heading>
      {text && <div className={cn(isSmall || big ? small : body, "mt-4 text-pretty")}>{text}</div>}
    </div>
  )
}

/** A link to a page beside this one. */
function Outside({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group rounded-[2px] font-semibold whitespace-nowrap text-brand focus-ring">
      <span className="underline decoration-1 underline-offset-[0.28em] group-hover:decoration-2">{children}</span>
      <ArrowUpRightIcon className="ms-0.5 inline size-4 align-[-3px]" />
      <span className="sr-only"> (opens a new tab)</span>
    </a>
  )
}

function GoBack({ label = "Go back", className, onClick }: { label?: string; className?: string; onClick: () => void }) {
  return (
    <p className={cn("mt-[29px] text-center text-[16px] leading-6 tracking-[-0.011em]", className)}>
      <button type="button" className={link} onClick={onClick}>
        {label}
      </button>
    </p>
  )
}

/** The main button of a form. It keeps its size and its colour while it waits. */
function Submit({ pending, disabled = false, className, children }: { pending: boolean; disabled?: boolean; className?: string; children: string }) {
  return (
    <Button type="submit" disabled={disabled} aria-disabled={pending || undefined} aria-busy={pending || undefined} className={cn(primary, "aria-disabled:opacity-100", className)}>
      {pending ? (
        <>
          <Spinner className="size-5" />
          <span className="sr-only">{children}</span>
        </>
      ) : (
        children
      )}
    </Button>
  )
}

/** What is wrong with a field, under it. */
function Problem({ id, children }: { id: string; children: React.ReactNode }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1 text-[14px] leading-[21px] tracking-[-0.006em] text-danger-ink motion-safe:animate-[lime-up_200ms_ease-out]">
      <span aria-hidden className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-danger text-page">
        <XIcon play="none" className="size-2.5" strokeWidth={1.7} />
      </span>
      {children}
    </p>
  )
}

/** What went wrong with a save, over the button that tries it again. */
function Notice({ className, children }: { className?: string; children: string }) {
  if (!children) return null
  return (
    <div role="alert" className={cn("mt-6 flex items-center gap-4 rounded-[10px] bg-fill p-4 text-start motion-safe:animate-[lime-up_200ms_ease-out]", className)}>
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-danger text-page">
        <XIcon play="none" />
      </span>
      <p className={body}>{children}</p>
    </div>
  )
}

/** An icon in a grey circle, with a mark on its corner. */
function Round({ badge, children }: { badge: React.ReactNode; children: React.ReactNode }) {
  return (
    <span aria-hidden className="relative grid size-10 shrink-0 place-items-center rounded-full bg-fill [&>svg]:size-6">
      {children}
      <span className="absolute end-0 bottom-0 grid size-4 place-items-center rounded-full bg-ok text-page outline-1 outline-page">{badge}</span>
    </span>
  )
}

function TextField({
  label,
  error,
  tight = false,
  className,
  ...props
}: React.ComponentProps<"input"> & {
  label: string
  error?: string
  /** For a part of a date: a light label, closer to its field. */
  tight?: boolean
}) {
  const id = React.useId()
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("block text-[14px] tracking-[-0.006em]", tight ? "leading-[21px] text-ink-2" : "leading-5 font-semibold")}>
        {label}
      </label>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-wrong` : undefined}
        {...props}
        className={cn(box, tight ? "mt-px" : "mt-1")}
      />
      <Problem id={`${id}-wrong`}>{error}</Problem>
    </div>
  )
}

type Option = {
  value: string
  label: string
  /** Shown instead of the label once it is picked. */
  short?: string
  icon?: React.ReactNode
  /** No icon once it is picked. */
  plain?: boolean
  /** At the end of the row. */
  end?: string
  disabled?: boolean
}

/**
 * A field that opens a list with a search in it. On a phone the list comes up
 * from the bottom of the screen.
 */
function Picker({
  label,
  field,
  showLabel = false,
  hideLabel = false,
  wide = false,
  options,
  value,
  error,
  onChange,
}: {
  label: string
  /** A name to find it by, for the focus after an error. */
  field?: string
  /** Shows the label over the field. Without it, it stands in the field until something is picked. */
  showLabel?: boolean
  /** Shows it nowhere. A screen reader still hears it. */
  hideLabel?: boolean
  /** The list is wider than the field. */
  wide?: boolean
  options: Option[]
  value: string
  error?: string
  onChange: (value: string) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const isPhone = usePhone()
  const id = React.useId()
  const picked = options.find((option) => option.value === value)

  /* The letters have to follow each other. Accents don't count, and the code of a country finds it too, as in +44. */
  const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  const found = options.filter((option) => plain(`${option.label} ${option.short ?? ""}`).includes(plain(search.trim())))

  function change(next: boolean) {
    setOpen(next)
    if (next) setSearch("")
  }

  const trigger = (
    <button
      type="button"
      role="combobox"
      aria-expanded={open}
      aria-haspopup="dialog"
      aria-controls={open ? `${id}-list` : undefined}
      aria-labelledby={picked ? `${id}-label ${id}-value` : `${id}-label`}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-wrong` : undefined}
      data-field={field}
      /* The arrows open it too, as they do on a select. */
      onKeyDown={(event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
        event.preventDefault()
        change(true)
      }}
      className={cn(box, "flex w-full cursor-pointer items-center gap-2 pe-3 text-start focus-ring-inset", !picked && "text-ink-3")}
    >
      {!picked?.plain && picked?.icon && !picked.short && picked.icon}
      <span id={`${id}-value`} className="min-w-0 flex-1 truncate">
        {picked ? (picked.short ?? picked.label) : showLabel || hideLabel ? "" : label}
      </span>
      <ChevronDownIcon play="none" className="size-5 shrink-0 text-ink-2" strokeWidth={0.8} />
    </button>
  )

  const list = (
    <Command
      label={label}
      defaultValue={picked?.label}
      shouldFilter={false}
      className="h-auto gap-4 rounded-none bg-transparent [&_[data-slot=command-input-wrapper]]:h-12 [&_[data-slot=command-input-wrapper]]:shrink-0 [&_[data-slot=command-input-wrapper]]:rounded-[10px] [&_[data-slot=command-input-wrapper]]:border-0 [&_[data-slot=command-input-wrapper]]:shadow-[inset_0_0_0_1px_var(--line-field)] [&_[data-slot=command-input-wrapper]:focus-within]:shadow-[inset_0_0_0_2px_var(--focus)] [&_[data-slot=command-input-wrapper]>svg]:size-5 [&_[data-slot=command-input-wrapper]>svg]:text-ink-2"
    >
      <CommandInput value={search} onValueChange={setSearch} placeholder="Search" className="text-[16px] tracking-[-0.011em]" />
      <CommandList className="max-h-[368px] p-0 max-sm:max-h-[50dvh]">
        <CommandEmpty className="px-4 py-3 text-start text-[16px] leading-6">Nothing matches that</CommandEmpty>
        {found.map((option) => (
          <CommandItem
            key={option.value}
            value={option.label}
            disabled={option.disabled}
            onSelect={() => {
              onChange(option.value)
              setOpen(false)
            }}
            className={cn(
              row,
              "data-[selected=true]:bg-transparent data-[selected=true]:shadow-[inset_0_0_0_1px_var(--line-field)]",
              option.disabled && "data-[disabled=true]:opacity-100"
            )}
          >
            {option.icon}
            <span className={cn("min-w-0", option.disabled && "text-ink-3")}>{option.label}</span>
            {option.end &&
              (option.disabled ? (
                <span className="ms-1 rounded-full bg-fill px-2 text-[14px] leading-[22px] font-semibold tracking-[-0.006em] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-field)]">{option.end}</span>
              ) : (
                <span className="ms-auto text-ink-2">{option.end}</span>
              ))}
            {option.value === value && <CheckIcon play="none" className={cn("text-brand!", !option.end && "ms-auto")} />}
          </CommandItem>
        ))}
      </CommandList>
      <p role="status" className="sr-only">
        {!found.length && "Nothing matches that"}
      </p>
    </Command>
  )

  return (
    <div>
      <span id={`${id}-label`} className={showLabel ? "mb-1 block text-[14px] leading-5 font-semibold tracking-[-0.006em]" : "sr-only"}>
        {label}
      </span>
      {isPhone ? (
        <Sheet open={open} onOpenChange={change}>
          <SheetTrigger asChild>{trigger}</SheetTrigger>
          <SheetContent id={`${id}-list`} side="bottom" aria-describedby={undefined} data-density="comfortable" className={cn(look, "gap-3 rounded-t-[32px] border-t-0 bg-surface px-4 pt-6 pb-4 text-ink data-[state=closed]:duration-200 data-[state=open]:duration-300 data-[state=open]:ease-out")}>
            <SheetTitle className="ps-4 pe-10 text-[18px] leading-6 tracking-[-0.012em]">{label}</SheetTitle>
            {list}
          </SheetContent>
        </Sheet>
      ) : (
        <Popover open={open} onOpenChange={change}>
          <PopoverTrigger asChild>{trigger}</PopoverTrigger>
          {/* It is there at once and fades out. */}
          <PopoverContent
            id={`${id}-list`}
            aria-label={label}
            align="start"
            sideOffset={8}
            data-density="comfortable"
            className={cn(look, panel, "w-(--radix-popover-trigger-width) data-[state=open]:animate-none", wide && "w-[384px]")}
          >
            {list}
          </PopoverContent>
        </Popover>
      )}
      <Problem id={`${id}-wrong`}>{error}</Problem>
    </div>
  )
}

/* ---- The drawings ---- */

/* From the sheet in front to the one at the back. */
const EMBER = ["#ffe69a", "#ffc02e", "#ff7a3a", "#d63a78", "#7a2a8c"]
const SKY = ["#c9efff", "#74c2ff", "#4a78f5", "#4a35b8"]
const ROSE = ["#ffc7dc", "#ff8fb8", "#ec4a92", "#8a2a9c"]
const LEAF = ["#dcfa86", "#b2e83c", "#35bb6e", "#12708c"]

/** A colour of the row, at a place from 0 to 1. */
function tone(row: string[], at: number) {
  const place = at * (row.length - 1)
  const n = Math.min(Math.floor(place), row.length - 2)
  return `color-mix(in oklab, ${row[n + 1]} ${Math.round((place - n) * 100)}%, ${row[n]})`
}

/**
 * One shape cut out of many sheets of coloured paper, each a little further
 * back than the one before. `to` is how far the last one lies from the first,
 * and `turn` how far it is turned. --x and --y bring a sheet back to the front,
 * where it starts from when the picture opens.
 */
function Sheets({
  shape,
  colours,
  at,
  tilt = 0,
  to: [x, y],
  turn = 0,
  count,
  line = 0.7,
}: {
  shape: string
  colours: string[]
  /** Where the front sheet goes in the drawing. */
  at: string
  tilt?: number
  to: [number, number]
  turn?: number
  count: number
  line?: number
}) {
  return (
    <g transform={`translate(${at}) rotate(${tilt})`}>
      {Array.from({ length: count }, (_, n) => {
        const back = 1 - n / (count - 1)
        return (
          <g key={n} transform={`translate(${(x * back).toFixed(2)} ${(y * back).toFixed(2)}) rotate(${(turn * back).toFixed(2)})`}>
            <path
              d={shape}
              fillRule="evenodd"
              stroke="#1a0b2e"
              strokeOpacity={0.28}
              strokeWidth={line}
              strokeLinejoin="round"
              style={{ fill: tone(colours, back), "--x": `${(-x * back).toFixed(2)}px`, "--y": `${(-y * back).toFixed(2)}px` } as React.CSSProperties}
            />
          </g>
        )
      })}
    </g>
  )
}

function KeyArt() {
  return (
    <svg viewBox="0 0 208 172" className="block w-full">
      <Sheets
        shape="M-86 0a35 35 0 0 1 66.6-15H68a8 8 0 0 1 5.7 2.3L86 0 74 12a8 8 0 0 1-5.7 2.4H66V24a5 5 0 0 1-5 5H54a5 5 0 0 1-5-5V15H37V31a5 5 0 0 1-5 5H25a5 5 0 0 1-5-5V15H-19.4A35 35 0 0 1-86 0ZM-73 0a11 11 0 1 0 22 0 11 11 0 1 0-22 0Z"
        colours={EMBER}
        at="110 64"
        tilt={-24}
        to={[-14, 40]}
        turn={-9}
        count={22}
      />
    </svg>
  )
}

/** Shut while they wait, open on the last page. */
function LockArt({ open = false }: { open?: boolean }) {
  const place = { at: "91 86", to: [26, 24] as [number, number], count: 20 }
  return (
    <svg viewBox="0 0 208 180" className="block w-full">
      <Sheets shape={open ? "M-38 0V-46a38 38 0 0 1 76 0V-26H20V-46a20 20 0 0 0-40 0V0Z" : "M-38 0V-30a38 38 0 0 1 76 0V0H20V-30a20 20 0 0 0-40 0V0Z"} colours={SKY} {...place} />
      <Sheets
        shape="M-46-8h92a10 10 0 0 1 10 10V58a10 10 0 0 1-10 10H-46a10 10 0 0 1-10-10V2a10 10 0 0 1 10-10ZM-9 26a9 9 0 0 0 4.5 7.8L-7.5 48H7.5L4.5 33.8A9 9 0 1 0-9 26Z"
        colours={EMBER}
        {...place}
      />
    </svg>
  )
}

function BubbleArt() {
  return (
    <svg viewBox="0 0 140 98" className="block w-full">
      <Sheets
        shape="M12 0H84a12 12 0 0 1 12 12V42a12 12 0 0 1-12 12H34L14 70V54H12a12 12 0 0 1-12-12V12A12 12 0 0 1 12 0ZM18.5 27a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0ZM41.5 27a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0ZM64.5 27a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0Z"
        colours={SKY}
        at="9 4"
        to={[26, 20]}
        count={18}
      />
    </svg>
  )
}

function PersonArt() {
  const place = { at: "7 4", to: [22, 14] as [number, number], count: 12, line: 0.5 }
  return (
    <svg viewBox="0 0 96 84">
      <Sheets shape="M4 58C4 42 16 34 31 34S58 42 58 58V62H4Z" colours={ROSE} {...place} />
      <Sheets shape="M16 15a15 15 0 1 0 30 0 15 15 0 1 0-30 0Z" colours={EMBER} {...place} />
    </svg>
  )
}

function ShopArt() {
  const place = { at: "4 5", to: [22, 14] as [number, number], count: 12, line: 0.5 }
  return (
    <svg viewBox="0 0 96 84">
      <Sheets shape="M4 20H62V62H4ZM11 32H27V62H11ZM35 32H55V48H35Z" colours={SKY} {...place} />
      <Sheets shape="M8 0H58L66 20a7.3 7.3 0 0 1-13.2 0 7.3 7.3 0 0 1-13.2 0 7.3 7.3 0 0 1-13.2 0 7.3 7.3 0 0 1-13.2 0 7.3 7.3 0 0 1-13.2 0Z" colours={LEAF} {...place} />
    </svg>
  )
}

/* ---- The flags, on a square of 24 that is cut to a circle ---- */

const down = (...colours: string[]) => colours.map((fill, n) => <path key={n} d={`M${(24 / colours.length) * n} 0h${24 / colours.length + 0.1}v24h-${24 / colours.length + 0.1}Z`} fill={fill} />)
const across = (...colours: string[]) => colours.map((fill, n) => <path key={n} d={`M0 ${(24 / colours.length) * n}h24v${24 / colours.length + 0.1}H0Z`} fill={fill} />)
const cross = (field: string, wide: string, thin?: string) => (
  <>
    <path d="M0 0h24v24H0Z" fill={field} />
    <path d="M9 0v24M0 12h24" stroke={wide} strokeWidth="5" />
    {thin && <path d="M9 0v24M0 12h24" stroke={thin} strokeWidth="2.5" />}
  </>
)
const union = (
  <>
    <path d="M0 0h24v24H0Z" fill="#012169" />
    <path d="m0 0 24 24M24 0 0 24" stroke="#fff" strokeWidth="4.5" />
    <path d="m0 0 24 24M24 0 0 24" stroke="#c8102e" strokeWidth="1.6" />
    <path d="M12 0v24M0 12h24" stroke="#fff" strokeWidth="7" />
    <path d="M12 0v24M0 12h24" stroke="#c8102e" strokeWidth="4" />
  </>
)
const stars = [2, 5, 8, 11].flatMap((x, column) => [2, 5, 8].map((y) => <circle key={`${x} ${y}`} cx={x} cy={y + (column % 2 ? 1.5 : 0)} r="0.7" fill="#fff" />))

function Flag({ country, className }: { country?: LimeCountry; className?: string }) {
  return (
    <span aria-hidden className={cn("relative grid size-6 shrink-0 place-items-center overflow-hidden rounded-full bg-fill text-[10px] leading-none font-semibold text-ink after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_0_1px_rgb(14_15_12/0.12)]", className)}>
      {country?.flag ? (
        <svg viewBox="0 0 24 24" className="size-full!">
          {country.flag}
        </svg>
      ) : (
        country?.code
      )}
    </span>
  )
}

/* ---- What it asks and offers. All of it can come in as props. ---- */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

const ACCOUNT_TYPES: AccountType[] = [
  { id: "personal", title: "Personal account", text: "For your own money: send it, spend it and get paid in other countries.", art: <PersonArt /> },
  { id: "business", title: "Business account", text: "For a company, or for the work you do on your own.", art: <ShopArt /> },
]

const FEATURES: LimeFeature[] = [
  { id: "send", icon: <ArrowUpIcon />, title: "Pay people in other countries", text: "Send to a bank account there, in the money they use.", link: { label: "Where you can send to", href: "#" } },
  { id: "hold", icon: <ArrowUpDownIcon />, title: "Keep several currencies", text: "Put them side by side, and swap one for another at any time.", link: { label: "Currencies you can hold", href: "#" } },
  { id: "card", icon: <CreditCardIcon />, title: "Pay with a card", text: "Use one card at home and on a trip, in shops and online.", link: { label: "Where the card works", href: "#" } },
  { id: "receive", icon: <ArrowDownIcon />, title: "Get paid like a local", text: "Share account details of your own with the people who owe you.", link: { label: "Currencies you can receive", href: "#" } },
  { id: "earn", icon: <BarChartIcon />, title: "Let the rest grow", text: "Earn interest on money you are not using, and take it out again.", link: { label: "Rates and how it works", href: "#" } },
]

const CHANNELS: LimeChannel[] = [
  { id: "sms", label: "Send a text message", icon: <MessageTextIcon size={24} />, sent: "Look for a text from us" },
  { id: "call", label: "Call me", icon: <HeadphonesIcon size={24} />, sent: "Pick up, we are calling you" },
  { id: "email", label: "Send an email", icon: <MailIcon size={24} />, sent: "Look for an email from us" },
]

const OCCUPATIONS = [
  "Building and repairs",
  "Creative work and media",
  "Education",
  "Engineering and technology",
  "Farming and food",
  "Finance and law",
  "Health and care",
  "Hotels and restaurants",
  "Office and administration",
  "Public service",
  "Sales and shops",
  "Transport",
  "I run my own business",
  "I am a student",
  "I am retired",
  "I am not working right now",
]

const STATES = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"]
const PROVINCES = ["Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Northwest Territories", "Nova Scotia", "Nunavut", "Ontario", "Prince Edward Island", "Quebec", "Saskatchewan", "Yukon"]

/* A sample. Yours is the list of countries you work in. One is marked unavailable, to show how that looks. */
const COUNTRIES: LimeCountry[] = [
  { code: "AT", name: "Austria", dial: "43", postcode: { example: "1010", pattern: "\\d{4}" }, flag: across("#ed2939", "#fff", "#ed2939") },
  { code: "BE", name: "Belgium", dial: "32", postcode: { example: "1000", pattern: "\\d{4}" }, flag: down("#1a1a1a", "#fdda24", "#ef3340") },
  {
    code: "CA",
    name: "Canada",
    dial: "1",
    digits: [10, 10],
    regions: { label: "Province or territory", names: PROVINCES },
    postcode: { example: "K1A 0B1", pattern: "[A-Z]\\d[A-Z][ -]?\\d[A-Z]\\d" },
    flag: (
      <>
        <path d="M0 0h24v24H0Z" fill="#fff" />
        <path d="M0 0h6v24H0ZM18 0h6v24h-6ZM12 6l1.3 2.4 1.4-.7-.6 3.1 1.8-1 .3 1.3 1.5.2-2.3 2.6.3 1.3-3.2-.4v2.7h-1v-2.7l-3.2.4.3-1.3-2.3-2.6 1.5-.2.3-1.3 1.8 1-.6-3.1 1.400.7Z" fill="#d80621" />
      </>
    ),
  },
  { code: "DK", name: "Denmark", dial: "45", digits: [8, 8], postcode: { example: "1050", pattern: "\\d{4}" }, flag: cross("#c8102e", "#fff") },
  { code: "FI", name: "Finland", dial: "358", postcode: { example: "00100", pattern: "\\d{5}" }, flag: cross("#fff", "#003580") },
  { code: "FR", name: "France", dial: "33", digits: [9, 10], postcode: { example: "75001", pattern: "\\d{5}" }, flag: down("#0a2a8c", "#fff", "#ef233c") },
  { code: "DE", name: "Germany", dial: "49", postcode: { example: "10115", pattern: "\\d{5}" }, flag: across("#1a1a1a", "#dd0000", "#ffce00") },
  {
    code: "IN",
    name: "India",
    dial: "91",
    digits: [10, 11],
    postcode: { example: "110001", pattern: "[1-9]\\d{2} ?\\d{3}" },
    flag: (
      <>
        {across("#ff9933", "#fff", "#138808")}
        <circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" />
      </>
    ),
  },
  { code: "IE", name: "Ireland", dial: "353", postcode: { example: "D02 X285", pattern: "[A-Z]\\d[\\dW] ?[A-Z\\d]{4}" }, flag: down("#169b62", "#fff", "#ff883e") },
  { code: "IT", name: "Italy", dial: "39", postcode: { example: "00118", pattern: "\\d{5}" }, flag: down("#009246", "#fff", "#ce2b37") },
  {
    code: "JP",
    name: "Japan",
    dial: "81",
    unavailable: true,
    postcode: { example: "100-0001", pattern: "\\d{3}-?\\d{4}" },
    flag: (
      <>
        <path d="M0 0h24v24H0Z" fill="#fff" />
        <circle cx="12" cy="12" r="6" fill="#bc002d" />
      </>
    ),
  },
  { code: "NL", name: "Netherlands", inside: "the Netherlands", dial: "31", postcode: { example: "1012 AB", pattern: "\\d{4} ?[A-Z]{2}" }, flag: across("#ae1c28", "#fff", "#21468b") },
  { code: "NO", name: "Norway", dial: "47", digits: [8, 8], postcode: { example: "0150", pattern: "\\d{4}" }, flag: cross("#ba0c2f", "#fff", "#00205b") },
  {
    code: "PH",
    name: "Philippines",
    inside: "the Philippines",
    dial: "63",
    digits: [10, 11],
    postcode: { example: "1000", pattern: "\\d{4}" },
    flag: (
      <>
        {across("#2b2bd0", "#ff0f2f")}
        <path d="M0 0v24l13-12Z" fill="#fff" />
        <circle cx="5" cy="12" r="2.2" fill="#fcd116" />
      </>
    ),
  },
  { code: "PL", name: "Poland", dial: "48", digits: [9, 9], postcode: { example: "00-001", pattern: "\\d{2}-?\\d{3}" }, flag: across("#fff", "#dc143c") },
  { code: "PT", name: "Portugal", dial: "351", digits: [9, 9], postcode: { example: "1100-148", pattern: "\\d{4}-?\\d{3}" }, flag: (
      <>
        {down("#046a38", "#da291c")}
        <circle cx="12" cy="12" r="3.5" fill="#ffe900" />
        <circle cx="12" cy="12" r="1.7" fill="#da291c" />
      </>
    ),
  },
  { code: "SG", name: "Singapore", dial: "65", digits: [8, 8], postcode: { example: "018956", pattern: "\\d{6}" }, flag: (
      <>
        {across("#ee2536", "#fff")}
        <circle cx="8" cy="6.5" r="3.5" fill="#fff" />
        <circle cx="9.6" cy="6.5" r="3.2" fill="#ee2536" />
      </>
    ),
  },
  { code: "ES", name: "Spain", dial: "34", digits: [9, 9], postcode: { example: "28001", pattern: "\\d{5}" }, flag: across("#c60b1e", "#ffc400", "#ffc400", "#c60b1e") },
  { code: "SE", name: "Sweden", dial: "46", postcode: { example: "111 22", pattern: "\\d{3} ?\\d{2}" }, flag: cross("#006aa7", "#fecc00") },
  { code: "CH", name: "Switzerland", dial: "41", postcode: { example: "8001", pattern: "\\d{4}" }, flag: (
      <>
        <path d="M0 0h24v24H0Z" fill="#da291c" />
        <path d="M12 6v12M6 12h12" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
  { code: "GB", name: "United Kingdom", inside: "the UK", dial: "44", digits: [9, 11], postcode: { example: "SW1A 1AA", pattern: "[A-Z]{1,2}\\d[A-Z\\d]? ?\\d[A-Z]{2}" }, flag: union },
  {
    code: "US",
    name: "United States",
    inside: "the US",
    dial: "1",
    digits: [10, 10],
    regions: { label: "State", names: STATES },
    postcode: { example: "12345", pattern: "\\d{5}(-\\d{4})?" },
    flag: (
      <>
        {across("#f5103a", "#fff", "#f5103a", "#fff", "#f5103a", "#fff", "#f5103a", "#fff", "#f5103a", "#fff", "#f5103a")}
        <path d="M0 0h12v11H0Z" fill="#1c1b7a" />
        {stars}
      </>
    ),
  },
]

export { LimeOnboardingScreen }
export type { AccountType as LimeAccountType, LimeAddress, LimeChannel, LimeCountry, LimeFeature, LimeOnboardingActions, LimeOnboardingAnswers, LimeOnboardingStep }
