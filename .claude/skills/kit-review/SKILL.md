---
name: kit-review
description: "Look for bugs in the parts of Plain that already ship: components, blocks, screens, their docs and the MCP server. Use when CJ asks to review, audit or check the kit or a part of it. For a change you just made, use verify."
argument-hint: "[component, block, screen or category]"
---

# Review the kit

This looks for old bugs in parts nobody is changing. The checklist comes from the
three reviews so far, in pull requests #16, #24 and #28.

## 1. Set the scope

- Review what CJ named. If he named nothing, suggest one category from
  `lib/catalog.ts`, `lib/blocks.ts` or `lib/screens.ts`, starting with the parts that
  most others use, and ask.
- Only go through the whole kit if he asks for that. Then use a workflow, with one
  agent for each category.
- Read what is known already: "Known limits", "Known and left" and "Not fixed" in
  pull requests #16, #24, #28 and #36 (`gh api repos/cjjutba/plain/pulls/<number> --jq .body`), and in newer reviews. Don't report those again as
  new. If one is fixed by now, say so.

Work in a worktree of your own, made from `origin/main`. Build and start the site as
in steps 2 and 3 of the `verify` skill.

## 2. Look

For each part, read its source, its primitive, its guide in `lib/details/` or its
notes, and its tests. Then use it in the browser. Reading alone missed bugs that a
real key press found.

**Saving**
- A save that throws, answers `{ error }`, or answers `{ error: { message } }` the
  way Supabase does. The part puts back only that change, and says so.
- Two quick changes, where the first one fails or answers last.
- Undo, and then the same thing again.
- The app passes a new value, or `undefined`, while the part is open.
- After a save, the part shows and sends the new value.

**Focus and keyboard**
- During a wait, after a failed save and when the focused control goes away, the
  focus is not on the page.
- Closing a popup gives the focus back, also when it has no trigger.
- Popups inside a dialog open on top, take clicks and close one at a time.
- Arrow keys, Home, End and Escape do what the guide says. Nothing that is only
  decoration is a Tab stop.
- The focus ring shows in light and dark, and nothing cuts it off.

**Forms**
- It posts the right `name` and value. `required`, `disabled`, a form reset, and a
  reset the app calls off all work.
- The label and the error are tied to the field.

**Props**
- `className` wins over the part's own height, corners, shadow and padding.
- The caller's `ref` and handlers run, and `preventDefault` stops the part's own.
- With no callback, the control is not drawn. With no data, nothing breaks and no
  sample people or bills show.
- Every built-in word is a prop.

**Look**
- Light, dark, compact, 390 and 320 wide. No page scrolls sideways.
- Text is 4.5 to 1. Marks are 3 to 1.
- Very long words, hundreds of items, right to left, reduced motion.
- Dates near a clock change, other currencies, an emoji where text is cut.

**Docs and MCP**
- The props, defaults and keys in the catalog and the guide match the source.
- The usage code runs as it stands.
- `search_components` finds the part by everyday words. `get_component`, `get_block`
  or `get_screen` says what is true.

## 3. Prove each one

A finding counts when you made it happen. Write down the steps, what you saw and what
should happen. If you only read it in the code, mark it as not confirmed and try once
more. Drop what you can't show and what is only taste.

Then look for the same mistake in the other parts, with `grep`.

Rank them: data that is lost or wrong, someone who can't go on, wrong docs, then
looks.

## 4. Fix

If CJ asked only for a review, give him the list and stop.

- Fix the cause, in the shared part if there is one: `lib/block-utils.ts`,
  `lib/block-hooks.ts`, `lib/use-saved-list.ts` or `components/ui/`.
- A bug that a test can show gets one in `tests/components/`. See it fail before the
  fix.
- Ask CJ first about anything `.changes/README.md` calls breaking, and about a change
  to the look.
- Write a `fixed` note for each fix that people would notice. Correct the guide if it
  said something else.
- Keep to one category for each pull request. #16 was very large and hard to read.

Run the `verify` skill, then look again at the parts that use what you changed. The
second and third reviews found bugs that earlier fixes had left or made.

## 5. Report

In the pull request and to CJ:

- what you looked at, and what you did not
- what was wrong and what works now, the worst first
- what you found and left, under "Known and left", so the next review can read it
- what nobody tested, such as Safari or a real screen reader
