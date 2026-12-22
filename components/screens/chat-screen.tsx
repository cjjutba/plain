"use client"

import * as React from "react"

import { AgentSteps, type AgentStep } from "@/components/blocks/agent-steps"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { ApprovalCard, type Decision } from "@/components/blocks/approval-card"
import { ChatComposer, type Message, type Model } from "@/components/blocks/chat-composer"
import { ChatThread, type ChatMessage } from "@/components/blocks/chat-thread"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { Button } from "@/components/ui/button"

type Turn = {
  id: string
  role: "user" | "assistant"
  text: string
  /** What the agent did before it answered. */
  steps?: AgentStep[]
  /** How long the steps took, once they are done. */
  seconds?: number
  /** Something to allow or turn down, under the text. Save the answer as `decision`. */
  approval?: Omit<React.ComponentProps<typeof ApprovalCard>, "onDecide" | "className">
}

/* Sample data. Pass your own through `turns`. */
const TURNS: Turn[] = [
  { id: "1", role: "user", text: "Northwind has not paid INV-0040. What happened?" },
  {
    id: "2",
    role: "assistant",
    steps: [
      { id: "1", title: "Searched invoices", note: "customer:northwind", state: "done", output: "INV-0040  $36  due Dec 10  overdue\nINV-0036  $36  due Nov 10  paid" },
      { id: "2", title: "Read the payment log", note: "INV-0040", state: "done", output: "Dec 10 09:02  charge failed: card_declined\nDec 13 09:02  charge failed: card_declined" },
    ],
    seconds: 6,
    text: "Their card was declined on December 10, and again on December 13. The invoice is 12 days late, at $36.\n\nThe card on file expired in November, so a third try will fail too. They need to add a new one.",
  },
  { id: "3", role: "user", text: "Ask them for a new card." },
  {
    id: "4",
    role: "assistant",
    text: "I wrote an email to Sam, who owns their account. It says the payment did not go through and links to the billing page.",
    approval: {
      title: "Send this email?",
      description: "It goes out from billing@acme.dev right away.",
      details: [
        { label: "To", value: "sam@northwind.dev" },
        { label: "Subject", value: "Your card for INV-0040 was declined" },
      ],
      allowLabel: "Send email",
      denyLabel: "Don't send",
    },
  },
]

/*
 * One chat with an agent. Its steps fold to a line above the answer, and it
 * stops at a card before it does something. You keep the turns: add one when
 * someone sends, and grow the last one as the reply comes in.
 */
function ChatScreen({
  title = "Northwind has not paid INV-0040",
  turns = TURNS,
  busy = false,
  models,
  onSend,
  onStop,
  onRetry,
  onDecide,
  renderText,
  onNavigate,
  onSearch,
  shell,
}: {
  /** The name of the chat, in the bar. */
  title?: React.ReactNode
  /** Oldest first. */
  turns?: Turn[]
  /** A reply is on its way. */
  busy?: boolean
  /** The models to pick from. Pass [] to hide the menu. */
  models?: Model[]
  onSend: (message: Message) => void
  onStop?: () => void
  /** Ask for the last reply again. Leave out to hide the button. */
  onRetry?: () => void
  /** Called with the turn's id and the answer. If it throws, the card stays open and says so. */
  onDecide?: (turn: string, decision: Decision, always: boolean) => Promise<void> | void
  /** Turn a reply into markup, for example with your markdown renderer. */
  renderText?: (text: string) => React.ReactNode
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  /* A card comes after the text of its turn, so it gets a place of its own in the thread. */
  const messages = turns.flatMap<ChatMessage>(({ id, role, text, steps, seconds, approval }) => [
    { id, role, text, before: steps && <AgentSteps steps={steps} seconds={seconds} /> },
    ...(approval
      ? [{ id: `${id}-approval`, role, text: "", before: <ApprovalCard {...approval} onDecide={(decision, always) => onDecide?.(id, decision, always)} /> }]
      : []),
  ])

  return (
    <AppShell
      flush
      title={title}
      current="/ask"
      onNavigate={onNavigate}
      onSearch={onSearch} {...shell}
      actions={
        <Button asChild variant="outline">
          <a
            href="/ask"
            aria-label="New chat"
            onClick={(event) => {
              /* Leave new tab and new window clicks to the browser. */
              if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
              event.preventDefault()
              onNavigate("/ask")
            }}
          >
            <SquarePenIcon />
            <span className="max-sm:hidden">New chat</span>
          </a>
        </Button>
      }
    >
      <ChatThread messages={messages} busy={busy} onRetry={onRetry} renderText={renderText}>
        <ChatComposer prompts={[]} placeholder="Reply" models={models} busy={busy} onSend={onSend} onStop={onStop} />
      </ChatThread>
    </AppShell>
  )
}

export { ChatScreen, TURNS, type Turn }
