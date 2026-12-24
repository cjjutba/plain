# What real auth pages share

Read from the live pages on 22 December 2026, signed out, at 1280px. Only what
was on the first screen is counted. Nothing was submitted, so later steps are
not covered. Airtable, Webflow and GitHub's sign up and reset pages showed a
bot check and are left out.

## Sign in

16 products: Linear, Vercel, Notion, Stripe, Figma, Resend, Supabase, GitHub,
Slack, Cal.com, Framer, PostHog, Railway, Neon, Asana, Dropbox.

| Pattern | Count | Who |
| --- | --- | --- |
| Google | 15 | All but Supabase |
| No password on the first step | 10 | Linear, Vercel, Notion, Resend, Slack, Framer, PostHog, Railway, Asana, Dropbox |
| Email and password together | 6 | Stripe, Figma, Supabase, GitHub, Cal.com, Neon |
| No card around the form | 11 | Linear, Vercel, Notion, Figma, Resend, Supabase, GitHub, Slack, Framer, Neon, Asana |
| Providers above the email | 10 | Linear, Figma, Resend, Supabase, Cal.com, Framer, Railway, Neon, Asana, Dropbox |
| SSO | 7 | Linear, Vercel, Notion, Stripe, Figma, Supabase, Cal.com |
| GitHub | 6 | Vercel, Resend, Supabase, PostHog, Railway, Neon |
| Passkey | 5 | Linear, Vercel, Notion, Stripe, GitHub |
| Microsoft | 5 | Notion, Cal.com, Neon, Asana, Dropbox |
| Apple | 4 | Notion, GitHub, Slack, Dropbox |
| Split page | 2 | Supabase, Neon |

- Two or three providers often sit side by side with only their names. Four or
  more are stacked with the whole sentence, or put in a grid.
- The title names the product. One line under it at most.
- The forgotten password link sits on the password's own label row.

## Sign up

7 products: Vercel, Stripe, Resend, Supabase, Cal.com, PostHog, Linear.

- None asks for the password twice. The three that ask for one show it once.
- Five say that going on means agreeing to the terms, in a line of text. None
  uses a checkbox for it.
- Six link to sign in.
- Only Stripe asks for a name on the first step.

## Forgot password

5 products: Stripe, Supabase, Cal.com, PostHog, Dropbox.

- One main email field and one button. Stripe adds an optional backup email.
- Three have a way back to sign in in the form.
- The text says what will arrive, a link or a code.

## OpenAI Platform, for `pill-auth-screen`

Read on 23 December 2026 from captures of its sign up, log in and reset pages.
Measured on 1920px captures of what looks like a 1512px window, so a pixel
either way is possible.

- Steps to log in: email, then password or a one-time code. To sign up: email,
  password or a one-time code, the code, then name and birthday. To reset: a
  page to confirm, the code, the new password twice, then "Password changed".
- One column, 340px wide. The title starts 142px from the top, 32px in a
  regular weight. No card.
- Fields and buttons are 52px pills. 12px between fields and between
  providers, 24px between a field and the button, 32px under the title.
- The label is the placeholder, and moves onto the border on focus or with a
  value. On focus the border and the label turn blue. With an error they turn
  red, and the message sits under the field behind a filled mark.
- Providers have their logo on the left at a fixed place, not centred.
- The email from the step before stays, read only, with Edit at its end.
- The password rule shows in a box once typing starts, and turns blue with a
  tick when it is met. 12 characters is the only rule.
- Black button near #131313, a blue accent for links and focus, light borders.

What `pill-auth-screen` changes: Figtree for OpenAI Sans, which is not free.
Darker placeholders and labels, because the originals are too pale to read
well. No phone button. A wait before another email can be sent. Dark colours,
which were not in the captures.

## Render, for `grid-auth-screen`

Read from the live pages on 23 December 2026, signed out, at 1512 by 900 and at
390px, in dark and light. Sizes and colours are computed styles. Nothing was
submitted, so what comes after a sign in, a sign up or a reset was not seen.

- Four pages: sign in, sign in with SSO, sign up, reset. SSO keeps the page and
  swaps the two fields for a work email. Its button then turns into Email.
- One column, 364px wide, centred in the space above the last 32px. A 32px
  mark, 16px, the title (32px medium, 28px on a phone), 32px, the form.
- Corners are square everywhere. Fields are 40px, the main button 48px,
  providers 40px. 8px from a label to its field, 16px between fields, 24px on
  each side of the "or" line, 32px above the link to the other form.
- Sign up starts with the email alone. The password slides open as soon as the
  email has something in it. Its placeholder is the rule, 8 characters.
- Three providers in a row and "More options" under them. Two more then share a
  second row. Sign up leaves SSO out, so its rows have two.
- An empty form shows the error under the email: a red border, a filled mark
  and a line of text.
- Dark: page #0d0d0d, text #f0f0f0, second text #c7c7c7, field border #6b6b6b,
  grid #4d4d4d, link #d1b8ff, focus #8ad6ff, error #e23642.
- Light: page white, text #141414, second text #6b6b6b, field border #c7c7c7,
  link #8a05ff, focus #0088e5, error #af1d27.
- The main button turns #8a05ff under the pointer.
- Lines of 32px squares fill two corners from about 1024px. Top left and bottom
  right on sign in, the other two on sign up, both sides on reset. They appear
  in a random order, a few hundred milliseconds in all.
- The letters of the title come in one after another.

What `grid-auth-screen` changes: Inter Tight for Neue Montreal, which is not
free. Of eight free fonts it was the closest, within 2% on four lines of text.
Our own words, and our own drawing of the grid. Darker placeholders in light. No
bot check. The squares do not move away from the pointer. The last three steps
are ours.

## Typeform, for `panel-auth-screen`

Read from the live pages on 23 December 2026, signed out, at 1440 by 900 and
from 390 to 1280px wide. Sizes and colours are computed styles. No account was
made. The login was sent with a made up word for an email, to see the error. The step after a known email, and the reset, were not seen.

- Three pages: login, login with SSO, sign up. The sign up first asks how, then
  shows the form for an email. It has no dark mode.
- Login: a 56px bar, then a box with 12px corners, 20px from the sides and 16px
  from the bottom. The form is on the left half in #f7f7f8, the panel on the
  right in #2a222b. SSO keeps the box and drops the panel.
- Sign up: the panel fills the left half, edge to edge. The white half on the
  right has 12px corners on its left side and a bar of its own.
- The panel goes at 1024px and below. The login form then starts at the top.
- One column of 400px. Title 24px, text 16px on 20px lines, 48px, the providers,
  the email, one button. 16px between all of them, 8px from a label to its
  field. Fields and buttons are 44px with 12px corners, 16px text.
- The font is the one of the device.
- Text #3c323e, second text #655d67, lines rgb(81 76 84 / 0.15). The main button
  is #3c323e and turns #655d67 under the pointer. Focus darkens the border of a
  field, and puts a 1px line of #b96dd5 around a link.
- An error: border #ce5d55, a tint behind it, and 12px text in #913b21 behind a
  triangle.
- A new password shows six rules once typing starts: 10 characters, an uppercase
  letter, a lowercase letter, a number, a symbol, no part of the username.
- Agreeing to the terms is a checkbox. "See options" opens three switches, all
  off.
- The slides are 75% of the panel, 24px inside, with a picture of 492 by 230.
  The ones beside it are at 95%. They move every 5 seconds, in about 400ms.
  Under them: back, pause, a dot each, next, all 24px.

What `panel-auth-screen` changes: our own words and our own drawings in the
slides, made in code. The form is in the middle of its half, not 3px to the
side. Labels over the fields on the sign up too, where the product has only
placeholders. The email step does not say whether there is an account. Slides
wait under the pointer and never start with less motion. No customer logos, no
bot check. The dark colours, the password step and the four steps after an email
are ours.

## Stripe, for `wave-auth-screen`

Read from https://dashboard.stripe.com/login, /reset and /register on 23 December
2026, signed out, at 1440 by 900 and from 320 to 1920px wide. No account was
made. The login was sent with made up words for an email, and no message about a
wrong password appeared. The code from an authenticator app, the email checks and
the new password were not reached live. Signing in another way, text and backup
codes and the screen after a reset were not seen at all.

- Page: white, a 76px header with a 1px line under it (66px on narrow windows),
  and two 1px guide lines at max(16px, half the width less 633px) from the sides.
- Card: 540px wide at x 450, y 138 (18% of the height less 24px), 12px corners, a
  soft double shadow. 64px inside. The last strip is a 6px white frame round a
  64px translucent box with an 8px backdrop blur and 6px corners.
- Narrower: the card shrinks to half the width less 16px, never under 368px.
  Padding is 16px. Below about 1000px the spacing tightens: title 20px and
  heavier, 2px from a label to its field, 46px fields. Below 500px there is no
  card and no ribbon, with 32px at the sides.
- Title 22px on 36px lines, regular, #3c4257. Labels 14px, #3c4f69. Fields 44px,
  6px corners, 1px #d4dee9. Focus: 1px rgb(164 151 252) and 4px
  rgb(224 217 251), faded in over 240ms.
- Button 44px, #675dff, 16px medium, pale purple until both fields are filled.
  Other ways: 42px, 8px apart, purple icons, names in 16px. A 200 by 140 purple
  glow follows the pointer behind their borders.
- SSO: in the same card, the password and "Remember me" fade, blur to 6px and
  close over 250ms ease-in-out. The footer link ends 137px higher.
- Waiting: grey disabled fields, a pale button with a spinner that turns in
  700ms.
- Reset: the card is 542px tall, with an email, an optional backup email, one
  button and a link back. No strip.
- Sign up: a 960 by 736 sheet with 8px corners over a blurred dashboard. Form on
  the left with 46px fields and a country menu, three benefits on the right.
  Under 1024px it is one card on a slanted gradient with Google first.
- Ribbon: a canvas fixed behind the page, from the top left of the card to the
  bottom right corner. Blue to pink, an orange middle with fine strands, a narrow
  gold fold and a violet edge at the foot. 34 frames a second apart: the edges
  swing 40 to 60px, up to about 115px from end to end low down, at 1 to 15px a
  second. Two slow waves that travel down it, about 17.5s and 14.25s long, fit
  those frames to about 10px. Where there is no canvas the page has a still
  picture.
- The font is Söhne. Hanken Grotesk is the closest free one we measured, 0.96 to
  1.02 of its widths.

What `wave-auth-screen` changes: our own words and our own WebGL, written from
the frames, with a still SVG in place of the picture. Field edges are #8792a2 and
the words on the pale button are dark indigo, for contrast. The sign up keeps our
shorter checkbox text, so its button sits 40px higher, and under 1024px it keeps
the card. At 768px the ribbon leaves by the right side and its lower tail does
not come back into view. Never saying whether an account exists, the product's
"mobile verification" variant is left out. The dark colours and every step after
a password or an email are ours.

## PostHog, for `sky-auth-screen`

Read from the live pages on 23 December 2026, signed out, at 1440 by 900 and
from 320 to 1280px wide. Sizes and colours are computed styles. No account was
made. A made up word and an `example.com` address were typed into the email
step. The password for a known account, the two step code, SSO, the email
checks, the new password and everything after sign up were not seen.

- Three pages: login, sign up, reset. The email comes first and the password
  slides open in the same card. They have no dark mode.
- The page: a soft white glow over a gradient, #eef4fa to #dbe8f4 at 55% to
  #c4d8ea. Two code comments at 44, 36, 12px on 19.5px lines in the mono font
  of the device, the first one bold.
- The card: 432px, 16px corners, #f6f5f0, a 1px #e3e0d4 border, shadow
  0 16px 40px, 32px by 36px inside (20px at the sides below 576px). At 1440 the
  login card is 526px tall, sign up 520, reset 277, sign up with a password 660.
- The wordmark is 40px tall, 28px below 576px. The comments go below 576px.
- Title 20px on 25px, bold. Text 14px on 20px in #404040. Labels 14px semibold.
  The font is RoundHog, a round grotesque of their own.
- Region menu and fields 37px with 6px corners. A focused field gets a darker
  border and a 3px ring. Focus rings elsewhere are 2px #f54e00.
- Main button 49px, #f7a501, with a #b17816 border and a 3px lower edge. Under
  the pointer it rises 0.5px and the edge grows to 3.5px. Pressed, it sinks
  0.5px and the edge shrinks to 2.5px. Nothing eases.
- A dashed line, "or continue with", then bare logos in 52 by 49 buttons, 16px
  apart, named in a dark tooltip.
- An error is 14px in #db3707 behind a round 20px icon, 8px under the field.
- Motion: the comments type at about 41ms a letter, after about 400ms, with
  about 440ms between the lines. They do not erase. A new step clears them and
  types the next pair. The caret blinks every 1.05s, hard, and holds still with
  less motion. A new page rises 8px and fades in over 280ms,
  cubic-bezier(.16, 1, .3, 1). The password opens in about 100 to 200ms. The
  dialog fades in over 200ms over a 5px blur.

What `sky-auth-screen` changes: Inter for their font, set a little tighter to
match their line widths within about 1%. No mascot, and our own comments and
words. Their login also makes accounts. Ours keeps the two apart, and the
password opens for every email, so neither says whether one exists. Borders,
links and notes are darker for contrast. Fields are 16px on phones. Nothing
takes focus on first load. SSO and key icons stand where they have two other
buttons. The dark colours and the two step, SSO, email, new password and last
steps are ours.

## Cosmos, for `gallery-auth-screen`

Read from the live pages on 23 December 2026, signed out, at 1440 by 900, and
at 1024, 768, 390 and 320px wide. Sizes and colours are computed styles. No
account was made. One login was sent with an `example.com` address, to see the
error. The sign up was followed to the password step, with every call to their
API answered inside my own browser.

- Two halves of 720px. The form on white, the pictures on about #f3f1f0.
  At 768px the picture half is gone. At 390 and 320px a wall asks to download
  the app, so there is no web form on a phone.
- One column of 344px, its middle 8px above the middle of the page. A mark of
  six dots at the top (41 by 40px at y 44), the name at the bottom (y 837).
- Title 20px on 23px, medium, -0.02em. 4px under it, 14px grey on 22px. 24px
  to the first field.
- Fields 52px, 16px corners, a 1px border at 12% ink, 12px apart, 15px text,
  16px inside. Only a placeholder, no label that floats.
- The button is a 56px pill, 14px medium. Grey like the picture half until the
  form can be sent, then black. 150ms, cubic-bezier(0.4, 0, 0.2, 1). Waiting is
  grey with a 16px spinner.
- "Forgot password?" 14px, light grey, 12px under the button. Terms 12px on
  20px, two lines.
- Back is a 32px button at 36, 47, on the reset and after the first sign up
  step.
- An error is 12px red on the left, 12px under the field. For an unknown email
  the login says so, which tells anyone who has an account.
- Sign up asks one thing at a time. The six dots fill, one a step.
- On the login the pictures are 245 by 195, 384 by 530 and 139 by 196px, with
  2px corners, the first and last cut by the edge. The caption is 10px on 11px,
  two lines, in the bottom left of the half.
- The pictures do not scroll or drift, and hover and the wheel do nothing
  (watched at rest for 50s). They move when the sign up moves on: in about
  285ms they fold, easing in and out, into a pile of about 101 by 108px in the
  middle. The set changes at about 545ms, and opens in about 415ms, fast then
  slow. A fourth picture fades in over about 250ms.
- The form fades out in 350ms, and the next one fades in over 350ms, starting
  about 60ms later. Nothing in it moves.
- The font is Cosmos Oracle, not free. Geist is the closest free one tried: a
  line of text is within 3px of theirs.
- Not seen live: name, age, interests, check your inbox, a new password, signed
  up. No step for a code and no other way to sign in showed.

What `gallery-auth-screen` changes: our own words, and eight pictures drawn in
code. A ring of five arcs for the six dots. The label floats up once a field is
filled, and at rest looks like theirs. Darker field borders, placeholder and
grey text, for contrast. The errors never say whether there is an account.
Name, age, interests and every step after the password are ours, and so are the
dark colours and the phone layout.

## Clerk, for `circuit-auth-screen`

Read from the live pages https://dashboard.clerk.com/sign-in and
https://dashboard.clerk.com/sign-up on 23 December 2026, signed out, in light
and dark, at 1440 by 900 and from 320 to 1280px wide. Sizes and colours are
computed styles. No account was made. The sign in was sent once with an address
at example.com, to see the error.

- Sign in: one card of 400px, 12px corners, in the middle of the page. An inner
  card (8px corners, 32px by 40px inside) sits on a footer that is 3% white
  over it. Under the inner card are two strips: the link to sign up, then a
  49px strip for the maker's mark. Page footer 24px from the bottom.
- Dark: page and card #1b1b1f, second text #adadb7, lines white 7%, input ring
  white 11%, button #846bff with black text. Light: page #ececee with a cyan
  band top left and a lavender one bottom right, card #ffffff, footer #f7f7f7,
  text rgb(43,43,52), button #6c47ff with white text.
- Title 16px medium, text 14px. Four provider buttons with an icon only, 33px
  high, 6px corners, 8px apart. Fields and buttons are 33px high.
- The button has a light top edge (white 11% fading to nothing), a 1px ring of
  its own colour and two small shadows. A play shaped arrow after the word.
- Sign up: two halves from 1024px up. The left one is a shade lighter with a
  notched right edge and holds the card, with a soft cyan to violet glow behind
  it. The right one holds a quote that changes. Terms under the left half.
  One column at 768px and below.
- Behind the sign in card: two faint chamfered shapes, and a 1px line at 5%
  that runs across the page behind the card with 8px rounded turns.
- Light on the lines, drawn on a canvas: dots about 3.6px apart, about 72px
  long, cyan at the tail and violet at the head, about 300px a second at a
  steady speed. It comes round every 6s on the sign in (4.5s moving, 1.5s
  resting), about 6.5s at the top of the sign up, 5s bottom left and 7.7s under
  the quote.
- The quote changes about every 7s, over about 1.5s, with a small scale, a
  turn of 1 degree and a blur of 4px.
- Hover: provider buttons get white 3%, the main button lightens in 100ms.
  A focused field adds a 4px ring at white 15%, in 200ms. Nothing shrinks on
  press.
- Waiting: the button fades to about half with a 16px spinner that turns once
  in 400ms, and the rest of the card dims.
- An error: the card grows 31px in about 200ms, then the 14px red line with its
  icon fades in from 5px above, about 450ms in all.

Not seen live: the password step, forgot password, the other ways to sign in,
the code by email with its resend countdown, verifying an email, the new
password, and the change from one step to the next. These follow common
patterns and our own judgement.

What `circuit-auth-screen` changes: our own words, lines and light. Geist, which
is within 1px of the product's paid font on the widths checked. Microsoft,
GitLab, GitHub and Google as providers. Highlights of the kit in place of
quotes, with a pause button. Edges of fields, buttons and code boxes are darker,
for 3:1 (#6e6e76 dark, #8c8c94 light). The small links in dark are #9078ff, for
4.5:1 on the footer. 16px text in fields on phones. Focus outlines. The reset
button stays on and says what is wrong. The passkey step and the last step are
ours. "Protected by" names the app, not a vendor.

## Greptile, for `lattice-auth-screen`

Read from the live pages on 23 December 2026, signed out, in headless Chrome, at
1440 by 900 and from 320 to 1920px wide. Sizes and colours are computed styles.
The motion was read from a screen recording of the login, frame by frame. No
account was made and no reset was asked for. The login was sent once with an
`example.com` address and a made up password, to see the wait and the error.
The steps after a sign up or a reset were not seen.

- Pages: login, sign up, forgot password. SSO keeps the login page, drops the
  password and turns the last button into one for a password.
- From 1024px a form column of 40% and a panel. The column is a box with 4px
  corners, 16px from the sides and 8px from top and bottom. Below 1024px the
  panel is gone and the box fills the page (8px margins on a phone).
- The form is at most 380px, in the middle of the box. A 48 by 64 mark, 4px, the
  title, 4px, a line with a link to the other page, 48px, the form (40px at
  768, 28px on a phone).
- Fonts: Anybody at its normal width for the title, 30px semibold on 36px (24px
  on a phone). DM Sans for the rest, 14px, 16px in fields.
- Fields are 44px (40 at 768, 36 on a phone). Label to field 4px on the login, 8px
  on the sign up. Buttons are 40px with 4px corners. Providers 12px apart on the
  login, 16px on the sign up.
- Dark only: page #171717, box #1b1b1b, text #f7f7f7, second text #a3a3a3, field
  border #333333, providers white at 10% with a 15% border, main button #2be9a0
  with black text, link #5882ff, panel #3d3654.
- Hover: the main button drops to 90%, providers go to 15% and 25%. 150ms,
  cubic-bezier(0, 0, 0.2, 1).
- Waiting: the button says it is loading behind a spinner at 30%, and every
  provider dims to 30%. A wrong login shows a red tinted box over the email.
- A new password needs 12 characters, an uppercase letter, a number and a
  symbol. What is missing is listed in a box that slides out under the field in
  200ms, in two columns.
- Sign up has the terms at the foot of the box. Forgot password is one centred
  column of 350px with no panel: title 24px, a 32px field, the button, a link.

The panel, at 900px tall. It is a square canvas as tall as the window, in the
middle of the panel.

- A column of thin strings 255px wide, two hands of them crossing, the front
  ones solid and the back ones at about 60%, in orange and two pinks. It slides
  down at about 16px a second.
- Five tiles down its middle, centres at 97, 266, 450, 634 and 803, 66px square,
  in blue with a dotted sphere that turns.
- Four 15px yellow squares, 88px from the middle of one tile, which is 132px.
  Every 2 seconds they travel to another tile in about 1 second, slow at both
  ends, and turn 90 degrees, clockwise going down. The tiles they pass grow as
  they go by. The squares wink off once or twice after they arrive.
- About every 13 seconds the tiles stutter out over 1.1s, stay away for 1.2s
  and stutter back in 1s. The strings keep going.
- Two lines of bold 14px in yellow beside the column, at the foot.

What `lattice-auth-screen` changes: our own weave (two pitches, so the
crossings drift), our own five figures in the tiles, our own words and caption.
Field and provider borders are lighter in dark, to reach 3 to 1. The error red
is lighter. A password has to be 8 characters, not 12. An eye shows the
password. Empty and wrong fields say so under the field, where the product
leaves it to the browser. The light mode, the code step, the link step, the new password and
the last step are ours.

## Heidi, for `dialog-auth-screen`

Read in December 2026. Live and signed out: https://scribe.heidihealth.com/ at
1440 by 900, and at 320, 390, 768, 1024 and 1440 by 500. No account was made.
The form was sent empty and once with a made up word. Today that page asks only
for an email and offers Google and Apple. The log in with "Welcome back", the
sign up with names, the set up, and the password, code, second step and reset
pages were not seen live. Their sizes come from captures of what looks like a
1512 by 945 window, so a pixel or two either way is possible.

- The first page is a card over a blurred picture of the app under 50% black.
  Card: 512px wide, 24px corners, 32px inside, shadow 0 30px 60px -12px
  rgb(120 90 60 / 0.25). Title 30px on 37.5px, weight 500, a serif.
- Fields 36 to 40px, 12px corners, 1px #f4e7dd. Buttons 40px, 12px corners,
  16px medium. Main button #4c2934, hover #28030f, pressed #211217. Provider
  buttons #f4e7dd, hover #f0dfd1, pressed #ecd7c6. Text #211217, second text
  #755760. Buttons change in 200ms on cubic-bezier(0.4, 0, 0.2, 1), fields in
  150ms. Focus: a 1.5px ring, #2255c3 on a button.
- Below 640px the card is a sheet on the bottom edge, full width, 10px top
  corners.
- The card comes in over 150ms, keyframe easing "ease": from 95% size, 2% of
  its height lower and clear. The backdrop fades in over the same time.
- Error under the field, 4px below, 14px #ce2c31, border #e5484d.
- The log in: mark with name, title, an italic serif line, email, "Sign in with
  email", "or", Google, Microsoft, Apple, "No account? Create one". 604px tall.
- The sign up: names side by side, work email with a hint, country, an
  agreement, the main button pale until filled, Google, a way to log in.
  671px tall, 16px between groups.
- The second kind of page: #faf9f7 with wide curved bands, a 496px card with
  24px corners, 48px inside, no shadow. Mark 65px from the top, title 24px
  semibold 65px under it. Fields and main button 48px, 16px text.
- Its steps: password (with "Reset password"), a choice of second step
  (authenticator app, email, text message), a one field code, password setup
  with a second field, and reset password with a second field. Reset goes by a
  code by email.
- After sign up, a card over the app asks for the organisation, the specialty,
  the team size as chips and the role.

What `dialog-auth-screen` changes: Source Serif 4 for Exposure, Figtree for
General Sans, Inter on the second pages. Our own words, mark, app drawing and
bands. No count of hours or users. Darker field edges (#a98a90 and #8c8c8c,
3:1) and a darker error red. It is a page, not a popup, with a `main`. Empty
fields say what is wrong. A "Change" link beside the email, a countdown before
a code can be sent again, a last step, and the dark colours are ours. No phone
field. The step change inside a card could not be seen, so ours repeats the
entrance over the app and fades on the plain cards.

## Mercury, for `lilac-auth-screen`

Read from the live login and forgot password pages on 23 December 2026, signed
out, at 1440 by 900 and down to 390px wide. Sizes and colours are computed
styles. No account was made. The login was sent once with a made up
`example.com` address, to see the error. No reset email was sent.

Not seen live: sign up (the page answered with a bot check, so it was left
there), and every step after a password that works. The two step code is taken
from the styles and scripts the public login page loads, not from a rendered
screen.

- A lavender page, #ededf3. The logo at 40, 36. "Open account" at the right.
- A white card 468px wide with 12px corners, in the middle, at least 104px from
  the top and bottom. Two parts, divided by a 1px line: the form, padded 40,
  and the passkey part, padded 24, 40, 40.
- Title 19/28 at weight 400. Labels 13/20 in a 24px box, #535461. Fields 40px
  with 8px corners, #fbfcfd, 15/24 text. 16px between fields. "Forgot
  password?" 12/20 in #70707d.
- Buttons are 40px pills that hug their words, 32px inside, 15/24 at weight 480,
  #5266eb, #465bd1 under the pointer, 40% until both fields are filled.
- Hover turns a field white. Focus is a 2px ring of #707393, inside a field and
  outside a button. A press shrinks to 99%.
- An error sits under the field in 12/20 #b0175f behind a 13px triangle, with a
  faint #d03275 border. It came after about 1.5s. The message said the account
  does not exist.
- The forgot page is the same card, 388px high.
- Under 540px there is no card and no shadow. The page is white, content starts
  at 88px and the main button is full width.
- The login stays light when the device asks for dark.

Motion:

- Fields: every property, 80ms, linear. None on the way into focus.
- Buttons change at once.
- Waiting: three dots of 8px rise 6px and fade, 1.5s
  cubic-bezier(.05, .2, .35, 1), 0.1s apart. The button drops to 40%.
- A message fades in over 500ms while rising from the edge to 48px, stays 3s,
  and fades out in 500ms.
- A spinner turns once in 0.8s.
- Steps change at once.

Two step code, from the public files: one field 268 by 64, 38px digits spaced
12px, a ghost 000-000, a line under it, "Trust this device for 30 days", a way
to a backup code and a passkey, and a help row. A new device is checked by an
emailed link. A backup code is four groups of four.

What `lilac-auth-screen` changes: our own words, mark and drawings. The font is
Instrument Sans, within about 1% of the product's widths, and weights 360 and
420 became 400. Field, eye and checkbox borders are darker for 3:1. A button
with nothing to send is pale with dark text instead of 40% opacity, and can
still be pressed to show what is missing. The ghost digits and the green are
darker. A wrong login does not say whether the account exists. Sending again
counts down 30s. The referral pane beside sign up is left out. The sign up and
set up steps follow the product's general shape and could not be compared with
a live page. The dark colours are ours.

## Vercel, for `auth-screen`

Seen on 24 December 2026 in captures of its log in, two-factor step and sign up,
about half the real size. The live pages could not be opened that day, so every
size here is worked out from a capture and can be some pixels off.

- Log in: no card. The mark at the top left and Sign Up at the top right. In a
  column of about 320px: the title at about 32px, the email with no label over
  it, a black button, a line, then Google, GitHub, Apple, SAML and passkey as
  white buttons of about 48px, "Show other options", and "Don't have an
  account?" with Sign Up in blue. Terms and privacy at the bottom.
- The code of a second factor: the same open column, six boxes, a black button.
- Sign up: a white card of about 550px with 80px at its sides. First "Plan Type",
  two rows in one frame with a blue round tick on the chosen one and a pill with
  the plan at the end, the team name, a black Continue and a line about the
  terms. Then the email, with "Other Sign Up options" in blue. Then a code of six
  boxes in the same card, with a blue Back.
- Blue is only for links and for what is chosen. Every main button is black.

What `auth-screen` takes from it is the layout, the order of the parts and where
the colour goes. The colours, corners and type are Plain's own tokens.

What is ours:

- The password, the reset and the page after it. Vercel has no password. The
  password is behind "Use a password", where Vercel has "Show other options".
- The column is 336px and the controls are 12px taller than the others in the kit,
  so they follow the density.
- The way to sign in on a sign up shows the email and the providers together. The
  captures show them on two pages.
- The code has no button, because the last digit checks it, as in every code of
  the kit.
- The words, the errors and the waits.

## What Plain does with it

- Sign in and sign up: ten screens with a product's look, one section each
  above, and `auth-screen`, which keeps Plain's own look.
- Ten providers to pick from, stacked, or two or three side by side.
- `pill-auth-screen` asks for a name after the code, because the rest of the
  kit shows people by name. `grid-auth-screen` never asks, like its product.
  Most of these products ask later.
- Forgot password answers the same for an unknown email. That comes from
  security advice, not from these pages.
