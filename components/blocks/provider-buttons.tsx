"use client"

import * as React from "react"

import { ask, useBusy, type Answer } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { CheckIcon } from "@/components/icons/check"
import { KeyIcon } from "@/components/icons/key"
import { MailIcon } from "@/components/icons/mail"
import { ShieldIcon } from "@/components/icons/shield"
import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

type Provider = "google" | "apple" | "microsoft" | "github" | "gitlab" | "bitbucket" | "chatgpt" | "passkey" | "sso" | "email"

const PROVIDERS: Record<Provider, { name: string; words?: string; icon: React.ReactNode }> = {
  google: { name: "Google", icon: <GoogleLogo /> },
  apple: { name: "Apple", icon: <AppleLogo /> },
  microsoft: { name: "Microsoft", icon: <MicrosoftLogo /> },
  github: { name: "GitHub", icon: <GitHubLogo /> },
  gitlab: { name: "GitLab", icon: <GitLabLogo /> },
  bitbucket: { name: "Bitbucket", icon: <BitbucketLogo /> },
  chatgpt: { name: "ChatGPT", icon: <ChatGPTLogo /> },
  passkey: { name: "Passkey", words: "a passkey", icon: <KeyIcon /> },
  sso: { name: "SSO", icon: <ShieldIcon /> },
  email: { name: "Email", words: "email", icon: <MailIcon /> },
}

/* What does not fill the last row shares it. */
const ROW = {
  2: "grid-cols-2 [&>*:last-child:nth-child(odd)]:col-span-2",
  3: "grid-cols-6 *:col-span-2 [&>*:nth-child(3n+1):last-child]:col-span-6 [&>*:nth-child(3n+1):nth-last-child(2)]:col-span-3 [&>*:nth-child(3n+2):last-child]:col-span-3",
}

/*
 * The other ways in, one button each. "stack" writes the whole sentence and
 * "row" puts two or three short ones side by side. The button that was pressed spins,
 * the rest wait, and a message shows under them when it fails. After it worked
 * they stay locked while the next page loads. The pressed one is aria-disabled
 * and not disabled, because a disabled button loses the keyboard focus.
 */
function ProviderButtons({
  providers = ["google", "github"],
  onProvider,
  layout = "stack",
  verb = "Continue with",
  columns = 2,
  disabled = false,
  onPendingChange,
  className,
  buttonClassName,
}: {
  /** Which ones, in order. */
  providers?: Provider[]
  /** Return nothing when it worked, or the message to show. */
  onProvider: (provider: Provider) => Promise<Answer> | Answer
  layout?: "stack" | "row"
  /** What comes before the name in the whole sentence. */
  verb?: string
  /** How many side by side, in a row. */
  columns?: keyof typeof ROW
  /** Set it while the form beside them is busy. */
  disabled?: boolean
  /** Called with true when one starts, and with false when they can be pressed again, so the form beside them can wait. */
  onPendingChange?: (pending: boolean) => void
  className?: string
  /** For every button, on a page with a look of its own. */
  buttonClassName?: string
}) {
  const { busy, start, finish, fail } = useBusy()
  /* The one that was pressed last. */
  const [chosen, setChosen] = React.useState<Provider | null>(null)
  const [error, setError] = React.useState("")

  /* Said from here, so the form beside them unlocks too when the lock after a success runs out. */
  const locked = busy !== null
  const told = React.useRef(false)
  const tell = React.useRef(onPendingChange)
  React.useEffect(() => {
    tell.current = onPendingChange
  })
  React.useEffect(() => {
    if (told.current === locked) return
    told.current = locked
    tell.current?.(locked)
  }, [locked])
  /* A step that leaves takes these buttons with it, and the form beside them must not wait for ever. */
  React.useEffect(
    () => () => {
      if (told.current) tell.current?.(false)
      told.current = false
    },
    []
  )

  const off = disabled || locked

  async function choose(provider: Provider) {
    if (off) return
    setChosen(provider)
    start("send")
    setError("")
    const message = await ask(() => onProvider(provider), "Something went wrong. Try again.")
    if (!message) return finish()
    setError(message)
    fail()
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <div className={cn("grid gap-2", layout === "row" && ROW[columns])}>
        {providers.map((id) => {
          const provider = PROVIDERS[id]
          const label = `${verb} ${provider.words ?? provider.name}`
          return (
            <Button
              key={id}
              type="button"
              variant="outline"
              size="lg"
              className={buttonClassName}
              aria-label={label}
              disabled={off && chosen !== id}
              aria-disabled={(off && chosen === id) || undefined}
              onClick={() => choose(id)}
            >
              {busy && chosen === id ? busy === "done" ? <CheckIcon aria-hidden play="mount" /> : <Spinner /> : provider.icon}
              {layout === "row" ? provider.name : label}
            </Button>
          )
        })}
      </div>
      <FieldError className="text-center">{error}</FieldError>
    </div>
  )
}

/** The line between the providers and the form. */
function OrDivider({ children = "or", className }: { children?: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-[13px] text-ink-2 before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line",
        className
      )}
    >
      {children}
    </div>
  )
}

/* The logos keep their own colours, as each brand asks. */
function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  )
}

function MicrosoftLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
      <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
      <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
      <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
    </svg>
  )
}

function GitHubLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function GitLabLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#FC6D26" d="m23.6 9.593-.033-.086L20.3.98a.851.851 0 0 0-.336-.405.875.875 0 0 0-1 .054.875.875 0 0 0-.29.44L16.47 7.818H7.537L5.332 1.07a.857.857 0 0 0-.29-.441.875.875 0 0 0-1-.054.859.859 0 0 0-.336.405L.433 9.502l-.032.086a6.066 6.066 0 0 0 2.012 7.01l.011.009.03.021 4.977 3.727 2.462 1.863 1.5 1.132a1.009 1.009 0 0 0 1.22 0l1.499-1.132 2.461-1.863 5.007-3.75.013-.01a6.068 6.068 0 0 0 2.007-7.002z" />
    </svg>
  )
}

function BitbucketLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill="#2684FF" d="M.778 1.213a.768.768 0 0 0-.768.892l3.263 19.81c.084.5.515.868 1.022.873H19.95a.772.772 0 0 0 .77-.646l3.27-20.03a.768.768 0 0 0-.768-.891zM14.52 15.53H9.522L8.17 8.466h7.561z" />
    </svg>
  )
}

function ChatGPTLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  )
}

export { OrDivider, ProviderButtons, type Provider }
