"use client"

import * as React from "react"

import { JsonTree } from "@/components/ui/json-tree"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const before = {
  id: "evt_demo_1001",
  type: "order.paid",
  created: "2026-03-14T09:26:53Z",
  livemode: false,
  data: {
    order: "ord_demo_2048",
    amount: 4800,
    currency: "usd",
    customer: { name: "Ada Sample", email: "ada@example.com", coupon: null },
    lines: [
      { sku: "mug-white", quantity: 2, price: 1200 },
      { sku: "tote-black", quantity: 1, price: 2400 },
    ],
    note: "Leave the parcel with the neighbour in the blue house if nobody answers the door, and ring twice because the bell is quiet.",
  },
  receipt: "https://example.com/receipts/2048",
}

const after = {
  ...before,
  id: "evt_demo_1002",
  data: {
    ...before.data,
    amount: 6000,
    customer: { name: "Ada Sample", email: "ada@example.com", coupon: "SPRING" },
    lines: [...before.data.lines, { sku: "sticker-sheet", quantity: 4, price: 300 }],
    note: undefined,
  },
}

/* JSON has no undefined, so the field that went away is really gone. */
const second = JSON.parse(JSON.stringify(after))

export default function JsonTreeDemo() {
  const [view, setView] = React.useState("tree")
  const compare = view === "compare"

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-(--card-radius) border border-line bg-surface shadow-(--elev-card)">
      <JsonTree
        key={view}
        value={compare ? second : before}
        compare={compare ? before : undefined}
        defaultOpen={2}
        search
        bar={
          <ToggleGroup type="single" value={view} onValueChange={(next) => next && setView(next)} aria-label="View">
            <ToggleGroupItem value="tree">Tree</ToggleGroupItem>
            <ToggleGroupItem value="compare">Compare</ToggleGroupItem>
          </ToggleGroup>
        }
        label="Event body"
        className="[--json-max-height:22rem]"
      />
    </div>
  )
}
