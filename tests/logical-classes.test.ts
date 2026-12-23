import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

/* ps-4, me-auto, end-2 and text-start mirror in a right to left page, and pl-4, mr-auto, right-2 and text-left do not. */
const PHYSICAL = /(?<=[\s"'`:])-?(?:(?:p|m)[lr]-[\d[(a]|(?:left|right)-[\d[(a]|(?:border|rounded)-[lr](?=[-\s"'`])|text-(?:left|right)(?=[\s"'`]))/;

test("blocks and screens name their sides start and end", () => {
  const found = ["components/blocks", "components/screens"].flatMap((folder) =>
    readdirSync(folder).flatMap((file) =>
      readFileSync(`${folder}/${file}`, "utf8")
        .split("\n")
        /* The one that is centred, with a margin of half its size, is the same both ways. */
        .filter((line) => PHYSICAL.test(line) && !line.includes("left-1/2 -ml-4"))
        .map((line) => `${file}: ${line.trim()}`),
    ),
  );
  expect(found).toEqual([]);
});
