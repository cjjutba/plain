import type { Page } from "@playwright/test";

import { SCORES } from "../components/icons/icon-scores";
import { ICONS } from "../lib/icons";
import { expect, ready, test } from "./test";

type Heard = { started: number; ended: number; contexts: number; loudest: number };

/* Counts what is played, when it is over, and how many contexts there are. */
async function listen(page: Page) {
  await page.addInitScript(() => {
    const heard = ((window as unknown as { heard: Heard }).heard = { started: 0, ended: 0, contexts: 0, loudest: 0 });
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...when) {
      heard.started++;
      for (let ear = 0; ear < this.buffer!.numberOfChannels; ear++) for (const x of this.buffer!.getChannelData(ear)) heard.loudest = Math.max(heard.loudest, Math.abs(x));
      this.addEventListener("ended", () => heard.ended++);
      return start.apply(this, when);
    };
    window.AudioContext = new Proxy(AudioContext, {
      construct(Real, given) {
        heard.contexts++;
        return new Real(...(given as []));
      },
    });
  });
}
const heard = (page: Page) => page.evaluate(() => (window as unknown as { heard: Heard }).heard);
/* Each card of the website's page of icons is a link to the icon, and a press plays it. */
const icon = (page: Page, name: string) => page.locator(`[data-picks] li[data-item="${name.toLowerCase()}"] a`);

/* The code comes a moment after the page, so the first presses may be silent. */
async function open(page: Page) {
  await page.goto("/icons");
  await ready(page);
  await expect(async () => {
    await icon(page, "Lock").click();
    await page.waitForTimeout(100);
    expect((await heard(page)).started).toBeGreaterThan(0);
  }).toPass();
}

/* Asked for it, Firefox froze the page about one time in ten, so only the other browsers are asked. */
test("Firefox is never asked how late its sound is", async ({ page, browserName }) => {
  await page.addInitScript(() => {
    (window as unknown as { asked: number }).asked = 0;
    const { get } = Object.getOwnPropertyDescriptor(AudioContext.prototype, "outputLatency") ?? {};
    Object.defineProperty(AudioContext.prototype, "outputLatency", {
      configurable: true,
      get(this: AudioContext) {
        (window as unknown as { asked: number }).asked++;
        return "mozInnerScreenX" in window ? 0.04 : get?.call(this);
      },
    });
  });
  await listen(page);
  await open(page);
  const asked = await page.evaluate(() => (window as unknown as { asked: number }).asked);
  if (browserName === "firefox") expect(asked).toBe(0);
  else expect(asked).toBeGreaterThan(0);
});

/* A screen is a page that has no IconSounds in it, as an app that did not add it. */
test("an app without the sounds is silent and loads nothing for them", async ({ page }) => {
  await listen(page);
  const scripts: string[] = [];
  page.on("response", async (response) => {
    if (response.request().resourceType() === "script") scripts.push(await response.text().catch(() => ""));
  });
  await page.goto("/view/pill-auth-screen");
  await ready(page);
  await page.locator("button:has(svg[data-sound])").first().click();
  await page.waitForLoadState("networkidle");
  expect(await heard(page)).toMatchObject({ started: 0, contexts: 0 });
  expect(scripts.some((code) => code.includes("outputLatency"))).toBe(false);
});

test("a click or a key plays the sound of the icon with its motion, and pointing at it does not", async ({ page }) => {
  await listen(page);
  await open(page);
  const { started } = await heard(page);
  await icon(page, "Bell").hover();
  await icon(page, "Heart").focus();
  expect((await heard(page)).started).toBe(started);
  await page.keyboard.press("Enter");
  await expect.poll(async () => (await heard(page)).started).toBe(started + SCORES.heart.length);
  expect(await icon(page, "Heart").locator("svg").evaluate((svg) => svg.getAnimations({ subtree: true }).length)).toBeGreaterThan(0);
  await icon(page, "Key").click();
  await expect.poll(async () => (await heard(page)).started).toBe(started + SCORES.heart.length + SCORES.key.length);
});

test("many fast presses share one context, never pile up and are all cleaned up", async ({ page, browserName }) => {
  await listen(page);
  await open(page);
  await page.evaluate(async () => {
    const buttons = ["Heart", "Bell", "Trash", "Star", "Home"].map((name) => document.querySelector<HTMLElement>(`[data-picks] li[data-item="${name.toLowerCase()}"] a`)!);
    for (let i = 0; i < 40; i++) {
      buttons[i % buttons.length].click();
      await new Promise((next) => setTimeout(next, 25));
    }
  });
  const during = await heard(page);
  /* Chrome can throw away what nothing holds on to. Here it does so while the last ones play and fade. */
  if (browserName === "chromium") await (await page.context().newCDPSession(page)).send("HeapProfiler.collectGarbage");
  expect(during.contexts).toBe(1);
  /* Three icons at once, and the ones that fade, each with two or three recordings. */
  expect(during.started - during.ended, "Recordings at once").toBeLessThanOrEqual(18);
  expect(during.loudest).toBeGreaterThan(0.1);
  await expect.poll(async () => { const now = await heard(page); return now.started - now.ended; }).toBe(0);
});

test("a recording that can't be read fails quietly, also when it is pressed twice", async ({ page }) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await listen(page);
  await open(page);
  const { started } = await heard(page);
  const tries = await page.evaluate(async () => {
    let tries = 0;
    OfflineAudioContext.prototype.decodeAudioData = () => (tries++, Promise.reject(new Error("Not a sound")));
    const button = document.querySelector<HTMLElement>('[data-picks] li[data-item="heart"] a')!;
    /* The same icon in two places, so the second press is not taken for the first one. */
    const other = button.cloneNode(true) as HTMLElement;
    /* The copy is only there to be pressed. It must not leave the page. */
    other.removeAttribute("href");
    button.after(other);
    button.click();
    other.click();
    await new Promise((next) => setTimeout(next, 300));
    return tries;
  });
  expect(tries).toBeGreaterThan(0);
  expect((await heard(page)).started).toBe(started);
  expect(errors).toEqual([]);
});

test("every icon is heard on its movement", async ({ page }) => {
  /* Set before the page opens, because the first sound can take long on a busy machine. */
  test.setTimeout(180_000);
  await listen(page);
  await open(page);
  /* The page draws what is near the window. Before it prints it draws every icon. */
  await page.evaluate(() => dispatchEvent(new Event("beforeprint")));
  await expect(page.locator("[data-picks] svg[data-sound]")).toHaveCount(ICONS.length);
  /* Each press writes the icon into the address. Safari's engine refuses that more than 100 times in 10 seconds, which no hand can do. */
  await page.evaluate(() => (history.replaceState = () => {}));
  /* Click each card once. Wait for the audio nodes themselves so this also tests a cold load. */
  const counts = Object.fromEntries(Object.entries(SCORES).map(([name, score]) => [name, score.length]));
  const starts = await page.evaluate(async (counts) => {
    const starts: { icon: string; cue: number; elapsed: number; firstAt: number; rate: number }[] = [];
    let pressed = 0;
    let icon = "";
    let cue = 0;
    let next: () => void;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (when = 0, offset = 0, ...rest) {
      const elapsed = performance.now() - pressed;
      const { currentTime } = this.context;
      const ear = this.context as AudioContext;
      /* Firefox can freeze when it is asked, so the player has a number of its own for it. */
      const latency = ("mozInnerScreenX" in window ? 0.04 : ear.outputLatency || ear.baseLatency || 0) * 1000;
      const rate = this.playbackRate.value;
      const data = this.buffer!.getChannelData(0);
      const loudest = data.reduce((most, x) => Math.max(most, Math.abs(x)), 0);
      const first = data.findIndex((x) => Math.abs(x) > loudest / 10) / this.buffer!.sampleRate;
      starts.push({ icon, cue: cue++, elapsed, rate, firstAt: latency + ((first - offset) / rate + Math.max(0, when - currentTime)) * 1000 });
      start.call(this, when, offset, ...rest);
      if (cue === counts[icon]) next();
    };
    for (const svg of document.querySelectorAll<SVGSVGElement>("[data-picks] svg[data-sound]")) {
      icon = svg.dataset.sound!;
      cue = 0;
      await new Promise<void>((resolve) => {
        next = resolve;
        pressed = performance.now();
        svg.closest("a")!.click();
      });
    }
    return starts;
  }, counts);
  expect(new Set(starts.map(({ icon }) => icon)).size).toBe(ICONS.length);
  for (const { icon, cue, elapsed, firstAt, rate } of starts) {
    const { sound, at } = SCORES[icon][cue];
    const { at: first, hit } = (await import(`../components/icons/sounds/${sound}`))[`${sound.replace(/-(.)/g, (_, letter) => letter.toUpperCase())}Sound`] as { at: number; hit: number };
    const heardAt = firstAt + (hit - first) / rate;
    /* The player can trim the time spent loading, but never more than that. */
    expect(heardAt, `${icon}: ${sound}`).toBeLessThan(at + 15);
    expect(heardAt + elapsed, `${icon}: ${sound}`).toBeGreaterThan(at - 15);
  }
});
