import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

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
    expect(within(card).getByRole("link").getAttribute("href")).toBe("/pro");
  }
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
