"use client"

import * as React from "react"
import "@fontsource-variable/inter"

import { useFlow, useFrom, useHandOver, useLatest, useOnce, useStepCall, useVisit } from "@/lib/block-hooks"
import { attempt, followLink, initials, money, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { BarChartIcon } from "@/components/icons/bar-chart"
import { BellIcon } from "@/components/icons/bell"
import { CalendarIcon } from "@/components/icons/calendar"
import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { CreditCardIcon } from "@/components/icons/credit-card"
import { FolderIcon } from "@/components/icons/folder"
import { HomeIcon } from "@/components/icons/home"
import type { IconProps } from "@/components/icons/icon"
import { InboxIcon } from "@/components/icons/inbox"
import { LayoutIcon } from "@/components/icons/layout"
import { MenuIcon } from "@/components/icons/menu"
import { MessageTextIcon } from "@/components/icons/message-text"
import { MonitorIcon } from "@/components/icons/monitor"
import { ReceiptIcon } from "@/components/icons/receipt"
import { SearchIcon } from "@/components/icons/search"
import { SendIcon } from "@/components/icons/send"
import { SettingsIcon } from "@/components/icons/settings"
import { ShareIcon } from "@/components/icons/share"
import { ShirtIcon } from "@/components/icons/shirt"
import { SmartphoneIcon } from "@/components/icons/smartphone"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { StoreIcon } from "@/components/icons/store"
import { TagIcon } from "@/components/icons/tag"
import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { TruckIcon } from "@/components/icons/truck"
import { UserIcon } from "@/components/icons/user"
import { XIcon } from "@/components/icons/x"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"

/*
 * The first minutes of a new store, inside the app itself: three questions on
 * a deck of cards over a soft light, then a setup guide made from the answers,
 * with a name for the store, a plan, and a last page when all of it is done.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. --bar is
 * the top bar, --pick a chosen card, --glow the two lights behind the deck,
 * --sheen the cards that wait, --mark the square with the initials. The --art
 * colours are for the drawings in the guide.
 */
const look = [
  "[font-family:'Inter_Variable',system-ui,sans-serif]",
  "[--page:#f1f1f1] [--canvas:#ebebeb] [--surface:#ffffff] [--fill:#f7f7f7] [--field:#fdfdfd] [--hover:#f1f1f1] [--raised:#fafafa]",
  "[--ink:#303030] [--ink-2:#616161] [--ink-3:#616161] [--line:#e3e3e3] [--line-soft:#ebebeb] [--line-field:#8a8a8a] [--edge:#8a8a8a] [--switch-off:#8a8a8a]",
  "[--ok:#047b5d] [--danger:#c70a24] [--danger-ink:#8e0b21] [--focus:#005bd3] [--link:#005bd3]",
  "[--brand:var(--ink)] [--brand-ink:#ffffff] [--radius:8px] [--card-radius:12px] [--motion-press:1]",
  "[--bar:#1a1a1a] [--bar-2:#303030] [--bar-line:#616161] [--bar-ink:#e3e3e3] [--bar-ink-2:#b5b5b5]",
  "[--bar-3:#38383b] [--bar-main:#ffffff] [--bar-main-ink:#303030] [--bar-main-hover:#ebebeb] [--banner:#1a1a1a] [--banner-line:#3a3a3a]",
  "[--pick:#303030] [--pick-ink:#ffffff] [--pick-ink-2:#b5b5b5] [--mark:#8ce8d0] [--mark-ink:#0c3b30]",
  "[--main:#404040] [--main-ink:#ffffff] [--main-hover:#1a1a1a] [--glow-a:#c9c5ed] [--glow-b:#b1e1d8] [--sheen:#f9f9f9] [--sheen-2:#ececec]",
  "[--art-paper:#ffffff] [--art-blue:#e0edff] [--art-blue-2:#4b7fd6] [--art-lilac:#e6e0fd] [--art-lilac-2:#6a55cf] [--art-rose:#fbdfd9] [--art-rose-2:#d9603f] [--art-green:#2f7d5b] [--art-ink:#2b2b2b]",
  "[--elev-main:inset_0_-1px_0_1px_rgb(0_0_0/0.8),inset_0_0_0_1px_#303030,inset_0_0.5px_0_1.5px_rgb(255_255_255/0.25)]",
  "[--elev-plain:inset_0_-1px_0_#b5b5b5,inset_0_0_0_1px_rgb(0_0_0/0.1)] [--elev-edge:inset_0_0_0_1px_rgb(0_0_0/0.09),inset_0_-1px_0_rgb(0_0_0/0.09)]",
  "[--elev-card:0_1px_0_rgb(26_26_26/0.07)] [--elev-deck:0_0_7px_rgb(26_26_26/0.08),0_14px_32px_-8px_rgb(26_26_60/0.18)] [--elev-float:0_4px_12px_rgb(26_26_26/0.2)]",
  "dark:[--page:#121212] dark:[--canvas:#1a1a1a] dark:[--surface:#1f1f1f] dark:[--fill:#292929] dark:[--field:#171717] dark:[--hover:#303030] dark:[--raised:#303030]",
  "dark:[--ink:#ebebeb] dark:[--ink-2:#b0b0b0] dark:[--ink-3:#a3a3a3] dark:[--line:#363636] dark:[--line-soft:#2b2b2b] dark:[--line-field:#858585] dark:[--edge:#858585] dark:[--switch-off:#757575]",
  "dark:[--ok:#45c79f] dark:[--danger:#ff7a85] dark:[--danger-ink:#ffa3aa] dark:[--focus:#7ab3ff] dark:[--link:#8fbfff] dark:[--brand-ink:#1a1a1a]",
  "dark:[--bar:#0a0a0a] dark:[--bar-2:#262626] dark:[--bar-line:#4a4a4a]",
  "dark:[--pick:#ebebeb] dark:[--pick-ink:#1a1a1a] dark:[--pick-ink-2:#525252]",
  "dark:[--main:#ebebeb] dark:[--main-ink:#1a1a1a] dark:[--main-hover:#ffffff] dark:[--glow-a:#40387a] dark:[--glow-b:#17584d] dark:[--sheen:#2b2b2b] dark:[--sheen-2:#1c1c1c]",
  "dark:[--art-paper:#141414] dark:[--art-blue:#20304a] dark:[--art-blue-2:#7ba6ee] dark:[--art-lilac:#2f2952] dark:[--art-lilac-2:#a797f5] dark:[--art-rose:#47271f] dark:[--art-rose-2:#f08a6c] dark:[--art-green:#58b98e] dark:[--art-ink:#e3e3e3]",
  "dark:[--elev-main:inset_0_-1px_0_rgb(0_0_0/0.35)] dark:[--elev-plain:inset_0_0_0_1px_rgb(255_255_255/0.16)] dark:[--elev-edge:inset_0_0_0_1px_rgb(255_255_255/0.09)]",
  "dark:[--elev-deck:0_0_0_1px_rgb(255_255_255/0.07),0_16px_32px_-8px_rgb(0_0_0/0.7)] dark:[--elev-float:0_0_0_1px_rgb(255_255_255/0.14),0_8px_20px_rgb(0_0_0/0.6)]",
]

const KEYFRAMES = `
@keyframes deck-drift-a{to{transform:translate(44px,-26px)}}
@keyframes deck-drift-b{to{transform:translate(-52px,30px) rotate(-9.7deg)}}
@keyframes deck-in{from{opacity:0;translate:0 10px}to{opacity:1;translate:0 0}}
@keyframes deck-pop{from{opacity:0;scale:0.6}60%{opacity:1;scale:1.12}to{scale:1}}
`

/** One card to the next: how long, in milliseconds, and how it slows down. */
const DEAL = 460
const DEAL_EASE = "cubic-bezier(0.19, 0.91, 0.38, 1)"
/** How long "Your guide is ready" stays before the guide. */
const READY_FOR = 1700
/** How long a finished guide stays before the last page. */
const FINISH_AFTER = 1000

/** The guide's own tasks. The first opens the box for the name and the second the plans, so keep these ids in a guide of your own. */
const NAME_TASK = "store-name"
const PLAN_TASK = "plan"

const small = "text-[12px] leading-4 max-md:text-[13px] max-md:leading-5"
const body = "text-[13px] leading-5 max-md:text-[14px]"
const button =
  "h-7 cursor-pointer gap-0.5 rounded-[8px]! px-3 text-[12px] leading-4 font-[550] whitespace-nowrap max-md:h-9 max-md:text-[13px] outline-(--focus) focus-visible:outline-offset-1"
const mainButton = cn(button, "bg-(--main) text-(--main-ink) shadow-(--elev-main) hover:bg-(--main-hover) active:shadow-[inset_0_3px_0_rgb(0_0_0/0.6)]")
const plainButton = cn(button, "border-transparent bg-surface text-ink shadow-(--elev-plain) hover:bg-raised active:bg-hover active:shadow-[inset_0_2px_1px_rgb(26_26_26/0.2)]")
const bareButton = cn(button, "text-ink hover:bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] hover:text-ink active:bg-[color-mix(in_srgb,var(--ink)_10%,transparent)]")
/* The edge is drawn over what is in the card, so a grey header does not cover it. */
const card =
  "relative rounded-(--card-radius) bg-surface shadow-(--elev-card) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-(--elev-edge)"
const arrives = "motion-safe:animate-[deck-in_320ms_var(--motion-out)_backwards]"

/* ---- What it asks and offers. Every list here can come in as a prop. ---- */

type DeckOnboardingOption = {
  id: string
  label: string
  text?: string
  /** Drawn at 24px before the words. */
  icon?: React.ReactNode
  /** An answer that goes with no other one, such as "I will see later". */
  alone?: boolean
}

type DeckOnboardingQuestion = {
  /** Its name in the answers, and the name of its step. */
  id: string
  title: string
  text?: string
  /** More than one answer. */
  many?: boolean
  options: DeckOnboardingOption[]
}

const QUESTIONS: DeckOnboardingQuestion[] = [
  {
    id: "start",
    title: "How far along are you?",
    text: "Your answer decides what we show you.",
    options: [
      { id: "new", label: "I am new to selling" },
      { id: "selling", label: "I have customers already" },
    ],
  },
  {
    id: "places",
    title: "Where will people buy from you?",
    text: "Each place you pick adds its own steps to the guide. You can change your mind later.",
    many: true,
    options: [
      { id: "online", label: "On a site of my own", text: "We help you build it", icon: <StoreIcon size={24} /> },
      { id: "person", label: "Face to face", text: "In a shop, on a market or at the door", icon: <CreditCardIcon size={24} /> },
      { id: "site", label: "On a site I have", text: "It gets a buy button on any page", icon: <SquarePenIcon size={24} /> },
      { id: "social", label: "On social media", text: "In the posts people see every day", icon: <MessageTextIcon size={24} /> },
      { id: "markets", label: "On marketplaces", text: "Next to many other sellers", icon: <ShareIcon size={24} /> },
      { id: "unsure", label: "I will see later", alone: true },
    ],
  },
  {
    id: "products",
    title: "What goes on the shelf first?",
    text: "The guide starts with what you pick here.",
    many: true,
    options: [
      { id: "own", label: "Things I make or keep in stock", text: "I pack and send them", icon: <TagIcon size={24} /> },
      { id: "digital", label: "Things to download", text: "Files, courses, songs", icon: <FolderIcon size={24} /> },
      { id: "supplier", label: "Things a supplier sends", text: "They keep the stock and ship it", icon: <TruckIcon size={24} /> },
      { id: "services", label: "My time", text: "Lessons, repairs, advice", icon: <CalendarIcon size={24} /> },
      { id: "print", label: "Printed to order", text: "A printer makes each one with my design when it is ordered", icon: <ShirtIcon size={24} /> },
      { id: "later", label: "I do not know yet", alone: true },
    ],
  },
]

type DeckOnboardingArt = "goods" | "page" | "sign" | "card" | "parcel" | "globe"

type DeckOnboardingTask = {
  id: string
  title: string
  text: string
  /** The words on its button. */
  action: string
  /** A second, quieter button. */
  second?: string
  /** One of the drawings here, or any element about 136 by 100. */
  art?: DeckOnboardingArt | React.ReactElement
}

type DeckOnboardingGroup = { id: string; title: string; tasks: DeckOnboardingTask[] }

/** The guide that fits the answers. With no answers it is a short one that suits any store. */
function guideFor(picks: Record<string, string[]>, hasPlans: boolean): DeckOnboardingGroup[] {
  const places = picks.places ?? []
  const products = picks.products ?? []
  const online = places.includes("online") || !places.some((id) => id !== "unsure")
  const goods = products.length === 0 || products.some((id) => id === "own" || id === "later")
  const moving = picks.start?.includes("selling")

  const groups: DeckOnboardingGroup[] = [
    {
      id: "products",
      title: "Your products",
      tasks: [
        ...(goods
          ? [
              {
                id: "first-product",
                title: moving ? "Bring your products over" : "List your first product",
                text: "Write a few lines about it, add some photos, and set the price. You can change all of it later.",
                action: moving ? "Import products" : "Add a product",
                second: moving ? "Add one by hand" : "Import products",
                art: "goods" as const,
              },
            ]
          : []),
        ...(products.includes("digital")
          ? [{ id: "digital", title: "Set up your digital products", text: "Upload the files people get once they have paid, and say how often each one can be downloaded.", action: "Add files", art: "page" as const }]
          : []),
        ...(products.includes("supplier")
          ? [{ id: "supplier", title: "Find a supplier", text: "Connect the company that keeps the stock, so each new order goes straight to them.", action: "Browse suppliers", art: "parcel" as const }]
          : []),
        ...(products.includes("services")
          ? [{ id: "services", title: "Add your first service", text: "Say what it is, how long it takes and when you are free.", action: "Add service", art: "goods" as const }]
          : []),
        ...(products.includes("print")
          ? [{ id: "print", title: "Connect a printer", text: "Choose who prints your designs, and place the first one on a shirt.", action: "Choose a printer", art: "goods" as const }]
          : []),
      ],
    },
    {
      id: "places",
      title: online ? "Your online store" : "The places you sell",
      tasks: [
        ...(online ? [{ id: "theme", title: "Make the store look like yours", text: "Start from a ready layout, then change the colours, the pictures and the words.", action: "Change the look", art: "page" as const }] : []),
        ...(places.includes("site") ? [{ id: "buy-button", title: "Add a buy button to your site", text: "Copy a few lines into any page, and people can pay without leaving it.", action: "Make a button", art: "page" as const }] : []),
        ...(places.includes("social") ? [{ id: "social", title: "Connect your social accounts", text: "Tag your products in posts, and keep the stock the same everywhere.", action: "Connect accounts", art: "sign" as const }] : []),
        ...(places.includes("markets") ? [{ id: "markets", title: "List on a marketplace", text: "Choose the marketplaces you want, and send your products to all of them at once.", action: "Choose marketplaces", art: "globe" as const }] : []),
        ...(places.includes("person") ? [{ id: "register", title: "Take your first payment in person", text: "Use your phone as a till, or order a card reader for the counter.", action: "Set up the till", art: "card" as const }] : []),
      ],
    },
    {
      id: "settings",
      title: "The basics",
      tasks: [
        { id: NAME_TASK, title: "Name your store", text: "It shows at the top of your store, in your emails and on every receipt.", action: "Name store", art: "sign" },
        { id: "payments", title: "Get ready to be paid", text: "Say where the money goes, and choose the ways people can pay.", action: "Set up payments", art: "card" },
        { id: "shipping", title: "Check your shipping rates", text: "Look at what people pay for delivery in each country you send to.", action: "Review rates", art: "parcel" },
      ],
    },
    {
      id: "launch",
      title: "Opening day",
      tasks: [
        ...(hasPlans ? [{ id: PLAN_TASK, title: "Pick a plan", text: "Your store stays open after the trial, and you can change the plan at any time.", action: "See plans", art: "card" as const }] : []),
        { id: "domain", title: "Add your own web address", text: "Connect one you have, or buy a new one here.", action: "Add address", second: "Connect one I have", art: "globe" },
        { id: "open", title: "Open the doors", text: "Take the password off, so anybody can visit and buy.", action: "Open store", art: "sign" },
      ],
    },
  ]
  return groups.filter((group) => group.tasks.length > 0)
}

type DeckOnboardingPlan = {
  id: string
  name: string
  text: string
  /** For one month, in the smallest unit of the currency: 2900 is $29. */
  monthly: number
  /** For one month when a year is paid at once. */
  yearly: number
  features: string[]
}

const PLANS: DeckOnboardingPlan[] = [
  { id: "solo", name: "Solo", text: "For one person", monthly: 2900, yearly: 2200, features: ["Sell online and in person", "Every kind of product", "Help by email"] },
  { id: "team", name: "Team", text: "For a small team", monthly: 7900, yearly: 5900, features: ["Everything in Solo", "Five people", "Reports on what sells"] },
  { id: "scale", name: "Scale", text: "For a busy store", monthly: 29900, yearly: 22900, features: ["Everything in Team", "Fifteen people", "Prices for each country"] },
]

type DeckOnboardingLink = { label: string; href: string; icon: React.ComponentType<IconProps> }

const NAV: DeckOnboardingLink[] = [
  { label: "Home", href: "/", icon: HomeIcon },
  { label: "Orders", href: "/orders", icon: InboxIcon },
  { label: "Products", href: "/products", icon: TagIcon },
  { label: "Customers", href: "/customers", icon: UserIcon },
  { label: "Content", href: "/content", icon: LayoutIcon },
  { label: "Finances", href: "/finances", icon: CreditCardIcon },
  { label: "Analytics", href: "/analytics", icon: BarChartIcon },
  { label: "Marketing", href: "/marketing", icon: SendIcon },
  { label: "Discounts", href: "/discounts", icon: ReceiptIcon },
]

const CHANNELS: DeckOnboardingLink[] = [
  { label: "Online store", href: "/online-store", icon: StoreIcon },
  { label: "In person", href: "/in-person", icon: MonitorIcon },
  { label: "Mobile app", href: "/mobile-app", icon: SmartphoneIcon },
]

/* ---- The flow ---- */

/** A question is a step of its own, named by its id. These are the ids of the ones that come with it. */
type DeckOnboardingStep = "start" | "places" | "products" | "ready" | "guide" | "name" | "plan" | "done" | (string & {})

/** Everything they told you. */
type DeckOnboardingAnswers = {
  /** The ids they picked, by the id of the question. */
  picks: Record<string, string[]>
  /** They asked for no help and went straight to the guide. */
  skipped: boolean
  storeName: string
  plan: { id: string; yearly: boolean } | null
  /** The ids of the tasks that are done. */
  done: string[]
}

type DeckOnboardingActions = {
  /** The last question is answered, or they skipped them. */
  onAnswers?: (answers: { picks: Record<string, string[]>; skipped: boolean }) => SaveAnswer
  /** Save the name of the store. */
  onStoreName?: (name: string) => SaveAnswer
  /** Start the plan, or open your checkout. */
  onPlan?: (plan: { id: string; yearly: boolean }) => SaveAnswer
  /** The button of a task was pressed. Open your page for it. The task is ticked when this is over, unless it answers false. */
  onTask?: (id: string, which: "action" | "second") => SaveAnswer
  /** The circle before a task was pressed. */
  onTaskDone?: (id: string, done: boolean) => SaveAnswer
  /** Setup is over, finished or not. Go to the app. */
  onDone?: (answers: DeckOnboardingAnswers) => void
}

function DeckOnboardingScreen({
  appName = "Plain",
  logo,
  questions = QUESTIONS,
  guide,
  plans = PLANS,
  currency = "USD",
  trialEnds,
  helpHref,
  nav = NAV,
  channels = CHANNELS,
  settingsHref = "/settings",
  onNavigate,
  onSearch,
  onNotifications,
  defaultStep,
  defaultAnswers,
  onStepChange,
  history = true,
  className,
  ...actions
}: DeckOnboardingActions & {
  appName?: string
  /** Your mark, before the name in the top bar. */
  logo?: React.ReactNode
  /** The cards of the deck, in order. */
  questions?: DeckOnboardingQuestion[]
  /** The setup guide, made from the answers. */
  guide?: (picks: Record<string, string[]>) => DeckOnboardingGroup[]
  /** Pass an empty list for an app with no plans. The trial goes with them. */
  plans?: DeckOnboardingPlan[]
  currency?: string
  /** The day the trial ends, in words, such as "January 11". */
  trialEnds?: string
  /** Shows "Learn more" after the text of each task. */
  helpHref?: string
  nav?: DeckOnboardingLink[]
  /** The second list in the sidebar. */
  channels?: DeckOnboardingLink[]
  settingsHref?: string
  /** Hands the links to your router. */
  onNavigate?: (href: string) => void
  /** Shows the search box, and listens for its shortcut. */
  onSearch?: () => void
  /** Shows the bell. */
  onNotifications?: () => void
  /** Where it starts: the id of a question, "guide" for someone who comes back, "name", "plan" or "done". */
  defaultStep?: DeckOnboardingStep
  /** What you know already, for someone who comes back. */
  defaultAnswers?: Partial<DeckOnboardingAnswers>
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: DeckOnboardingStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  className?: string
}) {
  const [picks, setPicks] = React.useState<Record<string, string[]>>(defaultAnswers?.picks ?? {})
  const [skipped, setSkipped] = React.useState(defaultAnswers?.skipped ?? false)
  const [storeName, setStoreName] = React.useState(defaultAnswers?.storeName ?? "")
  const [plan, setPlan] = React.useState(defaultAnswers?.plan ?? null)
  const groups = guide ? guide(picks) : guideFor(picks, plans.length > 0)
  const taskIds = groups.flatMap((group) => group.tasks.map((task) => task.id))
  const [done, setDone] = React.useState<string[]>(defaultAnswers?.done ?? (defaultStep === "done" ? taskIds : []))
  const flow = useFlow<DeckOnboardingStep>(defaultStep ?? questions[0]?.id ?? "guide", onStepChange, { history, about: JSON.stringify(picks), name: "deck-onboarding" })
  /* The first step leaves focus alone. Every step after it takes it. */
  const { step, moved } = flow
  const [trialOpen, setTrialOpen] = React.useState(step === questions[0]?.id)
  const [banner, setBanner] = React.useState(true)

  const at = questions.findIndex((question) => question.id === step)
  const onDeck = at >= 0 || step === "ready"
  const shownName = storeName || "My store"
  const onTrial = plans.length > 0 && !plan

  useFrom(flow, () => setTrialOpen(false))

  /* A save that ends after they left leaves them there, also when they are on this step again. */
  const visit = useVisit(undefined, flow.visit)
  const handOver = useHandOver()
  /* What makes something runs once, also for somebody who left while it ran and comes back. */
  const once = useOnce()

  /** Take it before a wait. It goes on only when they are still where they were. */
  function onward() {
    const isHere = visit()
    return (next: DeckOnboardingStep, how?: "close") => {
      if (isHere()) flow.go(next, how)
    }
  }

  function mark(id: string, isDone: boolean) {
    setDone((now) => (isDone ? [...now.filter((other) => other !== id), id] : now.filter((other) => other !== id)))
  }

  /** The button that hides it goes away too, so the title takes the focus. */
  function hideBanner() {
    setBanner(false)
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true })
  }

  const leave = () => handOver(() => actions.onDone?.({ picks, skipped, storeName, plan, done: taskIds.filter((id) => done.includes(id)) }))

  return (
    <div data-density="comfortable" className={cn(look, "flex min-h-dvh flex-col bg-page text-[13px] text-ink", className)}>
      <style>{KEYFRAMES}</style>
      <TopBar
        appName={appName}
        logo={logo}
        storeName={shownName}
        onSearch={onSearch}
        onNotifications={onNotifications}
        menu={<Nav nav={nav} channels={channels} settingsHref={settingsHref} onNavigate={onNavigate} />}
      />
      <div className="flex flex-1">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-e border-[color-mix(in_srgb,var(--surface)_30%,transparent)] bg-canvas md:block">
          <Nav nav={nav} channels={channels} settingsHref={settingsHref} onNavigate={onNavigate} />
        </aside>
        <main className="relative isolate flex min-w-0 flex-1 flex-col overflow-x-clip">
          {onDeck && (
            <Deck
              visit={flow.visit}
              questions={questions}
              at={at}
              picks={picks}
              moved={moved}
              onPick={(id, chosen) => setPicks((now) => ({ ...now, [id]: chosen }))}
              onBack={() => flow.go(questions[at - 1].id)}
              onNext={() => flow.go(questions[at + 1].id)}
              onFinish={async (skip) => {
                const goOn = onward()
                const answer = await attempt(() => actions.onAnswers?.({ picks, skipped: skip }), "Your answers were not saved. Try again.")
                if (!answer.ok) return answer.message
                setSkipped(skip)
                goOn(skip ? "guide" : "ready", "close")
              }}
              onReady={() => flow.go("guide", "close")}
            />
          )}
          {(step === "guide" || step === "name") && (
            <Guide
              groups={groups}
              done={done}
              moved={moved}
              helpHref={helpHref}
              storeName={shownName}
              banner={
                onTrial && banner ? (
                  <Banner trialEnds={trialEnds} onPlan={() => flow.go("plan")} onClose={hideBanner} />
                ) : null
              }
              onTask={async (id, which) => {
                if (id === NAME_TASK && which === "action") return void flow.go("name")
                if (id === PLAN_TASK && which === "action") return void flow.go("plan")
                const answer = await attempt(() => actions.onTask?.(id, which), "That did not work. Try again.")
                if (!answer.ok) return answer.message
                if (answer.value === false) return false
                mark(id, true)
              }}
              onMark={async (id, isDone) => {
                const answer = await attempt(() => actions.onTaskDone?.(id, isDone), "That was not saved. Try again.")
                if (!answer.ok) return answer.message
                mark(id, isDone)
              }}
              onFinished={() => flow.go("done", "close")}
              onLeave={leave}
              naming={step === "name"}
              name={storeName}
              onName={async (name) => {
                const goOn = onward()
                const answer = await attempt(() => actions.onStoreName?.(name), "The name was not saved. Try again.")
                if (!answer.ok) return answer.message
                setStoreName(name)
                mark(NAME_TASK, true)
                goOn("guide")
              }}
              onCloseName={() => flow.go("guide")}
            />
          )}
          {step === "plan" && (
            <Plans
              plans={plans}
              currency={currency}
              current={plan}
              moved={moved}
              onBack={() => flow.go("guide")}
              onPlan={async (picked) => {
                const goOn = onward()
                const answer = await attempt(() => once("plan", JSON.stringify(picked), () => actions.onPlan?.(picked)), "The plan was not started. Try again.")
                if (!answer.ok) return answer.message
                setPlan(picked)
                mark(PLAN_TASK, true)
                goOn("guide")
              }}
            />
          )}
          {step === "done" && <Done storeName={shownName} groups={groups} moved={moved} onLeave={leave} />}
          {onTrial && (at >= 0 || step === "guide" || step === "name") && (
            <Trial open={trialOpen} trialEnds={trialEnds} onOpenChange={setTrialOpen} onPlan={() => flow.go("plan")} />
          )}
        </main>
      </div>
    </div>
  )
}

/* ---- The app around it ---- */

function TopBar({
  appName,
  logo,
  storeName,
  onSearch,
  onNotifications,
  menu,
}: {
  appName: string
  logo?: React.ReactNode
  storeName: string
  onSearch?: () => void
  onNotifications?: () => void
  menu: React.ReactNode
}) {
  const search = useLatest((event: KeyboardEvent) => {
    if (!onSearch || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
    event.preventDefault()
    onSearch()
  })
  React.useEffect(() => {
    const listen = (event: KeyboardEvent) => search(event)
    window.addEventListener("keydown", listen)
    return () => window.removeEventListener("keydown", listen)
  }, [search])

  const chip = "grid size-8 shrink-0 cursor-pointer place-items-center rounded-[10px] bg-(--bar-2) text-(--bar-ink) hover:bg-[color-mix(in_srgb,var(--bar-2),white_10%)] focus-ring outline-white!"
  return (
    <header className="sticky top-0 z-30 grid h-14 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 bg-(--bar) px-2 text-(--bar-ink) max-md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="flex min-w-0 items-center gap-2 md:ps-2">
        <Sheet>
          <SheetTrigger className={cn(chip, "md:hidden")} aria-label="Menu">
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="left" data-density="comfortable" className={cn(look, "w-[min(300px,calc(100%-3rem))] gap-0 border-transparent bg-canvas p-0 pt-11")}>
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">The pages of {appName}</SheetDescription>
            {menu}
          </SheetContent>
        </Sheet>
        <span className="flex min-w-0 items-center gap-2 text-[17px] leading-6 font-bold tracking-[-0.02em] text-white">
          {logo}
          <span className="truncate max-[360px]:sr-only">{appName}</span>
        </span>
      </div>
      {onSearch && (
        <button
          type="button"
          onClick={onSearch}
          className="flex h-8 w-[clamp(200px,33.34vw,480px)] cursor-pointer items-center gap-2 rounded-[8px] border border-(--bar-line) bg-(--bar-2) ps-[11px] pe-2 text-[13px] text-(--bar-ink-2) hover:border-(--bar-ink-2) focus-ring outline-white! max-md:hidden"
        >
          <SearchIcon />
          Search
          <kbd className="ms-auto font-[inherit]" aria-hidden>
            ⌘ K
          </kbd>
        </button>
      )}
      <div className="col-start-3 flex min-w-0 items-center justify-end gap-2 max-md:col-start-2">
        {onSearch && (
          <button type="button" className={cn(chip, "md:hidden")} aria-label="Search" onClick={onSearch}>
            <SearchIcon />
          </button>
        )}
        {onNotifications && (
          <button type="button" className={chip} aria-label="Notifications" onClick={onNotifications}>
            <BellIcon />
          </button>
        )}
        <span className="flex h-8 min-w-0 items-center gap-2 rounded-[10px] bg-(--bar-2) p-0.5 text-[12px] font-[550] md:ps-3">
          <span className="max-w-40 truncate max-md:sr-only">{storeName}</span>
          <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-(--mark) text-[11px] font-[500] text-(--mark-ink)">
            {initials(storeName)}
          </span>
        </span>
      </div>
    </header>
  )
}

function Nav({
  nav,
  channels,
  settingsHref,
  onNavigate,
}: {
  nav: DeckOnboardingLink[]
  channels: DeckOnboardingLink[]
  settingsHref: string
  onNavigate?: (href: string) => void
}) {
  const row = (link: DeckOnboardingLink, kind: "page" | "channel", current = false) => {
    const Glyph = link.icon
    return (
      <li key={link.href + link.label}>
        <a
          href={link.href}
          aria-current={current ? "page" : undefined}
          onClick={(event) => followLink(event, link.href, onNavigate)}
          className={cn(
            "flex h-7 items-center gap-2 rounded-[8px] ps-2 pe-1 text-[13px] leading-5 font-[550] hover:bg-hover focus-ring-inset max-md:h-10 max-md:text-[15px]",
            current && "bg-raised font-[650] hover:bg-raised"
          )}
        >
          <span aria-hidden className="grid size-5 shrink-0 place-items-center">
            {kind === "channel" ? (
              <span className="grid size-4 place-items-center rounded-[4px] bg-[color-mix(in_srgb,var(--ink),var(--canvas)_20%)] text-canvas">
                <Glyph size={11} variant="solid" play="none" />
              </span>
            ) : (
              <Glyph variant={current ? "outline" : "solid"} className={current ? "text-ink" : "text-[color-mix(in_srgb,var(--ink),var(--canvas)_14%)]"} />
            )}
          </span>
          <span className="truncate">{link.label}</span>
        </a>
      </li>
    )
  }

  return (
    <nav aria-label="Main" className="flex min-h-full flex-col px-3 py-4">
      <ul>{nav.map((link, n) => row(link, "page", n === 0))}</ul>
      {channels.length > 0 && (
        <>
          <p className="mt-4 flex h-7 items-center ps-2 pe-1 text-[12px] font-[550] text-ink-2" id="deck-channels">
            Where you sell
            <ChevronRightIcon play="none" className="ms-auto" />
          </p>
          <ul aria-labelledby="deck-channels">{channels.map((link) => row(link, "channel"))}</ul>
        </>
      )}
      <ul className="mt-auto pt-4">{row({ label: "Settings", href: settingsHref, icon: SettingsIcon }, "page")}</ul>
    </nav>
  )
}

/** What is left of the trial, in the corner. It folds to one line. On a phone it stands under the page. */
function Trial({
  open,
  trialEnds,
  onOpenChange,
  onPlan,
}: {
  open: boolean
  trialEnds?: string
  onOpenChange: (open: boolean) => void
  onPlan: () => void
}) {
  return (
    <section
      aria-label="Your trial"
      className={cn(
        "z-20 mx-4 mt-auto mb-4 shrink-0 overflow-hidden rounded-[8px] bg-black text-white shadow-(--elev-float) transition-[width] duration-200 ease-(--motion-out) motion-reduce:transition-none max-md:mt-10 md:fixed md:end-4 md:bottom-4 md:m-0",
        open ? "md:w-[300px]" : "md:w-[189px]"
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-2 text-start whitespace-nowrap focus-ring-inset outline-white!",
          open ? "h-[52px] ps-5 pe-[14px] pt-2 text-[20px] tracking-[-0.01em]" : "h-[38px] px-[14px] text-[14px] font-[450]"
        )}
      >
        You are on a free trial
        <span className={cn("grid place-items-center transition-[rotate] duration-200 motion-reduce:transition-none", open ? "size-8 rounded-[8px] bg-(--bar-3)" : "size-4 rotate-180")}>
          <ChevronDownIcon play="none" strokeWidth={1.4} />
        </span>
      </button>
      {open && (
        <div className={cn("px-5 pb-5 text-[13px] leading-5 md:w-[300px]", arrives)}>
          <p>
            {trialEnds ? (
              <>
                It ends on <strong className="font-[650]">{trialEnds}</strong>.
              </>
            ) : (
              "It is free, with no card."
            )}
          </p>
          <p className="mt-3">Pick a plan before then and your store stays open, just as you left it.</p>
          <Button className={cn(button, "mt-3 w-full bg-(--bar-main) text-(--bar-main-ink) hover:bg-(--bar-main-hover) outline-white!")} type="button" onClick={onPlan}>
            Pick a plan
          </Button>
        </div>
      )}
    </section>
  )
}

/** One call at a time, and what it answered when it failed. True when it worked, and false when it failed, said no or had to wait its turn. */
function useCall(visit?: number) {
  const step = useStepCall(visit)
  /* Which of the buttons on the page it is about. */
  const [key, setKey] = React.useState("")

  async function call(from: string, work: () => Promise<string | false | void>) {
    if (step.pending) return false
    setKey(from)
    let saidNo = false
    const message = await step.call(async () => {
      const answer = await work()
      saidNo = answer === false
      return answer
    })
    return message === undefined && !saidNo
  }

  return {
    pending: step.pending ? key : null,
    error: step.error ? { key, text: step.error } : null,
    setError(error: { key: string; text: string } | null) {
      if (error) setKey(error.key)
      step.setError(error?.text ?? "")
    },
    call,
  }
}

function Problem({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className={cn(body, "flex items-start gap-1.5 font-[550] text-danger-ink", className)}>
      <TriangleAlertIcon play="mount" className="mt-0.5 shrink-0" />
      {children}
    </p>
  )
}

/** Takes the focus when its step comes up, so a screen reader starts there. */
function useArrival<T extends HTMLElement>(moved: boolean) {
  const ref = React.useRef<T>(null)
  React.useEffect(() => {
    if (!moved) return
    window.scrollTo({ top: 0 })
    ref.current?.focus({ preventScroll: true })
  }, [moved])
  return ref
}

/* ---- The deck ---- */

/** How far down the front card stands, by how many cards wait behind it. */
const DROP = [0, 12, 28]
/** How much narrower each card behind is, on both sides. */
const INSET = 32

function Deck({
  visit,
  questions,
  at,
  picks,
  moved,
  onPick,
  onBack,
  onNext,
  onFinish,
  onReady,
}: {
  visit: number
  questions: DeckOnboardingQuestion[]
  /** The question in front. -1 when all of them are answered. */
  at: number
  picks: Record<string, string[]>
  moved: boolean
  onPick: (id: string, chosen: string[]) => void
  onBack: () => void
  onNext: () => void
  /** Answers with what went wrong. */
  onFinish: (skip: boolean) => Promise<string | void>
  onReady: () => void
}) {
  const { pending, error, setError, call } = useCall(visit)
  const over = at < 0
  const front = over ? questions.length : at
  const waiting = Math.min(questions.length - 1 - front, DROP.length - 1)
  const cards = React.useRef<(HTMLElement | null)[]>([])
  const last = React.useRef({ front, height: 0 })

  /* The card that comes to the front opens from the height of the one that left, and the one that goes back closes. */
  React.useLayoutEffect(() => {
    const from = last.current
    const card = cards.current[front]
    const height = card?.offsetHeight ?? 0
    if (from.front !== front && from.height && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const paper = (n: number) => cards.current[n]?.firstElementChild
      const timing = { duration: DEAL, easing: DEAL_EASE }
      if (height) paper(front)?.animate([{ height: `${from.height}px` }, { height: `${height}px` }], timing)
      if (from.front > front) paper(from.front)?.animate([{ height: `${from.height}px` }, { height: `${height}px` }], timing)
    }
    last.current = { front, height }
  })

  const readyTitle = React.useRef<HTMLHeadingElement>(null)
  const ready = useLatest(onReady)
  React.useEffect(() => {
    if (!over) return
    readyTitle.current?.focus({ preventScroll: true })
    const timer = setTimeout(() => ready(), READY_FOR)
    return () => clearTimeout(timer)
  }, [over, ready])

  return (
    <>
      <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden transition-opacity duration-700", over && "opacity-0")}>
        <Glow className="start-[calc(26.7%-max(94.8%,560px))] top-[-120px] h-[936px] w-[max(189.6%,1120px)] bg-(--glow-a) motion-safe:animate-[deck-drift-a_16s_ease-in-out_infinite_alternate]" />
        <Glow className="start-[calc(90.7%-max(58.5%,380px))] top-[48px] h-[834px] w-[max(117%,760px)] rotate-0 bg-(--glow-b) [transform:rotate(-9.7deg)] motion-safe:animate-[deck-drift-b_21s_ease-in-out_infinite_alternate]" />
      </div>

      <div className={cn("mx-auto w-full max-w-[784px] px-4 pt-16 pb-20 transition-opacity duration-200 max-md:pt-8 max-md:pb-10", over && "pointer-events-none opacity-0")} inert={over}>
        <header className="px-[7px] max-sm:px-1">
          <h1 className="text-[24px] leading-8 font-bold tracking-[-0.2px]">Get your store ready</h1>
          <p className="mt-1 text-[14px] leading-5">A few questions make the setup shorter</p>
        </header>

        <div className="relative mt-6" style={{ paddingBottom: DROP[Math.max(waiting, 0)] }}>
          {questions.map((question, n) => {
            const depth = n - front
            const shown = Math.min(depth, DROP.length - 1)
            return (
              <section
                key={question.id}
                ref={(node) => void (cards.current[n] = node)}
                inert={depth !== 0}
                aria-labelledby={`deck-${question.id}`}
                style={{
                  top: depth > 0 ? DROP[Math.max(waiting - depth, 0)] : DROP[Math.min(questions.length - 1 - n, DROP.length - 1)],
                  zIndex: questions.length - n,
                  transition: `translate ${DEAL}ms ${DEAL_EASE}, rotate ${DEAL}ms ${DEAL_EASE}, top ${DEAL}ms ${DEAL_EASE}, opacity 200ms ease ${depth < 0 ? 170 : 0}ms, visibility 0s ${depth < 0 ? DEAL : 0}ms`,
                }}
                className={cn(
                  "inset-x-0 motion-reduce:transition-none!",
                  depth === 0 ? "relative" : "absolute",
                  depth < 0 && "invisible translate-x-[-72%] translate-y-3 -rotate-6 opacity-0 rtl:translate-x-[72%] rtl:rotate-6 motion-reduce:translate-x-0 motion-reduce:rotate-0",
                  depth > 0 && "h-16",
                  depth >= DROP.length && "opacity-0"
                )}
              >
                <div
                  aria-hidden
                  style={{ insetInline: Math.max(shown, 0) * INSET, transition: `inset-inline ${DEAL}ms ${DEAL_EASE}` }}
                  className={cn(
                    "absolute inset-y-0 overflow-hidden rounded-[12px] bg-surface shadow-(--elev-deck) motion-reduce:transition-none!",
                    "before:absolute before:inset-0 before:bg-[linear-gradient(var(--sheen),var(--sheen-2)_16px)] before:transition-opacity before:duration-300",
                    depth <= 0 && "before:opacity-0"
                  )}
                />
                <div
                  className={cn(
                    "relative transition-opacity duration-200 ease-out",
                    depth === 0 ? "delay-100" : "overflow-hidden",
                    depth > 0 && "invisible h-full opacity-0"
                  )}
                >
                  <Question
                    question={question}
                    place={`Question ${n + 1} of ${questions.length}.`}
                    front={depth === 0}
                    moved={moved}
                    chosen={picks[question.id] ?? []}
                    onChosen={(chosen) => {
                      if (error) setError(null)
                      onPick(question.id, chosen)
                    }}
                    locked={!!pending}
                    pending={pending === "finish"}
                    error={error?.key === question.id || (error?.key === "finish" && depth === 0) ? error.text : undefined}
                    onBack={n > 0 ? onBack : undefined}
                    last={n === questions.length - 1}
                    onNext={(problem) => {
                      if (problem) return setError({ key: question.id, text: problem })
                      if (n < questions.length - 1) return onNext()
                      call("finish", () => onFinish(false))
                    }}
                  />
                </div>
              </section>
            )
          })}
        </div>

        {at === 0 && (
          <div className={cn("mt-5", arrives)}>
            <Button type="button" variant="ghost" className={bareButton} aria-disabled={!!pending || undefined} onClick={() => call("skip", () => onFinish(true))}>
              I will set it up myself
              {pending === "skip" ? <Spinner label="Saving" className="ms-1" /> : <ArrowRightIcon className="ms-1" />}
            </Button>
            {error?.key === "skip" && <Problem className="mt-2 ps-3">{error.text}</Problem>}
          </div>
        )}
      </div>

      {over && (
        <div className="absolute inset-x-0 top-0 grid h-[calc(100dvh-3.5rem)] place-content-center justify-items-center gap-4 px-4">
          <h2 ref={readyTitle} tabIndex={-1} className={cn("text-center outline-none text-[20px] leading-6 font-[650] tracking-[-0.2px] motion-safe:[animation-delay:220ms]", arrives)}>
            Your guide is ready
          </h2>
          <span aria-hidden className={cn("h-1 w-[72px] overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--ink)_14%,transparent)] motion-safe:[animation-delay:320ms]", arrives)}>
            <span
              style={{ animationDuration: `${READY_FOR - 200}ms` }}
              className="block h-full origin-left rounded-full bg-ink motion-safe:animate-[deck-fill_1500ms_var(--motion-in-out)_200ms_backwards] rtl:origin-right"
            />
            <style>{"@keyframes deck-fill{from{transform:scaleX(0.05)}}"}</style>
          </span>
        </div>
      )}
    </>
  )
}

/** A light with no edge. It takes its colour from the class name. */
function Glow({ className }: { className: string }) {
  return (
    <div
      className={cn(
        "absolute [mask-image:radial-gradient(closest-side,#000,rgb(0_0_0/0.98)_10%,rgb(0_0_0/0.89)_20%,rgb(0_0_0/0.72)_30%,rgb(0_0_0/0.515)_40%,rgb(0_0_0/0.314)_50%,rgb(0_0_0/0.162)_60%,rgb(0_0_0/0.07)_70%,rgb(0_0_0/0.024)_80%,rgb(0_0_0/0.007)_90%,transparent)]",
        className
      )}
    />
  )
}

function Question({
  question,
  place,
  front,
  moved,
  chosen,
  onChosen,
  locked,
  pending,
  error,
  onBack,
  onNext,
  last,
}: {
  question: DeckOnboardingQuestion
  place: string
  front: boolean
  moved: boolean
  chosen: string[]
  onChosen: (chosen: string[]) => void
  /** The answers are on their way, so they stay as they are. */
  locked: boolean
  pending: boolean
  error?: string
  onBack?: () => void
  /** With a problem when nothing is picked. */
  onNext: (problem?: string) => void
  last: boolean
}) {
  const id = `deck-${question.id}`
  const title = React.useRef<HTMLHeadingElement>(null)
  const form = React.useRef<HTMLFormElement>(null)
  const roomy = question.options.some((option) => option.text)

  React.useEffect(() => {
    if (!front || !moved) return
    title.current?.focus({ preventScroll: true })
    /* On a phone the button of a long card is far down, and the next card starts at the top. */
    if (title.current && title.current.getBoundingClientRect().top < 56) window.scrollTo({ top: 0 })
  }, [front, moved])

  function pick(option: DeckOnboardingOption) {
    if (locked) return
    if (!question.many) return onChosen([option.id])
    if (chosen.includes(option.id)) return onChosen(chosen.filter((other) => other !== option.id))
    if (option.alone) return onChosen([option.id])
    const alone = question.options.filter((other) => other.alone).map((other) => other.id)
    onChosen([...chosen.filter((other) => !alone.includes(other)), option.id])
  }

  return (
    <form
      ref={form}
      noValidate
      className="@container px-8 pt-8 pb-8 max-sm:px-3 max-sm:pt-6 max-sm:pb-4"
      onSubmit={(event) => {
        event.preventDefault()
        if (locked) return
        if (chosen.length > 0) return onNext()
        onNext(question.many ? "Pick at least one to go on." : "Pick one to go on.")
        form.current?.querySelector("input")?.focus()
      }}
    >
      <div className="px-1">
        <h2 id={id} ref={title} tabIndex={-1} className="text-[20px] leading-6 font-[650] tracking-[-0.2px] outline-none">
          <span className="sr-only">{place} </span>
          {question.title}
        </h2>
        {question.text && <p className={cn(body, "mt-1 text-ink-2")}>{question.text}</p>}
      </div>
      <div
        role={question.many ? "group" : "radiogroup"}
        aria-labelledby={id}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-5 grid gap-2 @min-[560px]:grid-cols-2"
      >
        {question.options.map((option) => {
          const isOn = chosen.includes(option.id)
          return (
            <label
              key={option.id}
              className={cn(
                "group/card relative flex cursor-pointer items-center gap-3 rounded-[12px] bg-fill px-4 py-3 transition-colors duration-150 ease-out hover:bg-hover has-checked:bg-(--pick) has-focus-visible:focus-outline",
                roomy ? "min-h-[76px]" : "min-h-[52px]"
              )}
            >
              <input
                type={question.many ? "checkbox" : "radio"}
                name={id}
                checked={isOn}
                onChange={() => pick(option)}
                aria-labelledby={`${id}-${option.id}`}
                aria-describedby={option.text ? `${id}-${option.id}-text` : undefined}
                aria-invalid={error && chosen.length === 0 ? true : undefined}
                className="peer sr-only"
              />
              {option.icon && (
                <span aria-hidden className="grid size-8 shrink-0 place-items-center text-[color-mix(in_srgb,var(--ink),black_45%)] transition-colors duration-150 group-has-checked/card:text-(--pick-ink) dark:text-ink">
                  {option.icon}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span id={`${id}-${option.id}`} className={cn(body, "block font-[550] transition-colors duration-150 group-has-checked/card:text-(--pick-ink)")}>
                  {option.label}
                </span>
                {option.text && (
                  <span id={`${id}-${option.id}-text`} className={cn(small, "block text-ink-2 transition-colors duration-150 group-has-checked/card:text-(--pick-ink-2)")}>
                    {option.text}
                  </span>
                )}
              </span>
              <span
                aria-hidden
                className={cn(
                  "me-px grid size-[18px] shrink-0 place-items-center border border-edge bg-field text-(--pick-ink) transition-colors duration-150 group-hover/card:border-ink-2 group-has-checked/card:border-transparent group-has-checked/card:bg-transparent",
                  question.many ? "rounded-[5px]" : "rounded-full"
                )}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                  <path
                    d="M4 8.6 6.6 11 12 5"
                    pathLength={1}
                    strokeDasharray="1 2"
                    className={cn("[stroke-dashoffset:1.1] transition-[stroke-dashoffset] duration-200 ease-(--motion-out) motion-reduce:transition-none", isOn && "[stroke-dashoffset:0]")}
                  />
                </svg>
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <Problem id={`${id}-error`} className="mt-3 px-1">
          {error}
        </Problem>
      )}
      <div className="mt-4 flex items-center justify-between">
        {onBack ? (
          <Button type="button" variant="ghost" className={cn(bareButton, "ps-2 has-[>svg:first-child]:ps-2")} disabled={locked} onClick={onBack}>
            <span className="grid size-5 place-items-center">
              <ChevronLeftIcon />
            </span>
            Back
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" variant="ghost" className={cn(bareButton, "pe-2")} aria-disabled={locked || undefined}>
          {last ? "Get started" : "Next"}
          <span className="grid size-5 place-items-center">{pending ? <Spinner label="Saving your answers" /> : last ? <ArrowRightIcon /> : <ChevronRightIcon />}</span>
        </Button>
      </div>
    </form>
  )
}

/* ---- The guide ---- */

function Page({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[828px] px-4 pt-5 pb-8 md:pb-20", arrives, className)} {...props} />
}

function Banner({ trialEnds, onPlan, onClose }: { trialEnds?: string; onPlan: () => void; onClose: () => void }) {
  return (
    <div className="mb-4 relative flex min-h-[58px] items-center gap-4 rounded-[10px] bg-(--banner) py-3 ps-[17px] pe-[13px] text-[13px] leading-5 text-(--bar-ink) shadow-[inset_0_0_0_1px_var(--banner-line)] max-sm:flex-wrap max-sm:gap-y-2">
      <p className="me-auto max-sm:basis-full max-sm:pe-8">{trialEnds ? `Your store is free until ${trialEnds}. It needs a plan after that.` : "Your store is free for now. It needs a plan after the trial."}</p>
      <Button type="button" className={cn(button, "bg-(--bar-main) text-(--bar-main-ink) hover:bg-(--bar-main-hover) outline-white!")} onClick={onPlan}>
        Pick a plan
      </Button>
      <button type="button" aria-label="Hide this" onClick={onClose} className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-[6px] text-white max-sm:absolute max-sm:end-2.5 max-sm:top-2.5 hover:bg-white/15 focus-ring outline-white!">
        <XIcon />
      </button>
    </div>
  )
}

function Guide({
  groups,
  done,
  moved,
  helpHref,
  storeName,
  banner,
  onTask,
  onMark,
  onFinished,
  onLeave,
  naming,
  name,
  onName,
  onCloseName,
}: {
  groups: DeckOnboardingGroup[]
  done: string[]
  moved: boolean
  helpHref?: string
  storeName: string
  banner: React.ReactNode
  /** Answers with what went wrong, or false when the task is not done yet. */
  onTask: (id: string, which: "action" | "second") => Promise<string | false | void>
  onMark: (id: string, done: boolean) => Promise<string | void>
  onFinished: () => void
  onLeave: () => void
  naming: boolean
  name: string
  onName: (name: string) => Promise<string | void>
  onCloseName: () => void
}) {
  const title = useArrival<HTMLHeadingElement>(moved)
  const { pending, error, call } = useCall()
  const tasks = groups.flatMap((group) => group.tasks)
  const count = tasks.filter((task) => done.includes(task.id)).length
  const [open, setOpen] = React.useState(true)
  const [group, setGroup] = React.useState<string | null>(() => next(null).group)
  const [task, setTask] = React.useState<string | null>(() => next(null).task)

  /** The first task left in the same group, or else in the first group that has one. */
  function next(finished: string | null) {
    const left = (item: DeckOnboardingGroup) => item.tasks.find((one) => one.id !== finished && !done.includes(one.id))
    const same = groups.find((item) => item.tasks.some((one) => one.id === finished))
    const place = same && left(same) ? same : groups.find(left)
    return { group: place?.id ?? null, task: (place && left(place)?.id) ?? null }
  }

  /** Opens what comes after a finished task, and takes the focus along when it was in the task that closed. */
  function advance(finished: string) {
    const to = next(finished)
    const focused = document.activeElement
    const busyWith = focused?.closest("[data-task]")?.getAttribute("data-task")
    /* Somebody who went on to another task while this one was saved keeps their place. */
    if (busyWith && busyWith !== finished) return
    const isIn = focused === document.body || busyWith === finished
    setGroup(to.group ?? group)
    setTask(to.task)
    if (isIn) requestAnimationFrame(() => document.getElementById(`deck-task-${to.task ?? finished}`)?.focus({ preventScroll: true }))
  }

  const isFinished = count === tasks.length
  const finish = useLatest(onFinished)
  React.useEffect(() => {
    if (!isFinished) return
    const timer = setTimeout(() => finish(), FINISH_AFTER)
    return () => clearTimeout(timer)
  }, [isFinished, finish])

  return (
    <Page>
      {banner}
      <header className="px-1">
        <h1 ref={title} tabIndex={-1} className="text-[20px] leading-6 font-[650] tracking-[-0.2px] outline-none">
          Your first steps
        </h1>
        <p className={cn(small, "mt-1 leading-5 text-ink-2")}>We made this list from your answers. Take it in any order. Whatever you leave for later stays here.</p>
      </header>

      <Collapsible open={open} onOpenChange={setOpen} asChild>
        <section aria-labelledby="deck-guide" className={cn(card, "mt-[22px] overflow-clip")}>
          <div className="relative p-4">
            <h2 id="deck-guide" className="text-[14px] leading-5 font-[650]">
              Setup guide
            </h2>
            <p className={cn(body, "mt-0.5 pe-8")}>Follow these steps and {storeName === "My store" ? "your store" : storeName} is ready for its first order.</p>
            <GuideProgress count={count} of={tasks.length} />
            <CollapsibleTrigger
              aria-label={open ? "Fold the setup guide" : "Open the setup guide"}
              className="group/fold absolute end-3 top-3 grid size-6 cursor-pointer place-items-center rounded-[6px] text-ink-2 hover:bg-hover hover:text-ink focus-ring"
            >
              <ChevronDownIcon play="none" className="transition-[rotate] duration-200 motion-reduce:transition-none group-data-[state=open]/fold:rotate-180" />
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent>
            {groups.map((item) => {
              const left = item.tasks.filter((one) => !done.includes(one.id)).length
              return (
                <Collapsible key={item.id} open={group === item.id} onOpenChange={(isOpen) => setGroup(isOpen ? item.id : null)}>
                  <h3 className="border-t border-line">
                    <CollapsibleTrigger className="group/head flex w-full cursor-pointer items-center gap-2 bg-fill px-4 py-3 text-start text-[13px] leading-5 font-[650] transition-colors duration-100 hover:bg-hover focus-ring-inset data-[state=open]:shadow-[0_1px_0_var(--line-soft)] max-md:text-[14px]">
                      {item.title}
                      {left === 0 && (
                        <>
                          <CircleCheckIcon variant="solid" play="mount" className="text-ok" />
                          <span className="sr-only">All done</span>
                        </>
                      )}
                      <ChevronDownIcon play="none" className="ms-auto me-px text-ink-2 transition-[rotate] duration-200 motion-reduce:transition-none group-data-[state=open]/head:rotate-180" />
                    </CollapsibleTrigger>
                  </h3>
                  <CollapsibleContent>
                    <ul className="grid gap-0.5 px-2 pt-[9px] pb-2">
                      {item.tasks.map((one) => (
                        <TaskRow
                          key={one.id}
                          task={one}
                          open={task === one.id}
                          isDone={done.includes(one.id)}
                          locked={!!pending}
                          pending={pending?.startsWith(`${one.id}:`) ? pending.slice(one.id.length + 1) : undefined}
                          error={error?.key.startsWith(`${one.id}:`) ? error.text : undefined}
                          helpHref={helpHref}
                          onOpenChange={(isOpen) => setTask(isOpen ? one.id : null)}
                          onMark={async (isDone) => {
                            const worked = await call(`${one.id}:mark`, () => onMark(one.id, isDone))
                            if (worked && isDone && task === one.id) advance(one.id)
                          }}
                          onRun={async (which) => {
                            /* Those two open something of this screen, and are done when that is saved. */
                            const opens = which === "action" && (one.id === NAME_TASK || one.id === PLAN_TASK)
                            if (opens) return void onTask(one.id, which)
                            const worked = await call(`${one.id}:${which}`, () => onTask(one.id, which))
                            if (worked) advance(one.id)
                          }}
                        />
                      ))}
                    </ul>
                  </CollapsibleContent>
                </Collapsible>
              )
            })}
          </CollapsibleContent>
        </section>
      </Collapsible>

      <p className="my-4 flex items-center gap-4 text-[13px] leading-5 font-[650] text-ink-2 before:h-px before:flex-1 before:bg-[color-mix(in_srgb,var(--ink)_18%,transparent)] after:h-px after:flex-1 after:bg-[color-mix(in_srgb,var(--ink)_18%,transparent)]">
        <span className="flex items-center gap-2 px-0.5">
          <CircleCheckIcon play="none" />
          That is all for now
        </span>
      </p>

      <Around storeName={storeName} onLeave={onLeave} />

      <NameDialog
        open={naming}
        name={name}
        onName={async (typed) => {
          const problem = await onName(typed)
          if (!problem) advance(NAME_TASK)
          return problem
        }}
        onClose={onCloseName}
        openTask={task}
      />
    </Page>
  )
}

function GuideProgress({ count, of }: { count: number; of: number }) {
  return (
    <div className="mt-2 flex items-center gap-2">
      <p aria-live="polite" className={cn(small, "leading-5 tabular-nums")}>
        {count} / {of} done
      </p>
      <span role="progressbar" aria-label="Setup guide" aria-valuemin={0} aria-valuemax={of} aria-valuenow={count} className="h-1 w-[72px] overflow-hidden rounded-full bg-line">
        <span
          style={{ width: of ? `max(4px, ${(count / of) * 100}%)` : 0 }}
          className="block h-full rounded-full bg-ink transition-[width] duration-500 ease-(--motion-out) motion-reduce:transition-none"
        />
      </span>
    </div>
  )
}

function TaskRow({
  task,
  open,
  isDone,
  locked,
  pending,
  error,
  helpHref,
  onOpenChange,
  onMark,
  onRun,
}: {
  task: DeckOnboardingTask
  open: boolean
  isDone: boolean
  /** One of the tasks is being saved, so the others wait. */
  locked: boolean
  /** What is being saved: "mark", "action" or "second". */
  pending?: string
  error?: string
  helpHref?: string
  onOpenChange: (open: boolean) => void
  onMark: (done: boolean) => void
  onRun: (which: "action" | "second") => void
}) {
  return (
    <Collapsible asChild open={open} onOpenChange={onOpenChange}>
      <li data-task={task.id} className={cn("relative flex overflow-hidden rounded-[8px] ps-2 transition-colors duration-150", open ? "bg-[color-mix(in_srgb,var(--fill),var(--ink)_2%)]" : "hover:bg-fill")}>
        <button
          type="button"
          role="checkbox"
          aria-checked={isDone}
          aria-label={`${task.title}, done`}
          aria-busy={pending === "mark" || undefined}
          aria-disabled={locked || undefined}
          onClick={() => !locked && onMark(!isDone)}
          className="group/dot relative z-10 mt-1.5 grid size-6 shrink-0 cursor-pointer place-items-center self-start rounded-full focus-ring"
        >
          {pending ? (
            <Spinner label="Saving" className="size-5 text-ink-2" />
          ) : isDone ? (
            <span key="done" className="grid size-5 place-items-center rounded-full bg-ink text-surface motion-safe:animate-[deck-pop_260ms_ease-out]">
              <CheckIcon play="mount" size={12} strokeWidth={1.5} />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-6">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={80}
                strokeDasharray="3.6 6.4"
                strokeDashoffset="1.8"
                className="text-edge transition-colors duration-150 group-hover/dot:text-ink"
              />
              <path d="m8.4 12.3 2.4 2.4 4.8-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 transition-opacity duration-150 group-hover/dot:opacity-100" />
            </svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <CollapsibleTrigger
            id={`deck-task-${task.id}`}
            className={cn(body, "block w-full cursor-pointer rounded-[8px] py-2 ps-2 pe-3 text-start focus-ring-inset max-md:pt-2", open && "font-[650]", open && task.art && "min-[900px]:w-[calc(100%-172px)]", isDone && !open && "text-ink-2")}
          >
            {task.title}
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className={cn("ps-2 pe-3 pb-3", task.art && "min-[900px]:pe-[180px]")}>
              <p className={cn(body, "max-w-[480px]")}>
                {task.text}
                {helpHref && (
                  <>
                    {" "}
                    <a href={helpHref} className="rounded-[3px] text-(--link) hover:underline focus-ring">
                      Learn more<span className="sr-only"> about this: {task.title}</span>
                    </a>
                  </>
                )}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button type="button" className={mainButton} aria-disabled={locked || undefined} onClick={() => !locked && onRun("action")}>
                  {task.action}
                </Button>
                {task.second && (
                  <Button type="button" variant="ghost" className={bareButton} aria-disabled={locked || undefined} onClick={() => !locked && onRun("second")}>
                    {task.second}
                  </Button>
                )}
              </div>
              {error && <Problem className="mt-3">{error}</Problem>}
            </div>
          </CollapsibleContent>
          {error && !open && <Problem className="ps-2 pb-2">{error}</Problem>}
        </div>
        {open && task.art && (
          <div aria-hidden className={cn("pointer-events-none absolute end-[21px] top-1 h-[114px] w-[137px] max-[900px]:hidden", arrives)}>
            {typeof task.art === "string" ? <Art kind={task.art} /> : task.art}
          </div>
        )}
      </li>
    </Collapsible>
  )
}

/** The way out for someone who wants to look around first, and what there is to see. */
function Around({ storeName, onLeave }: { storeName: string; onLeave: () => void }) {
  const tiles = [
    { title: "Find customers", text: "Write to people who asked to hear from you, and see what brings them back." },
    { title: "Add what is missing", text: "Look through the apps for the one thing your store needs." },
    { title: "Sell in more places", text: "Show the same products in every place your customers like to shop." },
  ]
  return (
    <section aria-labelledby="deck-around" className={cn(card, "p-4")}>
      <div className="relative min-h-28 overflow-hidden rounded-[8px] bg-fill p-4">
        <h2 id="deck-around" className="text-[13px] leading-5 font-[650] max-md:text-[14px]">
          Have a look around first
        </h2>
        <p className={cn(small, "mt-1 text-ink-2 min-[900px]:max-w-[440px]")}>The guide waits on your home page until you come back to it</p>
        <Button type="button" className={cn(plainButton, "mt-3")} onClick={onLeave}>
          Go to {storeName === "My store" ? "my store" : storeName}
        </Button>
        <ShopFront />
      </div>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {tiles.map((tile) => (
          <li key={tile.title} className="rounded-[8px] bg-fill p-4">
            <h3 className="text-[13px] leading-5 font-[650] max-md:text-[14px]">{tile.title}</h3>
            <p className={cn(small, "mt-1 text-ink-2")}>{tile.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function NameDialog({
  open,
  name,
  openTask,
  onName,
  onClose,
}: {
  open: boolean
  name: string
  /** The task that has the focus once this closes. */
  openTask: string | null
  onName: (name: string) => Promise<string | void>
  onClose: () => void
}) {
  const { pending, error, setError, call } = useCall()
  const input = React.useRef<HTMLInputElement>(null)
  /* What is typed stays when they close it, so nothing is lost. */
  const [typed, setTyped] = React.useState(name)

  function close() {
    if (pending) return
    setError(null)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && close()}>
      <DialogContent
        data-density="comfortable"
        showCloseButton={false}
        className={cn(look, "gap-0 overflow-hidden rounded-[16px] border-transparent p-0 text-[13px] shadow-[0_0_0_200vmax_rgb(0_0_0/0.3),0_20px_20px_-8px_rgb(26_26_26/0.28)] sm:max-w-[620px]")}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          input.current?.focus()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          const to = document.getElementById(`deck-task-${openTask}`) ?? document.querySelector<HTMLElement>("main h1")
          to?.focus({ preventScroll: true })
        }}
      >
        <div className="flex h-[52px] items-center justify-between bg-[color-mix(in_srgb,var(--fill),var(--ink)_2%)] ps-4 pe-3 shadow-[inset_0_-1px_0_var(--line)]">
          <DialogTitle className="text-[14px] leading-5 font-[650] tracking-normal">Name your store</DialogTitle>
          <DialogClose aria-label="Close" className="grid size-7 cursor-pointer place-items-center rounded-[8px] text-ink-2 hover:bg-[color-mix(in_srgb,var(--ink)_8%,transparent)] hover:text-ink focus-ring">
            <XIcon />
          </DialogClose>
        </div>
        <form
          noValidate
          onSubmit={async (event) => {
            event.preventDefault()
            const next = typed.trim()
            if (pending || (next && (await call("name", () => onName(next))))) return
            if (!next) setError({ key: "name", text: "Enter a name for your store." })
            input.current?.focus()
          }}
        >
          <div className="p-4 pb-6">
            <label htmlFor="deck-name" className={cn(body, "block")}>
              Store name
            </label>
            <Input
              id="deck-name"
              ref={input}
              value={typed}
              maxLength={60}
              autoComplete="organization"
              readOnly={!!pending}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "deck-name-error" : "deck-name-help"}
              onChange={(event) => {
                setTyped(event.target.value)
                if (error) setError(null)
              }}
              className="mt-1 h-8 px-3 text-[13px] max-md:h-11 max-md:text-base"
            />
            {error ? (
              <Problem id="deck-name-error" className="mt-1.5">
                {error.text}
              </Problem>
            ) : (
              <DialogDescription id="deck-name-help" className={cn(body, "mt-1.5 text-ink-2")}>
                People see it at the top of your store and in every email. You can change it later.
              </DialogDescription>
            )}
          </div>
          <div className="flex min-h-[60px] items-center justify-end gap-2 border-t border-line px-4 py-3">
            <Button type="button" className={plainButton} disabled={!!pending} onClick={close}>
              Cancel
            </Button>
            <Button type="submit" className={mainButton} aria-disabled={!!pending || undefined}>
              {pending && <Spinner label="Saving" className="me-1 size-3.5" />}
              Save name
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/* ---- The plans ---- */

function Plans({
  plans,
  currency,
  current,
  moved,
  onBack,
  onPlan,
}: {
  plans: DeckOnboardingPlan[]
  currency: string
  current: DeckOnboardingAnswers["plan"]
  moved: boolean
  onBack: () => void
  onPlan: (plan: { id: string; yearly: boolean }) => Promise<string | void>
}) {
  const title = useArrival<HTMLHeadingElement>(moved)
  const { pending, error, call } = useCall()
  const [yearly, setYearly] = React.useState(current?.yearly ?? false)

  return (
    <Page>
      <header className="flex items-start gap-1">
        <Button type="button" variant="ghost" aria-label="Back to the setup guide" className={cn(bareButton, "-mt-0.5 w-7 px-0 max-md:-mt-1.5 max-md:w-9")} disabled={!!pending} onClick={onBack}>
          <ArrowLeftIcon />
        </Button>
        <div className="min-w-0">
          <h1 ref={title} tabIndex={-1} className="text-[20px] leading-6 font-[650] tracking-[-0.2px] outline-none">
            Pick a plan
          </h1>
          <p className={cn(small, "mt-1 leading-5 text-ink-2")}>You pay nothing until the trial is over. Change or cancel at any time.</p>
        </div>
      </header>
      <label className={cn(body, "mt-6 flex w-fit cursor-pointer items-center gap-2 px-1 font-[550]")}>
        <Switch checked={yearly} onCheckedChange={setYearly} disabled={!!pending} />
        Pay for a year at once
      </label>
      {error && <Problem className="mt-3 px-1">{error.text}</Problem>}
      <ul className="mt-4 grid gap-4 min-[960px]:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly
          const isCurrent = current?.id === plan.id && current.yearly === yearly
          return (
            <li key={plan.id} className={cn(card, "flex flex-col p-4")}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-[16px] leading-6 font-[650] tracking-[-0.1px]">{plan.name}</h2>
                <p className="text-[16px] leading-6 font-[650] tabular-nums">
                  {money(price, currency, { minimumFractionDigits: price % 100 ? 2 : 0 })}
                  <span className="text-[12px] font-[450] text-ink-2">
                    <span aria-hidden> /mo</span>
                    <span className="sr-only"> a month</span>
                  </span>
                </p>
              </div>
              <p className={cn(body, "text-ink-2")}>{plan.text}</p>
              <Button
                type="button"
                className={cn(mainButton, "mt-4 h-8 w-full")}
                disabled={isCurrent}
                aria-disabled={!!pending || undefined}
                onClick={() => !pending && call(plan.id, () => onPlan({ id: plan.id, yearly }))}
              >
                {pending === plan.id && <Spinner label="Starting the plan" className="me-1 size-3.5" />}
                {isCurrent ? "Your plan" : `Choose ${plan.name}`}
              </Button>
              <ul className="mt-3">
                {plan.features.map((feature) => (
                  <li key={feature} className={cn(body, "flex gap-2 border-line py-2.5 not-first:border-t last:pb-0")}>
                    <CheckIcon play="none" className="mt-0.5 shrink-0 text-ink-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </Page>
  )
}

/* ---- The last page ---- */

function Done({ storeName, groups, moved, onLeave }: { storeName: string; groups: DeckOnboardingGroup[]; moved: boolean; onLeave: () => void }) {
  const title = useArrival<HTMLHeadingElement>(moved)
  const count = groups.reduce((sum, group) => sum + group.tasks.length, 0)
  const isNamed = storeName !== "My store"
  return (
    <Page>
      <header className="px-1 pt-4">
        <h1 ref={title} tabIndex={-1} className="text-[20px] leading-6 font-[650] tracking-[-0.2px] outline-none">
          {isNamed ? `${storeName} is ready to sell` : "Your store is ready to sell"}
        </h1>
        <p className={cn(small, "mt-1 leading-5 text-ink-2")}>Every step is done. The next thing you see here is your first order.</p>
      </header>
      <section aria-label="Open your store" className={cn(card, "mt-[22px] p-4")}>
        <div className="relative min-h-28 overflow-hidden rounded-[8px] bg-fill p-4">
          <h2 className="text-[13px] leading-5 font-[650] max-md:text-[14px]">The doors are open</h2>
          <p className={cn(small, "mt-1 text-ink-2 min-[900px]:max-w-[440px]")}>Visit it the way your customers do, then share the address</p>
          <Button type="button" className={cn(mainButton, "mt-3")} onClick={onLeave}>
            Go to {isNamed ? storeName : "my store"}
            <ArrowRightIcon className="ms-1" />
          </Button>
          <ShopFront />
        </div>
      </section>
      <section aria-labelledby="deck-guide-done" className={cn(card, "mt-4 overflow-clip")}>
        <div className="p-4">
          <h2 id="deck-guide-done" className="text-[14px] leading-5 font-[650]">
            Setup guide
          </h2>
          <p className={cn(body, "mt-0.5")}>You can find each of these again in the settings.</p>
          <GuideProgress count={count} of={count} />
        </div>
        <ul>
          {groups.map((group, n) => (
            <li key={group.id} className="flex items-center gap-2 border-t border-line bg-fill px-4 py-3 text-[13px] leading-5 font-[650] max-md:text-[14px]">
              {group.title}
              <span style={{ animationDelay: `${240 + n * 110}ms` }} className="ms-auto motion-safe:animate-[deck-pop_300ms_ease-out_backwards]">
                <CircleCheckIcon variant="solid" play="none" className="text-ok" aria-label="Done" />
              </span>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}

/* ---- The drawings ---- */

/** A shop on a street, with its door open. It goes on a narrow page. */
function ShopFront() {
  return (
    <svg viewBox="0 0 264 104" fill="none" aria-hidden className="pointer-events-none absolute end-5 bottom-0 h-[104px] w-[264px] max-[900px]:hidden">
      {/* The house next door, and a tree. */}
      <path d="M200 40h50v58h-50Z" fill="var(--art-blue)" />
      <path d="M209 50h11v12h-11ZM230 50h11v12h-11ZM209 72h11v12h-11ZM230 72h11v26h-11Z" fill="var(--art-paper)" />
      <path d="M27 98V62" stroke="var(--art-ink)" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 24c11 0 18 9 18 20S37 66 27 66 9 55 9 44s7-20 18-20Z" fill="var(--art-green)" />
      <path d="M27 60V44M27 54l7-7" stroke="var(--art-paper)" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
      {/* The shop. */}
      <path d="M58 12h136v86H58Z" fill="var(--art-lilac)" />
      <path d="M92 5h68a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H92a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="var(--art-ink)" />
      <path d="M101 14h30M137 14h14" stroke="var(--art-paper)" strokeWidth="3" strokeLinecap="round" />
      <path d="M67 48h70v36H67Z" fill="var(--art-paper)" />
      <path d="M67 84h70v4H67Z" fill="var(--art-lilac-2)" />
      <path d="M76 84V70a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v14Z" fill="var(--art-rose-2)" />
      <path d="M99 84l3-22h11l3 22Z" fill="var(--art-blue-2)" />
      <circle cx="127" cy="78" r="6" fill="var(--art-green)" />
      <path d="M149 48h32v50h-32Z" fill="var(--art-ink)" />
      <path d="M149 48l18 6v44h-18Z" fill="var(--art-green)" />
      <circle cx="162.5" cy="75" r="1.7" fill="var(--art-paper)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
        <path key={n} d={`M${52 + n * 18.5} 28h18.5v16a9.25 9.25 0 0 1-18.5 0Z`} fill={n % 2 ? "var(--art-paper)" : "var(--art-rose-2)"} />
      ))}
      <path d="M0 98.5h264" stroke="var(--art-ink)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* The thing in the round, and the colour of the round. `d` is its outline. */
const ART: Record<DeckOnboardingArt, { d: string; fill: string; round: string; more: React.ReactNode }> = {
  goods: {
    d: "M20 36h38l3.4 41a3.5 3.5 0 0 1-3.5 3.8H20.1a3.5 3.5 0 0 1-3.5-3.8Z",
    fill: "var(--art-rose-2)",
    round: "var(--art-rose)",
    more: (
      <>
        <path d="M30 42v-9.5a9 9 0 0 1 18 0V42" fill="none" stroke="var(--art-ink)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M39 53c2.2-4 9.4-2.4 7.6 2.8-1.1 3.2-7.6 7.4-7.6 7.4s-6.5-4.2-7.6-7.4c-1.8-5.2 5.4-6.8 7.6-2.8Z" fill="var(--art-blue)" />
      </>
    ),
  },
  page: {
    d: "M14 32h50a3.5 3.5 0 0 1 3.5 3.5v38a3.5 3.5 0 0 1-3.5 3.5H14a3.5 3.5 0 0 1-3.5-3.5v-38A3.5 3.5 0 0 1 14 32Z",
    fill: "var(--art-blue-2)",
    round: "var(--art-blue)",
    more: (
      <>
        <path d="M14.5 41h49v31a1 1 0 0 1-1 1h-47a1 1 0 0 1-1-1Z" fill="var(--art-paper)" />
        <path d="M18 45h24v13H18Z" fill="var(--art-blue-2)" opacity="0.35" />
        <path d="M46 46.5h13M46 51h13M46 55.5h8M18 64.5h12M34 64.5h12M50 64.5h9" stroke="var(--art-blue-2)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="16.5" cy="36.5" r="1.3" fill="var(--art-blue)" />
        <circle cx="21" cy="36.5" r="1.3" fill="var(--art-blue)" />
      </>
    ),
  },
  sign: {
    d: "M15 42h48a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V46a4 4 0 0 1 4-4Z",
    fill: "var(--art-green)",
    round: "var(--art-blue)",
    more: (
      <>
        <path d="M19 42 39 24.5 59 42" fill="none" stroke="var(--art-ink)" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="39" cy="24" r="2.4" fill="var(--art-ink)" />
        <path d="M15.5 48.5a2 2 0 0 1 2-2h43a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-43a2 2 0 0 1-2-2Z" fill="none" stroke="var(--art-blue)" strokeWidth="1.2" />
        <path d="M23 53.5h32M29 59h20" stroke="var(--art-blue)" strokeWidth="2.6" strokeLinecap="round" />
      </>
    ),
  },
  card: {
    d: "M14 36h50a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4Z",
    fill: "var(--art-lilac-2)",
    round: "var(--art-lilac)",
    more: (
      <>
        <path d="M10 43.5h58v7H10Z" fill="var(--art-ink)" />
        <path d="M15.5 57.5h13M15.5 63.5h21" stroke="var(--art-blue)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="53" cy="61.5" r="4.6" fill="var(--art-blue)" />
        <circle cx="58.5" cy="61.5" r="4.6" fill="var(--art-paper)" opacity="0.7" />
      </>
    ),
  },
  parcel: {
    d: "M17 36h45a3 3 0 0 1 3 3v36a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V39a3 3 0 0 1 3-3Z",
    fill: "var(--art-rose-2)",
    round: "var(--art-lilac)",
    more: (
      <>
        <path d="M34 36h11v16.5l-5.5-3.6-5.5 3.6Z" fill="var(--art-blue)" />
        <path d="M14 45.5h20M45 45.5h20" stroke="var(--art-ink)" strokeWidth="1.2" opacity="0.35" />
        <path d="M19 65.5h13M19 70.5h8" stroke="var(--art-blue)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M54 72v-9m-3.5 3.2L54 62.5l3.5 3.7" fill="none" stroke="var(--art-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  globe: {
    d: "M39 31a24 24 0 1 1 0 48 24 24 0 0 1 0-48Z",
    fill: "var(--art-blue-2)",
    round: "var(--art-rose)",
    more: (
      <g fill="none" stroke="var(--art-blue)" strokeWidth="1.7">
        <path d="M39 31c6.5 6.5 10 15 10 24s-3.5 17.5-10 24c-6.5-6.5-10-15-10-24s3.5-17.5 10-24Z" />
        <path d="M16 48.5h46M16 61.5h46" />
        <path d="m57 66 13 4.8-5.6 2.4-2.5 5.6Z" fill="var(--art-ink)" stroke="var(--art-paper)" strokeLinejoin="round" />
      </g>
    ),
  },
}

/** One thing in a round of colour, with a tick beside it for the end of the task. */
function Art({ kind }: { kind: DeckOnboardingArt }) {
  const { d, fill, round, more } = ART[kind]
  return (
    <svg viewBox="0 0 137 114" fill="none" className="size-full">
      <circle cx="72" cy="57" r="52" fill={round} />
      <path d="M20 30v9M15.5 34.5h9M126 22v7M122.5 25.5h7" stroke="var(--art-ink)" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="72" cy="91" rx="30" ry="3.5" fill="var(--art-ink)" fillOpacity="0.14" />
      <g transform="translate(29 -1) scale(1.1)">
        <path d={d} fill={fill} />
        {more}
      </g>
      <circle cx="116" cy="88" r="14" fill="var(--art-paper)" />
      <circle cx="116" cy="88" r="11" fill="var(--art-ink)" />
      <path d="m111 88.5 3.5 3.5 6.5-7" stroke="var(--art-paper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export {
  DeckOnboardingScreen,
  type DeckOnboardingActions,
  type DeckOnboardingAnswers,
  type DeckOnboardingArt,
  type DeckOnboardingGroup,
  type DeckOnboardingLink,
  type DeckOnboardingOption,
  type DeckOnboardingPlan,
  type DeckOnboardingQuestion,
  type DeckOnboardingStep,
  type DeckOnboardingTask,
}
