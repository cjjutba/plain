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

## What Plain does with it

- Three sign in screens: email first with no card, email and password in a
  card, and split.
- Six providers to pick from, stacked or side by side.
- Sign up asks for a name, because the rest of the kit shows people by name.
  Most of these products ask later.
- Forgot password answers the same for an unknown email. That comes from
  security advice, not from these pages.
