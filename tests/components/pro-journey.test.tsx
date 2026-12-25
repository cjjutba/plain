import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { ProJourney } from "@/components/site/pro-journey";

const picture = { src: "/a.avif", width: 1440, height: 900 };
const product = (id: string, title: string) => ({
  id,
  title,
  href: `/products/${id}`,
  start: 1,
  stops: ["Sign up", "Use it", "Pay"].map((stop) => ({ id: stop, title: stop, text: `${stop} in ${title}`, href: "/", pictures: { light: picture, dark: picture, phone: picture } })),
});
const pressed = () => screen.getAllByRole("button", { pressed: true }).map((button) => button.textContent);

test("one product has no row to pick from, and a step brings its picture", async () => {
  render(<ProJourney products={[product("one", "One")]} />);
  expect(screen.queryByRole("group", { name: "Product to show" })).toBeNull();
  expect(screen.getAllByAltText("Use it in the One")).not.toHaveLength(0);
  expect(screen.queryByAltText("Pay in the One")).toBeNull();
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  expect(pressed()).toEqual(["PayPay in One"]);
  expect(screen.getAllByAltText("Pay in the One")).not.toHaveLength(0);
});

test("with more products, picking one opens it on its first good step", async () => {
  render(<ProJourney products={[product("one", "One"), product("two", "Two")]} />);
  await userEvent.click(screen.getByRole("button", { name: /^Pay/ }));
  await userEvent.click(screen.getByRole("button", { name: "Two Pro" }));
  expect(pressed()).toEqual(["Two Pro", "Use itUse it in Two"]);
  for (const link of screen.getAllByRole("link", { name: "Look inside" })) expect(link.getAttribute("href")).toBe("/products/two");
});
