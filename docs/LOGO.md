# Changing the logo

The logo is drawn once, in `components/blocks/plain-mark.tsx`. The header, the footer,
shared links, every screen and its preview take it from there.

1. Put the new paths in `MARK`, on a 32 grid. `small` is the cut for 24 pixels and under. It can be the same drawing.
2. Run `pnpm logo`. It draws the icon of the browser tab and of a phone again.
3. Run `pnpm registry:build`, so an install brings the new one.
4. Look at `/`, `/view/wave-auth-screen` and `/view/deck-onboarding-screen` in light and dark.

Pictures can't follow by themselves. With the site running:

1. `pnpm screen:pictures` with the names of the screens takes the pictures of the free screens again.
2. `pnpm search:pictures` with the same names takes the small ones in the search again.
3. The pictures and films of Pro come from Plain Pro. The `docs/LOGO.md` there has the steps.

`pnpm check:consistency` fails when a preview draws a logo of its own, or when step 2 of the first list was forgotten.
