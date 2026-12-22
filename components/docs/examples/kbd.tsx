"use client"


import { SearchIcon } from "@/components/icons/search"
import { SendIcon } from "@/components/icons/send"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export function ShortcutList() {
  const shortcuts = [
    { label: "Search", keys: ["⌘", "K"] },
    { label: "New issue", keys: ["C"] },
    { label: "Go to inbox", keys: ["G", "then", "I"] },
    { label: "Toggle sidebar", keys: ["⌘", "B"] },
  ]

  return (
    <ul className="w-full max-w-sm divide-y divide-line-soft rounded-card border border-line bg-surface px-4 shadow-card">
      {shortcuts.map((shortcut) => (
        <li key={shortcut.label} className="flex h-row items-center justify-between gap-3">
          <span>{shortcut.label}</span>
          <KbdGroup>
            {shortcut.keys.map((key) =>
              key === "then" ? (
                <span key={key} className="px-0.5 text-[12px] text-ink-3">
                  then
                </span>
              ) : (
                <Kbd key={key}>{key}</Kbd>
              )
            )}
          </KbdGroup>
        </li>
      ))}
    </ul>
  )
}

export function InsideButtons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" aria-keyshortcuts="Meta+K">
        <SearchIcon />
        Search
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <Button aria-keyshortcuts="Meta+Enter">
        <SendIcon />
        Send
        <KbdGroup>
          <Kbd className="bg-page/20 text-page">⌘</Kbd>
          <Kbd className="bg-page/20 text-page">↵</Kbd>
        </KbdGroup>
      </Button>
    </div>
  )
}

export function FieldHint() {
  return (
    <div className="w-full max-w-sm">
      <Input aria-label="Reply" placeholder="Reply to Ana Costa" aria-describedby="reply-hint" />
      <p id="reply-hint" className="mt-2 text-[13px] text-ink-2">
        Press <Kbd>↵</Kbd> to send and{" "}
        <KbdGroup>
          <Kbd>⇧</Kbd>
          <Kbd>↵</Kbd>
        </KbdGroup>{" "}
        for a new line.
      </p>
    </div>
  )
}
