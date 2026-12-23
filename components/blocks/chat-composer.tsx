"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { FileIcon } from "@/components/icons/file"
import { PaperclipIcon } from "@/components/icons/paperclip"
import { XIcon } from "@/components/icons/x"
import { attempt, type ActionError } from "@/lib/block-utils"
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

const MAX_FILES = 5
const MAX_SIZE = 10 * 1024 * 1024

/*
 * Where someone writes to an assistant: text, files, a model and a few
 * prompts to start from. Files can be picked, pasted or dropped. While a
 * reply comes in, the send button stops it and typing still works. The box
 * clears at once, and a message that did not get through comes back to it.
 */
function ChatComposer({
  onSend,
  onStop,
  busy = false,
  models = [],
  defaultModel,
  prompts = [],
  placeholder = "Ask anything",
  className,
}: {
  /** Send it. If it throws or answers `{ error }`, the text and the files go back in the box. */
  onSend: (message: Message) => Promise<void | ActionError> | void | ActionError
  onStop?: () => void
  /** A reply is on its way. */
  busy?: boolean
  /** The models to pick from. Without any there is no menu. */
  models?: Model[]
  /** The first one, unless you say which. */
  defaultModel?: string
  /** Shown while the box is empty. Pass [] once the chat has started. */
  prompts?: string[]
  placeholder?: string
  className?: string
}) {
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState<{ id: string; file: File }[]>([])
  const [chosen, setChosen] = React.useState<string>()
  const [problem, setProblem] = React.useState("")
  const [over, setOver] = React.useState(false)
  const picker = React.useRef<HTMLInputElement>(null)
  const input = React.useRef<HTMLTextAreaElement>(null)
  const count = React.useRef(0)
  /* What is attached now, for a send that fails a while later. */
  const attached = React.useRef(files)
  React.useLayoutEffect(() => {
    attached.current = files
  })
  /* The send that is on its way. Stopping it on purpose is not a failure. */
  const sending = React.useRef<{ stopped: boolean }>(null)
  /* Worked out each time, so models that load later still have one selected. */
  const model = models.find((m) => m.id === chosen) ?? models.find((m) => m.id === defaultModel) ?? models.at(0)

  function add(list: FileList | null) {
    const picked = Array.from(list ?? [])
    if (picked.length === 0) return
    const fits = picked.filter((file) => file.size <= MAX_SIZE)
    const room = fits.slice(0, Math.max(0, MAX_FILES - files.length))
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

  async function send(sent: string) {
    const kept = files
    const mine = { stopped: false }
    sending.current = mine
    setFiles([])
    setProblem("")
    const message = { text: sent, files: kept.map((f) => f.file), model: model?.id ?? defaultModel ?? "" }
    const done = await attempt(() => onSend(message), "It was not sent. Your message is back in the box, so try again.")
    if (done.ok || mine.stopped) return
    /* What was typed in the meantime stays, under what comes back. */
    setText((now) => [sent, now].filter((part) => part.trim()).join("\n\n"))
    const all = [...kept, ...attached.current]
    setFiles(all.slice(0, MAX_FILES))
    setProblem(all.length > MAX_FILES ? `${done.message} A message can have up to ${MAX_FILES} files, so the last ${all.length - MAX_FILES} you added are not in it.` : done.message)
  }

  return (
    <div className={cn("grid min-w-0 grid-cols-1 gap-3 text-[length:var(--fs-ui)]", className)}>
      <Composer
        value={text}
        onValueChange={setText}
        busy={busy}
        onStop={
          onStop &&
          (() => {
            if (sending.current) sending.current.stopped = true
            onStop()
          })
        }
        allowEmpty={files.length > 0}
        onSend={send}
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
                className="flex max-w-full items-center gap-2 rounded-full bg-fill py-1 pe-1 ps-3 text-[13px] animate-in fade-in-0 duration-(--motion-base)"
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
                  {model?.name}
                  <ChevronDownIcon className="text-ink-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-60">
                {models.map((m) => (
                  <DropdownMenuItem key={m.id} onSelect={() => setChosen(m.id)} className="h-auto! items-start py-2">
                    <span className="min-w-0 flex-1 leading-snug">
                      <span className="block font-medium">{m.name}</span>
                      <span className="block text-[13px] text-ink-2">{m.hint}</span>
                    </span>
                    {m.id === model?.id && <CheckIcon play="mount" aria-label="Selected" className="mt-0.5" />}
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
