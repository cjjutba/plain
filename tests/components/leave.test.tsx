import { useState } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { JoinWindow } from "@/components/site/account/join-window";

vi.mock("next/link", () => ({ default: ({ href, ...props }: React.ComponentProps<"a">) => <a href={href} {...props} onClick={(e) => e.preventDefault()} /> }));

function Page() {
  const [open, setOpen] = useState(true);
  return <JoinWindow open={open} onOpenChange={setOpen} what={{}} />;
}
const joining = () => screen.queryByRole("dialog", { name: "Join or sign in" });

test("a link in the window to join closes it, also on the page it leads to", async () => {
  render(<Page />);
  await userEvent.click(screen.getByRole("link", { name: "What we keep about you" }));
  await waitFor(() => expect(joining()).toBeNull());
});

test("a link that opens in a new tab leaves the window", () => {
  render(<Page />);
  fireEvent.click(screen.getByRole("link", { name: "What we keep about you" }), { metaKey: true });
  expect(joining()).toBeTruthy();
});

test("Back and Forward close it", async () => {
  render(<Page />);
  act(() => void window.dispatchEvent(new PopStateEvent("popstate")));
  await waitFor(() => expect(joining()).toBeNull());
});
