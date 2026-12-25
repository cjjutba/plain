---
name: new-screen
description: "Make a new screen for Plain, from measuring one reference to a pull request. Use when CJ asks for a screen, a flow or a new category of screens."
argument-hint: "[product or category]"
---

# Make a new screen

The rules for screens are in `AGENTS.md`, under Rules, from "A new screen is a
file in" to "Its look is a list". Read them and `DESIGN.md` first. This skill is
the order to work in, and what went wrong before.

Work in a worktree of your own, made from `origin/main`.

## 1. Pick one product

- If CJ named a product, use it. If he named only a category, suggest two or three
  successful products with a sentence on each, and wait for his pick.
- Check that nobody has it already. Other branches often hold screens and icons
  that are not in `main` yet:

  ```bash
  git fetch origin
  for b in $(git for-each-ref --format='%(refname:short)' refs/heads refs/remotes/origin); do
    git ls-tree --name-only "$b" components/screens/ components/icons/ 2>/dev/null
  done | sort -u
  ```

- Name it after how it looks, such as `deck-onboarding-screen`. Never after the
  product.

## 2. Measure it

The notes are private. They live in the project's files, in
`/mnt/project-files/references/plain/`, and never in this repo, which is public.
No company or product you measured is named in the code, a comment, a note, a
branch, a commit or the pull request. If you can't reach that folder, ask CJ
where to put them.

Read `research/<category>.md` there. If the category has no file, write one before
you build anything. Add the screen to `which-screen-from-what.md` too.

Open the live product in a browser and read computed styles, at 1280 or 1440 wide
and at 390. Don't make an account, submit a form or get past a sign in. For steps
behind an account, use captures, and say which steps came from them.

Write a section named `## <Product>, for <name>-screen` with:

- the date, and what was read live and what was not
- the steps in order, with their errors, waits and last page
- sizes, spacing, corners, type and colours, in light and in dark
- motion: what moves, for how long, on which easing
- what is ours: every place the screen differs from the product or fills a gap

A number you did not measure is a guess. Say so next to it.

## 3. List the parts

Before you write code, list the steps, the components each one uses, the
icons and the font. Then:

- **The sign in buttons lack something small.** Add a prop to
  `components/blocks/provider-buttons.tsx`. It is the one part the screens share.
- **An icon is missing.** If another branch has drawn it, copy that file as it is.
  Two drawings of one icon conflict when the branches meet. Otherwise draw it by
  the icon rules in `AGENTS.md` and `DESIGN.md`.
- **A font.** An `@fontsource-variable` package, only if the font is free.

For more than one screen, commit the shared icons and fonts first,
then each screen in a commit of its own.

## 4. Build it

Use a screen of the same category as the example for the file's order: imports, the
comment about the look, `look`, the samples that props replace, then the parts.
The comment can't come first in the file, because the shadcn CLI drops it there.

These are easy to miss:

- **Popups leave the screen.** A dialog, sheet, select, menu or popover draws into
  `<body>`, so the look does not reach it. Give its content `look` and
  `data-density` too.
- **The product's grey is often too faint.** Text needs 4.5 to 1 and the edge of a
  field 3 to 1, in both modes. Change the colour and write it down under what is
  ours.
- **Every save can fail.** Use `attempt` from `lib/block-utils.ts`. Show the error
  on the step where it happened, and keep the answers when someone goes back.
- **Forms.** A form that holds a password has `method="post"`, or the password can
  land in the address before the page is ready.
- **Less motion.** With reduced motion on, things stand still or fade.
- **Phones.** Fields have 16px text there, or iOS zooms in.

Focus was the most common fault in the onboarding flows. It must never fall back to
the page. Decide where it goes:

- when a step opens: the title or the first field
- while something saves: it stays on the button, so use `aria-disabled` and not
  `disabled`
- after a save that failed: the button, Try again or the field that is wrong
- when the control that has it goes away: the thing that took its place

## 5. List it

| Place | What |
| --- | --- |
| `registry.json` | The item, with every component, icon and lib file it imports, and the font under `dependencies` |
| `lib/screens.ts` | The entry with `usage`, `notes`, `props`, `height` and `mode`. A new category also goes in `ScreenCategory` and `SCREEN_CATEGORIES` |
| `components/docs/screen-demos/` | The demo, and its line in `index.tsx`. For a flow, use `useSteps` from `shared.tsx`, so `?step=` opens any step. Make one answer fail on purpose |
| `.changes/unreleased/` | One `new` note for each screen. One for the new icons |
| `README.md` | The Screens line, if what it says is no longer true |

Then run `pnpm registry:build` and `pnpm check:consistency`.

## 6. Walk it

Run the `verify` skill. For a screen, its step 4 means all of this:

- Walk it from the first step to the last with only the keyboard, at 1440 and at
  390, and once with reduced motion. After each key, check that something visible
  has the focus.
- Make every save fail once, and go on from there.
- Go back from each step, and check that the answers are still there.
- Hold Enter down. It must not run through steps nobody has read.
- Look at every step in light, dark, compact and at 320 wide. Nothing covers a
  button, the demo's step picker included.
- Put your screenshots next to the product. Fix what differs, or write it down as
  ours.
- Search the whole repo and your commits for the product's name. It must not be
  there. Make the private notes true to what you built.

## 7. Hand it over

Open a pull request. In it, list each screen, what you walked and the known limits.
Tell CJ in the chat, not there, which product each one was measured on. Don't merge
it. When CJ asks for that, use the
`land` skill.
