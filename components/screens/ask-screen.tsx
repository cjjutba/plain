"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { ChatComposer, type Message, type Model } from "@/components/blocks/chat-composer"
import { followLink, type ActionError } from "@/lib/block-utils"

type RecentChat = {
  id: string
  title: string
  href: string
  /** Already worded for the reader: "2h ago", "Dec 18". */
  time: string
}

/*
 * Where a chat with an assistant starts: a box to write in, a few prompts,
 * and the chats from before. Sending is the moment to make a chat and go to
 * its page, which is Chat screen.
 */
function AskScreen({
  title = "Ask about your workspace",
  description,
  prompts,
  models,
  recent = [],
  busy = false,
  onSend,
  onNavigate,
  onSearch,
  shell,
}: {
  title?: React.ReactNode
  /** Say what the assistant can see and do. */
  description?: React.ReactNode
  /** Things to start with. A press fills the box and does not send. */
  prompts?: string[]
  /** The models to pick from. Without any there is no menu. */
  models?: Model[]
  /** Newest first. */
  recent?: RecentChat[]
  /** The chat is being made. */
  busy?: boolean
  /** Make the chat and go to its page. If it throws or answers `{ error }`, the message goes back in the box. */
  onSend: (message: Message) => Promise<void | ActionError> | void | ActionError
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  return (
    <AppShell title="Ask" current="/ask" onNavigate={onNavigate} onSearch={onSearch} {...shell}>
      <div className="mx-auto w-full max-w-[680px] pt-[min(14vh,120px)] pb-6">
        <h2 className="text-center text-[26px] leading-tight font-semibold tracking-[-0.025em] text-balance">{title}</h2>
        {description && <p className="mx-auto mt-2.5 max-w-[52ch] text-center leading-relaxed text-pretty text-ink-2">{description}</p>}

        <ChatComposer className="mt-8" prompts={prompts} models={models} busy={busy} onSend={onSend} />

        {recent.length > 0 && (
          <section aria-labelledby="recent-chats" className="mt-12">
            <h3 id="recent-chats" className="px-3 text-[13px] font-medium text-ink-2">
              Recent
            </h3>
            <ul className="mt-2">
              {recent.map((chat) => (
                <li key={chat.id} className="border-b border-line-soft last:border-0">
                  <a
                    href={chat.href}
                    onClick={(event) => followLink(event, chat.href, onNavigate)}
                    className="flex min-h-(--row) items-center gap-4 rounded-lg px-3 transition-colors duration-(--motion-fast) hover:bg-hover focus-ring"
                  >
                    <span className="min-w-0 flex-1 truncate">{chat.title}</span>
                    <span className="shrink-0 text-[13px] text-ink-2">{chat.time}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </AppShell>
  )
}

export { AskScreen, type RecentChat }
