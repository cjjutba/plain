import { expect, faults, pick, ready, test } from "./test";
import { touchedProduct } from "./changed";

/* The website of the forms app: every page asks one question, and the answer changes that page. */

const PAGES = ["questions", "looks", "paths", "sharing", "bookings", "languages", "answers", "follow-up", "prices"];
const SITE = "/parley/landing";

if (touchedProduct("parley"))
  test.describe("the website of the forms app", () => {
    test.beforeEach(async ({ page }) => void (await pick(page, "dark")));

    test("the menu opens every page, and closes by itself", async ({ page }) => {
      await page.goto(SITE);
      await ready(page);
      for (const [group, link, title] of [["Make", "Looks", "Which one looks like you?"], ["Send", "Sharing", "Where will people find it?"], ["Read", "Answers", "How was the workshop?"]]) {
        await page.getByRole("button", { name: group, exact: true }).click();
        const menu = page.locator("#site-menu");
        await menu.getByRole("link", { name: new RegExp(`^${link}`) }).click();
        await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
        await expect(menu).toHaveCount(0);
      }
      await page.getByRole("button", { name: "Make", exact: true }).click();
      await page.keyboard.press("Escape");
      await expect(page.locator("#site-menu")).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Make", exact: true })).toBeFocused();
    });

    test("on a phone one menu has all of it, and no page is too wide", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      for (const id of ["", ...PAGES.map((one) => `/${one}`)]) {
        await page.goto(SITE + id);
        await ready(page);
        await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
        await expect.soft.poll(() => faults(page), id).toEqual([]);
      }
      await page.getByRole("button", { name: "Menu" }).click();
      await page.locator("#site-menu").getByRole("link", { name: /^Prices/ }).click();
      await expect(page).toHaveURL(`${SITE}/prices`);
    });

    test("an answer on the phone is in the app beside it", async ({ page }) => {
      await page.goto(SITE);
      await ready(page);
      await page.getByText("A vote", { exact: true }).click();
      const phone = page.getByRole("group", { name: "The same form on a phone" });
      /* It plays by itself until someone points at it, and lets no press through before that. */
      await phone.hover({ force: true });
      await expect(phone).not.toHaveAttribute("inert");
      await phone.getByRole("checkbox", { name: "Night bowl" }).check();
      await phone.getByRole("button", { name: "Next" }).click();
      await phone.getByRole("textbox").fill("57");
      await phone.getByRole("button", { name: "Next" }).click();
      await phone.getByRole("button", { name: /Send|Skip/ }).click();
      await expect(phone.getByRole("heading", { name: "Noted" })).toBeVisible();
      await expect(page.getByRole("group", { name: /^The app, with the form/ }).getByRole("row").nth(1)).toContainText("57");
    });

    test("what someone writes in the app is on the phone", async ({ page }) => {
      await page.goto(SITE);
      await ready(page);
      const app = page.getByRole("group", { name: /^The app, with the form/ });
      const title = app.getByRole("textbox", { name: /question/i }).first();
      await title.click();
      await title.fill("What shall we make?");
      await expect(page.getByRole("group", { name: "The same form on a phone" }).getByRole("heading", { name: /What shall we make\?/ })).toBeVisible();
    });

    test("every question can be deleted, and a long answer fits", async ({ page }) => {
      /* The phone would answer by itself and take the app on to the next question, which is then the one deleted. */
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(SITE);
      await ready(page);
      const app = page.getByRole("group", { name: /^The app, with the form/ });
      const phone = page.getByRole("group", { name: "The same form on a phone" });
      await app.getByRole("button", { name: "Delete", exact: true }).click();
      await expect(phone.getByRole("heading", { name: /How do you like to work/ })).toBeVisible();
      for (const left of [1, 0]) {
        await app.getByRole("button", { name: "Delete", exact: true }).click();
        await expect(app.getByRole("region", { name: "Questions" }).getByRole("listitem")).toHaveCount(left);
      }
      await expect(phone.getByRole("heading")).toBeVisible();

      await page.goto(`${SITE}/questions`);
      await ready(page);
      const ask = page.getByRole("textbox", { name: /What would you like to ask/ });
      await ask.fill("   ");
      await expect(page.getByRole("progressbar", { name: /^0 of 9/ })).toBeVisible();
      await ask.fill("w".repeat(110));
      for (const id of ["", "/prices"]) {
        await page.goto(SITE + id);
        await ready(page);
        await expect(page.getByText("w".repeat(110)).first()).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id).toBe(true);
      }
    });

    test("each answer changes its page, and the last page knows them all", async ({ page }) => {
      await page.goto(`${SITE}/questions`);
      await ready(page);
      await page.getByRole("textbox", { name: /What would you like to ask/ }).fill("Is the soup good?");
      await page.getByRole("radio", { name: "Yes or no" }).check();
      await expect(page.locator("#page").getByRole("heading", { name: "Is the soup good?" })).toBeVisible();

      await page.goto(`${SITE}/paths`);
      await ready(page);
      await page.getByRole("radiogroup", { name: /Have you made pottery/ }).first().getByRole("radio", { name: "No", exact: true }).check();
      await expect(page.getByRole("heading", { name: "Nobody asks you about kilns." })).toBeVisible();
      await expect(page.getByRole("group", { name: "The form on a phone" }).getByRole("heading", { name: /What would you like to take home/ })).toBeVisible();

      await page.goto(`${SITE}/languages`);
      await ready(page);
      await page.getByRole("radio", { name: "Español" }).first().check();
      await expect(page.getByRole("heading", { level: 1 })).toContainText("¿En qué idioma respondes?");
      await expect(page.getByRole("heading", { name: /¿Quién viene\?/ })).toBeVisible();

      await page.goto(`${SITE}/answers`);
      await ready(page);
      await page.getByRole("radio", { name: "1 of 5" }).check();
      await expect(page.getByText(/^Yours is in\./)).toBeVisible();

      await page.goto(`${SITE}/prices`);
      await ready(page);
      await expect(page.getByRole("progressbar", { name: /^4 of 9/ })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Here is what you said so far." })).toBeVisible();
      await page.getByRole("button", { name: "Forget my answers" }).click();
      await expect(page.getByRole("progressbar", { name: /^0 of 9/ })).toBeVisible();
    });

    /* Chrome gives an open list and a small window no name of their own. */
    test("what opens in the app on the looks page is named", async ({ page }) => {
      await page.goto(`${SITE}/looks`);
      await ready(page);
      await page.getByRole("combobox", { name: "Font" }).click();
      await expect(page.getByRole("listbox", { name: "Font" })).toBeVisible();
      await page.keyboard.press("Escape");
      await page.getByRole("button", { name: "Add a picture" }).click();
      await expect(page.getByRole("dialog", { name: "Pick a picture" })).toBeVisible();
    });

    test("the check finds the pale words and makes them dark", async ({ page }) => {
      await page.goto(`${SITE}/languages`);
      await ready(page);
      const pale = page.locator("[data-pale-example]");
      await expect(pale).toBeVisible();
      for (const fix of await page.getByRole("button", { name: /^Fix/ }).all()) if (await pale.count()) await fix.click();
      await expect(pale).toHaveCount(0);
      await page.getByRole("button", { name: "Put the problems back" }).click();
      await expect(pale).toBeVisible();
    });

    test("a booking fills in the slip", async ({ page }) => {
      await page.goto(`${SITE}/bookings`);
      await ready(page);
      const slip = page.getByRole("complementary", { name: "The booking so far" });
      /* The hours of today that have passed are not offered, so take the first one that is. */
      await page.getByText(/^\d+:00 [AP]M$/).first().click();
      await expect(slip.getByText("2 to go")).toBeVisible();
      await page.getByRole("radio", { name: "Type" }).click();
      await page.getByRole("textbox", { name: /name/i }).fill("Ada Costa");
      await page.getByRole("button", { name: "Pay $25.00" }).click();
      await expect(slip.getByText("Booked. See you there.")).toBeVisible();
      await expect(slip.getByText("Ada Costa")).toBeVisible();
    });

    test("a plan stays picked through the sign up", async ({ page }) => {
      await page.goto(`${SITE}/prices`);
      await ready(page);
      await page.getByRole("slider").fill("1500");
      await expect(page.getByText("Team fits. It has room for 10,000.")).toBeVisible();
      await page.getByRole("button", { name: "Get Studio" }).click();
      await expect(page).toHaveURL(/\/parley\/sign-in\?step=sign-up&next=/);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(/sign up|account/i);
      await page.getByRole("button", { name: "Sign up with email" }).click();
      await page.getByRole("textbox", { name: "Email" }).fill("ada@plainui.dev");
      await page.getByRole("textbox", { name: "Password" }).fill("a Long passw0rd!");
      await page.getByRole("checkbox").first().check();
      await page.getByRole("button", { name: "Create my account" }).click();
      await page.getByRole("textbox", { name: "Your name" }).fill("Ada Park");
      await page.getByRole("button", { name: "Go on" }).click();
      await page.getByRole("button", { name: "Hearing from customers" }).click();
      await page.getByRole("button", { name: "Go on" }).click();
      await page.getByRole("main").getByRole("listitem").getByRole("button").first().click();
      await expect(page).toHaveURL(/\/parley\/checkout\?plan=studio&cycle=monthly$/);
    });
  });
