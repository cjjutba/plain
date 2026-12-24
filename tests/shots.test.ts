/*
 * The pictures of the free screens and the blocks. The pages show these in
 * place of the live thing, so a missing one is a hole in a card.
 */
import { readFileSync, readdirSync } from "node:fs";

import { expect, test } from "vitest";

import { flows } from "@/components/site/flows";
import { BLOCKS } from "@/lib/blocks";
import { SCREENS } from "@/lib/screens";
import { WALK, blockSize, cardShots, shotFile, shotModes, stepFile } from "@/lib/shots";

test("every free screen, block and step on a page has its picture, and no picture is left over", () => {
  const steps = flows().find((flow) => flow.name === WALK)!.steps;
  expect(steps.length).toBeGreaterThan(3);
  const wanted = [
    ...SCREENS.flatMap(({ name, mode }) => shotModes(mode).flatMap((look) => [shotFile(name, look, "wide"), shotFile(name, look, "phone")])),
    ...BLOCKS.flatMap(({ name, thumb }) => Object.values(cardShots(name, { size: blockSize(thumb) })).map(({ src }) => src)),
    ...steps.map(stepFile),
  ];
  expect(readdirSync("public/shots").map((file) => `/shots/${file}`).sort(), "Run pnpm screen:pictures with the site running").toEqual(wanted.sort());
  for (const file of wanted) expect(readFileSync(`public${file}`).subarray(4, 12).toString(), file).toBe("ftypavif");
});
