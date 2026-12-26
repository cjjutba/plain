import { act, fireEvent, render, screen } from "@testing-library/react"
import * as React from "react"
import { expect, test } from "vitest"

import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const enter = (part: Element) => fireEvent.keyDown(part, { key: "Enter", code: "Enter" })

/* Each opens from "More", and "Rename" is the row that opens a dialog. */
const LISTS: [string, React.ReactNode, (trigger: HTMLElement) => void, (row: HTMLElement) => void][] = [
  ["dropdown menu", <DropdownMenu key="menu"><DropdownMenuTrigger>More</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent></DropdownMenu>, enter, fireEvent.click],
  ["context menu", <ContextMenu key="context"><ContextMenuTrigger asChild><button type="button">More</button></ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Rename</ContextMenuItem></ContextMenuContent></ContextMenu>, fireEvent.contextMenu, fireEvent.click],
  ["select", <Select key="select"><SelectTrigger><SelectValue placeholder="More" /></SelectTrigger><SelectContent><SelectItem value="rename">Rename</SelectItem></SelectContent></Select>, enter, enter],
  ["sheet", <Sheet key="sheet"><SheetTrigger>More</SheetTrigger><SheetContent aria-describedby={undefined}><SheetTitle>Menu</SheetTitle><SheetClose>Rename</SheetClose></SheetContent></Sheet>, fireEvent.click, fireEvent.click],
]

test.each(LISTS)("a %s that closes leaves the focus in the dialog it opened", async (_name, list, open, choose) => {
  render(
    <>
      {list}
      <div role="dialog" aria-label="The new name">
        <input aria-label="Name" />
      </div>
    </>
  )
  const trigger = screen.getByText("More").closest("button")!
  trigger.focus()
  open(trigger)
  const row = (await screen.findAllByText("Rename")).at(-1)!
  choose(row.closest<HTMLElement>("[role=option]") ?? row)
  const name = screen.getByLabelText("Name")
  act(() => name.focus())
  await act(() => new Promise((done) => setTimeout(done, 20)))
  expect(document.activeElement).toBe(name)
})
