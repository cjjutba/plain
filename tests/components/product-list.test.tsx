import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { ProductList, type ListedProduct } from "@/components/site/product-list";
import { NEW_DAYS, newScript, newUntil } from "@/lib/new";
import { PRODUCT_CARDS } from "@/lib/showcase";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(window.location.search) }));

const KINDS = [{ id: "money", label: "Money" }];
const SOON = Date.now() + 1e6;
const product = (title: string, kinds: string[], newUntil?: number): ListedProduct => ({ title, href: `/products/${title}`, logo: PRODUCT_CARDS[0].logo, pictures: PRODUCT_CARDS[0].pictures, screens: 1, kinds, added: "2027-01-01T00:00Z", newUntil });
const old = [product("bank", ["money"]), product("chat", [])];
const names = () => screen.getAllByRole("listitem").map((item) => item.textContent?.replace(/Pro(New)?$/, ""));

beforeEach(() => window.history.replaceState(null, "", "/products"));

test("the first ten products are not new", () => {
  const ten = ["ai-assistant-app", "developer-cloud", "forms-and-surveys-app", "product-analytics-app", "business-account-app", "user-accounts-app", "inspiration-gallery", "code-review-app", "clinic-notes-app", "payments-app"];
  expect(PRODUCT_CARDS.filter(({ slug, newUntil }) => newUntil && ten.includes(slug))).toEqual([]);
});

test("a product is new for 14 days after it was added", () => {
  expect(NEW_DAYS).toBe(14);
  expect(newUntil("2027-03-01T10:00Z")).toBe(Date.parse("2027-03-15T10:00Z"));
});

test("before the first paint the page hides only what is no longer new", () => {
  document.body.innerHTML = `<b data-new="1"></b><b data-new="${SOON}"></b>`;
  new Function(newScript([1, SOON]))();
  expect([...document.querySelectorAll("b")].map((one) => getComputedStyle(one).display === "none")).toEqual([true, false]);
});

test("a product whose time has passed looks like the others", () => {
  render(<ProductList products={[...old, product("shop", [], 1)]} kinds={KINDS} />);
  expect(screen.queryByText("New")).toBeNull();
  expect(names()).toEqual(["bank", "chat", "shop"]);
});

test("without a new product there is no New tab, and an old link to it brings all of them", () => {
  window.history.replaceState(null, "", "/products?show=new");
  render(<ProductList products={old} kinds={KINDS} />);
  expect(screen.queryByRole("button", { name: "New" })).toBeNull();
  expect(screen.queryByRole("button", { name: "All" })).toBeNull();
  expect(names()).toEqual(["bank", "chat"]);
});

test("a new product brings the tab back with only that one, and a kind without a new one has no tab", async () => {
  render(<ProductList products={[...old, product("shop", [], SOON)]} kinds={KINDS} />);
  expect(screen.getAllByText("New", { selector: ".new-badge" })).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "New" }));
  expect(names()).toEqual(["shop"]);
  expect(window.location.search).toBe("?show=new");
  fireEvent.keyDown(screen.getByRole("button", { name: /^Kind of app/ }), { key: "Enter" });
  fireEvent.click(await screen.findByRole("menuitemradio", { name: "Money" }));
  expect(names()).toEqual(["bank"]);
  expect(window.location.search).toBe("?for=money");
  expect(screen.queryByRole("button", { name: "New" })).toBeNull();
});
