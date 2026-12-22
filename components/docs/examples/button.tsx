"use client"

import { useState } from "react"
import Link from "next/link"

import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { LoaderIcon } from "@/components/icons/loader"
import { PlusIcon } from "@/components/icons/plus"
import { SlidersIcon } from "@/components/icons/sliders"
import { TrashIcon } from "@/components/icons/trash"
import { Button } from "@/components/ui/button"

export function Variants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>Save changes</Button>
      <Button variant="secondary">Filter</Button>
      <Button variant="outline">Export</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Learn more</Button>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="xs" variant="secondary">Extra small</Button>
      <Button size="sm" variant="secondary">Small</Button>
      <Button variant="secondary">Default</Button>
      <Button size="md" variant="secondary">Medium</Button>
      <Button size="lg" variant="secondary">Large</Button>
      <Button size="icon" variant="ghost" aria-label="Settings">
        <SlidersIcon />
      </Button>
    </div>
  )
}

export function WithIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>
        <PlusIcon />
        New issue
      </Button>
      <Button variant="outline" asChild>
        <Link href="/components">
          Browse components
          <ArrowRightIcon />
        </Link>
      </Button>
      <Button variant="destructive">
        <TrashIcon />
        Delete project
      </Button>
    </div>
  )
}

export function Loading() {
  const [saving, setSaving] = useState(false)

  function save() {
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }

  return (
    <Button onClick={save} disabled={saving} className="min-w-28">
      {saving && <LoaderIcon play="none" className="animate-spin motion-reduce:animate-none" />}
      {saving ? "Saving" : "Save changes"}
    </Button>
  )
}
