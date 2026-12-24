import { SIZES, expect, open, ready, test } from "./test";

/* What people come to the site for: to find a part and copy its command. */

test.describe("desktop", () => {
  test.use({ viewport: SIZES.desktop });

  test("the links at the top open their pages", async ({ page }) => {
    await open(page, "/");
    for (const name of ["Components", "Blocks", "Screens", "Icons", "Showcase", "Pro", "Pricing", "Docs"]) {
      const link = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true });
      const href = (await link.getAttribute("href"))!;
      await link.click();
      await page.waitForURL(`**${href}`);
      await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
    }
    await page.goBack();
    await page.waitForURL("**/pricing");
  });

  test("search with the keyboard opens what it finds", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("ControlOrMeta+k");
    const search = page.getByRole("dialog", { name: "Search" });
    await expect(search.getByRole("combobox")).toBeFocused();
    await page.keyboard.type("date pick");
    await expect(search.getByRole("option", { name: "Date picker" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/components/date-picker");
    await expect(page.getByRole("heading", { level: 1, name: "Date picker" })).toBeVisible();
  });

  test("the mode someone picks is still there after a reload", async ({ page }) => {
    await open(page, "/docs");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("radio", { name: "Light mode" }).first().click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.reload();
    await ready(page);
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });
});

for (const [size, viewport] of Object.entries(SIZES)) {
  test(`the install command copies, ${size}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await open(page, "/components/button");
    const box = page.locator("[data-slot=code-block]").filter({ hasText: "@plain/button" }).first();
    await box.getByRole("button", { name: /^Copy/ }).click();
    await expect(box.getByRole("button", { name: "Copied" })).toBeVisible();

    /* Paste it the way a reader does, so the clipboard itself is what is checked. */
    await page.evaluate(() => {
      const field = document.createElement("textarea");
      field.setAttribute("aria-label", "Paste here");
      field.style.cssText = "position:fixed;inset:0 auto auto 0;z-index:9999";
      document.body.append(field);
      field.focus();
    });
    await page.keyboard.press("ControlOrMeta+v");
    await expect(page.getByLabel("Paste here")).toHaveValue(/shadcn@latest add @plain\/button$/);
  });
}

test("the menu on a phone opens a page", async ({ page }) => {
  await page.setViewportSize(SIZES.phone);
  await open(page, "/");
  await page.getByRole("button", { name: /menu/i }).first().click();
  await page.getByRole("dialog").getByRole("link", { name: "Components", exact: true }).click();
  await page.waitForURL("**/components");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveCount(1);
});
