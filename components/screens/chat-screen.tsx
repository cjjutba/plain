"use client"

import * as React from "react"

import { AgentSteps, type AgentStep } from "@/components/blocks/agent-steps"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { ApprovalCard, type Decision } from "@/components/blocks/approval-card"
import { ChatComposer, type Message, type Model } from "@/components/blocks/chat-composer"
import { ChatThread, type ChatMessage } from "@/components/blocks/chat-thread"
import { followLink, type ActionError } from "@/lib/block-utils"
import { SquarePenIcon } from "@/components/icons/square-pen"
import { Button } from "@/components/ui/button"

type Turn = {
  id: string
  role: "user" | "assistant"
  text: string
  /** What came with the message. The files of the composer fit as they are. */
  files?: { name: string }[]
  /** What the agent did before it answered. */
  steps?: AgentStep[]
  /** How long the steps took, once they are done. */
  seconds?: number
  /** Something to allow or turn down, under the text. Save the answer as its `decision`. */
  approval?: Omit<React.ComponentProps<typeof ApprovalCard>, "onDecide" | "className">
}

/*
 * One chat with an agent. Its steps fold to a line above the answer, and it
 * stops at a card before it does something. You keep the turns: add one when
 * someone sends, and grow the last one as the reply comes in.
 */
function ChatScreen({
  title = "Chat",
  turns = [],
  busy = false,
  error,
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
  /** Why the last reply did not come, for the reader. It shows at the end, with onRetry as its button. */
  error?: React.ReactNode
  /** The models to pick from. Without any there is no menu. */
  models?: Model[]
  /** Send it. If it throws or answers `{ error }`, the message goes back in the box. For a reply that failed later, set `error`. */
  onSend: (message: Message) => Promise<void | ActionError> | void | ActionError
  onStop?: () => void
  /** Ask for the last reply again. Leave out to hide the button. */
  onRetry?: () => void
  /** Save the answer to a card, by the id of its turn. If it throws or answers `{ error }`, the card stays open and says so. Without it the cards have no buttons. */
  onDecide?: (turn: string, decision: Decision, always: boolean) => Promise<void | ActionError> | void | ActionError
  /** Turn a reply into markup, for example with your markdown renderer. */
  renderText?: (text: string) => React.ReactNode
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  /* A card comes after the text of its turn, so it gets a place of its own in the thread. */
  const messages = turns.flatMap<ChatMessage>(({ id, role, text, files, steps, seconds, approval }) => [
    { id, role, text, files, before: steps && <AgentSteps steps={steps} seconds={seconds} /> },
    ...(approval
      ? [{ id: `${id}-approval`, role, text: "", before: <ApprovalCard {...approval} onDecide={onDecide && ((decision, always) => onDecide(id, decision, always))} /> }]
      : []),
  ])

  return (
    <AppShell
      flush
      title={title}
      current="/ask"
      onNavigate={onNavigate}
      onSearch={onSearch}
      {...shell}
      actions={
        <Button asChild variant="outline">
          <a
            href="/ask"
            aria-label="New chat"
            onClick={(event) => followLink(event, "/ask", onNavigate)}
          >
            <SquarePenIcon />
            <span className="max-sm:hidden">New chat</span>
          </a>
        </Button>
      }
    >
      <ChatThread messages={messages} busy={busy} error={error} onRetry={onRetry} renderText={renderText}>
        <ChatComposer prompts={[]} placeholder="Reply" models={models} busy={busy} onSend={onSend} onStop={onStop} />
      </ChatThread>
    </AppShell>
  )
}

export { ChatScreen, type Turn }
