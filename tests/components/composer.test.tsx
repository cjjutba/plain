import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { createPortal } from "react-dom";
import { expect, test, vi } from "vitest";

import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer";

const text = () => screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Message" });

function Box({ children, send, ...props }: React.ComponentProps<typeof Composer> & { send?: React.ComponentProps<typeof ComposerSend> }) {
  return (
    <Composer data-testid="box" {...props}>
      <ComposerInput aria-label="Message" />
      <ComposerBar data-testid="bar">
        {children}
        <ComposerSend {...send} />
      </ComposerBar>
    </Composer>
  );
}

test("your own onClick on the send button does not switch off Stop", async () => {
  const user = userEvent.setup();
  const [onStop, onClick] = [vi.fn(), vi.fn()];
  const { rerender } = render(<Box busy onStop={onStop} send={{ onClick }} />);
  await user.click(screen.getByRole("button", { name: "Stop" }));
  expect(onClick).toHaveBeenCalledOnce();
  expect(onStop).toHaveBeenCalledOnce();
  rerender(<Box busy onStop={onStop} send={{ onClick: (event) => event.preventDefault() }} />);
  await user.click(screen.getByRole("button", { name: "Stop" }));
  expect(onStop).toHaveBeenCalledOnce();
});

test("sending with the button puts the focus back in the text", async () => {
  const user = userEvent.setup();
  const onSend = vi.fn();
  render(<Box onSend={onSend} />);
  await user.type(text(), " Hello ");
  await user.click(screen.getByRole("button", { name: "Send" }));
  expect(onSend).toHaveBeenCalledWith("Hello");
  expect(text().value).toBe("");
  expect(document.activeElement).toBe(text());
});

test("the Enter that ends a word in a Japanese keyboard does not send", async () => {
  const user = userEvent.setup();
  const onSend = vi.fn();
  render(<Box onSend={onSend} />);
  await user.type(text(), "nihon");
  fireEvent.keyDown(text(), { key: "Enter", isComposing: true });
  /* Safari: the word has ended already, and only the key code tells. */
  fireEvent.keyDown(text(), { key: "Enter", keyCode: 229 });
  expect(onSend).not.toHaveBeenCalled();
  fireEvent.keyDown(text(), { key: "Enter", keyCode: 13 });
  expect(onSend).toHaveBeenCalledWith("nihon");
});

test("a press on the empty space focuses the text, inside a dialog too", () => {
  const onMouseDown = vi.fn();
  render(<div role="dialog"><Box onMouseDown={onMouseDown} /></div>);
  fireEvent.mouseDown(screen.getByTestId("bar"));
  expect(onMouseDown).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(text());
});

test("a press on a control of your own, or on a menu drawn elsewhere, is left alone", () => {
  render(
    <Box>
      <select aria-label="Model"><option>Small</option></select>
      {createPortal(<p>In a menu</p>, document.body)}
    </Box>,
  );
  expect(fireEvent.mouseDown(screen.getByLabelText("Model"))).toBe(true);
  expect(fireEvent.mouseDown(screen.getByText("In a menu"))).toBe(true);
  expect(document.activeElement).toBe(document.body);
});
