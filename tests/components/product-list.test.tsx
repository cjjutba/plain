import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";

import { ProductList, type ListedProduct } from "@/components/site/product-list";
import { PRODUCT_CARDS } from "@/lib/showcase";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams(window.location.search) }));

const KINDS = [{ id: "money", label: "Money" }];
const product = (title: string, kinds: string[], fresh: boolean): ListedProduct => ({ title, href: `/products/${title}`, logo: PRODUCT_CARDS[0].logo, pictures: PRODUCT_CARDS[0].pictures, screens: 1, kinds, added: "2027-01-01T00:00Z", fresh });
const old = [product("bank", ["money"], false), product("chat", [], false)];
const names = () => screen.getAllByRole("listitem").map((item) => item.textContent?.replace(/Pro$/, ""));

beforeEach(() => window.history.replaceState(null, "", "/products"));

test("the first ten products are not new", () => {
  const ten = ["ai-assistant-app", "developer-cloud", "forms-and-surveys-app", "product-analytics-app", "business-account-app", "user-accounts-app", "inspiration-gallery", "code-review-app", "clinic-notes-app", "payments-app"];
  expect(PRODUCT_CARDS.filter(({ slug, fresh }) => fresh && ten.includes(slug))).toEqual([]);
});

test("without a new product there is no New tab, and an old link to it brings all of them", () => {
  window.history.replaceState(null, "", "/products?show=new");
  render(<ProductList products={old} kinds={KINDS} />);
  expect(screen.queryByRole("button", { name: "New" })).toBeNull();
  expect(screen.queryByRole("button", { name: "All" })).toBeNull();
  expect(names()).toEqual(["bank", "chat"]);
});

test("a new product brings the tab back with only that one, and a kind without a new one has no tab", async () => {
  render(<ProductList products={[...old, product("shop", [], true)]} kinds={KINDS} />);
  fireEvent.click(screen.getByRole("button", { name: "New" }));
  expect(names()).toEqual(["shop"]);
  expect(window.location.search).toBe("?show=new");
  fireEvent.keyDown(screen.getByRole("button", { name: /^Kind of app/ }), { key: "Enter" });
  fireEvent.click(await screen.findByRole("menuitemradio", { name: "Money" }));
  expect(names()).toEqual(["bank"]);
  expect(window.location.search).toBe("?for=money");
  expect(screen.queryByRole("button", { name: "New" })).toBeNull();
});
