import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { Comments } from "@/components/blocks/comments";

const { crypto } = globalThis;
afterEach(() => void vi.stubGlobal("crypto", crypto));

test("with no data there is no conversation, and without onSend no box", () => {
  render(<Comments />);
  expect(screen.getByText("Nothing here yet.")).toBeTruthy();
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(screen.queryByRole("listitem")).toBeNull();
});

test("a sent comment is not reported as lost on plain http", async () => {
  vi.stubGlobal("crypto", {});
  const user = userEvent.setup();
  const onSend = vi.fn(async () => {});
  render(<Comments me="Ana Cruz" onSend={onSend} />);
  await user.type(screen.getByRole("textbox"), "Hello");
  await user.click(screen.getByRole("button", { name: "Comment" }));
  await screen.findByText("Ana Cruz");
  expect(screen.queryByRole("alert")).toBeNull();
  expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("");
  expect(onSend).toHaveBeenCalledOnce();
});

test("an answer with an error keeps the text and shows the words", async () => {
  const user = userEvent.setup();
  render(<Comments onSend={async () => ({ error: "This issue is locked." })} />);
  await user.type(screen.getByRole("textbox"), "Hello");
  await user.click(screen.getByRole("button", { name: "Comment" }));
  await screen.findByText("This issue is locked.");
  expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("Hello");
  expect(screen.queryByRole("listitem")).toBeNull();
});

test("comments that load later show", async () => {
  const { rerender } = render(<Comments defaultItems={undefined} />);
  rerender(<Comments defaultItems={[{ id: "1", who: "Ana Cruz", text: "Late", time: "Now" }]} />);
  await waitFor(() => expect(screen.getByText("Late")).toBeTruthy());
});

test("Escape in a box with text does not reach what is around it", () => {
  const onKeyDown = vi.fn((event: React.KeyboardEvent) => event.defaultPrevented);
  render(
    <div onKeyDown={onKeyDown}>
      <Comments onSend={() => {}} />
    </div>,
  );
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Draft" } });
  fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });
  expect(onKeyDown).toHaveReturnedWith(true);
});
