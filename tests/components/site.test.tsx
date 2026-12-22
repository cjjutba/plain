/*
 * The site's own controls: the D key, the sun and moon pair, the pause button
 * over the moving rows, the skip link and the one-demo-at-a-time loader.
 */
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test } from "vitest";

import { Example } from "@/components/docs/example";
import { ModeHotkey, ModePair } from "@/components/site/look";
import { MarqueeBox } from "@/components/site/marquee";
import { CONTENT_ID, SkipLink } from "@/components/site/skip-link";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getLook, setLook } from "@/lib/look";

beforeEach(() => act(() => setLook({ mode: "dark" })));

test("D switches the mode, once per press", () => {
  render(<ModeHotkey />);
  fireEvent.keyDown(document.body, { key: "d" });
  expect(getLook().mode).toBe("light");
  fireEvent.keyDown(document.body, { key: "d", repeat: true });
  expect(getLook().mode).toBe("light");
});

test.each(["menu", "listbox", "combobox", "tree", "menubar"])("D is left alone inside a %s", (role) => {
  render(
    <>
      <ModeHotkey />
      <div role={role}>
        <button type="button">Item</button>
      </div>
    </>,
  );
  fireEvent.keyDown(screen.getByText("Item"), { key: "d" });
  expect(getLook().mode).toBe("dark");
});

test("D is left alone in a field, with a modifier, and once something else has used it", () => {
  render(
    <>
      <ModeHotkey />
      <input aria-label="Name" />
      <button type="button" onKeyDown={(e) => e.preventDefault()}>
        Mine
      </button>
    </>,
  );
  fireEvent.keyDown(screen.getByLabelText("Name"), { key: "d" });
  fireEvent.keyDown(document.body, { key: "d", metaKey: true });
  fireEvent.keyDown(screen.getByText("Mine"), { key: "d" });
  expect(getLook().mode).toBe("dark");
});

test("the sun and moon pair is one Tab stop and takes the arrow keys", async () => {
  const user = userEvent.setup();
  render(
    <TooltipProvider>
      <ModePair />
    </TooltipProvider>,
  );
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Dark mode" }));
  await user.keyboard("{ArrowLeft}");
  expect(getLook().mode).toBe("light");
  expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Light mode" }));
  await user.tab();
  expect(document.activeElement).toBe(document.body);
});

test("the button stops the moving rows and starts them again", async () => {
  const user = userEvent.setup();
  const { container } = render(<MarqueeBox>rows</MarqueeBox>);
  const box = container.firstElementChild as HTMLElement;
  expect(box.dataset.motion).toBe("auto");
  await user.click(screen.getByRole("button", { name: "Pause the preview" }));
  expect(box.dataset.motion).toBe("paused");
  await user.click(screen.getByRole("button", { name: "Play the preview" }));
  expect(box.dataset.motion).toBe("playing");
});

test("the skip link goes to the main part of the page", () => {
  render(<SkipLink />);
  expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe(`#${CONTENT_ID}`);
});

test("an example loads by component and name, and an unknown one shows nothing", async () => {
  const { container } = render(<Example component="nope" id="Nope" />);
  expect(container.textContent).toBe("");
  render(<Example component="button" id="Variants" />);
  expect(await screen.findByRole("button", { name: "Save changes" })).toBeTruthy();
});
