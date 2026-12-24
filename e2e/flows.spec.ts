import type { Page } from "@playwright/test";

import { PEOPLE, SIZES, expect, open, test, type Person } from "./test";

/*
 * Whole flows, from the first page to the last, by someone with only a
 * keyboard, someone with a mouse and someone on a phone. Motion is on, as it is
 * for most people.
 */
const WAYS = [
  { name: "keyboard", person: PEOPLE.keyboard, use: { viewport: SIZES.desktop } },
  { name: "mouse", person: PEOPLE.pointer, use: { viewport: SIZES.desktop } },
  { name: "phone", person: PEOPLE.pointer, use: { viewport: SIZES.phone, hasTouch: true } },
];

const title = (page: Page, name: string) => expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

async function signUp(page: Page, { press, type }: Person) {
  await open(page, "/view/pill-auth-screen");
  await press(button(page, "Sign up"));
  await title(page, "Create an account");
  await type(page.getByLabel("Email address"), "jo@plain.dev");
  await press(button(page, "Continue"));

  await title(page, "Create a password");
  const password = page.getByRole("textbox", { name: "Password" });
  await type(password, "a long password");
  await press(button(page, "Show password"));
  await expect(password).toHaveAttribute("type", "text");
  await press(button(page, "Continue"));

  await title(page, "Check your inbox");
  await expect(page.getByText("jo@plain.dev")).toBeVisible();
  const code = page.getByRole("textbox", { name: "Code" });
  await type(code, "111111");
  await press(button(page, "Continue"));
  await expect(page.getByText("That code is wrong")).toBeVisible();
  await type(code, "123456");
  await press(button(page, "Continue"));
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveText("Check your inbox");
}

async function setUp(page: Page, { press, type }: Person) {
  await open(page, "/view/focus-onboarding-screen");
  await title(page, "Create a workspace");
  /* The demo refuses this address, as a server does for one that is taken. */
  await type(page.getByLabel("Workspace name"), "Plain");
  const address = page.getByLabel("Workspace address");
  await expect(address).toHaveValue("plain");
  await press(button(page, "Create workspace"));
  await expect(page.getByText("That address is taken")).toBeVisible();
  await expect(address).toHaveValue("plain");
  await type(address, "plain-two");
  await press(button(page, "Create workspace"));

  await title(page, "Welcome to Plain");
  await press(button(page, "Get started"));
  await title(page, "Light or dark?");

  /* Back is one step back, and forward returns. */
  await page.goBack();
  await title(page, "Welcome to Plain");
  await page.goForward();
  await title(page, "Light or dark?");
  await press(button(page, "Continue"));

  await title(page, "One menu for everything");
  await press(button(page, "Continue"));
  await press(button(page, "Connect GitHub"));
  await title(page, "GitHub is connected");
  await press(button(page, "Continue"));

  await title(page, "Bring your team");
  const email = page.getByLabel("Email");
  await type(email, "jo@plain.dev");
  await press(button(page, "Send invites"));
  await expect(page.getByText("is you. Take it out")).toBeVisible();
  await type(email, "sam@plain.dev");
  await press(button(page, "Send invites"));
  await press(button(page, "Continue"));

  await title(page, "Hear what is new");
  const news = page.getByRole("switch", { name: "Product news" });
  await press(news, "Space");
  await expect(news).toBeChecked();
  await press(button(page, "Continue"));

  await title(page, "Plain is ready");
  await press(button(page, "Open Plain"));
  await expect(page.getByText("Setup is finished")).toBeVisible();
}

async function work(page: Page, { press, type }: Person) {
  await open(page, "/view/issues-screen");
  const row = page.getByRole("row", { name: /Print the totals twice/ });

  await press(button(page, "New issue"));
  const dialog = page.getByRole("dialog", { name: "New issue" });
  await type(dialog.getByLabel("Title"), "Print the totals twice");
  await type(dialog.getByLabel("Details"), "Once at the top and once at the end.");
  await press(dialog.getByRole("button", { name: "Create issue" }));
  await expect(dialog).toBeHidden();

  /* The new issue opens beside the list, or over it on a phone. */
  const details = page.getByRole("heading", { level: 2, name: "Print the totals twice" });
  await expect(details).toBeVisible();
  await press(page.getByRole("button", { name: "Close", exact: true }));
  await expect(details).toBeHidden();
  await expect(row).toContainText("Open");

  await press(row.getByRole("checkbox"), "Space");
  await press(button(page, "Mark as done"));
  await expect(row).toContainText("Done");
  const undo = page.getByRole("button", { name: "Undo" });
  await press(undo);
  await expect(row).toContainText("Open");
  /* Straight on, while the message with that Undo is still leaving. The next one uses the same id, and has to stay. */
  await expect(row.getByRole("checkbox")).not.toBeChecked();
  await press(row.getByRole("checkbox"), "Space");
  await press(button(page, "Delete"));
  await expect(row).toHaveCount(0);
  await press(undo);
  await expect(row).toContainText("Open");
}

/** A press picks an icon and closes the list. The arrow keys pick one too, and leave it open. */
async function icon(page: Page, { press }: Person, keys: boolean) {
  await open(page, "/view/paper-onboarding-screen?step=workspace");
  const list = page.getByRole("radiogroup", { name: "Workspace icon" });
  await press(button(page, "Choose an icon"));
  await expect(list).toBeVisible();
  const second = list.getByRole("radio").nth(1);
  if (keys) {
    await expect(list.getByRole("radio").first()).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(second).toBeChecked();
    await expect(list).toBeVisible();
    await page.keyboard.press("Enter");
  } else await list.locator("label").nth(1).click();
  await expect(list).toBeHidden();

  await press(button(page, "Choose an icon"));
  await expect(second).toBeChecked();
}

for (const { name, person, use } of WAYS) {
  test.describe(name, () => {
    test.use(use);
    test("sign up with a password and a code", ({ page }) => signUp(page, person(page)));
    test("set up a workspace, with Back, a taken address and a wrong invite", ({ page }) => setUp(page, person(page)));
    test("choose an icon for a workspace", ({ page }) => icon(page, person(page), name === "keyboard"));
    test("make, change and delete an issue, and undo it", ({ page }) => work(page, person(page)));
  });
}
