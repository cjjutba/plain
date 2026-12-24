/*
 * The pictures of the free screens and the blocks. The pages show these in
 * place of the live thing, so a missing one is a hole in a card.
 */
import { readFileSync, readdirSync } from "node:fs";

import { expect, test } from "vitest";

import { flows } from "@/components/site/flows";
import { BLOCKS } from "@/lib/blocks";
import { SCREENS } from "@/lib/screens";
<<<<<<< HEAD
import { WALK, blockSize, cardShots, shotFile, shotModes, smallFile, stepFile } from "@/lib/shots";
=======
import { WALK, blockSize, cardShots, shotFile, shotModes, stepFile } from "@/lib/shots";
>>>>>>> origin/main

test("only the page of a thing and the sidebar run it live", () => {
  const live = ["app", "components"].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: "utf8" })
      .map((file) => `${folder}/${file.replaceAll("\\", "/")}`)
      .filter((file) => file.endsWith(".tsx") && !file.startsWith("components/screens/") && /<iframe|<BlockFrame/.test(readFileSync(file, "utf8"))),
  );
  /* Each frame is a whole page to load and run. The last two are the demo of the showcase app. */
  const known = ["components/docs/block-frame.tsx", "components/docs/peek.tsx", "components/docs/pro-stage.tsx", "components/docs/stage.tsx", "components/site/starter.tsx", "app/(site)/showcase/page.tsx"];
  expect(live.filter((file) => !known.includes(file))).toEqual([]);
});

test("every free screen, block and step on a page has its picture, and no picture is left over", () => {
  const steps = flows().find((flow) => flow.name === WALK)!.steps;
  expect(steps.length).toBeGreaterThan(3);
  const wanted = [
<<<<<<< HEAD
    ...SCREENS.flatMap(({ name, mode }) => shotModes(mode).flatMap((look) => [shotFile(name, look, "wide"), smallFile(shotFile(name, look, "wide")), shotFile(name, look, "phone")])),
=======
    ...SCREENS.flatMap(({ name, mode }) => shotModes(mode).flatMap((look) => [shotFile(name, look, "wide"), shotFile(name, look, "phone")])),
>>>>>>> origin/main
    ...BLOCKS.flatMap(({ name, thumb }) => Object.values(cardShots(name, { size: blockSize(thumb) })).map(({ src }) => src)),
    ...steps.map(stepFile),
  ];
  expect(readdirSync("public/shots").map((file) => `/shots/${file}`).sort(), "Run pnpm screen:pictures with the site running").toEqual(wanted.sort());
  for (const file of wanted) expect(readFileSync(`public${file}`).subarray(4, 12).toString(), file).toBe("ftypavif");
});
