/* The Code tab of a screen: the file is not in the page, and comes when someone opens the tab. */
import { readFileSync } from "node:fs";

import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { BuiltPage } from "@/components/docs/built-page";
import { SourceView } from "@/components/docs/source-view";
import { Stage } from "@/components/docs/stage";
import { TooltipProvider } from "@/components/ui/tooltip";
import { screenInfo, screenPrompt } from "@/lib/agent";
import { SCREENS } from "@/lib/screens";

vi.mock("next/navigation", () => ({ useRouter: () => ({}), usePathname: () => "/", useSearchParams: () => new URLSearchParams() }));
afterEach(() => vi.restoreAllMocks());

const FILE = '<pre class="shiki" tabindex="0"><code><span class="s">const</span> a &lt; b &amp;&amp; c;</code></pre>';
const answer = () => new Response(FILE);

/* What was asked for outlives a page, so every test has an address of its own. */
function show(address: string) {
  const agent = { title: "Pill auth", usage: { address }, install: "", prompt: "", link: "", markdown: "", registry: "" };
  return render(
    <TooltipProvider>
      <Stage name="pill-auth-screen" frame={{ height: 600 }} code={<SourceView address={address} />} agent={agent} />
    </TooltipProvider>,
  );
}

test("the page of a screen does not carry its file", () => {
  const item = SCREENS[0];
  const { top } = BuiltPage({ item, all: SCREENS, info: screenInfo(item), prompt: screenPrompt(item), above: null }).props;
  const line = readFileSync(screenInfo(item).file, "utf8").split("\n").find((one) => one.startsWith("export function"))!;
  const sent = JSON.stringify([top.props.agent, top.props.code.props]);
  expect(sent).toContain(`/api/source/${item.name}`);
  expect(sent).not.toContain(line);
  expect(sent.length).toBeLessThan(10_000);
});

test("nothing is asked for until someone gets near Code, and then once", async () => {
  const user = userEvent.setup();
  const asked = vi.spyOn(globalThis, "fetch").mockImplementation(async () => answer());
  show("/api/source/once");
  expect(asked).not.toHaveBeenCalled();
  await user.hover(screen.getByRole("tab", { name: "Code" }));
  expect(asked).toHaveBeenCalledTimes(1);
  await user.click(screen.getByRole("tab", { name: "Code" }));
  await waitFor(() => expect(screen.getByRole("tabpanel", { name: "Code" }).querySelector("pre")!.textContent).toBe("const a < b && c;"));
  await user.click(screen.getByRole("tab", { name: "Preview" }));
  await user.click(screen.getByRole("tab", { name: "Code" }));
  expect(asked).toHaveBeenCalledTimes(1);
});

test("the keyboard opens it, and it says that it waits", async () => {
  const user = userEvent.setup();
  let arrive: (file: Response) => void;
  vi.spyOn(globalThis, "fetch").mockImplementation(() => new Promise((done) => { arrive = done; }));
  show("/api/source/keys");
  act(() => screen.getByRole("tab", { name: "Preview" }).focus());
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("status").textContent).toBe("Loading the code");
  arrive!(answer());
  await waitFor(() => expect(screen.queryByRole("status")).toBeNull());
  expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Code" }));
});

test("a connection that drops can be tried again, and focus goes on to the code", async () => {
  const user = userEvent.setup();
  const asked = vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
  show("/api/source/drops");
  await user.click(screen.getByRole("tab", { name: "Code" }));
  expect((await screen.findByRole("alert")).textContent).toBe("The code did not load.");
  const again = screen.getByRole("button", { name: "Try again" });
  await user.click(again);
  await waitFor(() => expect(again.textContent).toBe("Try again"));
  expect(document.activeElement).toBe(again);
  /* A page that is an error is not the code. */
  asked.mockResolvedValueOnce(new Response("Gone", { status: 500 }));
  await user.click(again);
  await waitFor(() => expect(again.textContent).toBe("Try again"));
  asked.mockResolvedValue(answer());
  await user.click(again);
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
  expect(document.activeElement?.tagName).toBe("PRE");
});
