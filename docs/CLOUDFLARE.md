# The site on Cloudflare

The site can run on Cloudflare Workers next to Vercel. Vercel is still the live
one until CJ switches the domain.

Every page is a file, made once in the build. Cloudflare sends files for free with
no daily limit. Only `/mcp`, the videos, the pages of the icons and those of the parts of a product run code, in `cloudflare-worker.ts`. That Worker also passes the
addresses of accounts and buying on to the Worker `plain-pro`, which has to be deployed
first (`docs/ACCOUNTS.md`).

## Commands

```bash
pnpm build:cloudflare      # writes out/ (the files) and .cloudflare/ (the MCP server)
pnpm preview:cloudflare    # runs both at http://localhost:8787
E2E_URL=http://localhost:8787 pnpm test:browsers --project=chromium
```

Two variables are read in the build:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The address of the copy, with no slash at the end. Install commands and links use it |
| `NEXT_PUBLIC_PREVIEW` | `1` on every copy that is not the live site. It asks search engines to stay away |

## How the two builds differ

`PLAIN_STATIC=1` turns on Next's static export in `next.config.ts`. An export has no
server, so `scripts/cloudflare.ts` does those parts:

- A file named `route.server.ts` is only in the Vercel build. The script writes the
  same answers as files: the markdown pages, `/api/library`, the cards of the library, the code of each
  screen in `/api/source/`, each screen in `/r/` with all its parts in one file and `/llms.txt`. A new
  route needs a line in the script, or a place in `cloudflare-worker.ts`.
- `redirects()` becomes `_redirects`. A rule Cloudflare can't say stops the build.
- `headers()` becomes `_headers`. The rule for every path is copied. Any other rule has to
  be added to the script by hand.
- Next writes the frame and the sidebar of each page as files next to it. Where all pages of
  a kind have the same ones, the script keeps one in `out/parts/` and `_redirects` sends the
  others to it. That saves about 2,800 files.
- An icon makes seven files, and a flow, a screen or a part of a product four. They are put into
  packs in `out/packs/`, eight pages in one. The Worker takes a file out of its pack at the address
  it always had (`lib/packs.ts`). Such a page adds an eighth of a file, so thousands more fit. The
  headers are in the pack with each file.
- A Worker that slept runs all of its code before its first answer, whatever is asked. So the script
  puts the list of the pages in packs, and the drawings of the icons, in it finished
  (`FINISHED`). A large list or a package that `/mcp` starts to use makes every
  first answer slower, so look at the size of `.cloudflare/worker.js` after such a change.
- Cloudflare sends a file whole, and Safari plays a video only from a server that sends parts. So the
  Worker answers for the videos (`lib/ranges.ts`). A new folder with videos needs a line in `wrangler.jsonc`.
- A page that doesn't exist answers 404 without `proxy.ts`, because there is no file.
- Cache Components and Partial Prefetching are off, because an export doesn't
  support them. So a link that comes into view would load its whole page. The links of long lists
  don't (`WHOLE_PAGES` in `lib/ahead.ts`): a page loads when someone rests on its link.
- Never ask Next for a page ahead with `kind: "full"` or `prefetch={true}` here. In an export it gets the HTML
  instead of the page's files, and then a click on that link does nothing. `WHOLE` in
  `components/site/near.tsx` has the right one for each build, and `test-site.yml` clicks through a few cards before it publishes.

## How the test copy is published

`.github/workflows/test-site.yml` does it on every push to `main`. GitHub builds the site,
and Cloudflare only keeps the files. The address and the other build variables are in that
file.

The name `staging.plainui.dev` is set in Cloudflare by hand, in the Worker's Settings under
Domains & Routes, because the key below can't set a domain. `demos.plainui.dev` and the address of each
product are set by the deploy of Plain Pro's demos.

- Each merge builds at once on a machine of its own, so none waits for another. They are
  published one at a time, and one that is older than what is online is left out.
- The job that builds runs the code of every package, so it has no key. The next job has the
  key, and runs only Wrangler.
- Only `main` can use the key, because it belongs to the environment `test-site`. A pull
  request can't read it.

To publish by hand, press "Run workflow" on the page of that workflow on GitHub.

### Set up once

1. In Cloudflare, under Manage account, Account API tokens, create a token for the Worker
   `plain-site` alone, with the role Editor.
2. On GitHub, under Settings, Environments, make the environment `test-site`. Let only the
   branch `main` use it. Add the token as the secret `CLOUDFLARE_API_TOKEN`, and the id of the
   Cloudflare account as the variable `CLOUDFLARE_ACCOUNT_ID`.
3. In Cloudflare, open the Worker, then Settings, Builds, and disconnect the repository. Two
   builds of the same merge would publish over each other.

A token can only be made for a Worker that exists, so publish a new one from a computer
first, with `pnpm build:cloudflare` and `npx wrangler deploy`.

To close the copy to strangers, open the Worker, then the Access tab, and choose
to protect this Worker. That covers its files too.

## Limits on the free plan

Read on 24 December 2026. Check them again before relying on one.

| What | Free | Here |
| --- | --- | --- |
| [Files](https://developers.cloudflare.com/workers/platform/limits/) | 20,000, each up to 25 MB | About 14,800: 13,400 in `public/`, mostly pictures, and the rest are pages, their data and the scripts. `pnpm check:size` fails above 18,000 |
| [Build time](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) | 3,000 minutes a month, one build at a time | None. GitHub builds the site, which is free for a public repository |
| Requests that run code | 100,000 a day | `/mcp`, the videos, the pages of single icons and their registry files, the pages of the parts of a product, and what a click inside the site loads of a whole product. A page loads ahead only when someone rests on its link, and `@plain/icons` holds every icon in one file, to keep this low. Other files don't count |
| Computing time for one request to `/mcp` | 10 ms | Most answers take 4 to 10 ms on a laptop, and the first one more. Watch it in the Worker's metrics |
