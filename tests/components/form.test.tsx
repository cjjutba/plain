import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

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
