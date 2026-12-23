"use client"

import { useState } from "react"

import { LoaderIcon } from "@/components/icons/loader"
import { Button } from "@/components/ui/button"
import { FileUpload } from "@/components/ui/file-upload"

export function LogoUpload() {
  const [logo, setLogo] = useState<File | undefined>()

  return (
    <div className="grid w-full max-w-sm gap-3">
      <FileUpload
        accept="image/png,image/svg+xml"
        maxSize={1024 * 1024}
        title="Upload your logo"
        hint="PNG or SVG, up to 1 MB"
        onValueChange={(files) => setLogo(files[0])}
      />
      <Button disabled={!logo} className="justify-self-start">
        Save logo
      </Button>
    </div>
  )
}

export function AttachToTicket() {
  const [files, setFiles] = useState<File[]>([])
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(0)

  function send() {
    const body = new FormData()
    files.forEach((file) => body.append("attachments", file))
    setSending(true)
    // A real app posts body to its own route. This one waits and counts.
    setTimeout(() => {
      setSending(false)
      setSent(body.getAll("attachments").length)
      setFiles([])
    }, 1200)
  }

  return (
    <div className="grid w-full max-w-sm gap-3">
      <FileUpload
        multiple
        maxSize={10 * 1024 * 1024}
        title="Drop screenshots or logs"
        hint="Any file, up to 10 MB each"
        value={files}
        onValueChange={(next) => {
          setFiles(next)
          setSent(0)
        }}
      />
      <Button onClick={send} disabled={files.length === 0 || sending} className="justify-self-start">
        {sending && <LoaderIcon play="none" className="animate-spin motion-reduce:animate-none" />}
        {sending ? "Sending" : "Attach to ticket"}
      </Button>
      {sent > 0 && (
        <p role="status" className="text-[13px] text-ok-ink">
          {sent} {sent === 1 ? "file" : "files"} attached to INC-482.
        </p>
      )}
    </div>
  )
}

export function LockedUpload() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <FileUpload disabled title="Uploads are off on the Free plan" hint="Upgrade to attach files to issues" />
      <Button variant="outline" className="justify-self-start">
        See plans
      </Button>
    </div>
  )
}
