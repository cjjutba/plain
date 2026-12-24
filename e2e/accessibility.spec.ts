import AxeBuilder from "@axe-core/playwright";

import { BLOCK_VIEWS, SCREEN_VIEWS, SITE } from "./pages";
import { SIZES, expect, open, pick, settled, test } from "./test";

/*
 * Scans for what a machine can see: roles, names, labels and contrast, against
 * WCAG 2.2 A and AA. It reads the page and not the browser, so one engine is
 * enough. It can't tell if a page makes sense to someone who only hears it.
 */
test.skip(({ browserName }) => browserName !== "chromium", "One engine is enough");

/*
 * Left out everywhere. The first is still an experiment in axe, and takes the
 * initials in an avatar for a label. The second asks 24px of every small part
 * of a dense calendar or board, and can't see that the same thing has a larger
 * control next to it.
 */
const LEFT_OUT = ["label-content-name-mismatch", "target-size"];

/** What we know about and have not fixed. The test fails when an entry is no longer needed, so the list only gets shorter. */
const KNOWN: Record<string, string[]> = {
  /* A list or a grid has buttons between its rows, which a screen reader may leave out. */
  "rainbow-projects-screen": ["aria-required-children"],
  "apricot-table-screen": ["aria-required-children"],
  /* The same, and links by colour alone, which is part of the look. */
  "plum-chat-screen": ["aria-required-children", "link-in-text-block"],
  "midnight-onboarding-screen": ["link-in-text-block"],
};

for (const mode of ["light", "dark"]) {
  test.describe(mode, () => {
    test.use({ viewport: SIZES.desktop, contextOptions: { reducedMotion: "reduce" } });
    for (const { name, path } of [...SITE, ...BLOCK_VIEWS, ...SCREEN_VIEWS.filter((one) => !one.later)]) {
      test(name, async ({ page }) => {
        await pick(page, mode);
        await open(page, path.startsWith("/view/") ? `${path}${path.includes("?") ? "&" : "?"}mode=${mode}` : path);
        await settled(page);
        /* What is in a frame has a page of its own, and is scanned there. */
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).disableRules(LEFT_OUT).exclude("iframe").analyze();
        const known = KNOWN[name.split("?")[0]] ?? [];
        const why = violations
          .filter(({ id }) => !known.includes(id))
          .flatMap(({ id, help, nodes }) => nodes.map((node) => `${id}: ${help}. ${node.target.join(" ")} ${node.any[0]?.message ?? node.all[0]?.message ?? node.none[0]?.message ?? ""}`));
        expect(why).toEqual([]);
        expect(known.filter((id) => !violations.some((one) => one.id === id)), "Fixed, so take it out of KNOWN").toEqual([]);
      });
    }
  });
}
