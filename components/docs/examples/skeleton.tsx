"use client"

import { useState } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function CardPlaceholder() {
  return (
    <Card className="w-full max-w-sm" role="status">
      <span className="sr-only">Loading your plan</span>
      <CardHeader>
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3.5 w-52" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-28" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-control w-28 rounded-pill" />
        <Skeleton className="h-control w-20 rounded-pill" />
      </CardFooter>
    </Card>
  )
}

export function RowsLoading() {
  const widths = ["w-36", "w-28", "w-40", "w-32"]

  return (
    <div role="status" className="w-full max-w-md divide-y divide-line rounded-card border border-line bg-surface shadow-card">
      <span className="sr-only">Loading invoices</span>
      {widths.map((width) => (
        <div key={width} className="flex h-row items-center gap-3 px-4">
          <Skeleton className="h-3 w-16" />
          <Skeleton className={`mr-auto h-3.5 ${width}`} />
          <Skeleton className="h-6 w-16 rounded-pill" />
        </div>
      ))}
    </div>
  )
}

export function LoadedSwap() {
  const [loading, setLoading] = useState(false)

  function reload() {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div className="grid w-full max-w-xs gap-4 text-[length:var(--fs-ui)]">
      <p role="status" className="sr-only">
        {loading ? "Loading profile" : ""}
      </p>
      <div className="flex items-center gap-3" aria-busy={loading}>
        {loading ? (
          <>
            <Skeleton className="size-10 rounded-full" />
            <div className="grid gap-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3.5 w-44" />
            </div>
          </>
        ) : (
          <>
            <Avatar size="lg">
              <AvatarFallback>JR</AvatarFallback>
            </Avatar>
            <div className="grid leading-snug">
              <span className="font-medium">Jo Rivera</span>
              <span className="text-ink-2">Product designer, Acme Studio</span>
            </div>
          </>
        )}
      </div>
      <Button variant="outline" size="sm" className="justify-self-start" onClick={reload} disabled={loading}>
        Reload profile
      </Button>
    </div>
  )
}
