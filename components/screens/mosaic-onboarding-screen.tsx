"use client"

import "@fontsource-variable/instrument-sans"

import * as React from "react"

import { useBusy, useHandOver, useLatest, useVisit } from "@/lib/block-hooks"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { BellIcon } from "@/components/icons/bell"
import { BookmarkIcon } from "@/components/icons/bookmark"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { HomeIcon } from "@/components/icons/home"
import { LayoutIcon } from "@/components/icons/layout"
import { MessageIcon } from "@/components/icons/message"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"
import { Spinner } from "@/components/ui/spinner"

/*
 * The first minutes of an app that is a wall of pictures. A card asks who you
 * are and where you live, then lets you pick what you like by its picture, and
 * the dimmed wall behind it turns into what you picked.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --go is the red button, --chosen a chosen answer, --veil lies over a chosen
 * picture, --scrim over the wall, and --glow is the last page.
 */
const look = [
  "[font-family:'Instrument_Sans_Variable',ui-sans-serif,system-ui,sans-serif]",
  "[--page:#ffffff] [--surface:#ffffff] [--field:#ffffff] [--fill:#e5e5e0] [--hover:#efefef] [--line:#e0e0d9] [--line-field:#91918c] [--edge:#91918c]",
  "[--ink:#000000] [--ink-2:#62625b] [--ink-3:#6b6b64] [--danger:#dd0e0e] [--danger-ink:#b60c0c]",
  "[--brand:#435ee5] [--brand-ink:#ffffff] [--focus:#435ee5] [--elev-pop:0_0_8px_rgb(0_0_0/0.1),0_8px_24px_rgb(0_0_0/0.12)] [--elev-card:0_3px_12px_rgb(0_0_0/0.2)]",
  "[--go:#e60023] [--go-hover:#cc001f] [--go-press:#b2001b] [--bar:#f64648] [--track:#efefef] [--fill-hover:#dadad3] [--off-ink:#62625b] [--tick:#435ee5] [--face:#cfdf92] [--on-face:#1f2a0a]",
  "[--chosen:#33332e] [--on-chosen:#ffffff] [--veil:#33332e66] [--scrim:#33332e66] [--glow:#e5e0ff] [--glow-ink:#0a60d0]",
  "[--tint-1:#e9d3c3] [--tint-2:#c9d6c4] [--tint-3:#c8d5e4] [--tint-4:#e6cfd6] [--tint-5:#e8dcb5] [--tint-6:#d5cde6]",
  "dark:[--page:#111110] dark:[--surface:#1f1f1c] dark:[--field:#1f1f1c] dark:[--fill:#3a3a35] dark:[--hover:#2d2d29] dark:[--line:#34342f] dark:[--line-field:#8a8a82] dark:[--edge:#8a8a82]",
  "dark:[--ink:#f7f7f2] dark:[--ink-2:#b8b8af] dark:[--ink-3:#a3a39a] dark:[--danger:#ff7b72] dark:[--danger-ink:#ff8e86]",
  "dark:[--brand:#8da0ff] dark:[--brand-ink:#0d1440] dark:[--focus:#8da0ff] dark:[--elev-pop:0_0_0_1px_#3a3a35,0_12px_32px_rgb(0_0_0/0.6)] dark:[--elev-card:0_0_0_1px_#34342f,0_8px_32px_rgb(0_0_0/0.5)]",
  "dark:[--bar:#ff4d55] dark:[--track:#3a3a35] dark:[--fill-hover:#48483f] dark:[--off-ink:#b8b8af]",
  "dark:[--chosen:#f7f7f2] dark:[--on-chosen:#111110] dark:[--veil:#11111080] dark:[--scrim:#0b0b0a99] dark:[--glow:#29233f] dark:[--glow-ink:#a9c4ff]",
  "dark:[--tint-1:#5d4637] dark:[--tint-2:#3f4d3b] dark:[--tint-3:#394858] dark:[--tint-4:#573f47] dark:[--tint-5:#575031] dark:[--tint-6:#463f58]",
]

/* The product's own curves. A button gives way in 85ms and a tick lands in 200ms. The rest is ours. */
const EASE_OUT = "cubic-bezier(.05,.7,.1,1)"
const EASE_BOTH = "cubic-bezier(.8,0,.2,1)"
/** How long an old page takes to leave. */
const LEAVE = 140
/** How long a picked answer shows before the next question comes. */
const SEEN = 260
/** One turn of the pictures while the feed is made, and the least time that takes. */
const TURN = 1300
const MAKING = 2800
/** How long each line of the last page stays. */
const READ = 2400
/** The card lets go of the wall in 400ms, and the wall has a moment to itself. */
const LIFT = 920

/* All of it is inside the media query, so less motion leaves the still page. */
const MOTION = `
@keyframes mosaic-in{from{opacity:0;transform:translateX(calc(var(--way)*28px))}to{opacity:1;transform:none}}
@keyframes mosaic-out{to{opacity:0;transform:translateX(calc(var(--way)*-20px))}}
@keyframes mosaic-show{from{opacity:0}to{opacity:1}}
@keyframes mosaic-tick{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
.mosaic-line+.mosaic-line{margin-top:24px}
@media (prefers-reduced-motion:no-preference){
.mosaic-card{transition:width .42s ${EASE_OUT},height .42s ${EASE_OUT},opacity .3s linear,scale .4s ${EASE_BOTH},background-color .3s linear}
.mosaic-in{animation:mosaic-in .32s ${EASE_OUT} both}
.mosaic-out{animation:mosaic-out ${LEAVE}ms ease-in both}
.mosaic-show{animation:mosaic-show .5s linear both}
.mosaic-tick{animation:mosaic-tick .2s ${EASE_BOTH} both}
.mosaic-press{transition:scale 85ms ease-out,background-color .15s linear}
.mosaic-scrim{transition:opacity .4s linear}
.mosaic-bar{transition:width .42s ${EASE_OUT},top .42s ${EASE_OUT}}
.mosaic-fan{transition:transform .6s ${EASE_BOTH},opacity .6s linear}
.mosaic-line{position:absolute;inset-inline:0;top:50%;translate:0 -50%;opacity:0;transform:translateY(18px);transition:opacity .3s linear,transform .5s ${EASE_OUT}}
.mosaic-line+.mosaic-line{margin-top:0}
.mosaic-line[data-at=now]{opacity:1;transform:none;transition-delay:.2s}
.mosaic-line[data-at=past]{transform:translateY(-18px)}
}
`

type MosaicOnboardingStep = "name" | "identify" | "describe" | "place" | "interests" | "tuning" | "ready"

/** An image address, or anything else that fills its box, such as an <svg>. */
type MosaicPicture = React.ReactNode

type MosaicOption = { value: string; label: string }
/** `own` opens a page to answer in your own words. */
type MosaicIdentity = MosaicOption & { own?: boolean }
/** Something to like. `more` are other pictures of it, which take a place on the wall when it is picked. */
type MosaicInterest = MosaicOption & { picture?: MosaicPicture; more?: MosaicPicture[] }

/** Everything they answered. What they skipped is null. */
type MosaicAnswers = {
  name: string
  identity: string | null
  /** Their own words, when they chose the answer that asks for them. */
  ownWords: string
  country: string | null
  language: string | null
  /** In the order they were picked. */
  interests: string[]
}

type MosaicText = { title: string; text?: string }

/* ---- What it asks. In every text, {app}, {name} and {interests} are filled in. ---- */

const TEXTS: Record<Exclude<MosaicOnboardingStep, "ready">, MosaicText> = {
  name: { title: "Good to see you!\nWhat do we call you?", text: "A few short questions first, so {app} can find pictures you will like" },
  identify: { title: "What is your gender?", text: "Only you can see this answer" },
  describe: { title: "Say it your way", text: "Only you can see this answer" },
  place: { title: "Where is home, and what do you speak there?", text: "Only you can see these answers" },
  interests: { title: "What would you like to see?" },
  tuning: { title: "Putting your feed together" },
}

const CLOSING = ["Your feed starts with {interests}", "Save a picture and more like it will follow", "Have a look around, {name}"]

const IDENTITIES: MosaicIdentity[] = [
  { value: "woman", label: "Woman" },
  { value: "man", label: "Man" },
  { value: "own", label: "Another answer", own: true },
]

const options = (list: string): MosaicOption[] =>
  list.split("|").map((entry) => {
    const [value, label] = entry.split(":")
    return { value, label }
  })

const COUNTRIES = options(
  "AF:Afghanistan|AL:Albania|DZ:Algeria|AD:Andorra|AO:Angola|AR:Argentina|AM:Armenia|AU:Australia|AT:Austria|AZ:Azerbaijan|BS:Bahamas|BH:Bahrain|BD:Bangladesh|BB:Barbados|BY:Belarus|BE:Belgium|BZ:Belize|BJ:Benin|BT:Bhutan|BO:Bolivia|BA:Bosnia and Herzegovina|BW:Botswana|BR:Brazil|BN:Brunei|BG:Bulgaria|BF:Burkina Faso|BI:Burundi|KH:Cambodia|CM:Cameroon|CA:Canada|CV:Cape Verde|TD:Chad|CL:Chile|CN:China|CO:Colombia|CG:Congo|CR:Costa Rica|HR:Croatia|CY:Cyprus|CZ:Czechia|DK:Denmark|DO:Dominican Republic|EC:Ecuador|EG:Egypt|SV:El Salvador|EE:Estonia|ET:Ethiopia|FJ:Fiji|FI:Finland|FR:France|GA:Gabon|GM:Gambia|GE:Georgia|DE:Germany|GH:Ghana|GR:Greece|GT:Guatemala|GN:Guinea|GY:Guyana|HT:Haiti|HN:Honduras|HK:Hong Kong|HU:Hungary|IS:Iceland|IN:India|ID:Indonesia|IQ:Iraq|IE:Ireland|IL:Israel|IT:Italy|CI:Ivory Coast|JM:Jamaica|JP:Japan|JO:Jordan|KZ:Kazakhstan|KE:Kenya|KW:Kuwait|KG:Kyrgyzstan|LA:Laos|LV:Latvia|LB:Lebanon|LR:Liberia|LY:Libya|LI:Liechtenstein|LT:Lithuania|LU:Luxembourg|MO:Macao|MG:Madagascar|MW:Malawi|MY:Malaysia|MV:Maldives|ML:Mali|MT:Malta|MR:Mauritania|MU:Mauritius|MX:Mexico|MD:Moldova|MC:Monaco|MN:Mongolia|ME:Montenegro|MA:Morocco|MZ:Mozambique|MM:Myanmar|NA:Namibia|NP:Nepal|NL:Netherlands|NZ:New Zealand|NI:Nicaragua|NE:Niger|NG:Nigeria|MK:North Macedonia|NO:Norway|OM:Oman|PK:Pakistan|PS:Palestine|PA:Panama|PG:Papua New Guinea|PY:Paraguay|PE:Peru|PH:Philippines|PL:Poland|PT:Portugal|PR:Puerto Rico|QA:Qatar|RO:Romania|RW:Rwanda|WS:Samoa|SM:San Marino|SA:Saudi Arabia|SN:Senegal|RS:Serbia|SC:Seychelles|SL:Sierra Leone|SG:Singapore|SK:Slovakia|SI:Slovenia|SO:Somalia|ZA:South Africa|KR:South Korea|ES:Spain|LK:Sri Lanka|SE:Sweden|CH:Switzerland|TW:Taiwan|TJ:Tajikistan|TZ:Tanzania|TH:Thailand|TG:Togo|TO:Tonga|TT:Trinidad and Tobago|TN:Tunisia|TR:Türkiye|TM:Turkmenistan|UG:Uganda|UA:Ukraine|AE:United Arab Emirates|GB:United Kingdom|US:United States|UY:Uruguay|UZ:Uzbekistan|VU:Vanuatu|VE:Venezuela|VN:Vietnam|YE:Yemen|ZM:Zambia|ZW:Zimbabwe"
)

const LANGUAGES = options(
  "en-US:English (US)|en-GB:English (UK)|id:Bahasa Indonesia|cs:Čeština|da:Dansk|de:Deutsch|es:Español|es-MX:Español (México)|fil:Filipino|fr:Français|it:Italiano|hu:Magyar|nl:Nederlands|nb:Norsk|pl:Polski|pt-BR:Português (Brasil)|pt-PT:Português (Portugal)|ro:Română|sk:Slovenčina|fi:Suomi|sv:Svenska|vi:Tiếng Việt|tr:Türkçe|el:Ελληνικά|uk:Українська|he:עברית|ar:العربية|hi:हिन्दी|th:ไทย|ko:한국어|ja:日本語|zh-CN:简体中文|zh-TW:繁體中文"
)

/* Without pictures each one is a block of colour. Give them yours. */
const INTERESTS: MosaicInterest[] = options(
  "ceramics:Ceramics|baking:Baking|plants:House plants|mountains:Mountains|night:Night skies|knitting:Knitting|desks:Desk setups|cats:Cats|patterns:Patterns|lettering:Lettering|rooms:Living rooms|noodles:Noodles|cycling:Cycling|sneakers:Sneakers|coast:By the sea"
)

/** The steps that count in the bar. Your own words are a part of the second one. */
const COUNTED: MosaicOnboardingStep[] = ["name", "identify", "place", "interests"]
const ORDER: MosaicOnboardingStep[] = ["name", "identify", "describe", "place", "interests", "tuning", "ready"]
const NOTHING: MosaicAnswers = { name: "", identity: null, ownWords: "", country: null, language: null, interests: [] }

/*
 * The wall. Every column starts a little way into its first picture, as if it
 * was scrolled there. `lift` is that part of the column's width, and each
 * number in `shapes` is a picture's width over its height.
 */
const COLUMNS = [
  { lift: 0.205, shapes: [2 / 3, 2 / 3, 0.72, 2 / 3] },
  { lift: 0.205, shapes: [2 / 3, 0.72, 2 / 3, 2 / 3] },
  { lift: 0.62, shapes: [2 / 3, 2 / 3, 0.75, 2 / 3] },
  { lift: 1.043, shapes: [2 / 3, 0.753, 2 / 3, 2 / 3] },
  { lift: 0.457, shapes: [2 / 3, 2 / 3, 2 / 3, 0.72] },
  { lift: 0.8, shapes: [2 / 3, 0.72, 2 / 3, 2 / 3] },
  { lift: 0.3, shapes: [0.72, 2 / 3, 2 / 3, 2 / 3] },
]
const ROWS = 4
/* Where the pictures of a picked interest go first: beside the card, then above it, then behind it. */
const BESIDE = [ROWS * 0 + 1, ROWS * 4 + 1, ROWS * 0, ROWS * 4, ROWS * 1, ROWS * 3, ROWS * 2, ROWS * 0 + 2, ROWS * 4 + 2]
const PLACES = [...BESIDE, ...COLUMNS.flatMap((_, c) => [0, 1, 2, 3].map((r) => c * ROWS + r)).filter((place) => !BESIDE.includes(place))]

const field =
  "h-20 rounded-[16px] border border-line-field bg-field transition-none hover:border-ink-2 has-[input:focus-visible]:border-transparent has-[input:focus-visible]:focus-outline-inset has-[input[aria-invalid=true]]:border-danger has-[input[aria-invalid=true]]:ring-0"
const bare = "bg-transparent text-[16px] leading-6 text-ink placeholder:text-ink-3 outline-none"
const link = "relative after:absolute after:-inset-x-2 after:-inset-y-1.5 font-medium text-ink underline underline-offset-2 hover:no-underline focus-ring rounded-sm"

type Problem = { at?: "name" | "ownWords" | "country" | "language" | "interests"; message: string }

type MosaicOnboardingScreenProps = {
  appName?: string
  /** Your mark, at the top of the bar behind the card. 24px. */
  logo?: React.ReactNode
  /** Shown under the name, so they see which account this is. */
  email?: string
  /** For someone who has another account. The line is there only with this. */
  switchHref?: string
  /** Other words for any page. A new line in a title is kept. */
  texts?: Partial<Record<Exclude<MosaicOnboardingStep, "ready">, MosaicText>>
  identities?: MosaicIdentity[]
  countries?: MosaicOption[]
  languages?: MosaicOption[]
  interests?: MosaicInterest[]
  /** How many interests they have to pick. */
  pickAtLeast?: number
  /** The wall behind the card before they picked anything. About 28 pictures fill a large window. */
  wall?: MosaicPicture[]
  /** Your own page behind the card, instead of the wall. */
  behind?: React.ReactNode
  /** What the last page says, one line after another. */
  closing?: string[]
  defaultStep?: MosaicOnboardingStep
  /** What you know already, or what they answered before they left. */
  defaultAnswers?: Partial<MosaicAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: MosaicOnboardingStep) => void
  /** After each page, before the next one comes. `step` is the one they just answered. */
  onAnswer?: (answers: MosaicAnswers, step: MosaicOnboardingStep) => SaveAnswer
  /** Make the feed. The pictures turn until this is done. */
  onFinish?: (answers: MosaicAnswers) => SaveAnswer
  /** The card is gone and the wall is free. Open the feed. */
  onDone?: (answers: MosaicAnswers) => void
  className?: string
}

function MosaicOnboardingScreen({
  appName = "Plain",
  logo,
  email,
  switchHref,
  texts,
  identities = IDENTITIES,
  countries = COUNTRIES,
  languages = LANGUAGES,
  interests = INTERESTS,
  pickAtLeast = 3,
  wall = [],
  behind,
  closing = CLOSING,
  defaultStep = "name",
  defaultAnswers,
  onStepChange,
  onAnswer,
  onFinish,
  onDone,
  className,
}: MosaicOnboardingScreenProps) {
  const [step, setStep] = React.useState(defaultStep)
  const [answers, setAnswers] = React.useState<MosaicAnswers>({ ...NOTHING, ...defaultAnswers })
  const [leaving, setLeaving] = React.useState(false)
  const [back, setBack] = React.useState(false)
  /* The first page does not slide in and does not take the focus. */
  const [moved, setMoved] = React.useState(false)
  const [pending, setPending] = React.useState(false)
  const [problem, setProblem] = React.useState<Problem | null>(null)
  /* The gender page goes on by itself when you point at an answer. With the keyboard you walk past the others first, so there is a button. */
  const [byHand, setByHand] = React.useState(answers.identity !== null)
  const [made, setMade] = React.useState(false)
  /* The page fades out while the app opens. It comes back when they do. */
  const { busy: lifted, finish: lift } = useBusy()
  const handOver = useHandOver()
  /* The lists open inside this element, so they have its look too. */
  const [root, setRoot] = React.useState<HTMLDivElement | null>(null)
  const title = React.useRef<HTMLHeadingElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const pointed = React.useRef(false)
  const id = React.useId()
  const still = useStill(root)

  /* An answer from your server can come after the screen is gone. */
  const visit = useVisit(() => {
    clearTimeout(timer.current)
    setPending(false)
    setLeaving(false)
  })
  /* The feed that is being made. Coming back to the page waits for it, and does not start another. */
  const making = React.useRef<ReturnType<typeof attempt>>(undefined)
  React.useEffect(() => {
    if (moved) title.current?.focus({ preventScroll: true })
  }, [moved, step])
  /* A problem sends the focus to what caused it. */
  React.useEffect(() => {
    if (problem?.at) root?.querySelector<HTMLElement>(`[data-field=${problem.at}]`)?.focus()
  }, [problem, root])

  const picked = answers.interests.flatMap((value) => interests.find((i) => i.value === value) ?? [])
  const own = identities.find((i) => i.value === answers.identity)?.own ?? false
  const missing = pickAtLeast - picked.length
  const firstName = answers.name.trim().split(/\s+/)[0]
  const say = (text: string) =>
    text
      .replaceAll("{app}", appName)
      .replaceAll("{name}", firstName)
      .replaceAll(
        "{interests}",
        picked
          .slice(0, 2)
          .map((i) => i.label.toLowerCase())
          .join(" and ") || "what you like"
      )
  const words = step === "ready" ? null : { ...TEXTS[step], ...texts?.[step] }
  const wide = step === "interests" || step === "tuning" || step === "ready"
  const count = COUNTED.indexOf(step === "describe" ? "identify" : step) + 1

  function arrive(next: MosaicOnboardingStep) {
    making.current = undefined
    setStep(next)
    setLeaving(false)
    setMoved(true)
    setMade(false)
    setByHand(answers.identity !== null)
    onStepChange?.(next)
  }

  function go(next: MosaicOnboardingStep) {
    setProblem(null)
    setBack(ORDER.indexOf(next) < ORDER.indexOf(step))
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return arrive(next)
    setLeaving(true)
    timer.current = setTimeout(() => arrive(next), LEAVE)
  }

  /* What is being saved stays as it was sent. */
  const set = (answer: Partial<MosaicAnswers>) => {
    if (pending || leaving) return
    setAnswers((now) => ({ ...now, ...answer }))
    setProblem(null)
  }

  /** Saves this page, then opens the next. What they answered stays when it fails, also when they skip. */
  async function save(answered: MosaicAnswers, next: MosaicOnboardingStep, at?: Problem["at"]) {
    setProblem(null)
    setPending(true)
    const isHere = visit()
    const saved = await attempt(() => onAnswer?.(answered, step), "That was not saved. Your answers are still here, so try again.")
    if (!isHere()) return
    setPending(false)
    if (!saved.ok) return setProblem({ at, message: saved.message })
    setAnswers(answered)
    go(next)
  }

  function identify(value: string) {
    const chosen = identities.find((i) => i.value === value)
    if (chosen?.own) return go("describe")
    void save({ ...answers, identity: value, ownWords: "" }, "place")
  }

  function point(value: string) {
    if (pending || leaving) return
    set({ identity: value })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => identify(value), SEEN)
  }

  async function finish() {
    setProblem(null)
    setMade(false)
    const isHere = visit()
    const mine = (making.current ??= attempt(() => onFinish?.(answers), "Your feed could not be made. Your answers are still here, so try again."))
    const [saved] = await Promise.all([
      mine,
      new Promise((done) => setTimeout(done, MAKING)),
    ])
    if (!isHere() || making.current !== mine) return
    if (!saved.ok) {
      making.current = undefined
      return setProblem({ message: saved.message })
    }
    setMade(true)
    timer.current = setTimeout(() => go("ready"), 350)
  }

  function leave() {
    if (lifted) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return handOver(() => onDone?.(answers))
    lift()
    timer.current = setTimeout(() => onDone?.(answers), LIFT)
  }

  function next(event: React.FormEvent) {
    event.preventDefault()
    if (pending || leaving) return
    if (step === "name") {
      const name = answers.name.trim()
      if (!name) return setProblem({ at: "name", message: "Type the name we should use." })
      return void save({ ...answers, name }, "identify", "name")
    }
    if (step === "identify") {
      clearTimeout(timer.current)
      if (answers.identity === null) return setProblem({ message: "Pick an answer, or skip this one." })
      return identify(answers.identity)
    }
    if (step === "describe") {
      const ownWords = answers.ownWords.trim()
      if (!ownWords) return setProblem({ at: "ownWords", message: "Type an answer, or skip this one." })
      return void save({ ...answers, ownWords }, "place", "ownWords")
    }
    if (step === "place") {
      if (!answers.country) return setProblem({ at: "country", message: "Pick your country from the list." })
      if (!answers.language) return setProblem({ at: "language", message: "Pick your language from the list." })
      return void save(answers, "interests")
    }
    if (step === "interests") {
      if (missing > 0) return setProblem({ at: "interests", message: `Pick ${missing} more, so there is enough to start your feed with.` })
      return void save(answers, "tuning")
    }
    if (step === "tuning") {
      /* The button goes away while it tries again, so the focus moves before it does. */
      title.current?.focus({ preventScroll: true })
      return void finish()
    }
    leave()
  }

  /* It starts by itself when the page opens. "Try again" is the button. */
  const finishing = useLatest(() => void (problem || finish()))
  React.useEffect(() => {
    if (step !== "tuning") return
    const start = setTimeout(() => finishing())
    return () => clearTimeout(start)
  }, [step, finishing])

  const goBack = {
    name: null,
    identify: "name",
    describe: "identify",
    place: own ? "describe" : "identify",
    interests: "place",
    tuning: problem ? "interests" : null,
    ready: null,
  }[step] as MosaicOnboardingStep | null

  const skip = (
    <button
      type="button"
      onClick={() => {
        if (pending || leaving) return
        clearTimeout(timer.current)
        void save({ ...answers, identity: null, ownWords: "" }, "place")
      }}
      className={link}
    >
      Skip this question
    </button>
  )

  const pages: Record<MosaicOnboardingStep, { body: React.ReactNode; action?: React.ReactNode; off?: boolean; under?: React.ReactNode }> = {
    name: {
      off: !answers.name.trim(),
      action: "Continue",
      under: switchHref && (
        <>
          Not your account?{" "}
          <a href={switchHref} className={link}>
            Use another one
          </a>
        </>
      ),
      body: (
        <Typed
          id={`${id}-name`}
          at="name"
          label="Name"
          placeholder="Your name"
          autoComplete="name"
          value={answers.name}
          onValue={(name) => set({ name })}
          hint={email}
          problem={problem}
          className="mt-[62px]"
        />
      ),
    },
    identify: {
      action: byHand || problem ? "Continue" : null,
      under: skip,
      body: (
        <fieldset className="mt-[49.5px] grid gap-6 sm:mx-1">
          <legend className="sr-only">{words?.title}</legend>
          {identities.map((identity) => {
            const on = answers.identity === identity.value
            return (
              <label
                key={identity.value}
                onPointerDown={() => {
                  pointed.current = true
                }}
                onClick={(event) => {
                  if (pointed.current && !(event.target instanceof HTMLInputElement)) point(identity.value)
                }}
                className="mosaic-press relative flex h-12 cursor-pointer items-center justify-center rounded-[16px] bg-fill px-11 text-center text-[16px] leading-[19.2px] font-medium text-ink select-none hover:bg-(--fill-hover) active:scale-[.985] has-checked:bg-(--chosen) has-checked:text-(--on-chosen) has-focus-visible:focus-outline"
              >
                <input
                  type="radio"
                  name={`${id}-identity`}
                  value={identity.value}
                  checked={on}
                  onKeyDown={(event) => {
                    pointed.current = false
                    /* There is no button yet that Enter could press. */
                    if (event.key !== "Enter" || page.action) return
                    event.preventDefault()
                    event.currentTarget.form?.requestSubmit()
                  }}
                  onChange={() => {
                    if (pending || leaving) return
                    set({ identity: identity.value })
                    if (pointed.current) return
                    /* The answer they pointed at before must not be saved over this one. */
                    clearTimeout(timer.current)
                    setByHand(true)
                  }}
                  className="sr-only"
                />
                {identity.label}
                {on && pending && <Spinner label="Saving" className="absolute end-4" />}
              </label>
            )
          })}
        </fieldset>
      ),
    },
    describe: {
      off: !answers.ownWords.trim(),
      action: "Continue",
      under: skip,
      body: (
        <Typed
          id={`${id}-own`}
          at="ownWords"
          label="Your gender"
          placeholder="Your own words"
          value={answers.ownWords}
          onValue={(ownWords) => set({ ownWords })}
          problem={problem}
          className="mt-[49.5px]"
        />
      ),
    },
    place: {
      off: !answers.country || !answers.language,
      action: "Continue",
      body: (
        <div className="mt-[68px] grid gap-2">
          <Listed id={`${id}-country`} at="country" label="Country" placeholder="Your country" autoComplete="country-name" options={countries} value={answers.country} onValue={(country) => set({ country })} problem={problem} container={root} />
          <Listed id={`${id}-language`} at="language" label="Language" placeholder="Your language" options={languages} value={answers.language} onValue={(language) => set({ language })} problem={problem} container={root} />
        </div>
      ),
    },
    interests: {
      off: missing > 0,
      action: missing <= 0 ? `Make my feed from ${picked.length} picks` : picked.length ? `Pick ${missing} more` : `${pickAtLeast} picks to start`,
      body: (
        <fieldset className="mt-3 grid sm:mt-[17px] grid-cols-3 gap-2 px-4 pb-4 max-[359px]:grid-cols-2 sm:grid-cols-4 sm:px-[30px] min-[58.25rem]:grid-cols-[repeat(5,160px)]">
          <legend className="sr-only">{words?.title}</legend>
          {interests.map((interest, n) => (
            <InterestTile
              key={interest.value}
              interest={interest}
              n={n}
              first={interests.findIndex((i) => !answers.interests.includes(i.value)) === n}
              on={answers.interests.includes(interest.value)}
              onToggle={() =>
                set({
                  interests: answers.interests.includes(interest.value)
                    ? answers.interests.filter((value) => value !== interest.value)
                    : [...answers.interests, interest.value],
                })
              }
            />
          ))}
        </fieldset>
      ),
    },
    tuning: {
      action: problem && "Try again",
      body: <Fan pictures={picked.map((interest) => interest.picture)} still={still || !!problem} />,
    },
    ready: {
      action: "Open my feed",
      body: <Closing lines={closing.map(say)} pictures={picked.map((interest) => interest.picture)} still={still} />,
    },
  }
  const page = pages[step]

  return (
    <div
      ref={setRoot}
      data-slot="mosaic-onboarding-screen"
      data-density="comfortable"
      className={cn("relative isolate h-svh min-h-[420px] overflow-hidden bg-page text-ink", look, className)}
    >
      <style>{MOTION}</style>
      <div aria-hidden inert className="absolute inset-0 -z-10 select-none">
        {behind ?? <Feed logo={logo} letter={firstName.charAt(0).toUpperCase()} known={step !== "name"} wall={wall} picked={picked} />}
      </div>
      <div aria-hidden className={cn("mosaic-scrim absolute inset-0 -z-10 bg-(--scrim)", lifted && "opacity-0")} />

      <main aria-label={`Set up ${appName}`} className="flex h-full items-end justify-center sm:items-center">
        <div
          className={cn(
            "mosaic-card relative flex w-full justify-center overflow-hidden rounded-t-[24px] bg-surface shadow-(--elev-card) sm:h-[min(600px,calc(100%-32px))] sm:rounded-[20px]",
            wide ? "h-[calc(100%-72px)] sm:w-[min(900px,calc(100vw-32px))]" : "h-[min(580px,calc(100%-72px))] sm:w-[488px]",
            step === "ready" && "bg-(--glow)",
            lifted && "scale-95 opacity-0"
          )}
        >
          {step !== "ready" && <Bar step={step} count={count} made={made} failed={!!problem} />}
          <form
            key={step}
            noValidate
            onSubmit={next}
            style={{ "--way": back ? -1 : 1 } as React.CSSProperties}
            className={cn(
              "flex h-full w-full shrink-0 flex-col",
              wide ? "sm:w-[min(900px,calc(100vw-32px))]" : "sm:w-[488px]",
              leaving ? "mosaic-out" : moved && "mosaic-in"
            )}
          >
            <div className="relative h-14 shrink-0">
              {goBack && (
                <button
                  type="button"
                  aria-label="Back"
                  onClick={() => {
                    /* While a page leaves, the timer is what brings the next one. */
                    if (pending || leaving) return
                    clearTimeout(timer.current)
                    go(goBack)
                  }}
                  className="mosaic-press absolute start-[11px] top-5 grid size-10 place-items-center rounded-[12px] hover:bg-hover active:scale-95 focus-ring sm:start-[19px]"
                >
                  <ArrowLeftIcon className="size-4 rtl:-scale-x-100" />
                </button>
              )}
            </div>
            {words && (
              <div
                className={cn(
                  "shrink-0 px-6",
                  step === "interests" ? "pt-2 sm:pt-[7px]" : step === "tuning" ? "pt-6 text-center sm:pt-[42.3px]" : "pt-4 sm:px-16 sm:pt-[23.5px]"
                )}
              >
                <h1
                  ref={title}
                  tabIndex={-1}
                  aria-describedby={count ? `${id}-count` : undefined}
                  className="text-[28px] leading-[31px] font-bold tracking-[-.5px] text-balance whitespace-pre-line outline-none sm:text-[36px] sm:leading-[38.9px] sm:tracking-[-.7px] sm:text-wrap"
                >
                  {say(words.title)}
                </h1>
                {words.text && <p className="mt-2 text-[16px] leading-[22.4px] sm:mt-2">{say(words.text)}</p>}
                {count > 0 && (
                  <p id={`${id}-count`} className="sr-only">
                    Step {count} of {COUNTED.length}
                  </p>
                )}
              </div>
            )}
            {step === "ready" && (
              <h1 ref={title} tabIndex={-1} className="sr-only">
                Your feed is ready
              </h1>
            )}
            {step === "tuning" && (
              <p role="status" className="sr-only">
                {problem ? "" : "This takes a few seconds"}
              </p>
            )}
            <div
              className={cn(
                "min-h-0 flex-1",
                step === "tuning" ? "overflow-hidden" : step === "ready" ? "overflow-hidden" : "overflow-y-auto overscroll-contain",
                step !== "interests" && step !== "tuning" && step !== "ready" && "px-6 pb-1 sm:px-16"
              )}
            >
              {page.body}
            </div>
            {step === "interests" && (
              <p role="status" className="sr-only">
                {picked.length} picked
              </p>
            )}
            {(page.action || page.under || (problem && !inField(problem))) && (
              <div
                className={cn(
                  "shrink-0 px-6 pt-4 pb-6 sm:px-8",
                  wide ? "pt-5 sm:pb-4" : page.under ? "sm:pb-[25px]" : "sm:pb-8",
                  step === "ready" && "sm:px-12 sm:pb-12"
                )}
              >
                {problem && !inField(problem) && <Trouble message={problem.message} className="mb-3 justify-center" />}
                {page.action && (
                  <button
                    type="submit"
                    aria-disabled={page.off || pending || undefined}
                    className={cn(
                      "mosaic-press flex h-12 w-full items-center justify-center gap-2 rounded-[16px] bg-(--go) px-4 text-[16px] leading-[19.2px] font-medium text-white select-none hover:bg-(--go-hover) active:scale-[.99] active:bg-(--go-press) focus-ring",
                      page.off && "bg-fill text-(--off-ink) hover:bg-fill active:scale-100 active:bg-fill",
                      step === "ready" && "sm:w-auto sm:min-w-[200px]"
                    )}
                  >
                    {pending && <Spinner label="Saving" />}
                    {page.action}
                  </button>
                )}
                {page.under && <p className="mt-[13px] text-center text-[12px] leading-4">{page.under}</p>}
              </div>
            )}
          </form>
        </div>
      </main>
    </div>
  )
}

const inField = (problem: Problem) => problem.at !== undefined && problem.at !== "interests"

/** True while the screen is out of view, and for people who ask for less motion. */
function useStill(element: HTMLElement | null) {
  const [still, setStill] = React.useState(true)
  React.useEffect(() => {
    if (!element) return
    const less = window.matchMedia("(prefers-reduced-motion: reduce)")
    let inView = true
    const check = () => setStill(less.matches || !inView || document.hidden)
    const seen = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      check()
    })
    seen.observe(element)
    less.addEventListener("change", check)
    document.addEventListener("visibilitychange", check)
    return () => {
      seen.disconnect()
      less.removeEventListener("change", check)
      document.removeEventListener("visibilitychange", check)
    }
  }, [element])
  return still
}

/* ---- Parts of the card ---- */

/** How far they are. While the feed is made it is the wide bar of that wait, and it makes room for Back if that fails. */
function Bar({ step, count, made, failed }: { step: MosaicOnboardingStep; count: number; made: boolean; failed: boolean }) {
  const waiting = step === "tuning"
  const [started, setStarted] = React.useState(false)
  React.useEffect(() => {
    const start = setTimeout(() => setStarted(waiting), 60)
    return () => clearTimeout(start)
  }, [waiting])
  /* The wait has no known end, so the bar slows down before it and jumps there when it is done. */
  const full = !waiting ? count / COUNTED.length : made ? 1 : started ? 0.88 : 0.04
  return (
    <div
      role="progressbar"
      aria-label={waiting ? "Making your feed" : "Setup"}
      aria-valuetext={waiting ? undefined : `Step ${count} of ${COUNTED.length}`}
      aria-valuenow={waiting ? undefined : Math.round(full * 100)}
      className={cn("mosaic-bar absolute inset-x-0 z-10 mx-auto h-2 overflow-hidden rounded-full bg-(--track)", !waiting && "top-9 w-[120px]", waiting && "top-8 bg-fill", waiting && (failed ? "w-[min(85%,calc(100%-128px))]" : "w-[85%]"))}
    >
      <div
        key={waiting ? "wait" : "steps"}
        style={{ width: `${full * 100}%`, transitionDuration: waiting && !made ? "3.4s" : ".4s" }}
        className={cn("h-full rounded-full transition-[width] ease-[cubic-bezier(.05,.7,.1,1)] motion-reduce:transition-none", waiting ? "bg-(--go)" : "bg-(--bar)")}
      />
    </div>
  )
}

function Trouble({ message, id, className }: { message: string; id?: string; className?: string }) {
  return (
    <p id={id} role="alert" className={cn("flex items-start gap-1.5 text-[12px] leading-4 text-danger-ink", className)}>
      <TriangleAlertIcon variant="solid" className="size-4 shrink-0" />
      {message}
    </p>
  )
}

/** The tall field, with its name inside. */
function Typed({
  id,
  at,
  label,
  hint,
  value,
  onValue,
  problem,
  className,
  ...input
}: { id: string; at: Problem["at"]; label: string; hint?: string; value: string; onValue: (value: string) => void; problem: Problem | null } & React.ComponentProps<"input">) {
  const wrong = problem?.at === at ? problem?.message : undefined
  return (
    <div className={className}>
      <div className={cn(field, "relative")}>
        <label htmlFor={id} className="absolute start-[17px] top-[15px] text-[12px] leading-4">
          {label}
        </label>
        <input
          id={id}
          data-field={at}
          value={value}
          onChange={(event) => onValue(event.target.value)}
          aria-invalid={wrong ? true : undefined}
          aria-describedby={wrong || hint ? `${id}-note` : undefined}
          className={cn(bare, "size-full rounded-[inherit] ps-[15px] pe-4 pt-[24px]")}
          {...input}
        />
      </div>
      {wrong ? (
        <Trouble id={`${id}-note`} message={wrong} className="mt-2 ps-[15px]" />
      ) : (
        hint && (
          <p id={`${id}-note`} className="mt-2 truncate ps-4 text-[12px] leading-4 text-ink-2">
            {hint}
          </p>
        )
      )}
    </div>
  )
}

/** "uni" finds United States and not Tunisia. */
const startsWord = (option: MosaicOption, typed: string) => ` ${option.label}`.toLowerCase().includes(` ${typed.trim().toLowerCase()}`)

/** The same field with a list to choose from. */
function Listed({
  id,
  at,
  label,
  options,
  value,
  onValue,
  problem,
  container,
  ...input
}: {
  id: string
  at: Problem["at"]
  label: string
  options: MosaicOption[]
  value: string | null
  onValue: (value: string | null) => void
  problem: Problem | null
  container: HTMLElement | null
  placeholder: string
  autoComplete?: string
}) {
  const wrong = problem?.at === at ? problem?.message : undefined
  return (
    <div>
      <div className="relative">
        <label htmlFor={id} className="absolute start-[18px] top-4 z-10 text-[12px] leading-4">
          {label}
        </label>
        <Combobox items={options} filter={startsWord} value={options.find((o) => o.value === value) ?? null} onValueChange={(option) => onValue(option?.value ?? null)}>
          <ComboboxInput
            id={id}
            data-field={at}
            aria-invalid={wrong ? true : undefined}
            aria-describedby={wrong ? `${id}-note` : undefined}
            clearLabel={`Clear ${label.toLowerCase()}`}
            openLabel={`Open the list for ${label.toLowerCase()}`}
            className={cn(
              field,
              "pe-1.5 [&_[data-slot=combobox-clear]]:text-ink [&_[data-slot=combobox-input]]:ps-4 [&_[data-slot=combobox-input]]:pt-6 [&_[data-slot=combobox-input]]:text-[16px] [&_[data-slot=combobox-trigger]]:text-ink has-[[data-slot=combobox-clear]]:[&_[data-slot=combobox-trigger]]:hidden"
            )}
            {...input}
          />
          <ComboboxContent container={container} sideOffset={8} className="max-h-[min(222px,var(--available-height))] rounded-[16px] border-0 bg-surface p-2">
            <ComboboxEmpty className="px-2 py-2 text-start text-[16px]">Nothing by that name.</ComboboxEmpty>
            <ComboboxList>
              {(option: MosaicOption) => (
                <ComboboxItem key={option.value} value={option} className="min-h-[38px] text-[16px] leading-[22.4px]">
                  {option.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      {wrong && <Trouble id={`${id}-note`} message={wrong} className="mt-1.5 ps-[15px]" />}
    </div>
  )
}

function InterestTile({ interest, n, first, on, onToggle }: { interest: MosaicInterest; n: number; first: boolean; on: boolean; onToggle: () => void }) {
  return (
    <label className="group relative min-w-0 cursor-pointer select-none">
      {/* It lies over the whole tile, so the list scrolls to the tile that has the focus. */}
      <input type="checkbox" checked={on} onChange={onToggle} data-field={first ? "interests" : undefined} className="peer absolute inset-0 z-10 size-full cursor-pointer scroll-my-2 opacity-0" />
      <span className="mosaic-press relative block aspect-square overflow-hidden rounded-[16px] group-active:scale-[.975] peer-focus-visible:focus-outline">
        <Picture picture={interest.picture} n={n} />
        <span className={cn("absolute inset-0 transition-colors duration-150", on ? "bg-(--veil)" : "group-hover:bg-black/10")} />
        {on && (
          <span className="mosaic-tick absolute end-2 bottom-2 grid size-6 place-items-center rounded-[8px] bg-(--tick) text-white">
            <CheckIcon className="size-4" />
          </span>
        )}
      </span>
      <span className="mt-2 block px-2 text-[14px] leading-5 font-bold hyphens-auto sm:text-[16px] sm:leading-[22.4px]">{interest.label}</span>
    </label>
  )
}

/** Three of the picked pictures. The one on top moves to the middle, and the middle one goes behind. */
function Fan({ pictures, still }: { pictures: MosaicPicture[]; still: boolean }) {
  const [turn, setTurn] = React.useState(1)
  const enough = pictures.length > 2
  React.useEffect(() => {
    if (still || !enough) return
    const going = setInterval(() => setTurn((t) => t + 1), TURN)
    return () => clearInterval(going)
  }, [still, enough])
  if (!pictures.length) return null
  const places = [
    "z-0 translate-x-[-150px] translate-y-2 -rotate-8 scale-[.6] opacity-0",
    "z-10 translate-x-[-96px] translate-y-2 -rotate-5 scale-[.714]",
    "z-20",
    "z-30 translate-x-[96px] translate-y-2 rotate-5 scale-[.714]",
    "z-40 translate-x-[150px] translate-y-2 rotate-8 scale-[.6] opacity-0",
  ]
  return (
    <div aria-hidden className="flex h-full items-start justify-center pt-9 sm:pt-[47px]">
      <div className="relative h-[332px] w-[266px] origin-top max-sm:scale-90 max-[22.4rem]:scale-75">
        {places.map((place, at) => {
          const n = turn + at - 2
          if (n < 0 || (at !== 2 && !enough)) return null
          return (
            <span key={n} className={cn("mosaic-fan absolute inset-0 overflow-hidden rounded-[8px]", place)}>
              <Picture picture={pictures[n % pictures.length]} n={n} />
            </span>
          )
        })}
      </div>
    </div>
  )
}

/** The lines of the last page, one after another. With less motion they are all there at once. */
function Closing({ lines, pictures, still }: { lines: string[]; pictures: MosaicPicture[]; still: boolean }) {
  const [at, setAt] = React.useState(0)
  React.useEffect(() => {
    if (still || at >= lines.length - 1) return
    const on = setTimeout(() => setAt(at + 1), READ)
    return () => clearTimeout(on)
  }, [still, at, lines.length])
  return (
    <div className="flex h-full flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:ps-12 sm:pe-[89px]">
      <div className="relative min-h-36 flex-1 text-[28px] leading-[33.7px] font-semibold text-(--glow-ink) max-sm:order-2 max-sm:flex-none sm:min-h-40 sm:max-w-[330px]">
        {lines.map((line, n) => (
          <p key={line} data-at={n === at ? "now" : n < at ? "past" : undefined} className="mosaic-line text-balance">
            {line}
          </p>
        ))}
      </div>
      <div aria-hidden className="relative mx-auto aspect-[236/353] min-h-0 w-[236px] shrink overflow-hidden rounded-[16px] max-sm:w-auto max-sm:flex-1 sm:mx-0 sm:shrink-0">
        <Swap picture={pictures[at % Math.max(pictures.length, 1)]} n={at} />
      </div>
    </div>
  )
}

/* ---- The pictures ---- */

/** A picture that fills its box. Without one, a block of colour. */
function Picture({ picture, n }: { picture: MosaicPicture; n: number }) {
  if (!picture) return <span className="block size-full" style={{ background: `var(--tint-${(n % 6) + 1})` }} />
  if (typeof picture !== "string") return <span className="block size-full [&>*]:block [&>*]:size-full [&>*]:object-cover">{picture}</span>
  // eslint-disable-next-line @next/next/no-img-element -- an address from anywhere, which next/image would need to be told about
  return <img src={picture} alt="" draggable={false} decoding="async" className="block size-full object-cover" />
}

/** Fades from the picture that was here to the one that comes. */
function Swap({ picture, n }: { picture: MosaicPicture; n: number }) {
  const [now, setNow] = React.useState({ picture, turn: 0 })
  const [past, setPast] = React.useState<MosaicPicture>()
  if (now.picture !== picture) {
    setPast(now.picture)
    setNow({ picture, turn: now.turn + 1 })
  }
  return (
    <>
      {now.turn > 0 && (
        <span className="absolute inset-0">
          <Picture picture={past} n={n} />
        </span>
      )}
      <span key={now.turn} className={cn("absolute inset-0", now.turn > 0 && "mosaic-show")}>
        <Picture picture={now.picture} n={n} />
      </span>
    </>
  )
}

/* ---- What is behind the card ---- */

function Feed({ logo, letter, known, wall, picked }: { logo: React.ReactNode; letter: string; known: boolean; wall: MosaicPicture[]; picked: MosaicInterest[] }) {
  const likes = picked.flatMap((i) => i.more ?? [i.picture]).filter(Boolean)
  const shown = PLACES.map((place, n) => ({ place, picture: likes[n] ?? wall[n % Math.max(wall.length, 1)] })).sort((a, b) => a.place - b.place)
  return (
    <>
      <div className="absolute inset-x-0 top-0 flex justify-center gap-2 [--column:160px] sm:top-20 sm:gap-4 sm:[--column:278px]">
        {COLUMNS.map(({ lift, shapes }, c) => (
          <div key={c} className={cn("w-(--column) shrink-0", c > 4 && "max-[1790px]:hidden")}>
            <div className="grid gap-2 sm:gap-4" style={{ marginTop: `calc(var(--column) * ${-lift})` }}>
              {shapes.map((shape, r) => (
                <div key={r} style={{ aspectRatio: shape }} className="relative overflow-hidden rounded-[16px]">
                  <Swap picture={shown[c * ROWS + r].picture} n={c * 2 + r} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-0 flex h-20 items-center gap-3 bg-page ps-[88px] pe-5 max-sm:hidden">
        <span className="flex h-12 flex-1 items-center gap-2 rounded-[16px] bg-(--track) px-4 text-[16px] text-ink-2">
          <SearchIcon className="size-4" />
          Search
        </span>
        <span className={cn("ms-1 grid size-8 place-items-center rounded-full text-[14px] font-medium transition-colors duration-300", known ? "bg-(--face) text-(--on-face)" : "bg-fill text-ink")}>{letter}</span>
        <ChevronDownIcon className="size-4" />
      </div>
      <div className="absolute inset-y-0 start-0 flex w-[72px] flex-col items-center border-e border-line bg-page max-sm:hidden [&>span]:grid [&>span]:h-[72px] [&>span]:shrink-0 [&>span]:place-items-center [&>span>svg]:size-[22px]">
        <span className="mt-1 text-(--go)">{logo}</span>
        <span>
          <HomeIcon variant="solid" />
        </span>
        <span>
          <BookmarkIcon />
        </span>
        <span>
          <LayoutIcon />
        </span>
        <span>
          <SquarePenIcon />
        </span>
        <span>
          <BellIcon />
        </span>
        <span>
          <MessageIcon />
        </span>
        <span className="mt-auto">
          <SettingsIcon />
        </span>
      </div>
    </>
  )
}

export {
  MosaicOnboardingScreen,
  type MosaicAnswers,
  type MosaicIdentity,
  type MosaicInterest,
  type MosaicOnboardingScreenProps,
  type MosaicOnboardingStep,
  type MosaicOption,
  type MosaicPicture,
  type MosaicText,
}
