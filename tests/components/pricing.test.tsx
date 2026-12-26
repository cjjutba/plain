import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { Inside } from "@/components/site/inside";
import { PricingCards } from "@/components/site/pricing";
import { PRICE } from "@/lib/pricing";

const picture = { src: "/a.avif", width: 1440, height: 900 };
const pictures = { light: picture, dark: picture, phone: picture };

test("the cards show each price, and no button that looks like a checkout", () => {
  render(<PricingCards />);
  const [free, once, yearly] = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.closest("li")!);
  expect(free.textContent).toContain("$0");
  expect(once.textContent).toContain(`Full price $${PRICE.full}$${PRICE.early}once`);
  expect(yearly.textContent).toContain(`$${PRICE.yearly}/ year`);
  for (const card of [once, yearly]) {
    expect(within(card).getByText("Not on sale yet")).toBeTruthy();
    /* The second one is for someone who has Pro. The styles show one of the two. */
    expect(within(card).getAllByRole("link").map((link) => [link.getAttribute("href"), link.className.includes("not-pro:hidden")])).toEqual([["/pro", false], ["/account#pro", true]]);
  }
});

test("the paid cards lead to the checkout where accounts are on", async () => {
  vi.stubEnv("NEXT_PUBLIC_ACCOUNTS", "1");
  vi.resetModules();
  const { PricingCards: Cards } = await import("@/components/site/pricing");
  vi.unstubAllEnvs();
  const { container } = render(<Cards />);
  expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(["Unlock Pro once", "Unlock Pro yearly"]);
  expect([...container.querySelectorAll("form")].map((form) => [form.getAttribute("action"), form.method, new FormData(form).get("plan")])).toEqual([
    ["/api/buy", "post", "once"],
    ["/api/buy", "post", "yearly"],
  ]);
  expect(screen.getAllByText("A test. Nothing is charged.")).toHaveLength(2);

  /* A visitor joins first. Someone who is signed in goes on. */
  const { onJoin } = await import("@/components/site/account/who");
  const asked: unknown[] = [];
  const stop = onJoin((what) => asked.push(what.wish));
  const sent = vi.fn((e: Event) => e.defaultPrevented);
  document.addEventListener("submit", (e) => (sent(e), e.preventDefault()));
  const yearly = screen.getByRole("button", { name: "Unlock Pro yearly" });
  await userEvent.click(yearly);
  expect(asked).toEqual([{ buy: "yearly" }]);
  expect(document.activeElement).toBe(yearly);
  document.cookie = "plain_account=free";
  act(() => void window.dispatchEvent(new Event("focus")));
  await userEvent.click(yearly);
  expect(asked).toHaveLength(1);
  expect(sent.mock.results.map((one) => one.value)).toEqual([true, false]);
  document.cookie = "plain_account=; Max-Age=0";
  stop();
});

test("picking an agent, a page and a set shows that one", async () => {
  render(
    <Inside
      product={{ title: "One app", text: "All of it.", href: "/", stops: ["Ask", "Pay"].map((id) => ({ id, title: id, text: id, href: "/", pictures })) }}
      clients={["One", "Two"].map((label) => ({ id: label, label, code: `add ${label}` }))}
      sets={["Booking", "Money"].map((label) => ({ id: label, label, pictures }))}
      screens={2}
    />,
  );
  await userEvent.click(screen.getByRole("button", { name: "Two" }));
  expect(screen.getByText("add Two")).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Pay" }));
  expect(screen.getAllByAltText("Pay in One app")).not.toHaveLength(0);
  await userEvent.click(screen.getByRole("button", { name: "Money" }));
  expect(screen.getByAltText("A money screen on a phone")).toBeTruthy();
  await userEvent.click(screen.getByRole("button", { name: "Without" }));
  expect(screen.getByAltText(/cut off/)).toBeTruthy();
});
