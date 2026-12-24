# Threat model

What we protect and what we accept, so a review neither misses a real problem
nor hardens a public page as if it held secrets. To report a problem, see
[SECURITY.md](../SECURITY.md).

## What there is

- A public site and a read only MCP server. No accounts, no cookies of ours, no
  database, no uploads. The site saves only the look, in the visitor's own
  `localStorage`.
- A registry: files that developers and agents copy into their own apps.
- The names, descriptions, search words and pictures of Plain Pro. Its code is in
  a private repository.
- A GitHub repo, where a workflow moves `production`, and Vercel deploys it.

## What matters most

1. **The code people install.** A bad file in `public/r/` runs in other people's
   apps. This is the worst thing that can happen here.
2. **The way to `production`.** Workflows, branch rules, the release script and
   npm packages all lead there.
3. **What agents read.** MCP answers, `/llms.txt` and the `.md` pages end up in a
   model's context, so words that didn't come from this repo must never reach
   them.
4. **The code of Plain Pro.** This repo is public and keeps its history, so Pro code
   pushed here once can't be taken back.
5. **The site staying up.** An outage is annoying, not dangerous.

5. **Plain Pro on staging.** `/pro-live` hands on pages of a private project to
   who may open staging. Its compiled code must never reach anyone else.

## Who might attack it

- Someone with a pull request that hides code in a registry file, a script, a
  lockfile or a workflow.
- Someone who takes over an npm package or a GitHub Action we use.
- Someone sending odd input to `/mcp`, to read files or to use up the server.

## What to hold

- A name from a request is looked up in the catalog before it picks a file. It
  never becomes part of a path.
- Nothing from Plain Pro is here but names, descriptions, search words and pictures:
  no source, props, usage, registry file or compiled code, on any branch.
  `tests/pro.test.ts` checks the files.
- `/mcp` stays read only and stateless, with its limits on body size, batches
  and time.
- A workflow asks for the fewest permissions. A job that can write runs only
  Node's own modules, and no code from a pull request.
- `dangerouslySetInnerHTML` takes text from this repo only. In a component we
  ship, the docs say what the caller must make safe.
- Blocks and screens leave every check to the app's server, and never suggest
  that the check in the browser is enough.
- A block gives a link from the app's data to `href` as it is. React 19 stops
  `javascript:` addresses there. `onNavigate` gets the same address unchecked, so
  the app has to check it before it goes there.
- `/pro-live` fails closed: 404 outside a preview of `main`, without its setting,
  and when this address answers a stranger, which it checks
  again every 10 seconds. It sends no cookie of the visitor on,
  and nothing it answers may be kept by a shared cache.
- CJ approves the production deploy, on GitHub.

## What we accept

Don't report or fix these without a new reason:

- `/mcp` answers any origin with no key and no rate limit of its own. Everything
  in it is public.
- No sign in, CSRF tokens or audit log. There is nothing to sign in to.
- The `Content-Security-Policy` covers framing only. The page needs a small
  inline script to set the look before the first paint.
- Sample names, emails and keys in the demos. They are made up.
