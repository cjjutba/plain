import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { Form, FormControl, FormField, FormLabel, FormMessage, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

it("marks a field that fails a browser rule as invalid until it is fixed", async () => {
  render(
    <Form onSubmit={(event) => event.preventDefault()}>
      <FormField name="email">
        <FormLabel>Email</FormLabel>
        <FormControl asChild>
          <Input type="email" required />
        </FormControl>
        <FormMessage match="valueMissing">Enter an email address.</FormMessage>
      </FormField>
      <FormSubmit>Send</FormSubmit>
    </Form>,
  );
  const input = screen.getByLabelText("Email");
  expect(input.hasAttribute("aria-invalid")).toBe(false);
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(screen.getByText("Enter an email address.")).toBeTruthy();
  expect(input.getAttribute("aria-invalid")).toBe("true");
  await userEvent.type(input, "ana@example.com");
  await userEvent.tab();
  expect(input.hasAttribute("aria-invalid")).toBe(false);
});

/* A press that finds something wrong goes through requestSubmit, so the browser tells every field in one go and the form is drawn once. */
function setup(more: Partial<React.ComponentProps<typeof Form>> = {}, submit: React.ComponentProps<typeof FormSubmit> = {}) {
  const asked = vi.spyOn(HTMLFormElement.prototype, "requestSubmit");
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <Form id="people" onSubmit={onSubmit} {...more}>
      {["First", "Last"].map((name) => (
        <FormField key={name} name={name}>
          <FormLabel>{name}</FormLabel>
          <FormControl asChild>
            <Input required />
          </FormControl>
          <FormMessage match="valueMissing">{`${name} is missing.`}</FormMessage>
        </FormField>
      ))}
      <FormSubmit {...submit}>Send</FormSubmit>
    </Form>,
  );
  return { asked, onSubmit, user: userEvent.setup() };
}
afterEach(() => vi.restoreAllMocks());

it("tells every wrong field in one go, moves to the first, and sends once when all is right", async () => {
  const { asked, onSubmit, user } = setup();
  const send = screen.getByRole("button", { name: "Send" });
  await user.click(send);
  expect(asked).toHaveBeenCalledExactlyOnceWith(send);
  expect(screen.getAllByText(/is missing/)).toHaveLength(2);
  expect(document.activeElement).toBe(screen.getByLabelText("First"));
  expect(onSubmit).not.toHaveBeenCalled();

  await user.type(screen.getByLabelText("First"), "Ana");
  await user.type(screen.getByLabelText("Last"), "Berg{Enter}");
  expect(onSubmit).toHaveBeenCalledTimes(1);
  await user.click(send);
  expect(onSubmit).toHaveBeenCalledTimes(2);
  expect(asked).toHaveBeenCalledTimes(1);
});

it("does the same for Enter in a field and for a button outside the form", async () => {
  const { asked, onSubmit, user } = setup();
  await user.type(screen.getByLabelText("Last"), "Berg{Enter}");
  expect(asked).toHaveBeenCalledTimes(1);
  expect(document.activeElement).toBe(screen.getByLabelText("First"));
  render(<button form="people">Outside</button>);
  await user.click(screen.getByRole("button", { name: "Outside" }));
  expect(asked).toHaveBeenCalledTimes(2);
  expect(onSubmit).not.toHaveBeenCalled();
});

it("leaves a press alone that checks nothing or that a handler has called off", async () => {
  const one = setup({ noValidate: true });
  await one.user.click(screen.getByRole("button", { name: "Send" }));
  expect(one.onSubmit).toHaveBeenCalledTimes(1);
  expect(one.asked).not.toHaveBeenCalled();
  cleanup();
  const two = setup({}, { formNoValidate: true });
  await two.user.click(screen.getByRole("button", { name: "Send" }));
  expect(two.asked).not.toHaveBeenCalled();
  cleanup();
  const three = setup({}, { onClick: (event) => event.preventDefault() });
  await three.user.click(screen.getByRole("button", { name: "Send" }));
  expect(screen.queryByText(/is missing/)).toBeNull();
  expect(three.asked).not.toHaveBeenCalled();
});

it("gives its element to a ref", () => {
  const ref = createRef<HTMLFormElement>();
  setup({ ref });
  expect(ref.current?.id).toBe("people");
});
