import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, onTestFinished, test, vi } from "vitest"

import { Autocomplete, AutocompleteContent, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@/components/ui/autocomplete"
import { Combobox, ComboboxContent, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList } from "@/components/ui/combobox"

const cities = (count: number) => Array.from({ length: count }, (_, i) => `City ${i}`)
const options = () => screen.queryAllByRole("option").map((option) => option.textContent)
const highlighted = () => document.querySelector("[data-highlighted]")

/* onDraw counts how often an option is drawn. */
function Picker({ onDraw, ...props }: Record<string, unknown> & { items?: string[]; onDraw?: (name: string) => void }) {
  return (
    <Combobox {...props}>
      <ComboboxInput aria-label="City" />
      <ComboboxContent>
        <ComboboxList>
          {(name: string) => {
            onDraw?.(name)
            return (
              <ComboboxItem key={name} value={name}>
                {name}
              </ComboboxItem>
            )
          }}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

describe("a long list", () => {
  test("opens with its first part, and says how long it is", async () => {
    render(<Picker items={cities(1000)} />)
    await userEvent.click(screen.getByRole("combobox"))
    expect(options()).toEqual(cities(50))
    expect(screen.getByRole("option", { name: "City 3" }).getAttribute("aria-setsize")).toBe("1000")
    expect(screen.getByRole("option", { name: "City 3" }).getAttribute("aria-posinset")).toBe("4")
  })

  test("a short list and one the app draws in parts itself are drawn whole", async () => {
    const { unmount } = render(<Picker items={cities(100)} />)
    await userEvent.click(screen.getByRole("combobox"))
    expect(options()).toHaveLength(100)
    expect(screen.getAllByRole("option")[0].hasAttribute("aria-setsize")).toBe(false)
    unmount()
    render(<Picker items={cities(300)} virtualized={false} />)
    await userEvent.click(screen.getByRole("combobox"))
    expect(options()).toHaveLength(300)
  })

  test("the arrows go past the first part, and up from the top to the last option", async () => {
    const picked = vi.fn()
    const { unmount } = render(<Picker items={cities(300)} />)
    await userEvent.click(screen.getByRole("combobox"))
    await userEvent.keyboard("{ArrowDown>51/}")
    expect(highlighted()?.textContent).toBe("City 50")
    expect(screen.getByRole("combobox").getAttribute("aria-activedescendant")).toBe(highlighted()?.id)
    unmount()
    render(<Picker items={cities(300)} onValueChange={picked} />)
    await userEvent.click(screen.getByRole("combobox"))
    await userEvent.keyboard("{ArrowUp}")
    expect(highlighted()?.textContent).toBe("City 299")
    await userEvent.keyboard("{Enter}")
    expect(picked).toHaveBeenLastCalledWith("City 299", expect.anything())
  })

  test("options that no function makes are all drawn, and the arrows reach them whatever their values", async () => {
    render(
      <Combobox items={cities(150)}>
        <ComboboxInput aria-label="City" />
        <ComboboxContent>
          <ComboboxList>
            {cities(150).map((name) => (
              <ComboboxItem key={name} value={name.toUpperCase()}>
                {name}
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
    await userEvent.click(screen.getByRole("combobox"))
    expect(options()).toHaveLength(150)
    await userEvent.keyboard("{ArrowDown>150/}")
    expect(highlighted()?.textContent).toBe("City 149")
  })

  test("opens at the picked option, however far down", async () => {
    render(<Picker items={cities(1000)} defaultValue="City 700" />)
    await userEvent.click(screen.getByRole("combobox"))
    expect(highlighted()?.textContent).toBe("City 700")
    expect(highlighted()?.getAttribute("aria-selected")).toBe("true")
  })

  test("a search looks at every option and starts at the top again", async () => {
    render(<Picker items={cities(1000)} />)
    const input = screen.getByRole("combobox")
    await userEvent.click(input)
    await userEvent.keyboard("{ArrowDown>120/}")
    expect(options().length).toBeGreaterThan(120)
    const popup = document.querySelector("[data-slot=combobox-content]")!
    popup.scrollTop = 900
    await userEvent.type(input, "9")
    expect(options()).toHaveLength(50)
    expect(popup.scrollTop).toBe(0)
    await userEvent.type(input, "99")
    expect(options()).toEqual(["City 999"])
  })

  test("nearing the end adds a part, without drawing the ones above it again", async () => {
    let near = () => {}
    const none = IntersectionObserver
    onTestFinished(() => void vi.stubGlobal("IntersectionObserver", none))
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(call: (entries: { isIntersecting: boolean }[]) => void) {
          near = () => call([{ isIntersecting: true }])
        }
        observe() {}
        disconnect() {}
      }
    )
    const onDraw = vi.fn()
    render(<Picker items={cities(130)} onDraw={onDraw} />)
    await userEvent.click(screen.getByRole("combobox"))
    onDraw.mockClear()
    act(() => near())
    expect(options()).toEqual(cities(100))
    expect(onDraw.mock.calls.map(([name]) => name)).toEqual(cities(100).slice(50))
    act(() => near())
    expect(options()).toEqual(cities(130))
  })

  test("draws every option where nothing can tell that the end is near", async () => {
    const stub = IntersectionObserver
    onTestFinished(() => void vi.stubGlobal("IntersectionObserver", stub))
    vi.stubGlobal("IntersectionObserver", undefined)
    render(<Picker items={cities(300)} />)
    await userEvent.click(screen.getByRole("combobox"))
    expect(options()).toHaveLength(300)
    await userEvent.type(screen.getByRole("combobox"), "1")
    expect(options()).toHaveLength(cities(300).filter((name) => name.includes("1")).length)
  })

  test("a limit of the app's own holds", async () => {
    render(<Picker items={cities(1000)} limit={60} />)
    await userEvent.click(screen.getByRole("combobox"))
    await userEvent.keyboard("{ArrowUp}")
    expect(options()).toEqual(cities(60))
    expect(highlighted()?.textContent).toBe("City 59")
  })

  test("several picks keep their place, and what is drawn", async () => {
    const picked = vi.fn()
    render(<Picker items={cities(1000)} multiple onValueChange={picked} />)
    await userEvent.click(screen.getByRole("combobox"))
    await userEvent.keyboard("{ArrowDown>81/}{Enter}")
    expect(picked).toHaveBeenLastCalledWith(["City 80"], expect.anything())
    expect(highlighted()?.textContent).toBe("City 80")
  })

  test.each([["none", undefined], ["an empty list", []], ["a short list", cities(20)]])("options that load after %s are all in reach", async (_, first) => {
    const { rerender } = render(<Picker items={first} />)
    await userEvent.click(screen.getByRole("combobox"))
    rerender(<Picker items={cities(1000)} />)
    expect(options()).toHaveLength(50)
    await userEvent.keyboard("{ArrowDown>60/}")
    expect(highlighted()?.textContent).toBe("City 59")
    await userEvent.keyboard("{ArrowUp>61/}")
    expect(highlighted()?.textContent).toBe("City 999")
    rerender(<Picker items={cities(20)} />)
    expect(options()).toEqual(cities(20))
    await userEvent.keyboard("{ArrowUp}")
    expect(highlighted()?.textContent).toBe("City 19")
  })

  test("groups are drawn whole, in order", async () => {
    const groups = [0, 1, 2].map((group) => ({ name: `Group ${group}`, items: cities(180).slice(group * 60, group * 60 + 60) }))
    render(
      <Combobox items={groups}>
        <ComboboxInput aria-label="City" />
        <ComboboxContent>
          <ComboboxList>
            {(group: (typeof groups)[number]) => (
              <ComboboxGroup key={group.name} items={group.items}>
                <ComboboxLabel>{group.name}</ComboboxLabel>
                {group.items.map((name) => (
                  <ComboboxItem key={name} value={name}>
                    {name}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
    await userEvent.click(screen.getByRole("combobox"))
    expect(options()).toEqual(cities(180))
    await userEvent.keyboard("{ArrowUp}")
    expect(highlighted()?.textContent).toBe("City 179")
  })

  test("Autocomplete does the same, and still tells the app what is highlighted and typed", async () => {
    const onItemHighlighted = vi.fn()
    const onValueChange = vi.fn()
    render(
      <Autocomplete items={cities(1000)} onItemHighlighted={onItemHighlighted} onValueChange={onValueChange}>
        <AutocompleteInput aria-label="City" />
        <AutocompleteContent>
          <AutocompleteList>
            {(name: string) => (
              <AutocompleteItem key={name} value={name}>
                {name}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    )
    await userEvent.type(screen.getByRole("combobox"), "c")
    expect(onValueChange).toHaveBeenLastCalledWith("c", expect.anything())
    expect(options()).toHaveLength(50)
    await userEvent.keyboard("{ArrowUp}")
    expect(highlighted()?.textContent).toBe("City 999")
    expect(onItemHighlighted).toHaveBeenLastCalledWith("City 999", expect.objectContaining({ index: 999 }))
  })
})
