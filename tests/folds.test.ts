import { expect, test } from "vitest";

import { FOLD_KEY, FOLD_SCRIPT, parseFolds } from "@/lib/folds";

test("only names of groups are kept from what is saved", () => {
  expect(parseFolds('["components/forms","/products/ai-assistant-app/flow"]')).toEqual(["components/forms", "/products/ai-assistant-app/flow"]);
  expect(parseFolds('["\\"]{}body{display:none}",4,null]')).toEqual([]);
  expect(parseFolds("{}")).toEqual([]);
  expect(parseFolds("not json")).toEqual([]);
  expect(parseFolds(null)).toEqual([]);
});

/* Runs the script the way <head> does, with a page made of the few things it touches. */
function run(saved: string) {
  const added: { textContent: string }[] = [];
  const document = { createElement: () => ({ textContent: "" }), head: { appendChild: (el: { textContent: string }) => added.push(el) } };
  const localStorage = { getItem: (key: string) => (key === FOLD_KEY ? saved : null) };
  new Function("document", "localStorage", FOLD_SCRIPT)(document, localStorage);
  return added.map((el) => el.textContent).join("");
}

test("the script in the head agrees with parseFolds", () => {
  expect(run('["components/forms"]')).toContain('[data-fold="components/forms"]');
  expect(run('["\\"]{}body{display:none}"]')).toBe("");
  expect(run("not json")).toBe("");
  expect(run("{}")).toBe("");
});
