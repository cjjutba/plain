import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { AuthLayout } from "@/components/blocks/auth-layout";
import { SignIn } from "@/components/blocks/sign-in";
import { PasswordRules } from "@/components/docs/examples/form";

test("the title is the h1 of the page around a form of your own", () => {
  render(
    <AuthLayout title="Accept the invite">
      <button>Join</button>
    </AuthLayout>,
  );
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Accept the invite");
});

test("around a form of the kit there is one h1", () => {
  render(
    <AuthLayout title="Sign in" heading={false}>
      <SignIn onSignIn={() => {}} />
    </AuthLayout>,
  );
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
});

test("the password form in the docs never puts the password in the address", () => {
  const { container } = render(<PasswordRules />);
  expect(container.querySelector("form")!.method).toBe("post");
});
