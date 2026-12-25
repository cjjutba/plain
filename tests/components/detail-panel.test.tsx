import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { DetailFields, DetailPanel, type Detail } from "@/components/blocks/detail-panel";

const OPTIONS = ["open", "doing", "done"].map((value) => ({ value, label: value.toUpperCase() }));
const ITEM: Detail = { id: "X-1", title: "An item", fields: [{ id: "status", label: "Status", value: "open", options: OPTIONS }], href: "/items/X-1" };

/** The panel beside the list, not the sheet. */
function wide(matches: boolean) {
  vi.stubGlobal("matchMedia", () => ({ matches, addEventListener() {}, removeEventListener() {} }));
}
const { matchMedia } = window;
afterEach(() => void vi.stubGlobal("matchMedia", matchMedia));

async function pick(user: ReturnType<typeof userEvent.setup>, name: string) {
  await user.click(screen.getByRole("combobox", { name: "Status" }));
  await user.click(await screen.findByRole("option", { name }));
}

test("with no item there is nothing", () => {
  wide(true);
  const { container } = render(<DetailPanel item={null} onClose={() => {}} />);
  expect(container.innerHTML).toBe("");
});

test("without onChange a field is plain text with its label", () => {
  render(<DetailFields fields={ITEM.fields} />);
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(screen.getByText("OPEN")).toBeTruthy();
});

test("a value picked while another is being saved is sent after it", async () => {
  const user = userEvent.setup();
  let done!: () => void;
  const onChange = vi.fn<(id: string, value: string) => Promise<void>>().mockReturnValueOnce(new Promise((yes) => (done = yes))).mockResolvedValue(undefined);
  render(<DetailFields fields={ITEM.fields} onChange={onChange} />);
  await pick(user, "DOING");
  await pick(user, "DONE");
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("combobox").textContent).toBe("DONE");
  await act(async () => done());
  await waitFor(() => expect(onChange).toHaveBeenLastCalledWith("status", "done"));
});

test("a field that was not saved goes back", async () => {
  const user = userEvent.setup();
  render(<DetailFields fields={ITEM.fields} onChange={async () => ({ error: "No." })} />);
  await pick(user, "DONE");
  await waitFor(() => expect(screen.getByRole("combobox").textContent).toBe("OPEN"));
});

test.each([true, false])("Escape does not throw away a draft in the panel, wide: %s", (isWide) => {
  wide(isWide);
  const onClose = vi.fn();
  render(
    <DetailPanel item={ITEM} onClose={onClose}>
      <textarea aria-label="Draft" />
    </DetailPanel>,
  );
  const box = screen.getByRole("textbox", { name: "Draft" });
  fireEvent.change(box, { target: { value: "Half a thought" } });
  fireEvent.keyDown(box, { key: "Escape" });
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.change(box, { target: { value: "" } });
  fireEvent.keyDown(box, { key: "Escape" });
  expect(onClose).toHaveBeenCalledOnce();
});

test("closing beside the list gives the focus back to the row", async () => {
  wide(true);
  const row = document.body.appendChild(document.createElement("button"));
  row.focus();
  const { rerender } = render(<DetailPanel item={ITEM} onClose={() => {}} />);
  screen.getByRole("button", { name: "Close" }).focus();
  rerender(<DetailPanel item={null} onClose={() => {}} />);
  expect(document.activeElement).toBe(row);
  row.remove();
});

test("the link to the page goes to the router, and a click that opens a new tab does not", () => {
  wide(true);
  const onNavigate = vi.fn();
  render(<DetailPanel item={ITEM} onClose={() => {}} onNavigate={onNavigate} />);
  const link = screen.getByRole("link", { name: "Open the page" });
  /* jsdom can't open a page. This runs after the panel, so the panel still sees a click nobody stopped. */
  window.addEventListener("click", (event) => event.preventDefault(), { once: true });
  fireEvent.click(link, { ctrlKey: true });
  expect(onNavigate).not.toHaveBeenCalled();
  fireEvent.click(link);
  expect(onNavigate).toHaveBeenCalledExactlyOnceWith(link.getAttribute("href"));
});
