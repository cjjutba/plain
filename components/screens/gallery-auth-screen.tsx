"use client"

import * as React from "react"

import { problemIn, useCall, useFlow, useResend, type Answer as Said } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { CheckIcon } from "@/components/icons/check"
import { EyeIcon } from "@/components/icons/eye"
import { EyeOffIcon } from "@/components/icons/eye-off"
import { PlusIcon } from "@/components/icons/plus"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import "@fontsource-variable/geist"

/*
 * The way in to a place that saves pictures: a white half with one small
 * form, and a warm grey half with pictures of different sizes. Sign up asks
 * one thing at a time. With each new question the pictures fold into one
 * small pile in the middle and open out again as the next set.
 *
 * The look is this screen's own. It sets Plain's tokens again on its outer
 * element, so nothing outside it changes. Change the colours here. The
 * data-density on that element makes the tokens built from these follow.
 * --stage is the picture half and the button before it can be sent, --waiting
 * the words on that button, --press the black button under the pointer.
 */
const look = [
  "[font-family:'Geist_Variable',system-ui,sans-serif]",
  "[--page:#ffffff] [--canvas:#f2f1ef] [--surface:#ffffff] [--stage:#f3f1f0] [--hover:#eceae8]",
  "[--ink:#0d0d0d] [--ink-2:#6f6e6c] [--ink-3:#737270] [--line:#918e8b] [--waiting:#6b6967] [--press:#242424] [--danger:#b43721] [--danger-ink:var(--danger)] [--focus:var(--ink)]",
  "dark:[--page:#0e0d0d] dark:[--canvas:#1c1b1a] dark:[--surface:#161514] dark:[--stage:#1b1918] dark:[--hover:#262423]",
  "dark:[--ink:#f5f4f3] dark:[--ink-2:#aaa7a4] dark:[--ink-3:#989592] dark:[--line:#6e6a67] dark:[--waiting:#989592] dark:[--press:#dbd9d7] dark:[--danger:#ff907c]",
  "[--brand:var(--ink)] [--brand-ink:var(--page)] [--elev-card:none] [--motion-press:1]",
]

const ring = "outline-ink focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2"
const inline = cn("cursor-pointer rounded-[4px] text-ink hover:underline hover:underline-offset-2", ring)
const quiet = cn("cursor-pointer rounded-[4px] font-medium text-ink-3 transition-colors duration-150 hover:text-ink disabled:pointer-events-none", ring)

/** Times read from the product, in milliseconds. */
const SWAP_AFTER = 420
const FOLD = 283
const OPEN_AFTER = 546
const OPEN = 400
const FOLD_CURVE = "linear(0,.003,.01,.024,.041,.072,.113,.182,.272,.436,.629,.763,.849,.904,.945,.969,.99,1)"
const OPEN_CURVE = "linear(0,.152,.339,.444,.52,.585,.637,.69,.731,.766,.801,.83,.854,.877,.901,.918,.936,.947,.959,.971,.982,.988,.994,.997,1)"
/** How long to wait before another email can be sent, in seconds. */
const RESEND_AFTER = 30

type GalleryAuthStep =
  | "log-in"
  | "sign-up"
  | "create-password"
  | "name"
  | "age"
  | "interests"
  | "done"
  | "reset"
  | "sent"
  | "new-password"
  | "changed"

/** Nothing when it worked, or the message to show, as text or as `{ error }`. */
type Answer = Promise<Said>

/** A picture in the other half: a file, or anything drawn that fills its box. */
type GalleryImage = { src?: string; art?: React.ReactNode; alt: string; width: number; height: number }

type InterestGroup = { title: string; options: string[] }

type GalleryAuthActions = {
  /** Check the email and the password. */
  onLogIn: (details: { email: string; password: string }) => Answer
  /** Make the account. The questions about them come after. */
  onSignUp: (details: { email: string; password: string }) => Answer
  /** Save what they said about themselves. */
  onProfile: (details: { name: string; age: number; interests: string[] }) => Answer
  /** Email a link for a new password. Answer the same whether or not there is an account. */
  onSendLink: (email: string) => Answer
  /** Save the new password. The page that the link opens starts on this step. */
  onNewPassword: (password: string) => Answer
  /** Logged in, or signed up. Go to the app. */
  onDone?: () => void
}

/* The sets of pictures. A number is a place in `images`, and they go round again when there are fewer. */
const SETS: Record<GalleryAuthStep, number> = {
  "log-in": 0,
  "sign-up": 0,
  "create-password": 1,
  name: 2,
  age: 3,
  interests: 4,
  done: 0,
  reset: 0,
  sent: 0,
  "new-password": 0,
  changed: 0,
}

/** Where each picture of a set stands: left, top, width and height, in percent of the half. */
const LAYOUTS: { picture: number; box: [number, number, number, number] }[][] = [
  [
    { picture: 0, box: [32.96, -3.31, 34.08, 21.71] },
    { picture: 1, box: [23.32, 20.56, 53.36, 58.88] },
    { picture: 2, box: [40.35, 81.6, 19.31, 21.73] },
  ],
  [
    { picture: 5, box: [17.64, 16.72, 37.71, 39.56] },
    { picture: 6, box: [51.53, 26.06, 12.92, 12.5] },
    { picture: 3, box: [23.89, 58.94, 19.31, 22.11] },
    { picture: 4, box: [51.39, 47.56, 32.22, 36.83] },
  ],
  [
    { picture: 7, box: [10.7, 34.6, 29.4, 19] },
    { picture: 2, box: [60.4, 25.8, 28.9, 31.9] },
    { picture: 5, box: [36.9, 45.7, 27.4, 31.9] },
    { picture: 6, box: [55.7, 49.3, 11.7, 14.6] },
  ],
  [
    { picture: 3, box: [21.1, 18.3, 33.6, 36] },
    { picture: 4, box: [51.8, 11.4, 18.2, 20.2] },
    { picture: 1, box: [46.9, 57.9, 31.5, 30.4] },
  ],
  [
    { picture: 1, box: [21.1, 18.6, 30.3, 32.6] },
    { picture: 2, box: [53.6, 23.6, 19, 21.4] },
    { picture: 6, box: [27.9, 55.2, 11.3, 13.1] },
    { picture: 0, box: [38.3, 59.3, 44.3, 25.2] },
  ],
]
/** The small pile they fold into. */
const PILE: [number, number, number, number] = [43, 44, 14, 12]

/** How far the sign up is. Steps that are not part of it have no number. */
const PROGRESS: Partial<Record<GalleryAuthStep, number>> = { "sign-up": 1, "create-password": 2, name: 3, age: 4, interests: 5 }

const BACK: Partial<Record<GalleryAuthStep, GalleryAuthStep>> = {
  "create-password": "sign-up",
  age: "name",
  interests: "age",
  reset: "log-in",
  sent: "reset",
  "new-password": "log-in",
}

const LESS_MOTION = "(prefers-reduced-motion: reduce)"
const lessMotion = () => window.matchMedia(LESS_MOTION).matches

function GalleryAuthScreen({
  appName = "Plain",
  logo,
  images,
  captions,
  interests = INTERESTS,
  minInterests = 3,
  minAge = 13,
  defaultStep = "log-in",
  defaultEmail = "",
  onStepChange,
  history = true,
  homeHref = "/",
  contactHref,
  termsHref = "/terms",
  privacyHref = "/privacy",
  className,
  ...actions
}: GalleryAuthActions & {
  appName?: string
  /** Your mark, at the top of the form. In the sign up a ring that fills takes its place. */
  logo?: React.ReactNode
  /** Your own pictures. About eight fill every set. */
  images?: GalleryImage[]
  /** A line under each set of pictures, in order. */
  captions?: string[]
  /** What the last question offers. */
  interests?: InterestGroup[]
  /** How many they pick before they can go on. */
  minInterests?: number
  minAge?: number
  /** Where it starts: "sign-up" on your sign up page, "new-password" on the page the link opens. */
  defaultStep?: GalleryAuthStep
  defaultEmail?: string
  /** Called with each new step, to keep the address in step or to count them. */
  onStepChange?: (step: GalleryAuthStep) => void
  /** Lets the browser's Back button go one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  homeHref?: string
  /** Shows "Need help?" under the reset. */
  contactHref?: string
  termsHref?: string
  privacyHref?: string
  className?: string
}) {
  /* `step` is where they are going, `drawn` what shows until it has faded out. */
  const [drawn, setDrawn] = React.useState({ step: defaultStep, visit: 0 })
  const [email, setEmail] = React.useState(defaultEmail)
  const [password, setPassword] = React.useState("")
  const [profile, setProfile] = React.useState({ name: "", age: "" })
  const [picked, setPicked] = React.useState<string[]>([])
  const { step, moved, visit, go, end } = useFlow(defaultStep, onStepChange, { history, about: [email, profile.name, profile.age], start: "log-in", name: "gallery-auth" })

  function done() {
    end()
    actions.onDone?.()
  }

  React.useEffect(() => {
    if (drawn.visit === visit) return
    const timer = setTimeout(() => setDrawn({ step, visit }), lessMotion() ? 0 : SWAP_AFTER)
    return () => clearTimeout(timer)
  }, [drawn, step, visit])

  const help = contactHref && (
    <p className="mt-3 text-center text-[14px] leading-5 tracking-[-0.02em] text-ink-3">
      Need help?{" "}
      <a href={contactHref} className={cn("rounded-[4px] underline underline-offset-2 hover:text-ink", ring)}>
        Contact support
      </a>
    </p>
  )

  const steps: Record<GalleryAuthStep, () => React.ReactNode> = {
    "log-in": () => (
      <>
        <Title
          text={
            <>
              Enter your details or{" "}
              <button type="button" className={inline} onClick={() => go("sign-up")}>
                sign up
              </button>
            </>
          }
        >
          Welcome back
        </Title>
        <LogInForm
          focus={moved}
          defaultEmail={email}
          onTyped={setEmail}
          onForgot={(typed) => {
            setEmail(typed)
            go("reset")
          }}
          onLogIn={async (details) => {
            setEmail(details.email)
            const message = problemIn(await actions.onLogIn(details))
            if (message) return message
            done()
          }}
        />
      </>
    ),
    "sign-up": () => (
      <>
        <Title
          text={
            <>
              Sign up or{" "}
              <button type="button" className={inline} onClick={() => go("log-in")}>
                log in
              </button>
            </>
          }
        >
          Enter your email address
        </Title>
        <OneField
          key="email"
          focus={moved}
          label="Email address"
          type="email"
          name="email"
          autoComplete="username"
          defaultValue={email}
          check={checkEmail}
          onBlur={(event) => setEmail(event.target.value.trim())}
          onValue={async (typed) => {
            setEmail(typed)
            go("create-password")
          }}
        >
          <p className="mt-3 text-center text-[12px] leading-5 tracking-[-0.02em] text-ink-3">
            When you create an account you agree to the
            <br />
            <a href={termsHref} className={cn("rounded-[4px] hover:text-ink hover:underline", ring)}>
              terms of service
            </a>{" "}
            and{" "}
            <a href={privacyHref} className={cn("rounded-[4px] hover:text-ink hover:underline", ring)}>
              privacy policy
            </a>
          </p>
        </OneField>
      </>
    ),
    "create-password": () => (
      <>
        <Title text="Use at least 8 characters">Choose a password</Title>
        <OneField
          key="password"
          focus={moved}
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          account={email}
          defaultValue={password}
          check={checkPassword}
          onValue={async (typed) => {
            setPassword(typed)
            const message = problemIn(await actions.onSignUp({ email, password: typed }))
            if (message) return message
            /* The account is made, and nothing needs it any more. */
            setPassword("")
            go("name", "close")
          }}
        />
      </>
    ),
    name: () => (
      <>
        <Title text="So we know what to call you">What&apos;s your full name?</Title>
        <OneField
          key="name"
          focus={moved}
          label="Name"
          name="name"
          autoComplete="name"
          defaultValue={profile.name}
          onBlur={(event) => setProfile({ ...profile, name: event.target.value })}
          check={(value) => (value ? undefined : "Enter your name")}
          onValue={async (name) => {
            setProfile({ ...profile, name })
            go("age")
          }}
        />
      </>
    ),
    age: () => (
      <>
        <Title text="It shapes what we show you first">How old are you?</Title>
        <OneField
          key="age"
          focus={moved}
          label="Age"
          name="age"
          inputMode="numeric"
          autoComplete="off"
          maxLength={3}
          defaultValue={profile.age}
          onBlur={(event) => setProfile({ ...profile, age: event.target.value })}
          check={(value) => {
            if (!value) return "Enter your age"
            if (!/^\d+$/.test(value) || Number(value) > 120) return "Use a number, like 28"
            if (Number(value) < minAge) return `You need to be ${minAge} or older`
          }}
          onValue={async (age) => {
            setProfile({ ...profile, age })
            go("interests")
          }}
        />
      </>
    ),
    interests: () => (
      <Interests
        focus={moved}
        appName={appName}
        groups={interests}
        min={minInterests}
        picked={picked}
        onPicked={setPicked}
        onSave={async () => {
          const message = problemIn(await actions.onProfile({ name: profile.name, age: Number(profile.age), interests: picked }))
          if (message) return message
          go("done", "close")
        }}
      />
    ),
    done: () => (
      <>
        <Title focus={moved} text="Your space is ready. Start by saving something you like.">
          {profile.name ? `Welcome, ${profile.name.split(" ")[0]}` : "You're all set"}
        </Title>
        <Pill ready className="mt-6" onClick={done}>
          Open {appName}
        </Pill>
      </>
    ),
    reset: () => (
      <>
        <Title text="Enter your email and we'll send you a link to reset your password.">Reset password</Title>
        <OneField
          key="reset"
          focus={moved}
          label="Email"
          type="email"
          name="email"
          autoComplete="username"
          submit="Send reset link"
          defaultValue={email}
          onBlur={(event) => setEmail(event.target.value.trim())}
          check={checkEmail}
          onValue={async (typed) => {
            const message = problemIn(await actions.onSendLink(typed))
            if (message) return message
            setEmail(typed)
            go("sent")
          }}
        >
          {help}
        </OneField>
      </>
    ),
    sent: () => (
      <>
        <Title
          focus={moved}
          text={
            <>
              If there is an account for <span className="break-words text-ink">{email || "that address"}</span>, a link to pick a new password is on
              its way.
            </>
          }
        >
          Check your inbox
        </Title>
        <Resend justSent={moved} onResend={() => actions.onSendLink(email)} />
        {help}
      </>
    ),
    "new-password": () => (
      <>
        <Title text="Use at least 8 characters">Pick a new password</Title>
        <NewPasswordForm
          focus={moved}
          email={email}
          onPassword={async (typed) => {
            const message = problemIn(await actions.onNewPassword(typed))
            if (message) return message
            go("changed", "close")
          }}
        />
      </>
    ),
    changed: () => (
      <>
        <Title focus={moved} text="You can log in with your new password now.">
          Password updated
        </Title>
        <Pill ready className="mt-6" onClick={() => go("log-in", "close")}>
          Log in
        </Pill>
      </>
    ),
  }

  const view = drawn.step
  const leaving = drawn.visit !== visit
  const back = BACK[view]
  const tall = view === "interests"

  return (
    <div data-density="comfortable" className={cn(look, "grid min-h-dvh bg-page text-base text-ink antialiased lg:grid-cols-2", className)}>
      <div className="relative flex min-w-0 flex-col">
        {back && (
          <button
            type="button"
            aria-label="Back"
            className={cn(
              "absolute top-[47px] start-4 z-10 grid size-8 cursor-pointer place-items-center rounded-full text-ink-3 transition-[color,opacity] duration-150 hover:text-ink sm:start-9",
              leaving && "opacity-0",
              ring
            )}
            onClick={() => !leaving && go(back)}
          >
            <ArrowLeftIcon className="size-5!" />
          </button>
        )}
        <div className="absolute inset-x-0 top-[43.5px] flex h-10 justify-center">
          <Mark appName={appName} logo={logo} progress={PROGRESS[step]} />
        </div>

        <main className={cn("flex flex-1 flex-col px-4", tall ? "pt-[116px]" : "justify-center pt-[100px] pb-[116px]")}>
          <div
            inert={leaving}
            className={cn(
              "mx-auto flex w-full animate-in flex-col fade-in-0 transition-opacity duration-[350ms] ease-[ease] motion-reduce:animate-none motion-reduce:transition-none",
              tall ? "max-w-[380px] flex-1" : "max-w-[344px]",
              leaving && "opacity-0"
            )}
          >
            {/* Keyed, so two steps never share a field, and a step they come back to starts over. */}
            <React.Fragment key={drawn.visit}>{steps[view]()}</React.Fragment>
          </div>
        </main>

        {!tall && (
          <a
            href={homeHref}
            className={cn("absolute bottom-[45px] start-1/2 -translate-x-1/2 rtl:translate-x-1/2 rounded-[4px] text-[20px] leading-5 font-semibold tracking-[-0.01em] whitespace-nowrap uppercase", ring)}
          >
            {appName}
          </a>
        )}
      </div>

      <Pictures set={SETS[step]} images={images ?? IMAGES} captions={captions ?? (images ? [] : CAPTIONS)} />
    </div>
  )
}

/* ---- The mark ---- */

/** Your mark. In the sign up it is a ring in five parts that fill one by one. */
function Mark({ appName, logo, progress }: { appName: string; logo?: React.ReactNode; progress?: number }) {
  if (progress === undefined && logo) return <span className="grid size-10 place-items-center">{logo}</span>

  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("self-center transition-[width,height] duration-[350ms] motion-reduce:transition-none", progress ? "size-8" : "size-10")}
      {...(progress ? { role: "img", "aria-label": `Step ${progress} of 5` } : { "aria-hidden": true })}
    >
      {[0, 1, 2, 3, 4].map((n) => (
        <circle
          key={n}
          cx="16"
          cy="16"
          r="11.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="6.5"
          pathLength="100"
          strokeDasharray="16 84"
          transform={`rotate(${n * 72 - 90 + 7} 16 16)`}
          className="transition-opacity duration-[350ms] ease-[ease] motion-reduce:transition-none"
          opacity={progress === undefined || n < progress ? 1 : 0.2}
        />
      ))}
      <title>{appName}</title>
    </svg>
  )
}

/* ---- The pictures ---- */

/**
 * The other half, on a window wide enough for both. A new set folds the old
 * one into a pile, swaps the pictures there and opens them out. At rest
 * nothing moves.
 */
function Pictures({ set, images, captions }: { set: number; images: GalleryImage[]; captions: string[] }) {
  const [drawn, setDrawn] = React.useState(set)
  const folded = drawn !== set

  React.useEffect(() => {
    if (drawn === set) return
    const timer = setTimeout(() => setDrawn(set), lessMotion() ? 0 : OPEN_AFTER)
    return () => clearTimeout(timer)
  }, [drawn, set])

  const layout = LAYOUTS[drawn]
  const caption = captions[drawn % captions.length]

  return (
    <aside aria-label="Pictures" className="sticky top-0 hidden h-dvh animate-in overflow-hidden bg-(--stage) fade-in-0 duration-[350ms] motion-reduce:animate-none lg:block">
      {images.length > 0 &&
        [0, 1, 2, 3].map((slot) => {
          const place = layout[slot]
          const [left, top, width, height] = place && !folded ? place.box : PILE
          const image = place && images[place.picture % images.length]
          const time = folded ? FOLD : OPEN
          const curve = folded ? FOLD_CURVE : OPEN_CURVE
          return (
            <div
              key={slot}
              aria-hidden={image ? undefined : true}
              className="absolute overflow-hidden rounded-[2px] motion-reduce:transition-none! dark:brightness-90"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${width}%`,
                height: `${height}%`,
                opacity: image ? 1 : 0,
                transition: ["left", "top", "width", "height"].map((side) => `${side} ${time}ms ${curve}`).join(",") + ",opacity 250ms ease-out",
              }}
            >
              {image?.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="size-full object-cover" />
              ) : (
                image && (
                  <div role="img" aria-label={image.alt} className="size-full *:size-full">
                    {image.art}
                  </div>
                )
              )}
            </div>
          )
        })}
      {caption && (
        <p
          className={cn(
            "absolute bottom-4 start-4 max-w-[calc(100%-32px)] rounded-[2px] bg-(--stage) p-1 text-[10px] leading-[11px] whitespace-pre-line transition-opacity duration-[300ms] motion-reduce:transition-none",
            folded && "opacity-0"
          )}
        >
          {caption}
        </p>
      )}
    </aside>
  )
}

/* ---- The forms ---- */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function checkEmail(value: string) {
  if (!value) return "Enter your email address"
  if (!EMAIL.test(value)) return "That email address is not complete"
}

function checkPassword(value: string) {
  if (!value) return "Choose a password"
  if (value.length < 8) return "Use at least 8 characters"
}

function LogInForm({
  focus,
  defaultEmail,
  onTyped,
  onForgot,
  onLogIn,
}: {
  focus: boolean
  defaultEmail: string
  /** Called when they leave the field, so the other steps start with what is in it. */
  onTyped: (email: string) => void
  onForgot: (email: string) => void
  onLogIn: GalleryAuthActions["onLogIn"]
}) {
  const { pending, error, setError, call } = useCall()
  const [email, setEmail] = React.useState(defaultEmail)
  const [password, setPassword] = React.useState("")
  const [wrong, setWrong] = React.useState<{ email?: string; password?: string }>({})
  const emailField = React.useRef<HTMLInputElement>(null)
  const passwordField = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const found = { email: checkEmail(email.trim()), password: password ? undefined : "Enter your password" }
        setWrong(found)
        setError("")
        if (found.email) return emailField.current?.focus()
        if (found.password) return passwordField.current?.focus()
        if (await call(() => onLogIn({ email: email.trim(), password }))) passwordField.current?.focus()
      }}
    >
      <Field
        ref={emailField}
        label="Email"
        type="email"
        name="email"
        autoComplete="username"
        autoFocus={focus}
        value={email}
        error={wrong.email}
        onChange={(event) => {
          setEmail(event.target.value)
          setWrong({ ...wrong, email: undefined })
          setError("")
        }}
        onBlur={(event) => onTyped(event.target.value.trim())}
      />
      <div className="mt-3">
        <Field
          ref={passwordField}
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          error={wrong.password || error}
          onChange={(event) => {
            setPassword(event.target.value)
            setWrong({ ...wrong, password: undefined })
            setError("")
          }}
        />
      </div>
      <Pill type="submit" className="mt-3" pending={pending} ready={EMAIL.test(email.trim()) && password.length > 0}>
        Next
      </Pill>
      <div className="mt-3 flex justify-center">
        <button type="button" className={cn(quiet, "text-[14px] leading-5 tracking-[-0.02em]")} disabled={pending} onClick={() => onForgot(email.trim())}>
          Forgot password?
        </button>
      </div>
    </form>
  )
}

/** One question: a field and the button under it. */
function OneField({
  focus,
  check,
  onValue,
  account,
  submit = "Next",
  defaultValue = "",
  children,
  ...props
}: Omit<React.ComponentProps<typeof Field>, "defaultValue" | "value" | "error" | "onChange"> & {
  focus: boolean
  /** Answers what is wrong with it. */
  check: (value: string) => string | undefined
  onValue: (value: string) => Answer
  /** For a password manager, the account a password is for. */
  account?: string
  submit?: string
  defaultValue?: string
  children?: React.ReactNode
}) {
  const { pending, error, setError, call } = useCall()
  const [value, setValue] = React.useState(defaultValue)
  const field = React.useRef<HTMLInputElement>(null)
  const sent = props.type === "password" ? value : value.trim()

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const wrong = check(sent)
        if (wrong) setError(wrong)
        else if (!(await call(() => onValue(sent)))) return
        field.current?.focus()
      }}
    >
      {account !== undefined && <input type="text" name="email" autoComplete="username" value={account} readOnly hidden />}
      <Field
        ref={field}
        autoFocus={focus}
        value={value}
        error={error}
        onChange={(event) => {
          setValue(event.target.value)
          setError("")
        }}
        {...props}
      />
      <Pill type="submit" className="mt-3" pending={pending} ready={!check(sent)}>
        {submit}
      </Pill>
      {children}
    </form>
  )
}

function NewPasswordForm({ focus, email, onPassword }: { focus: boolean; email: string; onPassword: (password: string) => Answer }) {
  const { pending, error, setError, call } = useCall()
  const [password, setPassword] = React.useState("")
  const [again, setAgain] = React.useState("")
  const [wrong, setWrong] = React.useState<{ password?: string; again?: string }>({})
  const first = React.useRef<HTMLInputElement>(null)
  const second = React.useRef<HTMLInputElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="mt-6"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        const found = { password: checkPassword(password), again: again === password ? undefined : "The two passwords don't match" }
        setWrong(found)
        setError("")
        if (found.password) return first.current?.focus()
        if (found.again) return second.current?.focus()
        if (await call(() => onPassword(password))) first.current?.focus()
      }}
    >
      <input type="text" name="email" autoComplete="username" value={email} readOnly hidden />
      <Field
        ref={first}
        label="New password"
        type="password"
        name="password"
        autoComplete="new-password"
        autoFocus={focus}
        value={password}
        error={wrong.password || error}
        onChange={(event) => {
          setPassword(event.target.value)
          setWrong({ ...wrong, password: undefined })
          setError("")
        }}
      />
      <div className="mt-3">
        <Field
          ref={second}
          label="Type it again"
          type="password"
          name="password-again"
          autoComplete="new-password"
          value={again}
          error={wrong.again}
          onChange={(event) => {
            setAgain(event.target.value)
            setWrong({ ...wrong, again: undefined })
          }}
        />
      </div>
      <Pill type="submit" className="mt-3" pending={pending} ready={!checkPassword(password) && again === password}>
        Save password
      </Pill>
    </form>
  )
}

/** `justSent` starts the wait at once, when the step opened because an email was sent. */
function Resend({ justSent, onResend }: { justSent: boolean; onResend: () => Answer }) {
  const { left, pending, off, sent, error, send } = useResend(onResend, RESEND_AFTER, justSent)

  return (
    <div className="mt-6">
      <Pill
        ready={left === 0}
        pending={pending}
        /* Not `disabled`, which would drop the focus while it counts. */
        aria-disabled={off || undefined}
        onClick={send}
      >
        {left > 0 ? `Send it again in ${left}s` : "Send it again"}
      </Pill>
      <span role="status" className="sr-only">
        {sent && "Email sent"}
      </span>
      <Problem>{error}</Problem>
    </div>
  )
}

/** The last question. The list runs down the page and the button stays at the foot. */
function Interests({
  focus,
  appName,
  groups,
  min,
  picked,
  onPicked,
  onSave,
}: {
  focus: boolean
  appName: string
  groups: InterestGroup[]
  min: number
  picked: string[]
  onPicked: (picked: string[]) => void
  onSave: () => Answer
}) {
  const { pending, error, setError, call } = useCall()
  const left = Math.max(min - picked.length, 0)
  const list = React.useRef<HTMLDivElement>(null)

  return (
    <form
      method="post"
      noValidate
      className="flex flex-1 flex-col"
      onSubmit={async (event) => {
        event.preventDefault()
        if (pending) return
        if (left) {
          setError(`Pick ${left} more to go on`)
          list.current?.querySelector<HTMLButtonElement>("button[aria-pressed=false]")?.focus({ preventScroll: true })
        } else await call(onSave)
      }}
    >
      <Title focus={focus} text={`${appName} learns as you use it. This is only to get you started.`}>
        What would you like to see?
      </Title>
      <div ref={list} className="mt-7 flex-1 pb-4">
        {groups.map((group) => (
          <fieldset key={group.title} className="mt-6 first:mt-0">
            <legend className="mb-3 text-[13px] leading-5 text-ink-2">{group.title}</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {group.options.map((option) => {
                const on = picked.includes(option)
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={on}
                    data-icon-trigger
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center justify-between gap-2 rounded-full border py-2 pe-3 ps-4 text-start text-[13px] leading-4 font-medium transition-colors duration-150 motion-reduce:transition-none",
                      on ? "border-ink bg-ink text-page" : "border-line bg-surface shadow-[0_2px_12px_rgb(0_0_0/0.06)] hover:bg-hover",
                      ring
                    )}
                    onClick={() => {
                      onPicked(on ? picked.filter((one) => one !== option) : [...picked, option])
                      setError("")
                    }}
                  >
                    {option}
                    <span aria-hidden className={cn("grid size-6 shrink-0 place-items-center rounded-full", on ? "bg-page/15" : "bg-(--stage)")}>
                      {on ? <CheckIcon play="mount" /> : <PlusIcon />}
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="sticky bottom-0 -mx-4 bg-page px-4 pt-1 pb-[26px]">
        {/* The list fades out under the foot. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full h-6 bg-linear-to-t from-page to-transparent" />
        <Problem className="mt-0 mb-2 text-center">{error}</Problem>
        <Pill type="submit" pending={pending} ready={!left} className={cn(!pending && "justify-between px-6")}>
          <span>{left ? `Choose ${min}` : "Next"}</span>
          <span className="tabular-nums">
            {picked.length} <span className={cn(!left && "opacity-70")}>/ {min}</span>
          </span>
        </Pill>
      </div>
    </form>
  )
}

/* ---- The parts ---- */

/** The heading of a step. With `focus` it takes focus, on a step that has no field to start in. */
function Title({ children, text, focus = false }: { children: React.ReactNode; text: React.ReactNode; focus?: boolean }) {
  const heading = React.useRef<HTMLHeadingElement>(null)
  React.useEffect(() => {
    if (focus) heading.current?.focus({ preventScroll: true })
  }, [focus])

  return (
    <div className="text-center">
      <h1 ref={heading} tabIndex={-1} className="text-[20px] leading-[23px] font-[550] tracking-[-0.02em] text-balance outline-none">
        {children}
      </h1>
      <p className="mt-1 text-[14px] leading-[22px] tracking-[-0.02em] text-balance text-ink-2">{text}</p>
    </div>
  )
}

/**
 * A tall soft field. Its label sits where a placeholder would and moves up
 * once there is something in it.
 */
function Field({ label, error, type = "text", ...props }: React.ComponentProps<"input"> & { label: string; error?: string }) {
  const id = React.useId()
  const [shown, setShown] = React.useState(false)
  const secret = type === "password"

  return (
    <div>
      <div
        className={cn(
          "relative h-[52px] rounded-[16px] border border-line transition-[border-color,box-shadow] duration-150 focus-within:border-ink focus-within:outline-hidden focus-within:shadow-[0_0_0_1px_var(--ink)]",
          error && "border-danger focus-within:border-danger focus-within:shadow-[0_0_0_1px_var(--danger)]"
        )}
      >
        <input
          id={id}
          type={secret && shown ? "text" : type}
          /* A space, so CSS can tell an empty field from a filled one. */
          placeholder=" "
          autoCapitalize={type === "text" ? undefined : "none"}
          spellCheck={type === "text" ? undefined : false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "peer block size-full min-w-0 appearance-none rounded-[15px] bg-transparent px-4 text-[16px] tracking-[-0.019em] text-ink outline-none not-placeholder-shown:pt-3.5 sm:text-[15px]",
            /* Chrome paints its own colour on a field it filled in. */
            "autofill:shadow-[inset_0_0_0_52px_var(--page)] autofill:[-webkit-text-fill-color:var(--ink)]",
            secret && "pe-12"
          )}
          {...props}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-[15px] start-4 text-[15px] leading-5 tracking-[-0.019em] text-ink-3 transition-[top,font-size,line-height] duration-150 ease-plain peer-not-placeholder-shown:top-[7px] peer-not-placeholder-shown:text-[11px] peer-not-placeholder-shown:leading-[14px] motion-reduce:transition-none"
        >
          {label}
        </label>
        {secret && (
          <button
            type="button"
            data-icon-trigger
            className={cn("absolute top-[9px] end-[9px] grid size-8 cursor-pointer place-items-center rounded-full text-ink", ring)}
            aria-label={shown ? "Hide password" : "Show password"}
            onClick={() => setShown(!shown)}
          >
            {shown ? <EyeIcon className="size-5!" /> : <EyeOffIcon className="size-5!" />}
          </button>
        )}
      </div>
      <Problem id={`${id}-error`}>{error}</Problem>
    </div>
  )
}

/** The wide button: grey until what is above it can be sent, then black. It can always be pressed, to say what is missing. */
function Pill({ ready, pending = false, className, children, ...props }: React.ComponentProps<"button"> & { ready: boolean; pending?: boolean }) {
  return (
    <Button
      type="button"
      size="lg"
      aria-disabled={pending || undefined}
      className={cn(
        "flex h-14 w-full rounded-full! border-transparent px-6 text-[14px] tracking-[-0.01em] transition-[background-color,color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] aria-disabled:cursor-default",
        ready && !pending ? "bg-ink text-page hover:bg-(--press)" : "bg-(--stage) text-(--waiting) hover:bg-(--stage)",
        pending && "pointer-events-none",
        !ready && "active:scale-100",
        ring,
        className
      )}
      {...props}
    >
      {pending ? <Spinner label="Checking" /> : children}
    </Button>
  )
}

function Problem({ children, id, className }: { children?: React.ReactNode; id?: string; className?: string }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className={cn("mt-3 text-[12px] leading-[14px] tracking-[-0.02em] text-danger", className)}>
      {children}
    </p>
  )
}

/* ---- What it offers and shows until you pass your own ---- */

const INTERESTS: InterestGroup[] = [
  { title: "Popular", options: ["Art", "Graphic design", "Fashion", "Photography", "Architecture", "Interiors"] },
  { title: "Made by hand", options: ["Ceramics", "Painting", "Illustration", "Sculpture", "Textiles", "Printmaking"] },
  { title: "Design", options: ["Typography", "Motion", "Branding", "Objects"] },
  { title: "Outside", options: ["Landscapes", "Gardens", "Travel", "The sea"] },
]

const CAPTIONS = [
  "A lamp, a window and three jars at the end of the day.\nDrawn in code",
  "A stair, some oranges and shapes cut from paper.\nDrawn in code",
  "A house by the sea, then warm things indoors.\nDrawn in code",
  "Sand, paper and a room with the sun in it.\nDrawn in code",
  "Things on tables and by windows.\nDrawn in code",
]

/* ---- The drawings ---- */

function picture(w: number, h: number, body: string) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${body}</svg>`)}`
}
const fade = (id: string, stops: string[], to = "0 1") => {
  const [x, y] = to.split(" ")
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${x}" y2="${y}">${stops.map((c, n) => `<stop offset="${n / (stops.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`
}
const soft = (id: string, by: number) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${by}"/></filter>`

/* A dome lamp and a closed book on a green cloth, late in the day. */
const lamp = picture(800, 640,
  `<defs>${fade("w", ["#6f5a3c", "#b59a6c", "#c9ad7c"], "1 0.4")}${fade("c", ["#57603a", "#353c24"])}${fade("d", ["#4a3527", "#140e0b", "#2b1d14"], "1 1")}${fade("m", ["#efe8da", "#b9ad99", "#8d8272"], "1 0")}${fade("p", ["#efe4cb", "#cdbd9b"])}<radialGradient id="g" cx="0.7" cy="0.25" r="0.7"><stop offset="0" stop-color="#ffe3a8" stop-opacity="0.75"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></radialGradient>${soft("b", 14)}${soft("s", 4)}</defs>` +
  `<rect width="800" height="640" fill="url(#w)"/><rect width="800" height="640" fill="url(#g)"/>` +
  `<path d="M560 0H640L560 396H496Z" fill="#f3d79c" opacity="0.28" filter="url(#b)"/>` +
  /* the chair */
  `<g fill="none" stroke="#5a2f1c" stroke-linecap="round"><path d="M598 250V520M742 262V640" stroke-width="20"/><path d="M590 250q76 -28 160 14" stroke-width="30"/><path d="M604 318q68 -14 134 8" stroke-width="14"/></g><path d="M592 246q78 -30 158 14" fill="none" stroke="#a8633a" stroke-width="6" opacity="0.8"/>` +
  `<path d="M0 396L800 372V640H0Z" fill="url(#c)"/><path d="M0 396L800 372" stroke="#8b9460" stroke-width="3" opacity="0.7"/>` +
  /* shadows */
  `<g fill="#151a0c" opacity="0.6" filter="url(#b)"><ellipse cx="205" cy="520" rx="170" ry="30"/><path d="M360 540L640 500L600 590L300 600Z"/></g>` +
  /* lamp: foot, stem, dome */
  `<path d="M272 236h58l16 270q-44 16 -90 0Z" fill="url(#m)"/><path d="M286 250q14 90 -6 150t8 100" fill="none" stroke="#8d8272" stroke-width="3" opacity="0.6"/><ellipse cx="301" cy="508" rx="46" ry="11" fill="#9d9280"/>` +
  `<path d="M108 214C112 106 196 66 300 66s188 40 192 148c-2 40 -90 50 -192 50s-192 -12 -192 -50Z" fill="url(#d)"/><ellipse cx="300" cy="222" rx="186" ry="34" fill="#0f0b09" opacity="0.55"/><ellipse cx="388" cy="132" rx="52" ry="20" transform="rotate(28 388 132)" fill="#ffe9c4" opacity="0.55" filter="url(#s)"/><ellipse cx="404" cy="124" rx="16" ry="7" transform="rotate(30 404 124)" fill="#fff6e2"/>` +
  /* the book */
  `<path d="M410 466L626 430L694 500L466 544Z" fill="url(#p)"/><path d="M466 544L694 500V522L466 570Z" fill="#a4512f"/><path d="M466 552L694 508M466 560L694 515" stroke="#e8d9b6" stroke-width="3"/><path d="M410 466L466 544V570L410 490Z" fill="#7c3a22"/><path d="M462 468L610 444M476 486L606 465" stroke="#8a7a58" stroke-width="7"/><circle cx="640" cy="490" r="9" fill="#a4512f"/>` +
  /* a glass weight */
  `<ellipse cx="150" cy="560" rx="54" ry="14" fill="#151a0c" opacity="0.6" filter="url(#s)"/><ellipse cx="132" cy="540" rx="38" ry="28" fill="#aab39a" opacity="0.55"/><ellipse cx="132" cy="549" rx="30" ry="14" fill="#2e351f" opacity="0.6"/><circle cx="147" cy="529" r="7" fill="#fdf7e6"/>`)

/* An arched window, its light across the floor, a chair and a plant. */
const room = picture(600, 800,
  `<defs>${fade("w", ["#d9a168", "#e7b97f", "#c98a57"])}${fade("k", ["#8fb4c4", "#cfd9cd", "#f3dcae"])}${fade("f", ["#b56b41", "#7d442c"])}${fade("h", ["#f8d79b", "#f0b877"], "1 1")}${fade("t", ["#c8603a", "#8f3a24"], "1 0")}${soft("b", 10)}</defs>` +
  `<rect width="600" height="800" fill="url(#w)"/>` +
  `<path d="M0 0H600V96L0 150Z" fill="#2f3320"/>` +
  /* light on the wall */
  `<path d="M330 250L600 190V470L390 560Z" fill="#ffe2ac" opacity="0.55" filter="url(#b)"/><path d="M430 232V540M350 390L600 330" stroke="#c98a57" stroke-width="14" opacity="0.55" filter="url(#b)"/>` +
  /* the window */
  `<path d="M74 560V292a118 118 0 0 1 236 0V560Z" fill="#f6e6c6"/><path d="M90 560V294a102 102 0 0 1 204 0V560Z" fill="url(#k)"/>` +
  `<path d="M90 470q60 -36 110 -14t94 -20V560H90Z" fill="#7c8a5c"/><path d="M90 510q70 -30 130 -6t74 -4V560H90Z" fill="#55643f"/><circle cx="242" cy="286" r="26" fill="#fff1c9"/>` +
  `<path d="M192 192V560M90 310H294M90 438H294" stroke="#f6e6c6" stroke-width="11"/><path d="M58 560H326V580H58Z" fill="#f9ecd0"/><path d="M58 580H326L316 596H68Z" fill="#a9683f"/>` +
  `<path d="M0 652H600V800H0Z" fill="url(#f)"/><path d="M0 652H600" stroke="#6b3a24" stroke-width="6"/>` +
  `<path d="M40 712H420L470 800H0Z" fill="#c8502e"/><path d="M52 724H412M30 764H444" stroke="#f2d9a8" stroke-width="7"/><path d="M40 744H430" stroke="#2f5a78" stroke-width="10"/>` +
  `<path d="M120 668L330 668L470 800H180Z" fill="url(#h)" opacity="0.6"/><path d="M214 668L305 800M148 716H385" stroke="#9a5935" stroke-width="9" opacity="0.7"/>` +
  /* two shelves of books and small things */
  `<g fill="#4a2a1a" opacity="0.3" filter="url(#b)"><path d="M372 334H578V352H372ZM386 214H560V230H386Z"/></g>` +
  `<path d="M352 318H566V327H352Z" fill="#8a5331"/><path d="M366 198H550V206H366Z" fill="#8a5331"/>` +
  [[362,30,13,"#2f5a78"],[376,38,11,"#a8432a"],[388,26,16,"#e9d9b4"],[405,34,9,"#55663a"]].map(([x,h,w,c])=>`<rect x="${x}" y="${318-Number(h)}" width="${w}" height="${h}" fill="${c}"/>`).join("") +
  `<g transform="rotate(-14 434 318)"><rect x="424" y="284" width="11" height="34" fill="#d99a2b"/></g><path d="M466 318c-20 -6 -22 -34 -6 -44v-10h16v10c16 10 14 38 -6 44Z" fill="#2f3320"/><circle cx="522" cy="300" r="18" fill="#c96c47"/><circle cx="522" cy="300" r="7" fill="#e0a37c"/>` +
  `<path d="M392 198c-14 -12 -10 -36 6 -40h8c16 4 20 28 6 40Z" fill="#f4ead8"/><path d="M438 198v-52h14v52ZM454 198v-44h11v44Z" fill="#7a3a22"/><rect x="486" y="156" width="46" height="42" fill="#f4ead8" stroke="#4a2a1a" stroke-width="4"/><circle cx="509" cy="174" r="9" fill="#d35f33"/>` +
  /* chair and its shadow */
  `<path d="M356 706L560 690L600 740V770L420 736Z" fill="#3d1f16" opacity="0.45" filter="url(#b)"/>` +
  `<g stroke="#2b1b14" stroke-width="10" stroke-linecap="round" fill="none"><path d="M318 440V716M426 440V716M338 600V692M448 596V722"/><path d="M318 446q54 -26 108 0" stroke-width="18"/><path d="M322 508q50 -12 100 0" stroke-width="9"/></g><path d="M304 584L432 574L470 600L338 614Z" fill="#d9b071"/><path d="M338 614L470 600V616L338 632Z" fill="#8a5a30"/>` +
  /* plant */
  `<ellipse cx="524" cy="724" rx="62" ry="12" fill="#3d1f16" opacity="0.5" filter="url(#b)"/><path d="M470 602H566L550 718q-32 12 -64 0Z" fill="url(#t)"/><ellipse cx="518" cy="602" rx="48" ry="11" fill="#e07c52"/><ellipse cx="518" cy="604" rx="38" ry="7" fill="#3c2416"/>` +
  `<g fill="none" stroke="#3f4a24" stroke-width="4"><path d="M518 604C512 520 500 470 462 420M520 604C526 500 540 440 574 388M518 604C520 540 522 470 510 372"/></g>` +
  `<g fill="#59682f"><path d="M462 420c-60 -8 -86 24 -78 52c42 6 70 -14 78 -52Z"/><path d="M574 388c-6 -58 26 -76 52 -64c2 38 -18 62 -52 64Z"/><path d="M510 372c-44 -30 -40 -74 -12 -92c28 24 32 62 12 92Z"/></g><g fill="#6f8040"><path d="M496 492c-52 -28 -88 -12 -92 14c34 22 66 16 92 -14Z"/><path d="M536 470c30 -48 70 -48 86 -26c-18 34 -52 44 -86 26Z"/><path d="M514 436c42 -18 52 -56 36 -78c-32 14 -46 44 -36 78Z"/></g>`)

/* Three vessels and a long evening shadow. */
const vessels = picture(600, 800,
  `<defs>${fade("w", ["#e9dccb", "#dccab2", "#cbb294"])}${fade("t", ["#b9976f", "#93714f"])}${fade("a", ["#e0855a", "#b4502f", "#5f2416"], "1 0")}${fade("b", ["#fbf5ea", "#e2d5c0", "#9f9079"], "1 0")}${fade("c", ["#6d6a3f", "#3f3f22", "#1f2011"], "1 0")}${soft("s", 9)}</defs>` +
  `<rect width="600" height="800" fill="url(#w)"/><path d="M0 0H250L0 420Z" fill="#fff6e6" opacity="0.45" filter="url(#s)"/>` +
  `<path d="M0 566H600V800H0Z" fill="url(#t)"/><path d="M0 566H600" stroke="#f0dfc4" stroke-width="5"/>` +
  `<g fill="#4a2e1a" opacity="0.34" filter="url(#s)"><path d="M190 640L520 566V380C500 320 470 330 462 390L440 470L190 610Z"/><ellipse cx="400" cy="652" rx="190" ry="26"/></g>` +
  /* dry stems */
  `<g fill="none" stroke="#7a5a36" stroke-width="3" stroke-linecap="round"><path d="M214 318C206 230 160 170 130 96M218 318C232 230 262 176 318 132M214 318C214 240 204 180 214 128M180 196l-42 -8M262 196l44 6"/></g><g fill="#c99a52">${[[130,96],[318,132],[214,128],[138,188],[306,202]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="11"/><circle cx="13" cy="9" r="8"/><circle cx="-11" cy="12" r="7"/></g>`).join("")}</g>` +
  /* tall terracotta bottle */
  `<path d="M196 312h38c-2 62 8 82 34 108c34 34 44 74 44 130c0 68 -26 104 -40 112h-114c-14 -8 -40 -44 -40 -112c0 -56 10 -96 44 -130c26 -26 36 -46 34 -108Z" fill="url(#a)"/><ellipse cx="215" cy="312" rx="24" ry="7" fill="#6e2a19"/><path d="M152 470q-18 34 -16 84" fill="none" stroke="#f6b48a" stroke-width="10" stroke-linecap="round" opacity="0.65"/>` +
  /* round white jar */
  `<path d="M352 512c-44 20 -68 56 -68 100c0 48 26 80 48 90h112c22 -10 48 -42 48 -90c0 -44 -24 -80 -68 -100c-8 -8 -8 -22 -2 -32h-68c6 10 6 24 -2 32Z" fill="url(#b)"/><ellipse cx="388" cy="480" rx="34" ry="8" fill="#b7a68b"/><path d="M290 604q96 26 196 0" fill="none" stroke="#b4502f" stroke-width="5"/>` +
  /* small olive cup */
  `<ellipse cx="160" cy="716" rx="70" ry="12" fill="#3b2414" opacity="0.4" filter="url(#s)"/><path d="M92 650h108c0 40 -20 66 -30 68h-48c-10 -2 -30 -28 -30 -68Z" fill="url(#c)"/><ellipse cx="146" cy="650" rx="54" ry="11" fill="#8b8753"/><ellipse cx="146" cy="651" rx="43" ry="7" fill="#2a2a16"/>` +
  `<circle cx="480" cy="728" r="34" fill="#d99a2b"/><circle cx="469" cy="716" r="10" fill="#f6cd6e" opacity="0.8"/><path d="M484 694q6 -14 18 -14" fill="none" stroke="#55522a" stroke-width="5"/>`)

/* Dunes at the end of the day, with one long ridge. */
const dunes = picture(600, 800,
  `<defs>${fade("k", ["#7e93a8", "#c9b9ab", "#f2c795", "#f6b877"])}${fade("a", ["#d9925c", "#b86a41"])}${fade("b", ["#f0b273", "#c9743f"])}${fade("c", ["#8a4527", "#5d2a1b"])}${fade("d", ["#f6c283", "#d8854a", "#a9582f"], "0.6 1")}${fade("e", ["#7a3a22", "#3f1c14"])}</defs>` +
  `<rect width="600" height="800" fill="url(#k)"/><circle cx="410" cy="268" r="52" fill="#fff0cf"/><circle cx="410" cy="268" r="84" fill="#fff0cf" opacity="0.22"/>` +
  `<path d="M0 430C90 392 150 372 236 398S420 446 600 366V800H0Z" fill="url(#a)" opacity="0.75"/>` +
  `<path d="M0 500C120 486 230 420 336 432C430 444 500 500 600 482V800H0Z" fill="url(#b)"/><path d="M336 432C318 480 250 520 270 600C380 560 500 548 600 562V482C500 500 430 444 336 432Z" fill="url(#c)" opacity="0.85"/>` +
  `<path d="M0 604C110 560 190 548 292 566C420 590 470 650 600 640V800H0Z" fill="url(#d)"/><path d="M292 566C262 620 340 650 250 716C210 750 150 770 120 800H600V640C470 650 420 590 292 566Z" fill="url(#e)"/><path d="M292 566C262 620 340 650 250 716C210 750 150 770 120 800" fill="none" stroke="#ffd9a0" stroke-width="3"/>` +
  `<g fill="none" stroke="#a9582f" stroke-width="2" opacity="0.5">${[0,1,2,3,4,5,6].map((n)=>`<path d="M0 ${648+n*24}q${70+n*12} ${-26} ${150+n*4} ${-4}"/>`).join("")}</g>`)

/* Cut paper, laid one over another. */
const paper = picture(600, 800,
  `<defs>${soft("s", 7)}</defs><rect width="600" height="800" fill="#eee3d0"/>` +
  [
    ["M60 90L372 62L392 520L82 548Z", "#d35f33"],
    ["M318 250a150 150 0 0 1 228 128v330H318Z", "#2f5a86"],
    ["M40 470C150 420 250 470 262 560S330 700 420 690V760H40Z", "#e0a32e"],
    ["M196 196a112 112 0 1 0 0.1 0Z", "#f4ead8"],
    ["M366 452c74 -8 112 40 96 108c-56 20 -108 -26 -96 -108Z", "#6f7d45"],
    ["M366 452c-8 74 40 112 108 96c20 -56 -26 -108 -108 -96Z", "#55663a"],
    ["M110 660c0 -70 100 -70 100 0Z", "#1f2a24"],
    ["M430 96l90 14l-52 92Z", "#1f2a24"],
  ].map(([d, c]) => `<path d="${d}" fill="#3a2a18" opacity="0.28" transform="translate(9 14)" filter="url(#s)"/><path d="${d}" fill="${c}"/>`).join("") +
  `<path d="M232 690C300 560 250 420 372 340" fill="none" stroke="#1f2a24" stroke-width="7" stroke-linecap="round"/><g fill="#f4ead8"><circle cx="420" cy="640" r="9"/><circle cx="456" cy="640" r="9"/><circle cx="492" cy="640" r="9"/></g>`)

/* A terracotta stair under an arch, with the sun coming from the side. */
const stair = picture(600, 800,
  `<defs>${fade("w", ["#d9825a", "#b95d3b"])}${fade("k", ["#2f6292", "#8fb3c7", "#e9d8b8"])}${fade("s", ["#f0a878", "#d97c52"])}</defs>` +
  `<rect width="600" height="800" fill="url(#w)"/>` +
  `<path d="M190 560V290a130 130 0 0 1 260 0V560Z" fill="#8f3f28"/><path d="M222 560V292a114 114 0 0 1 228 0V560Z" fill="url(#k)"/><path d="M222 470q60 -20 110 -4t118 -10V560H222Z" fill="#3f6f86"/><circle cx="392" cy="262" r="30" fill="#fbeccb"/>` +
  `<path d="M0 0H600V92L0 210Z" fill="#f2b184" opacity="0.55"/>` +
  [0,1,2,3,4,5].map((n)=>{const y=506+n*49,x=190-n*34;return `<path d="M${x} ${y}H600V${y+20}H${x}Z" fill="url(#s)"/><path d="M${x} ${y+20}H600V${y+49}H${x}Z" fill="#9c452b"/><path d="M${x} ${y+20}H600L600 ${y+30}L${x+46} ${y+20}Z" fill="#6f2c1c"/>`}).join("") +
  `<path d="M600 130V800H470L520 250Z" fill="#6f2c1c" opacity="0.42"/>` +
  `<path d="M0 330q56 -10 96 30V800H0Z" fill="#c96c47"/><path d="M96 360V800" stroke="#7d3421" stroke-width="10"/>` +
  `<path d="M66 582h74l-12 74q-25 9 -50 0Z" fill="#f1e3c8"/><g fill="#55663a"><ellipse cx="103" cy="540" rx="15" ry="50"/><ellipse cx="74" cy="556" rx="13" ry="38" transform="rotate(-34 74 556)"/><ellipse cx="132" cy="556" rx="13" ry="38" transform="rotate(34 132 556)"/></g>`)

/* Oranges on a blue cloth in hard light. */
const fruit = picture(600, 800,
  `<defs>${fade("k", ["#2d5c8c", "#1c3f68"], "1 1")}${fade("p", ["#f7efdc", "#ded0b2"])}<radialGradient id="o" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#ffc35c"/><stop offset="0.5" stop-color="#ee8a1f"/><stop offset="1" stop-color="#9c3f0c"/></radialGradient>${soft("s", 8)}</defs>` +
  `<rect width="600" height="800" fill="url(#k)"/>` +
  `<g stroke="#f4ead8" stroke-width="3" opacity="0.16">${[0,1,2,3,4,5,6,7].map((n)=>`<path d="M${n*96-60} 0L${n*96+40} 800"/>`).join("")}</g>` +
  `<g fill="#0c1e36" opacity="0.55" filter="url(#s)"><ellipse cx="362" cy="600" rx="212" ry="92"/><ellipse cx="236" cy="718" rx="120" ry="40"/></g>` +
  `<ellipse cx="292" cy="512" rx="220" ry="92" fill="url(#p)"/><ellipse cx="292" cy="502" rx="186" ry="72" fill="#e9dcc0"/>` +
  `<g>${[[226,448,88],[378,462,80],[306,352,92]].map(([x,y,r])=>`<circle cx="${x+22}" cy="${y+26}" r="${r}" fill="#4a2a10" opacity="0.35" filter="url(#s)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#o)"/><circle cx="${x-r*0.34}" cy="${y-r*0.4}" r="${r*0.11}" fill="#ffe7b0"/>`).join("")}</g>` +
  `<path d="M306 262q-2 -36 16 -58" fill="none" stroke="#4d3a1c" stroke-width="7" stroke-linecap="round"/><path d="M318 224c24 -52 82 -62 116 -38c-22 42 -74 56 -116 38Z" fill="#5f7a3a"/><path d="M320 222q52 -12 104 -32" fill="none" stroke="#2f421c" stroke-width="2.5"/>` +
  /* a cut half */
  `<circle cx="212" cy="680" r="80" fill="#e5821c"/><circle cx="212" cy="680" r="68" fill="#fbe2b0"/><circle cx="212" cy="680" r="58" fill="#f39b2a"/><g stroke="#fbe2b0" stroke-width="5">${[0,1,2,3,4].map((n)=>`<path d="M212 622V738" transform="rotate(${n*36} 212 680)"/>`).join("")}</g><circle cx="212" cy="680" r="7" fill="#fbe2b0"/>`)

/* A white house above a flat sea, with one striped umbrella. */
const shore = picture(800, 640,
  `<defs>${fade("k", ["#6f9ab8", "#bfd0cd", "#f1ddb4"])}${fade("z", ["#3c7486", "#1f4a62"])}${fade("h", ["#cfa15f", "#a87538"])}${soft("s", 6)}</defs>` +
  `<rect width="800" height="640" fill="url(#k)"/><circle cx="170" cy="124" r="42" fill="#fdf1d2"/>` +
  `<rect y="300" width="800" height="340" fill="url(#z)"/><g stroke="#e9efe4" stroke-width="3" stroke-linecap="round" opacity="0.55">${[[60,324,70],[190,346,40],[96,378,100],[240,410,56],[40,446,80],[320,330,36],[170,472,44]].map(([x,y,l])=>`<path d="M${x} ${y}h${l}"/>`).join("")}</g>` +
  `<path d="M236 640C300 520 390 430 500 400S700 330 800 300V640Z" fill="url(#h)"/><path d="M0 640C110 560 270 540 420 570S660 640 800 560V640Z" fill="#e8d3a6"/>` +
  `<path d="M470 254H590V420H470Z" fill="#f8f0de"/><path d="M590 254L648 282V410L590 420Z" fill="#cdbb9d"/><path d="M458 256L530 206L602 256Z" fill="#b4502f"/><path d="M530 206L590 210L660 284L602 256Z" fill="#8a3620"/><g fill="#2c4a5c"><path d="M492 288h28v38h-28ZM542 288h28v38h-28Z"/><path d="M516 420v-48a16 16 0 0 1 32 0v48Z"/></g>` +
  `<g fill="#3d4a26"><ellipse cx="680" cy="310" rx="17" ry="86"/><ellipse cx="716" cy="338" rx="13" ry="60"/><ellipse cx="434" cy="388" rx="12" ry="46"/></g>` +
  `<path d="M208 606L360 582L330 602Z" fill="#6e4f24" opacity="0.45" filter="url(#s)"/><path d="M184 448L206 602" stroke="#4a3320" stroke-width="7" stroke-linecap="round"/><path d="M82 472C104 404 250 386 290 446Z" fill="#c9502f"/><path d="M122 466C136 422 168 408 184 410L162 463ZM212 454C214 428 200 412 184 410C228 402 262 420 254 450Z" fill="#f6ecd4"/><path d="M82 472L290 446" stroke="#8f2f1a" stroke-width="4"/>` +
  `<path d="M262 590l78 -12l18 24l-78 13Z" fill="#2f5a86"/><path d="M276 597l66 -10" stroke="#f6ecd4" stroke-width="4"/>`)

const DRAWINGS = [lamp, room, vessels, dunes, paper, stair, fruit, shore]

const IMAGES: GalleryImage[] = [
  { src: DRAWINGS[0], alt: "A dome lamp and a closed book on a green cloth", width: 800, height: 640 },
  { src: DRAWINGS[1], alt: "An arched window lighting a room with a chair, a plant and two shelves", width: 600, height: 800 },
  { src: DRAWINGS[2], alt: "Three vessels and dry stems casting a long shadow", width: 600, height: 800 },
  { src: DRAWINGS[3], alt: "Desert dunes under a low sun", width: 600, height: 800 },
  { src: DRAWINGS[4], alt: "Coloured paper shapes laid over one another", width: 600, height: 800 },
  { src: DRAWINGS[5], alt: "A terracotta stair under an arch open to the sky", width: 600, height: 800 },
  { src: DRAWINGS[6], alt: "Oranges on a plate on a blue cloth", width: 600, height: 800 },
  { src: DRAWINGS[7], alt: "A white house above the sea with a striped umbrella", width: 800, height: 640 },
]

export { GalleryAuthScreen, type GalleryAuthActions, type GalleryAuthStep, type GalleryImage, type InterestGroup }
