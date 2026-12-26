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

const settle = () => act(async () => void (await new Promise((done) => setTimeout(done, 20))));

async function open() {
  const { ProductWindow } = await import("@/components/site/product-window");
  render(<ProductWindow home="/products/ai-assistant-app" live="/preview?to=%2Floft" {...stage} />);
  await settle();
}

async function link(live: string) {
  const { PreviewLink } = await import("@/components/site/preview-link");
  render(<PreviewLink slug="ai-assistant-app" live={live}>View preview</PreviewLink>);
  const before = screen.getByRole("link").getAttribute("href");
  await settle();
  expect(screen.getByRole("link").getAttribute("target")).toBe("_blank");
  return [before, screen.getByRole("link").getAttribute("href")];
}

test("View preview opens a product at its own address, and at the shared one until it has that", async () => {
  answer.mockImplementation(async () => Response.json({ open: true, addresses: { loft: "https://ai-assistant.test" } }));
  const [before, after] = await link("/preview?to=%2Floft");
  expect(before).toBe("/try/ai-assistant-app");
  expect(after).toMatch(/^https:\/\/ai-assistant\.test\/preview\?to=%2Floft&mode=(light|dark)$/);
  cleanup();
  expect((await link("/preview?to=%2Fgantry"))[1]).toMatch(/^https:\/\/demos\.test\/preview\?to=%2Fgantry&mode=/);
});

test("View preview stays on the pictures when it is closed", async () => {
  answer.mockResolvedValue(Response.json({ open: false }));
  expect(await link("/preview?to=%2Floft")).toEqual(["/try/ai-assistant-app", "/try/ai-assistant-app"]);
});

test.each([
  ["it says it is closed", () => Promise.resolve(Response.json({ open: false }))],
  ["it can't be reached", () => Promise.reject(new TypeError("no connection"))],
  ["it answers with a page", () => Promise.resolve(new Response("<p>No page", { status: 404 }))],
])("the pictures are there when %s", async (_, how) => {
  answer.mockImplementation(how);
  await open();
  expect(screen.queryByRole("status", { name: "Loading" })).toBeNull();
});
