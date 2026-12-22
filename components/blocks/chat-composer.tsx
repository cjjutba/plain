"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { FileIcon } from "@/components/icons/file"
import { PaperclipIcon } from "@/components/icons/paperclip"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Model = { id: string; name: string; hint: string }
type Message = { text: string; files: File[]; model: string }

/* Sample data. Replace both with your own. */
const MODELS: Model[] = [
  { id: "fast", name: "Fast", hint: "Short answers, right away" },
  { id: "balanced", name: "Balanced", hint: "Good for most work" },
  { id: "deep", name: "Deep", hint: "Takes longer on hard problems" },
]
const PROMPTS = ["Summarise this week", "Draft a release note", "Find overdue issues"]

const MAX_FILES = 5
const MAX_SIZE = 10 * 1024 * 1024

/*
 * Where someone writes to an assistant: text, files, a model and a few
 * prompts to start from. Files can be picked, pasted or dropped. While a
 * reply comes in, the send button stops it and typing still works.
 */
function ChatComposer({
  onSend,
  onStop,
  busy = false,
  models = MODELS,
  defaultModel = models[0]?.id ?? "",
  prompts = PROMPTS,
  placeholder = "Ask anything",
  className,
}: {
  onSend: (message: Message) => void
  onStop?: () => void
  /** A reply is on its way. */
  busy?: boolean
  models?: Model[]
  defaultModel?: string
  /** Shown while the box is empty. Pass [] once the chat has started. */
  prompts?: string[]
  placeholder?: string
  className?: string
}) {
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState<{ id: string; file: File }[]>([])
  const [model, setModel] = React.useState(defaultModel)
  const [problem, setProblem] = React.useState("")
  const [over, setOver] = React.useState(false)
  const picker = React.useRef<HTMLInputElement>(null)
  const input = React.useRef<HTMLTextAreaElement>(null)
  const count = React.useRef(0)

  function add(list: FileList | null) {
    const picked = Array.from(list ?? [])
    if (picked.length === 0) return
    const fits = picked.filter((file) => file.size <= MAX_SIZE)
    const room = fits.slice(0, MAX_FILES - files.length)
    const next = room.map((file) => ({ id: String(count.current++), file }))
    setFiles((all) => [...all, ...next])
    setProblem(
      fits.length < picked.length
        ? "A file can be up to 10 MB."
        : room.length < fits.length
          ? `A message can have up to ${MAX_FILES} files.`
          : ""
    )
    input.current?.focus()
  }

  return (
    <div className={cn("grid min-w-0 grid-cols-1 gap-3 text-[length:var(--fs-ui)]", className)}>
      <Composer
        value={text}
        onValueChange={setText}
        busy={busy}
        onStop={onStop}
        allowEmpty={files.length > 0}
        onSend={(sent) => {
          onSend({ text: sent, files: files.map((f) => f.file), model })
          setFiles([])
          setProblem("")
        }}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          setOver(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false)
        }}
        onDrop={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          setOver(false)
          add(event.dataTransfer.files)
        }}
        className={cn(over && "border-ink")}
      >
        {files.length > 0 && (
          <ul aria-label="Attached files" className="mb-1 flex flex-wrap gap-1.5">
            {files.map(({ id, file }) => (
              <li
                key={id}
                className="flex max-w-full items-center gap-2 rounded-full bg-fill py-1 pr-1 pl-3 text-[13px] animate-in fade-in-0 duration-(--motion-base)"
              >
                <FileIcon className="size-3.5 shrink-0 text-ink-2" />
                <span className="max-w-44 truncate font-mono text-[12px]">{file.name}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => {
                    setFiles((all) => all.filter((f) => f.id !== id))
                    setProblem("")
                  }}
                >
                  <XIcon />
                </Button>
              </li>
            ))}
          </ul>
        )}

        <ComposerInput
          ref={input}
          placeholder={placeholder}
          aria-label="Message"
          onPaste={(event) => {
            if (event.clipboardData.files.length === 0) return
            event.preventDefault()
            add(event.clipboardData.files)
          }}
        />

        <ComposerBar>
          <input
            ref={picker}
            type="file"
            multiple
            hidden
            onChange={(event) => {
              add(event.target.files)
              /* So the same file can be picked again after it is removed. */
              event.target.value = ""
            }}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-md"
            aria-label="Attach files"
            onClick={() => picker.current?.click()}
          >
            <PaperclipIcon />
          </Button>
          {models.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="ghost">
                  <span className="sr-only">Model: </span>
                  {models.find((m) => m.id === model)?.name}
                  <ChevronDownIcon className="text-ink-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-60">
                {models.map((m) => (
                  <DropdownMenuItem key={m.id} onSelect={() => setModel(m.id)} className="h-auto! items-start py-2">
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="block font-medium">{m.name}</span>
                      <span className="block text-[13px] text-ink-2">{m.hint}</span>
                    </span>
                    {m.id === model && <CheckIcon play="mount" aria-label="Selected" className="mt-0.5" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <ComposerSend />
        </ComposerBar>
      </Composer>

      <p role="status" className="px-3 text-[13px] text-danger-ink empty:hidden">
        {problem}
      </p>

      {prompts.length > 0 && text === "" && files.length === 0 && !busy && (
        <div className="flex flex-wrap justify-center gap-2">
          {prompts.map((prompt) => (
            <Button
              key={prompt}
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setText(prompt)
                input.current?.focus()
              }}
            >
              {prompt}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

export { ChatComposer, type Message, type Model }
