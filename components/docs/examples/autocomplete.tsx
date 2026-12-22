"use client"

import { useState } from "react"

import { ClockIcon } from "@/components/icons/clock"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export function ShipToCity() {
  const cities = ["Berlin", "Lisbon", "Manila", "Nairobi", "Oslo", "Osaka"]
  const [city, setCity] = useState("")

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="ship-city">Ship to city</FieldLabel>
      <Autocomplete items={cities} value={city} onValueChange={setCity}>
        <AutocompleteInput id="ship-city" placeholder="Start typing a city" />
        <AutocompleteContent>
          <AutocompleteEmpty>No suggestion. Your text is kept as it is.</AutocompleteEmpty>
          <AutocompleteList>
            {(name: string) => (
              <AutocompleteItem key={name} value={name}>
                {name}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>
        {city ? `Saved as "${city}".` : "Type any city. The list only suggests."}
      </FieldDescription>
    </Field>
  )
}

export function RecentSearches() {
  const recent = ["checkout bug", "invoice export", "dark mode flash", "slow search on mobile"]

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="recent-search">Search issues</FieldLabel>
      <Autocomplete items={recent}>
        <AutocompleteInput id="recent-search" placeholder="Click to see recent searches" />
        <AutocompleteContent>
          <AutocompleteEmpty>No recent search matches. Press Enter to search anyway.</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                <ClockIcon />
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  )
}

export function TakeTopMatch() {
  const labels = ["bug", "feature", "docs", "design", "billing", "mobile", "security"]

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor="top-match">Add a label</FieldLabel>
      <Autocomplete items={labels} autoHighlight>
        <AutocompleteInput id="top-match" placeholder="Try bi, then Enter" />
        <AutocompleteContent>
          <AutocompleteEmpty>No label yet. Press Enter to keep what you typed.</AutocompleteEmpty>
          <AutocompleteList>
            {(label: string) => (
              <AutocompleteItem key={label} value={label}>
                {label}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>The first match is highlighted as you type, and Enter takes it.</FieldDescription>
    </Field>
  )
}
