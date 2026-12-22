"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function Groups() {
  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="groups-zone">Time zone</Label>
      <Select defaultValue="manila">
        <SelectTrigger id="groups-zone" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="amsterdam">Amsterdam</SelectItem>
            <SelectItem value="london">London</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Americas</SelectLabel>
            <SelectItem value="new-york">New York</SelectItem>
            <SelectItem value="los-angeles">Los Angeles</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Asia</SelectLabel>
            <SelectItem value="manila">Manila</SelectItem>
            <SelectItem value="tokyo">Tokyo</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

export function Controlled() {
  const people = [
    ["maya", "Maya Chen"],
    ["sam", "Sam Okafor"],
    ["lena", "Lena Petrov"],
  ]
  const [assignee, setAssignee] = useState("")
  const name = people.find(([value]) => value === assignee)?.[1]

  return (
    <div className="grid w-full max-w-sm gap-1.5">
      <Label htmlFor="controlled-assignee">Assignee</Label>
      <div className="flex gap-2">
        <Select value={assignee} onValueChange={setAssignee}>
          <SelectTrigger id="controlled-assignee" className="flex-1">
            <SelectValue placeholder="Choose a person" />
          </SelectTrigger>
          <SelectContent>
            {people.map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="ghost" onClick={() => setAssignee("")} disabled={!assignee}>
          Clear
        </Button>
      </div>
      <p className="text-[13px] text-ink-2">{name ? `${name} gets the notification.` : "Nobody is assigned."}</p>
    </div>
  )
}

export function SizesAndDisabled() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="sizes-range">Date range</Label>
        <Select defaultValue="30">
          <SelectTrigger id="sizes-range" size="sm" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="sizes-cycle">Billing cycle</Label>
        <Select defaultValue="monthly">
          <SelectTrigger id="sizes-cycle" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="yearly">Yearly</SelectItem>
            <SelectItem value="custom" disabled>
              Custom, contact sales
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="sizes-owner">Owner</Label>
        <Select defaultValue="maya" disabled>
          <SelectTrigger id="sizes-owner" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="maya">Maya Chen</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

export function Invalid() {
  const [region, setRegion] = useState("")
  const error = region ? "" : "Choose where your data is stored."

  return (
    <Field invalid={Boolean(error)} className="w-full max-w-sm">
      <FieldLabel htmlFor="invalid-region">Data region</FieldLabel>
      <Select value={region} onValueChange={setRegion}>
        <SelectTrigger
          id="invalid-region"
          className="w-full"
          aria-invalid={Boolean(error)}
          aria-describedby="invalid-region-error"
        >
          <SelectValue placeholder="Choose a region" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="eu">European Union</SelectItem>
          <SelectItem value="us">United States</SelectItem>
          <SelectItem value="ap">Asia Pacific</SelectItem>
        </SelectContent>
      </Select>
      <FieldError id="invalid-region-error">{error}</FieldError>
    </Field>
  )
}
