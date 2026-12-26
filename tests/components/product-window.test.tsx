import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

/* Read when the files load, so it is set before them. */
vi.mock("@/lib/site", async (real) => ({ ...(await real<object>()), PRO_URL: "https://demos.test" }));
vi.mock("next/navigation", async (real) => ({ ...(await real<object>()), useSearchParams: () => new URLSearchParams() }));

const stage = { title: "AI assistant app", views: [{ id: "cover", label: "The app", live: "/preview?to=%2Floft" }] };
const answer = vi.fn<() => Promise<Response>>();

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal("fetch", answer);
});
afterEach(cleanup);

async function open() {
  const { ProductWindow } = await import("@/components/site/product-window");
  render(<ProductWindow home="/products/ai-assistant-app" live="/preview?to=%2Floft" {...stage} />);
  await act(async () => void (await new Promise((done) => setTimeout(done, 20))));
}

test("the app runs in the window when it is open", async () => {
  answer.mockResolvedValue(Response.json({ open: true }));
  await open();
  expect(screen.getByTitle("AI assistant app, live").getAttribute("src")).toMatch(/^https:\/\/demos\.test\/preview\?to=%2Floft&mode=(light|dark)$/);
});

test.each([
  ["it says it is closed", () => Promise.resolve(Response.json({ open: false }))],
  ["it can't be reached", () => Promise.reject(new TypeError("no connection"))],
  ["it answers with a page", () => Promise.resolve(new Response("<p>No page", { status: 404 }))],
])("the pictures are there when %s", async (_, how) => {
  answer.mockImplementation(how);
  await open();
  expect(screen.queryByTitle(/live$/)).toBeNull();
  expect(screen.queryByRole("status", { name: "Loading" })).toBeNull();
});
