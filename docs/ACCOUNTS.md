# Accounts and buying

The pages where people join, see their license key and land after paying: `/signin`,
`/account` and `/welcome`. The free kit never needs an account. `/privacy`, `/terms` and
`/refunds` are in `app/(site)/(legal)/` and always there. They say what the server does, so
change them with it.

## Off on the live site

Until CJ approves selling, these pages answer 404 on the live site, and nothing links to
them. They are built everywhere else, so tests and previews have them.
`NEXT_PUBLIC_ACCOUNTS=1` in the build turns them on. It also shows "Join free", the button
to save a page and the buttons that lead to the checkout, which are off everywhere without it. The switch is in `lib/accounts.ts`.

## Join before buying

A visitor who presses a buy button joins first, in a window over the page, and then goes on to
the checkout of that plan. `JOIN_BEFORE_BUYING` in `lib/accounts.ts` turns that off: then people
pay first, and paying makes the account. The plan waits in the browser (`Wish` in
`components/site/account/api.ts`), so it survives Google and the link in the email.

## Who answers

This repository has the pages only. A server that is not here keeps the accounts, talks to
the payment service and gives out the paid files. The site passes some addresses on to it,
so its cookies belong to this site. `FORWARDED` in `lib/accounts.ts` lists them.

| Where | How |
| --- | --- |
| Cloudflare | The `ACCOUNTS` service in `wrangler.jsonc`. That Worker has to be deployed first |
| Your computer | `ACCOUNTS_URL=http://localhost:8788 pnpm dev`, with that server running |

A new address goes in `FORWARDED` and in `run_worker_first` in `wrangler.jsonc`.
`tests/cloudflare.test.ts` checks that they match.

## Rules

- A key is only in the answers of that server. Never in an address, a log or a saved page.
- `/welcome` shows a key only in the browser that paid. Anywhere else it asks to sign in.
- The code in an email link is after the `#`, so no server sees it, and it waits for a press.
- The picture and name come from Google, and only for someone who used it. The header keeps the
  picture and the first letters in the browser (`components/site/account/face.tsx`), and forgets
  them after signing out.
- A page is a file, the same for everyone. `MEMBER_SCRIPT` in `lib/member-script.ts` puts who is signed
  in on `<html>` before the first paint, from a cookie that opens nothing. Show or hide with the
  classes `member:hidden`, `visitor:hidden`, `not-free:hidden`, `pro:hidden` and `not-pro:hidden`, not with `useWho` alone, or the
  wrong one shows until the code has loaded. The session is in a cookie no script can read.
- Nobody who has Pro is asked to buy it. A `ProBadge` hides itself for them, and a price or a button to one
  takes `pro:hidden`. On the page of something in Pro, `ProInstall` is in its place. The browser asks the account again after half a day, so
  all of it comes back when a plan ends.
- After signing in only a page of this site opens (`ownPage` in `components/site/account/api.ts`).

## Tests

`e2e/accounts.spec.ts` walks all of it with a small stand-in for the server. It can't see
that the real server answers the same, so try a change to an answer with both running.
