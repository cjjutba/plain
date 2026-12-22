"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { ChatComposer, type Message, type Model } from "@/components/blocks/chat-composer"

type RecentChat = {
  id: string
  title: string
  href: string
  /** Already worded for the reader: "2h ago", "Dec 18". */
  time: string
}

/* Sample data. Pass your own through the props. */
const PROMPTS = ["Which invoices are overdue?", "Summarise this week", "Draft a release note"]
const RECENT: RecentChat[] = [
  { id: "1", title: "Northwind has not paid INV-0040", href: "/ask/1", time: "2h ago" },
  { id: "2", title: "What changed in the billing API", href: "/ask/2", time: "Yesterday" },
  { id: "3", title: "Release note for the CSV import", href: "/ask/3", time: "Dec 18" },
  { id: "4", title: "Who works on the audit log", href: "/ask/4", time: "Dec 16" },
]

/*
 * Where a chat with an assistant starts: a box to write in, a few prompts,
 * and the chats from before. Sending is the moment to make a chat and go to
 * its page, which is Chat screen.
 */
function AskScreen({
  title = "Ask about your workspace",
  description = "It reads your issues, invoices and files, and asks before it changes anything.",
  prompts = PROMPTS,
  models,
  recent = RECENT,
  busy = false,
  onSend,
  onNavigate,
  onSearch,
  shell,
}: {
  title?: React.ReactNode
  /** Say what the assistant can see and do. */
  description?: React.ReactNode
  prompts?: string[]
  /** The models to pick from. Pass [] to hide the menu. */
  models?: Model[]
  /** Newest first. */
  recent?: RecentChat[]
  /** The chat is being made. */
  busy?: boolean
  onSend: (message: Message) => void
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
                    onClick={(event) => {
                      /* Leave new tab and new window clicks to the browser. */
                      if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
                      event.preventDefault()
                      onNavigate(chat.href)
                    }}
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
